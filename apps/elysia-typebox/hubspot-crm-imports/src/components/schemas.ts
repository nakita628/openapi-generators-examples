import { t } from 'elysia'

export const ActionResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the action was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
      }),
    ),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the action was started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'An enum representing the lifecycle state of the action.',
      default: undefined,
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used as a cursor to fetch the next set of results in a paginated response.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides the link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const MaskedSubstringSchema = t.Object(
  {
    end: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the ending position of the substring.',
    }),
    label: t.String({ example: null }),
    start: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the starting position of the substring.',
    }),
  },
  { example: null },
)

export const MaskedSubstringsSchema = t.Object(
  {
    substrings: t.Array(MaskedSubstringSchema, {
      example: null,
      description:
        'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
    }),
  },
  { example: null },
)

export const PropertyValueSchema = t.Object(
  {
    dataSensitivity: t.UnionEnum(['high', 'none', 'standard'], {
      example: null,
      description:
        "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
      default: undefined,
    }),
    isEncrypted: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the property value is encrypted.',
    }),
    isLargeValue: t.Boolean({
      example: null,
      description: 'Indicates if the value exceeds normal size limits.',
    }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: t.String({
      example: null,
      description: 'The name of the property, represented as a string.',
    }),
    persistenceTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'When the value was persisted to database, in epoch milliseconds.',
    }),
    requestId: t.String({
      example: null,
      description: 'A string identifier for the request associated with the property value.',
    }),
    selectedByUser: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the property value was selected by a user.',
    }),
    selectedByUserTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating when the user selected the property value.',
    }),
    source: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
        default: undefined,
      },
    ),
    sourceId: t.String({
      example: null,
      description: 'A string identifier for the source of the property value.',
    }),
    sourceLabel: t.String({
      example: null,
      description: 'A string label describing the source of the property value.',
    }),
    sourceMetadata: t.String({
      example: null,
      description: 'A string containing metadata about the source of the property value.',
    }),
    sourceUpstreamDeployable: t.String({
      example: null,
      description: 'A string indicating the upstream deployable source of the property value.',
    }),
    sourceVid: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the source video IDs associated with the property value.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating when the property value was recorded.',
    }),
    unit: t.String({
      example: null,
      description: 'A string representing the unit of the property value, if applicable.',
    }),
    updatedByUserId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the ID of the user who last updated the property value.',
    }),
    useTimestampAsPersistenceTimestamp: t.Boolean({
      example: null,
      description:
        'Flag indicating whether to use the timestamp field as the persistence timestamp.',
    }),
    value: t.String({
      example: null,
      description: 'The actual value of the property, represented as a string.',
    }),
  },
  {
    example: null,
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  },
)

export const ImportRowCoreSchema = t.Object(
  {
    additionalRowData: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings containing any additional data associated with this row.',
    }),
    containsEncryptedProperties: t.Boolean({
      example: null,
      description: 'Indicates whether this row contains values that were encrypted.',
    }),
    fileId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier of the uploaded file containing this row.',
    }),
    lineNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
    }),
    pageName: t.Optional(
      t.String({
        example: null,
        description: 'The name of the spreadsheet sheet/page containing this row.',
      }),
    ),
    rowData: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the core data of the row.',
    }),
  },
  { example: null },
)

export const PublicImportErrorSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The epoch millisecond timestamp when this error was recorded.',
    }),
    errorMessage: t.Optional(
      t.String({ example: null, description: 'A human-readable error message.' }),
    ),
    errorType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description: 'The classification of what went wrong during import processing.',
        default: undefined,
      },
    ),
    extraContext: t.Optional(
      t.String({
        example: null,
        description: 'Additional human-readable context about the error.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A unique, stable identifier for this specific error.',
    }),
    invalidPropertyValue: t.Optional(PropertyValueSchema),
    invalidValue: t.Optional(
      t.String({
        example: null,
        description:
          'The raw string value from the import file that caused the validation failure.',
      }),
    ),
    invalidValueToDisplay: t.Optional(
      t.String({
        example: null,
        description:
          'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
      }),
    ),
    knownColumnNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The zero-based column index in the import file where the error occurred',
      }),
    ),
    objectType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description: 'The CRM object type affected by this error.',
          default: undefined,
        },
      ),
    ),
    objectTypeId: t.Optional(
      t.String({
        example: null,
        description: 'The modern object type identifier for the CRM object affected by this error.',
      }),
    ),
    sourceData: ImportRowCoreSchema,
  },
  { example: null },
)

export const CollectionResponsePublicImportErrorForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicImportErrorSchema, {
      example: null,
      description:
        'An array of public import errors, each represented by a PublicImportError object.',
    }),
  },
  { example: null },
)

export const ImportTemplateSchema = t.Object(
  {
    templateId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the specific saved template or previous import being referenced.',
    }),
    templateType: t.UnionEnum(['admin_defined', 'previous_import', 'user_file'], {
      example: null,
      description:
        'The classification of what type of template this represents, and what is its origin or purpose.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicObjectListRecordSchema = t.Object(
  {
    listId: t.String({
      example: null,
      description: 'The ID of the list containing the imported objects.',
    }),
    objectType: t.String({
      example: null,
      description: 'The type of object contained in the list.',
    }),
  },
  { example: null },
)

export const PublicImportMetadataSchema = t.Object(
  {
    counters: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'Summarized outcomes of each row a developer attempted to import into HubSpot.',
      },
    ),
    fileIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'The IDs of files uploaded in the File Manager API.',
    }),
    objectLists: t.Array(PublicObjectListRecordSchema, {
      example: null,
      description: 'The lists containing the imported objects.',
    }),
  },
  { example: null },
)

export const PublicImportResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this import.' }),
    importName: t.Optional(
      t.String({ example: null, description: 'The user-provided name for this import.' }),
    ),
    importRequestJson: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'The complete import request configuration as a JSON object.',
        },
      ),
    ),
    importSource: t.Optional(
      t.UnionEnum(['API', 'CRM_UI', 'IMPORT', 'MOBILE_ANDROID', 'MOBILE_IOS', 'SALESFORCE'], {
        example: null,
        description: 'Indicates where/how the import was initiated.',
        default: undefined,
      }),
    ),
    importTemplate: t.Optional(ImportTemplateSchema),
    mappedObjectTypeIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of object type IDs that are mapped during the import.',
    }),
    metadata: PublicImportMetadataSchema,
    optOutImport: t.Boolean({
      example: null,
      description:
        'Whether or not the import is a list of people disqualified from receiving emails.',
    }),
    state: t.UnionEnum(
      ['CANCELED', 'DEFERRED', 'DONE', 'FAILED', 'PROCESSING', 'REVERTED', 'STARTED'],
      { example: null, description: 'The status of the import.', default: undefined },
    ),
    updatedAt: t.Date({
      example: null,
      description:
        'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicImportResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicImportResponseSchema, {
      example: null,
      description:
        'An array of PublicImportResponse objects, each representing an individual import response.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)
