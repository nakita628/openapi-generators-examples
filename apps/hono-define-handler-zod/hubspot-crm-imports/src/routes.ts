import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the action was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the action was started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description: 'An enum representing the lifecycle state of the action.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponse = z.infer<typeof ActionResponseSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to fetch the next set of results in a paginated response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides the link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const MaskedSubstringSchema = z
  .object({
    end: z
      .int32()
      .meta({
        description: 'An integer indicating the ending position of the substring.',
        examples: [null],
      }),
    label: z.string().meta({ examples: [null] }),
    start: z
      .int32()
      .meta({
        description: 'An integer indicating the starting position of the substring.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MaskedSubstring = z.infer<typeof MaskedSubstringSchema>

export const MaskedSubstringsSchema = z
  .object({
    substrings: z
      .array(MaskedSubstringSchema)
      .meta({
        description:
          'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MaskedSubstrings = z.infer<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = z
  .object({
    dataSensitivity: z
      .enum(['high', 'none', 'standard'])
      .meta({
        description:
          "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
        examples: [null],
      }),
    isEncrypted: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the property value is encrypted.',
        examples: [null],
      }),
    isLargeValue: z
      .boolean()
      .meta({
        description: 'Indicates if the value exceeds normal size limits.',
        examples: [null],
      }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: z
      .string()
      .meta({
        description: 'The name of the property, represented as a string.',
        examples: [null],
      }),
    persistenceTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'When the value was persisted to database, in epoch milliseconds.',
        examples: [null],
      }),
    requestId: z
      .string()
      .meta({
        description: 'A string identifier for the request associated with the property value.',
        examples: [null],
      }),
    selectedByUser: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the property value was selected by a user.',
        examples: [null],
      }),
    selectedByUserTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the user selected the property value.',
        examples: [null],
      }),
    source: z
      .enum([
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
      ])
      .meta({
        description:
          "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
        examples: [null],
      }),
    sourceId: z
      .string()
      .meta({
        description: 'A string identifier for the source of the property value.',
        examples: [null],
      }),
    sourceLabel: z
      .string()
      .meta({
        description: 'A string label describing the source of the property value.',
        examples: [null],
      }),
    sourceMetadata: z
      .string()
      .meta({
        description: 'A string containing metadata about the source of the property value.',
        examples: [null],
      }),
    sourceUpstreamDeployable: z
      .string()
      .meta({
        description: 'A string indicating the upstream deployable source of the property value.',
        examples: [null],
      }),
    sourceVid: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers representing the source video IDs associated with the property value.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the property value was recorded.',
        examples: [null],
      }),
    unit: z
      .string()
      .meta({
        description: 'A string representing the unit of the property value, if applicable.',
        examples: [null],
      }),
    updatedByUserId: z
      .int32()
      .meta({
        description:
          'An integer representing the ID of the user who last updated the property value.',
        examples: [null],
      }),
    useTimestampAsPersistenceTimestamp: z
      .boolean()
      .meta({
        description:
          'Flag indicating whether to use the timestamp field as the persistence timestamp.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'The actual value of the property, represented as a string.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
    examples: [null],
  })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const ImportRowCoreSchema = z
  .object({
    additionalRowData: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings containing any additional data associated with this row.',
        examples: [null],
      }),
    containsEncryptedProperties: z
      .boolean()
      .meta({
        description: 'Indicates whether this row contains values that were encrypted.',
        examples: [null],
      }),
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier of the uploaded file containing this row.',
        examples: [null],
      }),
    lineNumber: z
      .int32()
      .meta({
        description:
          "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
        examples: [null],
      }),
    pageName: z
      .string()
      .meta({
        description: 'The name of the spreadsheet sheet/page containing this row.',
        examples: [null],
      })
      .exactOptional(),
    rowData: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the core data of the row.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ImportRowCore = z.infer<typeof ImportRowCoreSchema>

export const PublicImportErrorSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The epoch millisecond timestamp when this error was recorded.',
        examples: [null],
      }),
    errorMessage: z
      .string()
      .meta({ description: 'A human-readable error message.', examples: [null] })
      .exactOptional(),
    errorType: z
      .enum([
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
      ])
      .meta({
        description: 'The classification of what went wrong during import processing.',
        examples: [null],
      }),
    extraContext: z
      .string()
      .meta({ description: 'Additional human-readable context about the error.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique, stable identifier for this specific error.',
        examples: [null],
      }),
    invalidPropertyValue: PropertyValueSchema.exactOptional(),
    invalidValue: z
      .string()
      .meta({
        description:
          'The raw string value from the import file that caused the validation failure.',
        examples: [null],
      })
      .exactOptional(),
    invalidValueToDisplay: z
      .string()
      .meta({
        description:
          'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
        examples: [null],
      })
      .exactOptional(),
    knownColumnNumber: z
      .int32()
      .meta({
        description: 'The zero-based column index in the import file where the error occurred',
        examples: [null],
      })
      .exactOptional(),
    objectType: z
      .enum([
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
      ])
      .meta({ description: 'The CRM object type affected by this error.', examples: [null] })
      .exactOptional(),
    objectTypeId: z
      .string()
      .meta({
        description: 'The modern object type identifier for the CRM object affected by this error.',
        examples: [null],
      })
      .exactOptional(),
    sourceData: ImportRowCoreSchema,
  })
  .meta({ examples: [null] })

export type PublicImportError = z.infer<typeof PublicImportErrorSchema>

export const CollectionResponsePublicImportErrorForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicImportErrorSchema)
      .meta({
        description:
          'An array of public import errors, each represented by a PublicImportError object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicImportErrorForwardPaging = z.infer<
  typeof CollectionResponsePublicImportErrorForwardPagingSchema
>

export const ImportTemplateSchema = z
  .object({
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the specific saved template or previous import being referenced.',
        examples: [null],
      }),
    templateType: z
      .enum(['admin_defined', 'previous_import', 'user_file'])
      .meta({
        description:
          'The classification of what type of template this represents, and what is its origin or purpose.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ImportTemplate = z.infer<typeof ImportTemplateSchema>

export const PublicObjectListRecordSchema = z
  .object({
    listId: z
      .string()
      .meta({
        description: 'The ID of the list containing the imported objects.',
        examples: [null],
      }),
    objectType: z
      .string()
      .meta({ description: 'The type of object contained in the list.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicObjectListRecord = z.infer<typeof PublicObjectListRecordSchema>

export const PublicImportMetadataSchema = z
  .object({
    counters: z
      .record(z.string(), z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'Summarized outcomes of each row a developer attempted to import into HubSpot.',
        examples: [null],
      }),
    fileIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'The IDs of files uploaded in the File Manager API.',
        examples: [null],
      }),
    objectLists: z
      .array(PublicObjectListRecordSchema)
      .meta({ description: 'The lists containing the imported objects.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicImportMetadata = z.infer<typeof PublicImportMetadataSchema>

export const PublicImportResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this import.', examples: [null] }),
    importName: z
      .string()
      .meta({ description: 'The user-provided name for this import.', examples: [null] })
      .exactOptional(),
    importRequestJson: z
      .object({})
      .meta({
        description: 'The complete import request configuration as a JSON object.',
        examples: [null],
      })
      .exactOptional(),
    importSource: z
      .enum(['API', 'CRM_UI', 'IMPORT', 'MOBILE_ANDROID', 'MOBILE_IOS', 'SALESFORCE'])
      .meta({ description: 'Indicates where/how the import was initiated.', examples: [null] })
      .exactOptional(),
    importTemplate: ImportTemplateSchema.exactOptional(),
    mappedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of object type IDs that are mapped during the import.',
        examples: [null],
      }),
    metadata: PublicImportMetadataSchema,
    optOutImport: z
      .boolean()
      .meta({
        description:
          'Whether or not the import is a list of people disqualified from receiving emails.',
        examples: [null],
      }),
    state: z
      .enum(['CANCELED', 'DEFERRED', 'DONE', 'FAILED', 'PROCESSING', 'REVERTED', 'STARTED'])
      .meta({ description: 'The status of the import.', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicImportResponse = z.infer<typeof PublicImportResponseSchema>

export const CollectionResponsePublicImportResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicImportResponseSchema)
      .meta({
        description:
          'An array of PublicImportResponse objects, each representing an individual import response.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicImportResponseForwardPaging = z.infer<
  typeof CollectionResponsePublicImportResponseForwardPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicImportResponseForwardPagingSchema,
})

export const postCrmImports202609Handler = defineHandler({
  form: z
    .object({
      files: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
      importRequest: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: PublicImportResponseSchema,
})

export const getCrmImports202609ImportIdHandler = defineHandler({
  param: z.object({
    importId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PublicImportResponseSchema,
})

export const postCrmImports202609ImportIdCancelHandler = defineHandler({
  param: z.object({
    importId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: ActionResponseSchema,
})

export const getCrmImports202609ImportIdErrorsHandler = defineHandler({
  param: z.object({
    importId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    includeErrorMessage: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includeRowData: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicImportErrorForwardPagingSchema,
})
