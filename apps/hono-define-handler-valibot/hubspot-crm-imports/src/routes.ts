import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the action was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export request was made, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the action was started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('An enum representing the lifecycle state of the action.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ActionResponse = v.InferOutput<typeof ActionResponseSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token used as a cursor to fetch the next set of results in a paginated response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL string that provides the link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const MaskedSubstringSchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the ending position of the substring.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: [null] })),
    start: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the starting position of the substring.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MaskedSubstring = v.InferOutput<typeof MaskedSubstringSchema>

export const MaskedSubstringsSchema = v.pipe(
  v.object({
    substrings: v.pipe(
      v.array(MaskedSubstringSchema),
      v.description(
        'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MaskedSubstrings = v.InferOutput<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = v.pipe(
  v.object({
    dataSensitivity: v.pipe(
      v.picklist(['high', 'none', 'standard']),
      v.description(
        "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    isEncrypted: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the property value is encrypted.'),
      v.metadata({ examples: [null] }),
    ),
    isLargeValue: v.pipe(
      v.boolean(),
      v.description('Indicates if the value exceeds normal size limits.'),
      v.metadata({ examples: [null] }),
    ),
    maskedSubstrings: MaskedSubstringsSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the property, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    persistenceTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('When the value was persisted to database, in epoch milliseconds.'),
      v.metadata({ examples: [null] }),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('A string identifier for the request associated with the property value.'),
      v.metadata({ examples: [null] }),
    ),
    selectedByUser: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the property value was selected by a user.'),
      v.metadata({ examples: [null] }),
    ),
    selectedByUserTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A Unix timestamp in milliseconds indicating when the user selected the property value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    source: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
      ),
      v.metadata({ examples: [null] }),
    ),
    sourceId: v.pipe(
      v.string(),
      v.description('A string identifier for the source of the property value.'),
      v.metadata({ examples: [null] }),
    ),
    sourceLabel: v.pipe(
      v.string(),
      v.description('A string label describing the source of the property value.'),
      v.metadata({ examples: [null] }),
    ),
    sourceMetadata: v.pipe(
      v.string(),
      v.description('A string containing metadata about the source of the property value.'),
      v.metadata({ examples: [null] }),
    ),
    sourceUpstreamDeployable: v.pipe(
      v.string(),
      v.description('A string indicating the upstream deployable source of the property value.'),
      v.metadata({ examples: [null] }),
    ),
    sourceVid: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the source video IDs associated with the property value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A Unix timestamp in milliseconds indicating when the property value was recorded.',
      ),
      v.metadata({ examples: [null] }),
    ),
    unit: v.pipe(
      v.string(),
      v.description('A string representing the unit of the property value, if applicable.'),
      v.metadata({ examples: [null] }),
    ),
    updatedByUserId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the ID of the user who last updated the property value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    useTimestampAsPersistenceTimestamp: v.pipe(
      v.boolean(),
      v.description(
        'Flag indicating whether to use the timestamp field as the persistence timestamp.',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The actual value of the property, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  ),
  v.metadata({ examples: [null] }),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const ImportRowCoreSchema = v.pipe(
  v.object({
    additionalRowData: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of strings containing any additional data associated with this row.'),
      v.metadata({ examples: [null] }),
    ),
    containsEncryptedProperties: v.pipe(
      v.boolean(),
      v.description('Indicates whether this row contains values that were encrypted.'),
      v.metadata({ examples: [null] }),
    ),
    fileId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the uploaded file containing this row.'),
      v.metadata({ examples: [null] }),
    ),
    lineNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
      ),
      v.metadata({ examples: [null] }),
    ),
    pageName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the spreadsheet sheet/page containing this row.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    rowData: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of strings representing the core data of the row.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ImportRowCore = v.InferOutput<typeof ImportRowCoreSchema>

export const PublicImportErrorSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The epoch millisecond timestamp when this error was recorded.'),
      v.metadata({ examples: [null] }),
    ),
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable error message.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    errorType: v.pipe(
      v.picklist([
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
      ]),
      v.description('The classification of what went wrong during import processing.'),
      v.metadata({ examples: [null] }),
    ),
    extraContext: v.optional(
      v.pipe(
        v.string(),
        v.description('Additional human-readable context about the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('A unique, stable identifier for this specific error.'),
      v.metadata({ examples: [null] }),
    ),
    invalidPropertyValue: v.optional(PropertyValueSchema),
    invalidValue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The raw string value from the import file that caused the validation failure.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    invalidValueToDisplay: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    knownColumnNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The zero-based column index in the import file where the error occurred'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('The CRM object type affected by this error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The modern object type identifier for the CRM object affected by this error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceData: ImportRowCoreSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type PublicImportError = v.InferOutput<typeof PublicImportErrorSchema>

export const CollectionResponsePublicImportErrorForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicImportErrorSchema),
      v.description(
        'An array of public import errors, each represented by a PublicImportError object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicImportErrorForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicImportErrorForwardPagingSchema
>

export const ImportTemplateSchema = v.pipe(
  v.object({
    templateId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the specific saved template or previous import being referenced.',
      ),
      v.metadata({ examples: [null] }),
    ),
    templateType: v.pipe(
      v.picklist(['admin_defined', 'previous_import', 'user_file']),
      v.description(
        'The classification of what type of template this represents, and what is its origin or purpose.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ImportTemplate = v.InferOutput<typeof ImportTemplateSchema>

export const PublicObjectListRecordSchema = v.pipe(
  v.object({
    listId: v.pipe(
      v.string(),
      v.description('The ID of the list containing the imported objects.'),
      v.metadata({ examples: [null] }),
    ),
    objectType: v.pipe(
      v.string(),
      v.description('The type of object contained in the list.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicObjectListRecord = v.InferOutput<typeof PublicObjectListRecordSchema>

export const PublicImportMetadataSchema = v.pipe(
  v.object({
    counters: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'Summarized outcomes of each row a developer attempted to import into HubSpot.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fileIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('The IDs of files uploaded in the File Manager API.'),
      v.metadata({ examples: [null] }),
    ),
    objectLists: v.pipe(
      v.array(PublicObjectListRecordSchema),
      v.description('The lists containing the imported objects.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicImportMetadata = v.InferOutput<typeof PublicImportMetadataSchema>

export const PublicImportResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this import.'),
      v.metadata({ examples: [null] }),
    ),
    importName: v.optional(
      v.pipe(
        v.string(),
        v.description('The user-provided name for this import.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    importRequestJson: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('The complete import request configuration as a JSON object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    importSource: v.optional(
      v.pipe(
        v.picklist(['API', 'CRM_UI', 'IMPORT', 'MOBILE_ANDROID', 'MOBILE_IOS', 'SALESFORCE']),
        v.description('Indicates where/how the import was initiated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    importTemplate: v.optional(ImportTemplateSchema),
    mappedObjectTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of object type IDs that are mapped during the import.'),
      v.metadata({ examples: [null] }),
    ),
    metadata: PublicImportMetadataSchema,
    optOutImport: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the import is a list of people disqualified from receiving emails.',
      ),
      v.metadata({ examples: [null] }),
    ),
    state: v.pipe(
      v.picklist(['CANCELED', 'DEFERRED', 'DONE', 'FAILED', 'PROCESSING', 'REVERTED', 'STARTED']),
      v.description('The status of the import.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicImportResponse = v.InferOutput<typeof PublicImportResponseSchema>

export const CollectionResponsePublicImportResponseForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicImportResponseSchema),
      v.description(
        'An array of PublicImportResponse objects, each representing an individual import response.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicImportResponseForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicImportResponseForwardPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicImportResponseForwardPagingSchema,
})

export const postCrmImports202609Handler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        files: v.pipe(v.file(), v.metadata({ examples: [null] })),
        importRequest: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: PublicImportResponseSchema,
})

export const getCrmImports202609ImportIdHandler = defineHandler({
  param: v.object({
    importId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PublicImportResponseSchema,
})

export const postCrmImports202609ImportIdCancelHandler = defineHandler({
  param: v.object({
    importId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: ActionResponseSchema,
})

export const getCrmImports202609ImportIdErrorsHandler = defineHandler({
  param: v.object({
    importId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      includeErrorMessage: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      includeRowData: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicImportErrorForwardPagingSchema,
})
