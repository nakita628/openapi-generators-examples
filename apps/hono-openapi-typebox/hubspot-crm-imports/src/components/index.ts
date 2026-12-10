import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActionResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the action was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the action was started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'An enum representing the lifecycle state of the action.', examples: [null] },
    ),
  },
  { ref: 'ActionResponse', examples: [null] },
)

export type ActionResponse = Static<typeof ActionResponseSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token used as a cursor to fetch the next set of results in a paginated response.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides the link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const MaskedSubstringSchema = Type.Object(
  {
    end: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the ending position of the substring.',
      examples: [null],
    }),
    label: Type.String({ examples: [null] }),
    start: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the starting position of the substring.',
      examples: [null],
    }),
  },
  { ref: 'MaskedSubstring', examples: [null] },
)

export type MaskedSubstring = Static<typeof MaskedSubstringSchema>

export const MaskedSubstringsSchema = Type.Object(
  {
    substrings: Type.Array(MaskedSubstringSchema, {
      description:
        'An array of MaskedSubstring objects, each defining a specific portion of a string to be masked. This property is required and ensures that sensitive data is appropriately obscured.',
      examples: [null],
    }),
  },
  { ref: 'MaskedSubstrings', examples: [null] },
)

export type MaskedSubstrings = Static<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = Type.Object(
  {
    dataSensitivity: Type.Union(
      [Type.Literal('high'), Type.Literal('none'), Type.Literal('standard')],
      {
        description:
          "A string indicating the sensitivity level of the data. Valid values are 'none', 'standard', and 'high'.",
        examples: [null],
      },
    ),
    isEncrypted: Type.Boolean({
      description: 'A boolean indicating whether the property value is encrypted.',
      examples: [null],
    }),
    isLargeValue: Type.Boolean({
      description: 'Indicates if the value exceeds normal size limits.',
      examples: [null],
    }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: Type.String({
      description: 'The name of the property, represented as a string.',
      examples: [null],
    }),
    persistenceTimestamp: Type.Integer({
      description: 'When the value was persisted to database, in epoch milliseconds.',
      examples: [null],
    }),
    requestId: Type.String({
      description: 'A string identifier for the request associated with the property value.',
      examples: [null],
    }),
    selectedByUser: Type.Boolean({
      description: 'A boolean indicating whether the property value was selected by a user.',
      examples: [null],
    }),
    selectedByUserTimestamp: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating when the user selected the property value.',
      examples: [null],
    }),
    source: Type.Union(
      [
        Type.Literal('ACADEMY'),
        Type.Literal('ACCEPTANCE_TEST'),
        Type.Literal('ACTIVITY_AUTO_ASSOCIATE'),
        Type.Literal('ACTIVITY_LOG_REVERT'),
        Type.Literal('ADS'),
        Type.Literal('AI_GROUP'),
        Type.Literal('ANALYTICS'),
        Type.Literal('API'),
        Type.Literal('APPROVALS'),
        Type.Literal('ASSISTS'),
        Type.Literal('ASSOCIATIONS'),
        Type.Literal('AUTO_ASSOCIATE_BY_DOMAIN'),
        Type.Literal('AUTOMATION_JOURNEY'),
        Type.Literal('AUTOMATION_PLATFORM'),
        Type.Literal('AVATARS_SERVICE'),
        Type.Literal('BATCH_UPDATE'),
        Type.Literal('BCC_TO_CRM'),
        Type.Literal('BEHAVIORAL_EVENTS'),
        Type.Literal('BET_ASSIGNMENT'),
        Type.Literal('BET_CRM_CONNECTOR'),
        Type.Literal('BIDEN'),
        Type.Literal('BILLING'),
        Type.Literal('BOT'),
        Type.Literal('BREEZE_AGENT'),
        Type.Literal('CALCULATED'),
        Type.Literal('CENTRAL_EXCHANGE_RATES'),
        Type.Literal('CHATSPOT'),
        Type.Literal('CLONE_OBJECTS'),
        Type.Literal('COMMUNICATOR'),
        Type.Literal('COMPANIES'),
        Type.Literal('COMPANY_FAMILIES'),
        Type.Literal('COMPANY_INSIGHTS'),
        Type.Literal('CONNECTED_ACCOUNT'),
        Type.Literal('CONTACT_WATERFALL'),
        Type.Literal('CONTACTS'),
        Type.Literal('CONTACTS_WEB'),
        Type.Literal('CONTENT_MEMBERSHIP'),
        Type.Literal('CONVERSATIONAL_ENRICHMENT'),
        Type.Literal('CONVERSATIONS'),
        Type.Literal('CRM_PROCESSES_PLATFORM'),
        Type.Literal('CRM_UI'),
        Type.Literal('CRM_UI_BULK_ACTION'),
        Type.Literal('CUSTOMER_AGENT'),
        Type.Literal('CUSTOMER_PORTAL'),
        Type.Literal('DATA_ENRICHMENT'),
        Type.Literal('DATA_QUALITY'),
        Type.Literal('DATASET'),
        Type.Literal('DEALS'),
        Type.Literal('DEFAULT'),
        Type.Literal('DELETE_OBJECTS'),
        Type.Literal('DI_WRITE_TO_CRM'),
        Type.Literal('EMAIL'),
        Type.Literal('EMAIL_INBOX_IMPORT'),
        Type.Literal('EMAIL_INTEGRATION'),
        Type.Literal('ENGAGEMENTS'),
        Type.Literal('EXTENSION'),
        Type.Literal('FILE_MANAGER'),
        Type.Literal('FLYWHEEL_PRODUCT_DATA_SYNC'),
        Type.Literal('FORECASTING'),
        Type.Literal('FORM'),
        Type.Literal('FORWARD_TO_CRM'),
        Type.Literal('GMAIL_INTEGRATION'),
        Type.Literal('GOALS'),
        Type.Literal('HEISENBERG'),
        Type.Literal('HELP_DESK'),
        Type.Literal('HELP_DESK_AI'),
        Type.Literal('IMPORT'),
        Type.Literal('INTEGRATION'),
        Type.Literal('INTEGRATIONS_PLATFORM'),
        Type.Literal('INTEGRATIONS_SYNC'),
        Type.Literal('INTENT'),
        Type.Literal('INTERNAL_PROCESSING'),
        Type.Literal('LEADIN'),
        Type.Literal('LEGAL_BASIS_REMEDIATION'),
        Type.Literal('MARKET_SOURCING'),
        Type.Literal('MARKETPLACE'),
        Type.Literal('MARKETS'),
        Type.Literal('MEETINGS'),
        Type.Literal('MERGE_COMPANIES'),
        Type.Literal('MERGE_CONTACTS'),
        Type.Literal('MERGE_OBJECTS'),
        Type.Literal('MERGE_REVERT_OBJECTS'),
        Type.Literal('MICROAPPS'),
        Type.Literal('MIGRATION'),
        Type.Literal('MOBILE_ANDROID'),
        Type.Literal('MOBILE_IOS'),
        Type.Literal('PAYMENTS'),
        Type.Literal('PIPELINE_SETTINGS'),
        Type.Literal('PLAYBOOKS'),
        Type.Literal('PORTAL_OBJECT_SYNC'),
        Type.Literal('PORTAL_USER_ASSOCIATOR'),
        Type.Literal('PRESENTATIONS'),
        Type.Literal('PRIMARY_AUTOMATION'),
        Type.Literal('PROPERTY_DEFAULT_VALUE'),
        Type.Literal('PROPERTY_RESTORE'),
        Type.Literal('PROPERTY_SETTINGS'),
        Type.Literal('PROSPECTING_AGENT'),
        Type.Literal('QUOTAS'),
        Type.Literal('QUOTES'),
        Type.Literal('RECYCLING_BIN'),
        Type.Literal('RESTORE_OBJECTS'),
        Type.Literal('REVENUE_PLATFORM'),
        Type.Literal('SALES'),
        Type.Literal('SALES_MESSAGES'),
        Type.Literal('SALESFORCE'),
        Type.Literal('SEQUENCES'),
        Type.Literal('SETTINGS'),
        Type.Literal('SIDEKICK'),
        Type.Literal('SIGNALS'),
        Type.Literal('SLACK_INTEGRATION'),
        Type.Literal('SMART_DATA_CAPTURE'),
        Type.Literal('SOCIAL'),
        Type.Literal('SUCCESS'),
        Type.Literal('TALLY'),
        Type.Literal('TASK'),
        Type.Literal('UNKNOWN'),
        Type.Literal('WAL_INCREMENTAL'),
        Type.Literal('WORK_UI'),
        Type.Literal('WORKFLOW_CONTACT_DELETE_ACTION'),
        Type.Literal('WORKFLOWS'),
      ],
      {
        description:
          "A string indicating the origin of the property value. Valid values include various sources such as 'API', 'FORM', 'SALESFORCE', and others.",
        examples: [null],
      },
    ),
    sourceId: Type.String({
      description: 'A string identifier for the source of the property value.',
      examples: [null],
    }),
    sourceLabel: Type.String({
      description: 'A string label describing the source of the property value.',
      examples: [null],
    }),
    sourceMetadata: Type.String({
      description: 'A string containing metadata about the source of the property value.',
      examples: [null],
    }),
    sourceUpstreamDeployable: Type.String({
      description: 'A string indicating the upstream deployable source of the property value.',
      examples: [null],
    }),
    sourceVid: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the source video IDs associated with the property value.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating when the property value was recorded.',
      examples: [null],
    }),
    unit: Type.String({
      description: 'A string representing the unit of the property value, if applicable.',
      examples: [null],
    }),
    updatedByUserId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the ID of the user who last updated the property value.',
      examples: [null],
    }),
    useTimestampAsPersistenceTimestamp: Type.Boolean({
      description:
        'Flag indicating whether to use the timestamp field as the persistence timestamp.',
      examples: [null],
    }),
    value: Type.String({
      description: 'The actual value of the property, represented as a string.',
      examples: [null],
    }),
  },
  {
    ref: 'PropertyValue',
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
    examples: [null],
  },
)

export type PropertyValue = Static<typeof PropertyValueSchema>

export const ImportRowCoreSchema = Type.Object(
  {
    additionalRowData: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings containing any additional data associated with this row.',
      examples: [null],
    }),
    containsEncryptedProperties: Type.Boolean({
      description: 'Indicates whether this row contains values that were encrypted.',
      examples: [null],
    }),
    fileId: Type.Integer({
      description: 'The unique identifier of the uploaded file containing this row.',
      examples: [null],
    }),
    lineNumber: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The 1-indexed line number of this row in the source file. Line number 0 is reserved for file-wide errors that don't correspond to a specific row.",
      examples: [null],
    }),
    pageName: Type.Optional(
      Type.String({
        description: 'The name of the spreadsheet sheet/page containing this row.',
        examples: [null],
      }),
    ),
    rowData: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the core data of the row.',
      examples: [null],
    }),
  },
  { ref: 'ImportRowCore', examples: [null] },
)

export type ImportRowCore = Static<typeof ImportRowCoreSchema>

export const PublicImportErrorSchema = Type.Object(
  {
    createdAt: Type.Integer({
      description: 'The epoch millisecond timestamp when this error was recorded.',
      examples: [null],
    }),
    errorMessage: Type.Optional(
      Type.String({ description: 'A human-readable error message.', examples: [null] }),
    ),
    errorType: Type.Union(
      [
        Type.Literal('AMBIGUOUS_ENUMERATION_OPTION'),
        Type.Literal('ASSOCIATION_LABEL_NOT_FOUND'),
        Type.Literal('ASSOCIATION_LIMIT_EXCEEDED'),
        Type.Literal('ASSOCIATION_RECORD_NOT_FOUND'),
        Type.Literal('COLUMN_TOO_LARGE'),
        Type.Literal('COULD_NOT_FIND_BUSINESS_UNIT'),
        Type.Literal('COULD_NOT_FIND_OWNER'),
        Type.Literal('COULD_NOT_PARSE_DATE'),
        Type.Literal('COULD_NOT_PARSE_NUMBER'),
        Type.Literal('COULD_NOT_PARSE_ROW'),
        Type.Literal('COULD_NOT_PARSE_TERM'),
        Type.Literal('CREATE_ONLY_IMPORT'),
        Type.Literal('DEPENDENT_RECORD_DUPLICATE_PARENT_IDENTIFIER'),
        Type.Literal('DEPENDENT_RECORD_MISSING_PARENT'),
        Type.Literal('DUPLICATE_ALTERNATE_ID'),
        Type.Literal('DUPLICATE_ASSOCIATION_ID'),
        Type.Literal('DUPLICATE_EVENT'),
        Type.Literal('DUPLICATE_OBJECT_ID'),
        Type.Literal('DUPLICATE_RECORD_ID'),
        Type.Literal('DUPLICATE_ROW_CONTENT'),
        Type.Literal('DUPLICATE_UNIQUE_CREATION_KEY'),
        Type.Literal('DUPLICATE_UNIQUE_PROPERTY_VALUE'),
        Type.Literal('FAILED_TO_CREATE_ASSOCIATION'),
        Type.Literal('FAILED_TO_FIND_RECORD_FOR_ASSOCIATIONS'),
        Type.Literal('FAILED_TO_OPT_OUT_CONTACT'),
        Type.Literal('FAILED_TO_PROCESS_OBJECT_WITH_EMPTY_PROPERTY_VALUES'),
        Type.Literal('FAILED_VALIDATION'),
        Type.Literal('FILE_NOT_FOUND'),
        Type.Literal('GDPR_BLACKLISTED_EMAIL'),
        Type.Literal('INCORRECT_NUMBER_OF_COLUMNS'),
        Type.Literal('INVALID_ALTERNATE_ID'),
        Type.Literal('INVALID_ASSOCIATION_IDENTIFIER'),
        Type.Literal('INVALID_ASSOCIATION_KEY'),
        Type.Literal('INVALID_COLUMN_CONFIGURATION'),
        Type.Literal('INVALID_CUSTOM_PROPERTY_VALIDATION'),
        Type.Literal('INVALID_DOMAIN'),
        Type.Literal('INVALID_EMAIL'),
        Type.Literal('INVALID_ENUM_FILE_ID_OR_URL'),
        Type.Literal('INVALID_ENUMERATION_OPTION'),
        Type.Literal('INVALID_EVENT'),
        Type.Literal('INVALID_EVENT_TIMESTAMP'),
        Type.Literal('INVALID_FILE_TYPE'),
        Type.Literal('INVALID_NUMBER_SIZE'),
        Type.Literal('INVALID_OBJECT_ID'),
        Type.Literal('INVALID_PROPERTY_VALUE_FORMAT'),
        Type.Literal('INVALID_RECORD_ID'),
        Type.Literal('INVALID_REQUIRED_PROPERTY'),
        Type.Literal('INVALID_SHEET_COUNT'),
        Type.Literal('INVALID_SPREADSHEET'),
        Type.Literal('LIMIT_EXCEEDED'),
        Type.Literal('LINE_ITEM_MULTIPLE_PARENTS_IN_ROW'),
        Type.Literal('MANY_DUPLICATE_ERRORS'),
        Type.Literal('MANY_ERRORS_IN_ROW'),
        Type.Literal('MISSING_EVENT_DEFINITION'),
        Type.Literal('MISSING_EVENT_TIMESTAMP'),
        Type.Literal('MISSING_OBJECT_DEFINITION'),
        Type.Literal('MISSING_REQUIRED_PROPERTY'),
        Type.Literal('MULTIPLE_COMPANIES_WITH_THIS_DOMAIN'),
        Type.Literal('MULTIPLE_OWNERS_FOUND'),
        Type.Literal('NO_OBJECT_ID_FROM_ASSOCIATION_IDENTIFIER'),
        Type.Literal('OUTSIDE_VALID_TERM_RANGE'),
        Type.Literal('OUTSIDE_VALID_TIME_RANGE'),
        Type.Literal('PORTAL_WIDE_CUSTOM_OBJECT_LIMIT_EXCEEDED'),
        Type.Literal('PROPERTY_DEFINITION_NOT_FOUND'),
        Type.Literal('PROPERTY_VALUE_NOT_FOUND'),
        Type.Literal('ROW_DATA_TOO_LARGE'),
        Type.Literal('SECONDARY_EMAIL_WRITE_FAILURE'),
        Type.Literal('UNKNOWN_ASSOCIATION_RECORD_ID'),
        Type.Literal('UNKNOWN_BAD_REQUEST'),
        Type.Literal('UNKNOWN_ERROR'),
        Type.Literal('UPDATE_ONLY_IMPORT'),
      ],
      {
        description: 'The classification of what went wrong during import processing.',
        examples: [null],
      },
    ),
    extraContext: Type.Optional(
      Type.String({
        description: 'Additional human-readable context about the error.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A unique, stable identifier for this specific error.',
      examples: [null],
    }),
    invalidPropertyValue: Type.Optional(PropertyValueSchema),
    invalidValue: Type.Optional(
      Type.String({
        description:
          'The raw string value from the import file that caused the validation failure.',
        examples: [null],
      }),
    ),
    invalidValueToDisplay: Type.Optional(
      Type.String({
        description:
          'A convenience accessor that returns either the value from `invalidPropertyValue` or `invalidValue`, whichever is present (preferring the property value).',
        examples: [null],
      }),
    ),
    knownColumnNumber: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based column index in the import file where the error occurred',
        examples: [null],
      }),
    ),
    objectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABANDONED_CART'),
          Type.Literal('ACCEPTANCE_TEST'),
          Type.Literal('AD'),
          Type.Literal('AD_ACCOUNT'),
          Type.Literal('AD_CAMPAIGN'),
          Type.Literal('AD_GROUP'),
          Type.Literal('AI_FORECAST'),
          Type.Literal('ALL_PAGES'),
          Type.Literal('APPROVAL'),
          Type.Literal('APPROVAL_STEP'),
          Type.Literal('ATTRIBUTION'),
          Type.Literal('AUDIENCE'),
          Type.Literal('AUTOMATION_JOURNEY'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW_ACTION'),
          Type.Literal('BET_ALERT'),
          Type.Literal('BET_DELIVERABLE_SERVICE'),
          Type.Literal('BLOG_LISTING_PAGE'),
          Type.Literal('BLOG_POST'),
          Type.Literal('CALL'),
          Type.Literal('CAMPAIGN'),
          Type.Literal('CAMPAIGN_BUDGET_ITEM'),
          Type.Literal('CAMPAIGN_SPEND_ITEM'),
          Type.Literal('CAMPAIGN_STEP'),
          Type.Literal('CAMPAIGN_TEMPLATE'),
          Type.Literal('CAMPAIGN_TEMPLATE_STEP'),
          Type.Literal('CART'),
          Type.Literal('CASE_STUDY'),
          Type.Literal('CHATFLOW'),
          Type.Literal('CLIP'),
          Type.Literal('CMS_URL'),
          Type.Literal('COMBO_EVENT_CONFIGURATION'),
          Type.Literal('COMMERCE_PAYMENT'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMPANY'),
          Type.Literal('CONTACT'),
          Type.Literal('CONTACT_CREATE_ATTRIBUTION'),
          Type.Literal('CONTENT'),
          Type.Literal('CONTENT_AUDIT'),
          Type.Literal('CONTENT_AUDIT_PAGE'),
          Type.Literal('CONVERSATION'),
          Type.Literal('CONVERSATION_INBOX'),
          Type.Literal('CONVERSATION_SESSION'),
          Type.Literal('CRM_OBJECTS_DUMMY_TYPE'),
          Type.Literal('CRM_PIPELINES_DUMMY_TYPE'),
          Type.Literal('CTA'),
          Type.Literal('CTA_VARIANT'),
          Type.Literal('DATA_PRIVACY_CONSENT'),
          Type.Literal('DATA_SYNC_STATE'),
          Type.Literal('DEAL'),
          Type.Literal('DEAL_CREATE_ATTRIBUTION'),
          Type.Literal('DEAL_REGISTRATION'),
          Type.Literal('DEAL_SPLIT'),
          Type.Literal('DISCOUNT'),
          Type.Literal('DISCOUNT_CODE'),
          Type.Literal('DISCOUNT_TEMPLATE'),
          Type.Literal('EMAIL'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('EXPORT'),
          Type.Literal('EXTERNAL_WEB_URL'),
          Type.Literal('FEE'),
          Type.Literal('FEEDBACK_SUBMISSION'),
          Type.Literal('FEEDBACK_SURVEY'),
          Type.Literal('FILE_MANAGER_FILE'),
          Type.Literal('FILE_MANAGER_FOLDER'),
          Type.Literal('FOLDER'),
          Type.Literal('FORECAST'),
          Type.Literal('FORM'),
          Type.Literal('FORM_SUBMISSION_INBOUNDDB'),
          Type.Literal('GOAL_TARGET'),
          Type.Literal('GOAL_TARGET_GROUP'),
          Type.Literal('GOAL_TEMPLATE'),
          Type.Literal('GSC_PROPERTY'),
          Type.Literal('HUB'),
          Type.Literal('IMPORT'),
          Type.Literal('INVOICE'),
          Type.Literal('KEYWORD'),
          Type.Literal('KNOWLEDGE_ARTICLE'),
          Type.Literal('LANDING_PAGE'),
          Type.Literal('LEAD'),
          Type.Literal('LINE_ITEM'),
          Type.Literal('MARKETING_CALENDAR'),
          Type.Literal('MARKETING_CAMPAIGN_UTM'),
          Type.Literal('MARKETING_EMAIL'),
          Type.Literal('MARKETING_EVENT'),
          Type.Literal('MARKETING_EVENT_ATTENDANCE'),
          Type.Literal('MARKETING_SMS'),
          Type.Literal('MEDIA_BRIDGE'),
          Type.Literal('MEETING_EVENT'),
          Type.Literal('MIC'),
          Type.Literal('NOTE'),
          Type.Literal('OBJECT_LIST'),
          Type.Literal('ORDER'),
          Type.Literal('OWNER'),
          Type.Literal('PARTNER_ACCOUNT'),
          Type.Literal('PARTNER_CLIENT'),
          Type.Literal('PARTNER_CLIENT_REVENUE'),
          Type.Literal('PARTNER_SERVICE'),
          Type.Literal('PAYMENT_LINK'),
          Type.Literal('PAYMENT_SCHEDULE'),
          Type.Literal('PAYMENT_SCHEDULE_INSTALLMENT'),
          Type.Literal('PERMISSIONS_TESTING'),
          Type.Literal('PLAYBOOK'),
          Type.Literal('PLAYBOOK_QUESTION'),
          Type.Literal('PLAYBOOK_SUBMISSION'),
          Type.Literal('PLAYBOOK_SUBMISSION_ANSWER'),
          Type.Literal('PLAYLIST'),
          Type.Literal('PLAYLIST_FOLDER'),
          Type.Literal('PODCAST_EPISODE'),
          Type.Literal('PORTAL'),
          Type.Literal('PORTAL_OBJECT_SYNC_MESSAGE'),
          Type.Literal('POSTAL_MAIL'),
          Type.Literal('PRIVACY_SCANNER_COOKIE'),
          Type.Literal('PRODUCT'),
          Type.Literal('PRODUCT_OR_FOLDER'),
          Type.Literal('PROPERTY_INFO'),
          Type.Literal('PROSPECTING_AGENT_CONTACT_ASSIGNMENT'),
          Type.Literal('PUBLISHING_TASK'),
          Type.Literal('QUARANTINED_SUBMISSION'),
          Type.Literal('QUOTA'),
          Type.Literal('QUOTE'),
          Type.Literal('QUOTE_FIELD'),
          Type.Literal('QUOTE_MODULE'),
          Type.Literal('QUOTE_MODULE_FIELD'),
          Type.Literal('QUOTE_TEMPLATE'),
          Type.Literal('RESTORABLE_CRM_OBJECT'),
          Type.Literal('ROSTER'),
          Type.Literal('ROSTER_MEMBER'),
          Type.Literal('SALES_DOCUMENT'),
          Type.Literal('SALES_TASK'),
          Type.Literal('SALES_WORKLOAD'),
          Type.Literal('SALESFORCE_SYNC_ERROR'),
          Type.Literal('SCHEDULING_PAGE'),
          Type.Literal('SCHEMAS_BACKEND_TEST'),
          Type.Literal('SCORE_CONFIGURATION'),
          Type.Literal('SEQUENCE'),
          Type.Literal('SEQUENCE_ENROLLMENT'),
          Type.Literal('SEQUENCE_STEP'),
          Type.Literal('SEQUENCE_STEP_ENROLLMENT'),
          Type.Literal('SERVICE'),
          Type.Literal('SITE_PAGE'),
          Type.Literal('SNIPPET'),
          Type.Literal('SOCIAL_BROADCAST'),
          Type.Literal('SOCIAL_CHANNEL'),
          Type.Literal('SOCIAL_POST'),
          Type.Literal('SOCIAL_PROFILE'),
          Type.Literal('SOX_PROTECTED_DUMMY_TYPE'),
          Type.Literal('SOX_PROTECTED_TEST_TYPE'),
          Type.Literal('SUBMISSION_TAG'),
          Type.Literal('SUBSCRIPTION'),
          Type.Literal('TASK'),
          Type.Literal('TASK_TEMPLATE'),
          Type.Literal('TAX'),
          Type.Literal('TEMPLATE'),
          Type.Literal('TICKET'),
          Type.Literal('UNKNOWN'),
          Type.Literal('UNSUBSCRIBE'),
          Type.Literal('USER'),
          Type.Literal('VIEW'),
          Type.Literal('VIEW_BLOCK'),
          Type.Literal('WEB_INTERACTIVE'),
        ],
        { description: 'The CRM object type affected by this error.', examples: [null] },
      ),
    ),
    objectTypeId: Type.Optional(
      Type.String({
        description: 'The modern object type identifier for the CRM object affected by this error.',
        examples: [null],
      }),
    ),
    sourceData: ImportRowCoreSchema,
  },
  { ref: 'PublicImportError', examples: [null] },
)

export type PublicImportError = Static<typeof PublicImportErrorSchema>

export const CollectionResponsePublicImportErrorForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicImportErrorSchema, {
      description:
        'An array of public import errors, each represented by a PublicImportError object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicImportErrorForwardPaging', examples: [null] },
)

export type CollectionResponsePublicImportErrorForwardPaging = Static<
  typeof CollectionResponsePublicImportErrorForwardPagingSchema
>

export const ImportTemplateSchema = Type.Object(
  {
    templateId: Type.Integer({
      description:
        'The unique identifier for the specific saved template or previous import being referenced.',
      examples: [null],
    }),
    templateType: Type.Union(
      [Type.Literal('admin_defined'), Type.Literal('previous_import'), Type.Literal('user_file')],
      {
        description:
          'The classification of what type of template this represents, and what is its origin or purpose.',
        examples: [null],
      },
    ),
  },
  { ref: 'ImportTemplate', examples: [null] },
)

export type ImportTemplate = Static<typeof ImportTemplateSchema>

export const PublicObjectListRecordSchema = Type.Object(
  {
    listId: Type.String({
      description: 'The ID of the list containing the imported objects.',
      examples: [null],
    }),
    objectType: Type.String({
      description: 'The type of object contained in the list.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectListRecord', examples: [null] },
)

export type PublicObjectListRecord = Static<typeof PublicObjectListRecordSchema>

export const PublicImportMetadataSchema = Type.Object(
  {
    counters: Type.Record(
      Type.String(),
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [null] }),
      {
        description:
          'Summarized outcomes of each row a developer attempted to import into HubSpot.',
        examples: [null],
      },
    ),
    fileIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'The IDs of files uploaded in the File Manager API.',
      examples: [null],
    }),
    objectLists: Type.Array(PublicObjectListRecordSchema, {
      description: 'The lists containing the imported objects.',
      examples: [null],
    }),
  },
  { ref: 'PublicImportMetadata', examples: [null] },
)

export type PublicImportMetadata = Static<typeof PublicImportMetadataSchema>

export const PublicImportResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for this import.', examples: [null] }),
    importName: Type.Optional(
      Type.String({ description: 'The user-provided name for this import.', examples: [null] }),
    ),
    importRequestJson: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The complete import request configuration as a JSON object.',
          examples: [null],
        },
      ),
    ),
    importSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('API'),
          Type.Literal('CRM_UI'),
          Type.Literal('IMPORT'),
          Type.Literal('MOBILE_ANDROID'),
          Type.Literal('MOBILE_IOS'),
          Type.Literal('SALESFORCE'),
        ],
        { description: 'Indicates where/how the import was initiated.', examples: [null] },
      ),
    ),
    importTemplate: Type.Optional(ImportTemplateSchema),
    mappedObjectTypeIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of object type IDs that are mapped during the import.',
      examples: [null],
    }),
    metadata: PublicImportMetadataSchema,
    optOutImport: Type.Boolean({
      description:
        'Whether or not the import is a list of people disqualified from receiving emails.',
      examples: [null],
    }),
    state: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('DEFERRED'),
        Type.Literal('DONE'),
        Type.Literal('FAILED'),
        Type.Literal('PROCESSING'),
        Type.Literal('REVERTED'),
        Type.Literal('STARTED'),
      ],
      { description: 'The status of the import.', examples: [null] },
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The timestamp when the import record was last updated, formatted as an ISO 8601 instant.',
      examples: [null],
    }),
  },
  { ref: 'PublicImportResponse', examples: [null] },
)

export type PublicImportResponse = Static<typeof PublicImportResponseSchema>

export const CollectionResponsePublicImportResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicImportResponseSchema, {
      description:
        'An array of PublicImportResponse objects, each representing an individual import response.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicImportResponseForwardPaging', examples: [null] },
)

export type CollectionResponsePublicImportResponseForwardPaging = Static<
  typeof CollectionResponsePublicImportResponseForwardPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
