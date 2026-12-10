import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the action was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export request was made, in ISO 8601 format.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the action was started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'An enum representing the lifecycle state of the action.',
  ),
})

export type ActionResponse = typeof ActionResponseSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor to fetch the next set of results in a paginated response.',
  ),
  'link?': type('string').describe(
    'A URL string that provides the link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const MaskedSubstringSchema = type({
  end: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the ending position of the substring.',
  ),
  label: 'string',
  start: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the starting position of the substring.',
  ),
})

export type MaskedSubstring = typeof MaskedSubstringSchema.infer

export const MaskedSubstringsSchema = type({
  substrings: type(MaskedSubstringSchema)
    .array()
    .describe(
      'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
    ),
})

export type MaskedSubstrings = typeof MaskedSubstringsSchema.infer

export const PropertyValueSchema = type({
  dataSensitivity: type("'high' | 'none' | 'standard'").describe(
    "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
  ),
  isEncrypted: type('boolean').describe(
    'A boolean indicating whether the property value is encrypted.',
  ),
  isLargeValue: type('boolean').describe('Indicates if the value exceeds normal size limits.'),
  maskedSubstrings: MaskedSubstringsSchema,
  name: type('string').describe('The name of the property, represented as a string.'),
  persistenceTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the value was persisted to database, in epoch milliseconds.'),
  requestId: type('string').describe(
    'A string identifier for the request associated with the property value.',
  ),
  selectedByUser: type('boolean').describe(
    'A boolean indicating whether the property value was selected by a user.',
  ),
  selectedByUserTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A Unix timestamp in milliseconds indicating when the user selected the property value.',
    ),
  source: type
    .enumerated(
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
    )
    .describe(
      "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
    ),
  sourceId: type('string').describe('A string identifier for the source of the property value.'),
  sourceLabel: type('string').describe(
    'A string label describing the source of the property value.',
  ),
  sourceMetadata: type('string').describe(
    'A string containing metadata about the source of the property value.',
  ),
  sourceUpstreamDeployable: type('string').describe(
    'A string indicating the upstream deployable source of the property value.',
  ),
  sourceVid: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the source video IDs associated with the property value.',
    ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the property value was recorded.'),
  unit: type('string').describe(
    'A string representing the unit of the property value, if applicable.',
  ),
  updatedByUserId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the property value.',
  ),
  useTimestampAsPersistenceTimestamp: type('boolean').describe(
    'Flag indicating whether to use the timestamp field as the persistence timestamp.',
  ),
  value: type('string').describe('The actual value of the property, represented as a string.'),
}).describe(
  'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
)

export type PropertyValue = typeof PropertyValueSchema.infer

export const ImportRowCoreSchema = type({
  additionalRowData: type('string[]').describe(
    'An array of strings containing any additional data associated with this row.',
  ),
  containsEncryptedProperties: type('boolean').describe(
    'Indicates whether this row contains values that were encrypted.',
  ),
  fileId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the uploaded file containing this row.'),
  lineNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
  ),
  'pageName?': type('string').describe(
    'The name of the spreadsheet sheet/page containing this row.',
  ),
  rowData: type('string[]').describe('An array of strings representing the core data of the row.'),
})

export type ImportRowCore = typeof ImportRowCoreSchema.infer

export const PublicImportErrorSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The epoch millisecond timestamp when this error was recorded.'),
  'errorMessage?': type('string').describe('A human-readable error message.'),
  errorType: type
    .enumerated(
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
    )
    .describe('The classification of what went wrong during import processing.'),
  'extraContext?': type('string').describe('Additional human-readable context about the error.'),
  id: type('string').describe('A unique, stable identifier for this specific error.'),
  'invalidPropertyValue?': PropertyValueSchema,
  'invalidValue?': type('string').describe(
    'The raw string value from the import file that caused the validation failure.',
  ),
  'invalidValueToDisplay?': type('string').describe(
    'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
  ),
  'knownColumnNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The zero-based column index in the import file where the error occurred'),
  'objectType?': type
    .enumerated(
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
    )
    .describe('The CRM object type affected by this error.'),
  'objectTypeId?': type('string').describe(
    'The modern object type identifier for the CRM object affected by this error.',
  ),
  sourceData: ImportRowCoreSchema,
})

export type PublicImportError = typeof PublicImportErrorSchema.infer

export const CollectionResponsePublicImportErrorForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicImportErrorSchema)
    .array()
    .describe('An array of public import errors, each represented by a PublicImportError object.'),
})

export type CollectionResponsePublicImportErrorForwardPaging =
  typeof CollectionResponsePublicImportErrorForwardPagingSchema.infer

export const ImportTemplateSchema = type({
  templateId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the specific saved template or previous import being referenced.',
    ),
  templateType: type("'admin_defined' | 'previous_import' | 'user_file'").describe(
    'The classification of what type of template this represents, and what is its origin or purpose.',
  ),
})

export type ImportTemplate = typeof ImportTemplateSchema.infer

export const PublicObjectListRecordSchema = type({
  listId: type('string').describe('The ID of the list containing the imported objects.'),
  objectType: type('string').describe('The type of object contained in the list.'),
})

export type PublicObjectListRecord = typeof PublicObjectListRecordSchema.infer

export const PublicImportMetadataSchema = type({
  counters: type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('Summarized outcomes of each row a developer attempted to import into HubSpot.'),
  fileIds: type('string[]').describe('The IDs of files uploaded in the File Manager API.'),
  objectLists: type(PublicObjectListRecordSchema)
    .array()
    .describe('The lists containing the imported objects.'),
})

export type PublicImportMetadata = typeof PublicImportMetadataSchema.infer

export const PublicImportResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this import.'),
  'importName?': type('string').describe('The user-provided name for this import.'),
  'importRequestJson?': type({}).describe(
    'The complete import request configuration as a JSON object.',
  ),
  'importSource?': type(
    "'API' | 'CRM_UI' | 'IMPORT' | 'MOBILE_ANDROID' | 'MOBILE_IOS' | 'SALESFORCE'",
  ).describe('Indicates where/how the import was initiated.'),
  'importTemplate?': ImportTemplateSchema,
  mappedObjectTypeIds: type('string[]').describe(
    'An array of object type IDs that are mapped during the import.',
  ),
  metadata: PublicImportMetadataSchema,
  optOutImport: type('boolean').describe(
    'Whether or not the import is a list of people disqualified from receiving emails.',
  ),
  state: type(
    "'CANCELED' | 'DEFERRED' | 'DONE' | 'FAILED' | 'PROCESSING' | 'REVERTED' | 'STARTED'",
  ).describe('The status of the import.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
  ),
})

export type PublicImportResponse = typeof PublicImportResponseSchema.infer

export const CollectionResponsePublicImportResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicImportResponseSchema)
    .array()
    .describe(
      'An array of PublicImportResponse objects, each representing an individual import response.',
    ),
})

export type CollectionResponsePublicImportResponseForwardPaging =
  typeof CollectionResponsePublicImportResponseForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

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
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicImportResponseForwardPagingSchema['~standard'] },
})

export const postCrmImports202609Handler = defineHandler({
  form: { '~standard': type({ 'files?': 'File', 'importRequest?': 'string' })['~standard'] },
  response: { '~standard': PublicImportResponseSchema['~standard'] },
})

export const getCrmImports202609ImportIdHandler = defineHandler({
  param: {
    '~standard': type({
      importId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PublicImportResponseSchema['~standard'] },
})

export const postCrmImports202609ImportIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      importId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const getCrmImports202609ImportIdErrorsHandler = defineHandler({
  param: {
    '~standard': type({
      importId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'includeErrorMessage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRowData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicImportErrorForwardPagingSchema['~standard'] },
})
