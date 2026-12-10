import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActionResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the action was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the export request was made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the action was started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'An enum representing the lifecycle state of the action.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponse = Schema.Schema.Type<typeof ActionResponseSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used as a cursor to fetch the next set of results in a paginated response.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides the link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const MaskedSubstringSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the ending position of the substring.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: [null] }),
  start: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the starting position of the substring.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MaskedSubstring = Schema.Schema.Type<typeof MaskedSubstringSchema>

export const MaskedSubstringsSchema = Schema.Struct({
  substrings: Schema.Array(MaskedSubstringSchema).annotate({
    description:
      'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MaskedSubstrings = Schema.Schema.Type<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = Schema.Struct({
  dataSensitivity: Schema.Literals(['high', 'none', 'standard']).annotate({
    description:
      "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
    jsonSchemaExamples: [null],
  }),
  isEncrypted: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the property value is encrypted.',
    jsonSchemaExamples: [null],
  }),
  isLargeValue: Schema.Boolean.annotate({
    description: 'Indicates if the value exceeds normal size limits.',
    jsonSchemaExamples: [null],
  }),
  maskedSubstrings: MaskedSubstringsSchema,
  name: Schema.String.annotate({
    description: 'The name of the property, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  persistenceTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'When the value was persisted to database, in epoch milliseconds.',
      jsonSchemaExamples: [null],
    }),
  requestId: Schema.String.annotate({
    description: 'A string identifier for the request associated with the property value.',
    jsonSchemaExamples: [null],
  }),
  selectedByUser: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the property value was selected by a user.',
    jsonSchemaExamples: [null],
  }),
  selectedByUserTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating when the user selected the property value.',
      jsonSchemaExamples: [null],
    }),
  source: Schema.Literals([
    'ACADEMY',
    'ACCEPTANCE_TEST',
    'ACTIVITY_AUTO_ASSOCIATE',
    'ACTIVITY_LOG_REVERT',
    'ADS',
    'AI_GROUP',
    'ANALYTICS',
    'API',
    'APPROVALS',
    'ASSISTS',
    'ASSOCIATIONS',
    'AUTO_ASSOCIATE_BY_DOMAIN',
    'AUTOMATION_JOURNEY',
    'AUTOMATION_PLATFORM',
    'AVATARS_SERVICE',
    'BATCH_UPDATE',
    'BCC_TO_CRM',
    'BEHAVIORAL_EVENTS',
    'BET_ASSIGNMENT',
    'BET_CRM_CONNECTOR',
    'BIDEN',
    'BILLING',
    'BOT',
    'BREEZE_AGENT',
    'CALCULATED',
    'CENTRAL_EXCHANGE_RATES',
    'CHATSPOT',
    'CLONE_OBJECTS',
    'COMMUNICATOR',
    'COMPANIES',
    'COMPANY_FAMILIES',
    'COMPANY_INSIGHTS',
    'CONNECTED_ACCOUNT',
    'CONTACT_WATERFALL',
    'CONTACTS',
    'CONTACTS_WEB',
    'CONTENT_MEMBERSHIP',
    'CONVERSATIONAL_ENRICHMENT',
    'CONVERSATIONS',
    'CRM_PROCESSES_PLATFORM',
    'CRM_UI',
    'CRM_UI_BULK_ACTION',
    'CUSTOMER_AGENT',
    'CUSTOMER_PORTAL',
    'DATA_ENRICHMENT',
    'DATA_QUALITY',
    'DATASET',
    'DEALS',
    'DEFAULT',
    'DELETE_OBJECTS',
    'DI_WRITE_TO_CRM',
    'EMAIL',
    'EMAIL_INBOX_IMPORT',
    'EMAIL_INTEGRATION',
    'ENGAGEMENTS',
    'EXTENSION',
    'FILE_MANAGER',
    'FLYWHEEL_PRODUCT_DATA_SYNC',
    'FORECASTING',
    'FORM',
    'FORWARD_TO_CRM',
    'GMAIL_INTEGRATION',
    'GOALS',
    'HEISENBERG',
    'HELP_DESK',
    'HELP_DESK_AI',
    'IMPORT',
    'INTEGRATION',
    'INTEGRATIONS_PLATFORM',
    'INTEGRATIONS_SYNC',
    'INTENT',
    'INTERNAL_PROCESSING',
    'LEADIN',
    'LEGAL_BASIS_REMEDIATION',
    'MARKET_SOURCING',
    'MARKETPLACE',
    'MARKETS',
    'MEETINGS',
    'MERGE_COMPANIES',
    'MERGE_CONTACTS',
    'MERGE_OBJECTS',
    'MERGE_REVERT_OBJECTS',
    'MICROAPPS',
    'MIGRATION',
    'MOBILE_ANDROID',
    'MOBILE_IOS',
    'PAYMENTS',
    'PIPELINE_SETTINGS',
    'PLAYBOOKS',
    'PORTAL_OBJECT_SYNC',
    'PORTAL_USER_ASSOCIATOR',
    'PRESENTATIONS',
    'PRIMARY_AUTOMATION',
    'PROPERTY_DEFAULT_VALUE',
    'PROPERTY_RESTORE',
    'PROPERTY_SETTINGS',
    'PROSPECTING_AGENT',
    'QUOTAS',
    'QUOTES',
    'RECYCLING_BIN',
    'RESTORE_OBJECTS',
    'REVENUE_PLATFORM',
    'SALES',
    'SALES_MESSAGES',
    'SALESFORCE',
    'SEQUENCES',
    'SETTINGS',
    'SIDEKICK',
    'SIGNALS',
    'SLACK_INTEGRATION',
    'SMART_DATA_CAPTURE',
    'SOCIAL',
    'SUCCESS',
    'TALLY',
    'TASK',
    'UNKNOWN',
    'WAL_INCREMENTAL',
    'WORK_UI',
    'WORKFLOW_CONTACT_DELETE_ACTION',
    'WORKFLOWS',
  ]).annotate({
    description:
      "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
    jsonSchemaExamples: [null],
  }),
  sourceId: Schema.String.annotate({
    description: 'A string identifier for the source of the property value.',
    jsonSchemaExamples: [null],
  }),
  sourceLabel: Schema.String.annotate({
    description: 'A string label describing the source of the property value.',
    jsonSchemaExamples: [null],
  }),
  sourceMetadata: Schema.String.annotate({
    description: 'A string containing metadata about the source of the property value.',
    jsonSchemaExamples: [null],
  }),
  sourceUpstreamDeployable: Schema.String.annotate({
    description: 'A string indicating the upstream deployable source of the property value.',
    jsonSchemaExamples: [null],
  }),
  sourceVid: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the source video IDs associated with the property value.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating when the property value was recorded.',
      jsonSchemaExamples: [null],
    }),
  unit: Schema.String.annotate({
    description: 'A string representing the unit of the property value, if applicable.',
    jsonSchemaExamples: [null],
  }),
  updatedByUserId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the ID of the user who last updated the property value.',
    jsonSchemaExamples: [null],
  }),
  useTimestampAsPersistenceTimestamp: Schema.Boolean.annotate({
    description: 'Flag indicating whether to use the timestamp field as the persistence timestamp.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The actual value of the property, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  jsonSchemaExamples: [null],
})

export type PropertyValue = Schema.Schema.Type<typeof PropertyValueSchema>

export const ImportRowCoreSchema = Schema.Struct({
  additionalRowData: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings containing any additional data associated with this row.',
    jsonSchemaExamples: [null],
  }),
  containsEncryptedProperties: Schema.Boolean.annotate({
    description: 'Indicates whether this row contains values that were encrypted.',
    jsonSchemaExamples: [null],
  }),
  fileId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The unique identifier of the uploaded file containing this row.',
      jsonSchemaExamples: [null],
    }),
  lineNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
    jsonSchemaExamples: [null],
  }),
  pageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the spreadsheet sheet/page containing this row.',
      jsonSchemaExamples: [null],
    }),
  ),
  rowData: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the core data of the row.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ImportRowCore = Schema.Schema.Type<typeof ImportRowCoreSchema>

export const PublicImportErrorSchema = Schema.Struct({
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The epoch millisecond timestamp when this error was recorded.',
      jsonSchemaExamples: [null],
    }),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable error message.',
      jsonSchemaExamples: [null],
    }),
  ),
  errorType: Schema.Literals([
    'AMBIGUOUS_ENUMERATION_OPTION',
    'ASSOCIATION_LABEL_NOT_FOUND',
    'ASSOCIATION_LIMIT_EXCEEDED',
    'ASSOCIATION_RECORD_NOT_FOUND',
    'COLUMN_TOO_LARGE',
    'COULD_NOT_FIND_BUSINESS_UNIT',
    'COULD_NOT_FIND_OWNER',
    'COULD_NOT_PARSE_DATE',
    'COULD_NOT_PARSE_NUMBER',
    'COULD_NOT_PARSE_ROW',
    'COULD_NOT_PARSE_TERM',
    'CREATE_ONLY_IMPORT',
    'DEPENDENT_RECORD_DUPLICATE_PARENT_IDENTIFIER',
    'DEPENDENT_RECORD_MISSING_PARENT',
    'DUPLICATE_ALTERNATE_ID',
    'DUPLICATE_ASSOCIATION_ID',
    'DUPLICATE_EVENT',
    'DUPLICATE_OBJECT_ID',
    'DUPLICATE_RECORD_ID',
    'DUPLICATE_ROW_CONTENT',
    'DUPLICATE_UNIQUE_CREATION_KEY',
    'DUPLICATE_UNIQUE_PROPERTY_VALUE',
    'FAILED_TO_CREATE_ASSOCIATION',
    'FAILED_TO_FIND_RECORD_FOR_ASSOCIATIONS',
    'FAILED_TO_OPT_OUT_CONTACT',
    'FAILED_TO_PROCESS_OBJECT_WITH_EMPTY_PROPERTY_VALUES',
    'FAILED_VALIDATION',
    'FILE_NOT_FOUND',
    'GDPR_BLACKLISTED_EMAIL',
    'INCORRECT_NUMBER_OF_COLUMNS',
    'INVALID_ALTERNATE_ID',
    'INVALID_ASSOCIATION_IDENTIFIER',
    'INVALID_ASSOCIATION_KEY',
    'INVALID_COLUMN_CONFIGURATION',
    'INVALID_CUSTOM_PROPERTY_VALIDATION',
    'INVALID_DOMAIN',
    'INVALID_EMAIL',
    'INVALID_ENUM_FILE_ID_OR_URL',
    'INVALID_ENUMERATION_OPTION',
    'INVALID_EVENT',
    'INVALID_EVENT_TIMESTAMP',
    'INVALID_FILE_TYPE',
    'INVALID_NUMBER_SIZE',
    'INVALID_OBJECT_ID',
    'INVALID_PROPERTY_VALUE_FORMAT',
    'INVALID_RECORD_ID',
    'INVALID_REQUIRED_PROPERTY',
    'INVALID_SHEET_COUNT',
    'INVALID_SPREADSHEET',
    'LIMIT_EXCEEDED',
    'LINE_ITEM_MULTIPLE_PARENTS_IN_ROW',
    'MANY_DUPLICATE_ERRORS',
    'MANY_ERRORS_IN_ROW',
    'MISSING_EVENT_DEFINITION',
    'MISSING_EVENT_TIMESTAMP',
    'MISSING_OBJECT_DEFINITION',
    'MISSING_REQUIRED_PROPERTY',
    'MULTIPLE_COMPANIES_WITH_THIS_DOMAIN',
    'MULTIPLE_OWNERS_FOUND',
    'NO_OBJECT_ID_FROM_ASSOCIATION_IDENTIFIER',
    'OUTSIDE_VALID_TERM_RANGE',
    'OUTSIDE_VALID_TIME_RANGE',
    'PORTAL_WIDE_CUSTOM_OBJECT_LIMIT_EXCEEDED',
    'PROPERTY_DEFINITION_NOT_FOUND',
    'PROPERTY_VALUE_NOT_FOUND',
    'ROW_DATA_TOO_LARGE',
    'SECONDARY_EMAIL_WRITE_FAILURE',
    'UNKNOWN_ASSOCIATION_RECORD_ID',
    'UNKNOWN_BAD_REQUEST',
    'UNKNOWN_ERROR',
    'UPDATE_ONLY_IMPORT',
  ]).annotate({
    description: 'The classification of what went wrong during import processing.',
    jsonSchemaExamples: [null],
  }),
  extraContext: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional human-readable context about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A unique, stable identifier for this specific error.',
    jsonSchemaExamples: [null],
  }),
  invalidPropertyValue: Schema.optionalKey(PropertyValueSchema),
  invalidValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The raw string value from the import file that caused the validation failure.',
      jsonSchemaExamples: [null],
    }),
  ),
  invalidValueToDisplay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
      jsonSchemaExamples: [null],
    }),
  ),
  knownColumnNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based column index in the import file where the error occurred',
      jsonSchemaExamples: [null],
    }),
  ),
  objectType: Schema.optionalKey(
    Schema.Literals([
      'ABANDONED_CART',
      'ACCEPTANCE_TEST',
      'AD',
      'AD_ACCOUNT',
      'AD_CAMPAIGN',
      'AD_GROUP',
      'AI_FORECAST',
      'ALL_PAGES',
      'APPROVAL',
      'APPROVAL_STEP',
      'ATTRIBUTION',
      'AUDIENCE',
      'AUTOMATION_JOURNEY',
      'AUTOMATION_PLATFORM_FLOW',
      'AUTOMATION_PLATFORM_FLOW_ACTION',
      'BET_ALERT',
      'BET_DELIVERABLE_SERVICE',
      'BLOG_LISTING_PAGE',
      'BLOG_POST',
      'CALL',
      'CAMPAIGN',
      'CAMPAIGN_BUDGET_ITEM',
      'CAMPAIGN_SPEND_ITEM',
      'CAMPAIGN_STEP',
      'CAMPAIGN_TEMPLATE',
      'CAMPAIGN_TEMPLATE_STEP',
      'CART',
      'CASE_STUDY',
      'CHATFLOW',
      'CLIP',
      'CMS_URL',
      'COMBO_EVENT_CONFIGURATION',
      'COMMERCE_PAYMENT',
      'COMMUNICATION',
      'COMPANY',
      'CONTACT',
      'CONTACT_CREATE_ATTRIBUTION',
      'CONTENT',
      'CONTENT_AUDIT',
      'CONTENT_AUDIT_PAGE',
      'CONVERSATION',
      'CONVERSATION_INBOX',
      'CONVERSATION_SESSION',
      'CRM_OBJECTS_DUMMY_TYPE',
      'CRM_PIPELINES_DUMMY_TYPE',
      'CTA',
      'CTA_VARIANT',
      'DATA_PRIVACY_CONSENT',
      'DATA_SYNC_STATE',
      'DEAL',
      'DEAL_CREATE_ATTRIBUTION',
      'DEAL_REGISTRATION',
      'DEAL_SPLIT',
      'DISCOUNT',
      'DISCOUNT_CODE',
      'DISCOUNT_TEMPLATE',
      'EMAIL',
      'ENGAGEMENT',
      'EXPORT',
      'EXTERNAL_WEB_URL',
      'FEE',
      'FEEDBACK_SUBMISSION',
      'FEEDBACK_SURVEY',
      'FILE_MANAGER_FILE',
      'FILE_MANAGER_FOLDER',
      'FOLDER',
      'FORECAST',
      'FORM',
      'FORM_SUBMISSION_INBOUNDDB',
      'GOAL_TARGET',
      'GOAL_TARGET_GROUP',
      'GOAL_TEMPLATE',
      'GSC_PROPERTY',
      'HUB',
      'IMPORT',
      'INVOICE',
      'KEYWORD',
      'KNOWLEDGE_ARTICLE',
      'LANDING_PAGE',
      'LEAD',
      'LINE_ITEM',
      'MARKETING_CALENDAR',
      'MARKETING_CAMPAIGN_UTM',
      'MARKETING_EMAIL',
      'MARKETING_EVENT',
      'MARKETING_EVENT_ATTENDANCE',
      'MARKETING_SMS',
      'MEDIA_BRIDGE',
      'MEETING_EVENT',
      'MIC',
      'NOTE',
      'OBJECT_LIST',
      'ORDER',
      'OWNER',
      'PARTNER_ACCOUNT',
      'PARTNER_CLIENT',
      'PARTNER_CLIENT_REVENUE',
      'PARTNER_SERVICE',
      'PAYMENT_LINK',
      'PAYMENT_SCHEDULE',
      'PAYMENT_SCHEDULE_INSTALLMENT',
      'PERMISSIONS_TESTING',
      'PLAYBOOK',
      'PLAYBOOK_QUESTION',
      'PLAYBOOK_SUBMISSION',
      'PLAYBOOK_SUBMISSION_ANSWER',
      'PLAYLIST',
      'PLAYLIST_FOLDER',
      'PODCAST_EPISODE',
      'PORTAL',
      'PORTAL_OBJECT_SYNC_MESSAGE',
      'POSTAL_MAIL',
      'PRIVACY_SCANNER_COOKIE',
      'PRODUCT',
      'PRODUCT_OR_FOLDER',
      'PROPERTY_INFO',
      'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
      'PUBLISHING_TASK',
      'QUARANTINED_SUBMISSION',
      'QUOTA',
      'QUOTE',
      'QUOTE_FIELD',
      'QUOTE_MODULE',
      'QUOTE_MODULE_FIELD',
      'QUOTE_TEMPLATE',
      'RESTORABLE_CRM_OBJECT',
      'ROSTER',
      'ROSTER_MEMBER',
      'SALES_DOCUMENT',
      'SALES_TASK',
      'SALES_WORKLOAD',
      'SALESFORCE_SYNC_ERROR',
      'SCHEDULING_PAGE',
      'SCHEMAS_BACKEND_TEST',
      'SCORE_CONFIGURATION',
      'SEQUENCE',
      'SEQUENCE_ENROLLMENT',
      'SEQUENCE_STEP',
      'SEQUENCE_STEP_ENROLLMENT',
      'SERVICE',
      'SITE_PAGE',
      'SNIPPET',
      'SOCIAL_BROADCAST',
      'SOCIAL_CHANNEL',
      'SOCIAL_POST',
      'SOCIAL_PROFILE',
      'SOX_PROTECTED_DUMMY_TYPE',
      'SOX_PROTECTED_TEST_TYPE',
      'SUBMISSION_TAG',
      'SUBSCRIPTION',
      'TASK',
      'TASK_TEMPLATE',
      'TAX',
      'TEMPLATE',
      'TICKET',
      'UNKNOWN',
      'UNSUBSCRIBE',
      'USER',
      'VIEW',
      'VIEW_BLOCK',
      'WEB_INTERACTIVE',
    ]).annotate({
      description: 'The CRM object type affected by this error.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The modern object type identifier for the CRM object affected by this error.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceData: ImportRowCoreSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PublicImportError = Schema.Schema.Type<typeof PublicImportErrorSchema>

export const CollectionResponsePublicImportErrorForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicImportErrorSchema).annotate({
    description:
      'An array of public import errors, each represented by a PublicImportError object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicImportErrorForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicImportErrorForwardPagingSchema
>

export const ImportTemplateSchema = Schema.Struct({
  templateId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the specific saved template or previous import being referenced.',
      jsonSchemaExamples: [null],
    }),
  templateType: Schema.Literals(['admin_defined', 'previous_import', 'user_file']).annotate({
    description:
      'The classification of what type of template this represents, and what is its origin or purpose.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ImportTemplate = Schema.Schema.Type<typeof ImportTemplateSchema>

export const PublicObjectListRecordSchema = Schema.Struct({
  listId: Schema.String.annotate({
    description: 'The ID of the list containing the imported objects.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.String.annotate({
    description: 'The type of object contained in the list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicObjectListRecord = Schema.Schema.Type<typeof PublicObjectListRecordSchema>

export const PublicImportMetadataSchema = Schema.Struct({
  counters: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Summarized outcomes of each row a developer attempted to import into HubSpot.',
    jsonSchemaExamples: [null],
  }),
  fileIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'The IDs of files uploaded in the File Manager API.',
    jsonSchemaExamples: [null],
  }),
  objectLists: Schema.Array(PublicObjectListRecordSchema).annotate({
    description: 'The lists containing the imported objects.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicImportMetadata = Schema.Schema.Type<typeof PublicImportMetadataSchema>

export const PublicImportResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this import.',
    jsonSchemaExamples: [null],
  }),
  importName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-provided name for this import.',
      jsonSchemaExamples: [null],
    }),
  ),
  importRequestJson: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The complete import request configuration as a JSON object.',
      jsonSchemaExamples: [null],
    }),
  ),
  importSource: Schema.optionalKey(
    Schema.Literals([
      'API',
      'CRM_UI',
      'IMPORT',
      'MOBILE_ANDROID',
      'MOBILE_IOS',
      'SALESFORCE',
    ]).annotate({
      description: 'Indicates where/how the import was initiated.',
      jsonSchemaExamples: [null],
    }),
  ),
  importTemplate: Schema.optionalKey(ImportTemplateSchema),
  mappedObjectTypeIds: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'An array of object type IDs that are mapped during the import.',
    jsonSchemaExamples: [null],
  }),
  metadata: PublicImportMetadataSchema,
  optOutImport: Schema.Boolean.annotate({
    description:
      'Whether or not the import is a list of people disqualified from receiving emails.',
    jsonSchemaExamples: [null],
  }),
  state: Schema.Literals([
    'CANCELED',
    'DEFERRED',
    'DONE',
    'FAILED',
    'PROCESSING',
    'REVERTED',
    'STARTED',
  ]).annotate({ description: 'The status of the import.', jsonSchemaExamples: [null] }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicImportResponse = Schema.Schema.Type<typeof PublicImportResponseSchema>

export const CollectionResponsePublicImportResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicImportResponseSchema).annotate({
    description:
      'An array of PublicImportResponse objects, each representing an individual import response.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicImportResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicImportResponseForwardPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.import': '',
        'crm.objects.companies.import': '',
        'crm.objects.contacts.import': '',
        'crm.objects.deals.import': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.import': { portal: ['public', 'private'], developer: true },
    'crm.objects.companies.import': { user: ['public'], developer: false },
    'crm.objects.contacts.import': { user: ['public'], developer: false },
    'crm.objects.deals.import': { user: ['public'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmImports202609Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicImportResponseForwardPagingSchema),
})

export const postCrmImports202609Handler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.optionalKey(Schema.instanceOf(File).annotate({ jsonSchemaExamples: [null] })),
      importRequest: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(PublicImportResponseSchema),
})

export const getCrmImports202609ImportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      importId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicImportResponseSchema),
})

export const postCrmImports202609ImportIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      importId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionResponseSchema),
})

export const getCrmImports202609ImportIdErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      importId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      includeErrorMessage: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      includeRowData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicImportErrorForwardPagingSchema),
})
