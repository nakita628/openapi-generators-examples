import { t } from 'elysia'

export const AppInfoSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The ID of the application' }),
    name: t.String({ example: null, description: 'The name of the application' }),
  },
  { example: null },
)

export const AttendanceCountersSchema = t.Object(
  {
    attended: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Number of attended contact records of a marketing event',
    }),
    cancelled: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Number of cancelled contact records of a marketing event',
    }),
    noShows: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Number of no-show contact records of a marketing event',
    }),
    registered: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Number of registered contact records of a marketing event',
    }),
  },
  { example: null },
)

export const MaskedSubstringSchema = t.Object(
  {
    end: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the ending position of the masked substring.',
    }),
    label: t.String({ example: null }),
    start: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the starting position of the masked substring.',
    }),
  },
  { example: null },
)

export const MaskedSubstringsSchema = t.Object(
  {
    substrings: t.Array(MaskedSubstringSchema, {
      example: null,
      description:
        'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
    }),
  },
  { example: null },
)

export const PropertyValueSchema = t.Object(
  {
    dataSensitivity: t.UnionEnum(['high', 'none', 'standard'], {
      example: null,
      description: 'Level of data sensitivity',
      default: undefined,
    }),
    isEncrypted: t.Boolean({
      example: null,
      description: 'Indicates whether the property is encrypted',
    }),
    isLargeValue: t.Boolean({
      example: null,
      description: 'Indicates whether the property value is stored as a large value in the storage',
    }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: t.String({ example: null, description: 'Name of custom property' }),
    persistenceTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The timestamp that indicates when the value being written is persisted in storage',
    }),
    requestId: t.String({ example: null, description: 'The ID of the request' }),
    selectedByUser: t.Boolean({
      example: null,
      description: 'Indicates whether the property is selected',
    }),
    selectedByUserTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp of when the property was selected by the user',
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
      { example: null, description: 'Source of the property', default: undefined },
    ),
    sourceId: t.String({ example: null, description: 'ID of the source of the property' }),
    sourceLabel: t.String({ example: null, description: 'Label of the source of the property' }),
    sourceMetadata: t.String({
      example: null,
      description: 'Source metadata encoded as a base64 string',
    }),
    sourceUpstreamDeployable: t.String({
      example: null,
      description: 'Indicates which upstream service made the property change',
    }),
    sourceVid: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing IDs associated with the source of the property value.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp of the request',
    }),
    unit: t.String({ example: null, description: 'The unit' }),
    updatedByUserId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the user who last updated the property',
    }),
    useTimestampAsPersistenceTimestamp: t.Boolean({
      example: null,
      description:
        'Indicates if the persistence timestamp is the same as storage version timestamp',
    }),
    value: t.String({ example: null, description: 'Custom property value' }),
  },
  {
    example: null,
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  },
)

export const MarketingEventCreateRequestParamsSchema = t.Object(
  {
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event.' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled.  Defaults to `false`',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed.  Defaults to `false`',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event.' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event.' }),
    eventOrganizer: t.String({
      example: null,
      description: 'The name of the organizer of the marketing event.',
    }),
    eventType: t.Optional(
      t.String({
        example: null,
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
      }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed.',
      }),
    ),
    externalAccountId: t.String({
      example: null,
      description:
        'The accountId that is associated with this marketing event in the external event application.',
    }),
    externalEventId: t.String({
      example: null,
      description: 'The id of the marketing event in the external event application.',
    }),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event.' }),
    ),
  },
  { example: null },
)

export const BatchInputMarketingEventCreateRequestParamsSchema = t.Object(
  {
    inputs: t.Array(MarketingEventCreateRequestParamsSchema, {
      example: null,
      description:
        'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
    }),
  },
  { example: null },
)

export const MarketingEventEmailSubscriberSchema = t.Object(
  {
    contactProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'The key-value set that contains properties of the contact.',
    }),
    email: t.String({
      example: null,
      description: 'The email address of the contact in HubSpot to associate with the event.',
    }),
    interactionDateTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'The key-value set that contains properties of the marketing event.',
    }),
  },
  { example: null },
)

export const BatchInputMarketingEventEmailSubscriberSchema = t.Object(
  {
    inputs: t.Array(MarketingEventEmailSubscriberSchema, {
      example: null,
      description: 'List of marketing event details to create or update',
    }),
  },
  { example: null },
)

export const MarketingEventExternalUniqueIdentifierSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The id of the application that created the marketing event in HubSpot.',
    }),
    externalAccountId: t.String({
      example: null,
      description:
        'The accountId that is associated with this marketing event in the external event application.',
    }),
    externalEventId: t.String({
      example: null,
      description: 'The id of the marketing event in the external event application.',
    }),
  },
  { example: null },
)

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = t.Object(
  {
    inputs: t.Array(MarketingEventExternalUniqueIdentifierSchema, {
      example: null,
      description:
        'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
    }),
  },
  { example: null },
)

export const MarketingEventPublicObjectIdDeleteRequestSchema = t.Object(
  {
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
  },
  { example: null },
)

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = t.Object(
  {
    inputs: t.Array(MarketingEventPublicObjectIdDeleteRequestSchema, {
      example: null,
      description:
        'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
    }),
  },
  { example: null },
)

export const MarketingEventPublicUpdateRequestFullV2Schema = t.Object(
  {
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event' }),
    ),
    eventName: t.Optional(
      t.String({ example: null, description: 'The name of the marketing event' }),
    ),
    eventOrganizer: t.Optional(
      t.String({ example: null, description: 'The name of the organizer of the marketing event' }),
    ),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed',
      }),
    ),
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event' }),
    ),
  },
  { example: null },
)

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = t.Object(
  {
    inputs: t.Array(MarketingEventPublicUpdateRequestFullV2Schema, {
      example: null,
      description:
        'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
    }),
  },
  { example: null },
)

export const MarketingEventSubscriberSchema = t.Object(
  {
    interactionDateTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'The key-value set of the properties of the contact',
    }),
    vid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The ID of the contact in HubSpot',
    }),
  },
  { example: null },
)

export const BatchInputMarketingEventSubscriberSchema = t.Object(
  {
    inputs: t.Array(MarketingEventSubscriberSchema, {
      example: null,
      description: 'List of HubSpot contacts to subscribe to the marketing event',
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

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The category of the error' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'The object that contains details of the errors',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(t.String({ example: null, description: 'The ID of the request' })),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Results of the request',
    }),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    status: t.String({ example: null, description: 'Status of the response' }),
    subCategory: t.Optional(
      t.Object({}, { example: null, description: 'The Sub-category of the error' }),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const MarketingEventPublicDefaultResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The creation date and time of the marketing event.',
    }),
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event.' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled.',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed.',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event.' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event.' }),
    eventOrganizer: t.String({
      example: null,
      description: 'The name of the organizer of the marketing event.',
    }),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event.' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed.',
      }),
    ),
    id: t.String({ example: null, description: 'The ID of the marketing event CRM object.' }),
    objectId: t.Optional(
      t.String({ example: null, description: 'The ID of the marketing event CRM object.' }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event.' }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The update date and time of the marketing event.',
    }),
  },
  { example: null },
)

export const BatchResponseMarketingEventPublicDefaultResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'Timestamp of when the request was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Result of the request.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the request.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of when the request was sent.' }),
    ),
    results: t.Array(MarketingEventPublicDefaultResponseSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each item representing a response for an individual marketing event.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'Timestamp of when the request started processing.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'Status of the response.',
      default: undefined,
    }),
  },
  { example: null },
)

export const CrmPropertyWrapperSchema = t.Object(
  {
    name: t.String({ example: null, description: 'The name of the property in the CRM' }),
    value: t.String({ example: null, description: 'The value of the property in the CRM' }),
  },
  { example: null },
)

export const MarketingEventPublicDefaultResponseV2Schema = t.Object(
  {
    appInfo: t.Optional(AppInfoSchema),
    createdAt: t.Date({
      example: null,
      description: 'The creation date and time of the marketing event',
    }),
    customProperties: t.Array(CrmPropertyWrapperSchema, {
      example: null,
      description:
        'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event' }),
    eventOrganizer: t.Optional(
      t.String({ example: null, description: 'The name of the organizer of the marketing event' }),
    ),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed',
      }),
    ),
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event' }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The update date and time of the marketing event',
    }),
  },
  { example: null },
)

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'Timestamp of when the request was processed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Result object of the request.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of when the request was sent.' }),
    ),
    results: t.Array(MarketingEventPublicDefaultResponseV2Schema, {
      example: null,
      description:
        'An array containing the results of the batch operation, with each item representing a marketing event response.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'Timestamp of when the request started processing.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the response.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request finished processing',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Result of the request',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the processing',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp that represents when the request was made' }),
    ),
    results: t.Array(MarketingEventPublicDefaultResponseV2Schema, {
      example: null,
      description:
        'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request started processing',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the request processing',
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriberEmailResponseSchema = t.Object(
  {
    email: t.String({ example: null, description: 'The email of the contact' }),
    vid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The internal ID of the contact',
    }),
  },
  { example: null },
)

export const BatchResponseSubscriberEmailResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request finished processing',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each providing details about the error.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Result of the request',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the processing',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp that represents when the request was made' }),
    ),
    results: t.Array(SubscriberEmailResponseSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each containing details about a subscriber email response.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request started processing',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the request processing',
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriberVidResponseSchema = t.Object(
  {
    vid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The internal ID of the contact',
    }),
  },
  { example: null },
)

export const BatchResponseSubscriberVidResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request finished processing',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects, each detailing an error encountered during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Result of the request',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the processing',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp that represents when the request was made' }),
    ),
    results: t.Array(SubscriberVidResponseSchema, {
      example: null,
      description:
        'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'Timestamp that represents when the request started processing',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the request processing',
      default: undefined,
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({ example: null, description: 'The ID element at the start of the page' }),
    link: t.Optional(t.String({ example: null, description: 'Link to the next page' })),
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

export const MarketingEventPublicReadResponseV2Schema = t.Object(
  {
    appInfo: t.Optional(AppInfoSchema),
    attendees: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Number of attended contact records of a marketing event',
      }),
    ),
    cancellations: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Number of cancelled contact records of a marketing event',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The creation date and time of the marketing event',
    }),
    customProperties: t.Array(CrmPropertyWrapperSchema, {
      example: null,
      description: 'An array of custom properties associated with the event.',
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event' }),
    eventOrganizer: t.Optional(
      t.String({ example: null, description: 'The name of the organizer of the marketing event' }),
    ),
    eventStatus: t.Optional(
      t.String({ example: null, description: 'The status of the marketing event' }),
    ),
    eventStatusV2: t.Optional(
      t.String({
        example: null,
        description: 'The version 2 status of the event, represented as a string.',
      }),
    ),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed',
      }),
    ),
    externalEventId: t.Optional(
      t.String({
        example: null,
        description:
          'The ID that is associated with this marketing event in the external event application',
      }),
    ),
    noShows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Number of no-show contact records of a marketing event',
      }),
    ),
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
    registrants: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Number of registered contact records of a marketing event',
      }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event' }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The update date and time of the marketing event',
    }),
  },
  { example: null },
)

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(MarketingEventPublicReadResponseV2Schema, {
      example: null,
      description:
        'An array of marketing event public read responses, each containing details about a specific marketing event.',
    }),
  },
  { example: null },
)

export const SearchPublicResponseWrapperSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the source application of the marketing event',
    }),
    externalAccountId: t.String({
      example: null,
      description:
        'The account ID associated with this marketing event in the external application',
    }),
    externalEventId: t.String({
      example: null,
      description: 'The ID of the marketing event in the external event application',
    }),
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
  },
  { example: null },
)

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = t.Object(
  {
    results: t.Array(SearchPublicResponseWrapperSchema, {
      example: null,
      description:
        'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
    }),
  },
  { example: null },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const MarketingEventIdentifiersResponseSchema = t.Object(
  {
    appInfo: t.Optional(AppInfoSchema),
    externalAccountId: t.Optional(
      t.String({
        example: null,
        description:
          'The accountId that is associated with this marketing event in the external event application',
      }),
    ),
    externalEventId: t.String({
      example: null,
      description:
        'The ID that is associated with this marketing event in the external event application',
    }),
    marketingEventName: t.String({ example: null, description: 'The name of the marketing event' }),
    objectId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot CRM',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(MarketingEventIdentifiersResponseSchema, {
      example: null,
      description:
        'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the total number of marketing event identifiers.',
    }),
  },
  { example: null },
)

export const ContactAssociationSchema = t.Object(
  {
    contactId: t.String({
      example: null,
      description: 'The internal ID of the contact in HubSpot',
    }),
    email: t.String({ example: null, description: 'The email of the contact in HubSpot' }),
    firstname: t.Optional(
      t.String({ example: null, description: 'The first name of the contact in HubSpot' }),
    ),
    lastname: t.Optional(
      t.String({ example: null, description: 'The last name of the contact in HubSpot' }),
    ),
  },
  { example: null },
)

export const MarketingEventAssociationSchema = t.Object(
  {
    externalAccountId: t.Optional(
      t.String({
        example: null,
        description:
          'The account ID that is associated with this marketing event in the external event application',
      }),
    ),
    externalEventId: t.Optional(
      t.String({
        example: null,
        description:
          'The event ID that is associated with this marketing event in the external event application',
      }),
    ),
    marketingEventId: t.String({
      example: null,
      description: 'The internal ID of the marketing event in HubSpot',
    }),
    name: t.String({ example: null, description: 'The name of the marketing event in HubSpot' }),
  },
  { example: null },
)

export const ParticipationAssociationsSchema = t.Object(
  { contact: ContactAssociationSchema, marketingEvent: MarketingEventAssociationSchema },
  { example: null },
)

export const ParticipationPropertiesSchema = t.Object(
  {
    attendanceDurationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of seconds the participation lasted',
      }),
    ),
    attendancePercentage: t.Optional(
      t.String({
        example: null,
        description: 'Percentage of the participation duration relative to the event duration',
      }),
    ),
    attendanceState: t.UnionEnum(['ATTENDED', 'CANCELLED', 'EMPTY', 'NO_SHOW', 'REGISTERED'], {
      example: null,
      description: 'The state of the participation',
      default: undefined,
    }),
    occurredAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp of when the participation occurred',
    }),
  },
  { example: null },
)

export const ParticipationBreakdownSchema = t.Object(
  {
    associations: ParticipationAssociationsSchema,
    createdAt: t.Date({
      example: null,
      description: 'The creation time and date of the target marketing event',
    }),
    id: t.String({ example: null, description: 'The internal ID of the target marketing event' }),
    properties: ParticipationPropertiesSchema,
  },
  { example: null },
)

export const CollectionResponseWithTotalParticipationBreakdownSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(ParticipationBreakdownSchema, {
      example: null,
      description:
        'An array of participation breakdown objects, each detailing a specific participation instance.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the total number of participation breakdowns available.',
    }),
  },
  { example: null },
)

export const PublicListSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of the creation of the list' }),
    ),
    createdById: t.Optional(
      t.String({ example: null, description: 'The ID of the user who created the list' }),
    ),
    deletedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of the deletion of the list' }),
    ),
    filtersUpdatedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of the last update of the list filters' }),
    ),
    listId: t.String({ example: null, description: 'An internal ID of the list' }),
    listVersion: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'A number that represents a version of the list',
    }),
    name: t.String({ example: null, description: 'The name of the list' }),
    objectTypeId: t.String({
      example: null,
      description: 'The internal ID of the object type of the list',
    }),
    processingStatus: t.String({
      example: null,
      description: 'Represents the current processing status of the list',
    }),
    processingType: t.String({ example: null, description: 'Processing type of the list' }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The size of the result list',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'Timestamp of the last update of the list' }),
    ),
    updatedById: t.Optional(
      t.String({ example: null, description: 'The ID of the user who last updated the list' }),
    ),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicListSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicListSchema, {
      example: null,
      description:
        'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of public lists available. It is an integer value.',
    }),
  },
  { example: null },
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

export const EventDetailSettingsSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The id of the application the settings are for',
    }),
    eventDetailsUrl: t.String({
      example: null,
      description: 'The url that will be used to fetch marketing event details by id',
    }),
  },
  { example: null },
)

export const EventDetailSettingsUrlSchema = t.Object(
  {
    eventDetailsUrl: t.String({
      example: null,
      description:
        'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
    }),
  },
  { example: null },
)

export const MarketingEventCompleteRequestParamsSchema = t.Object(
  {
    endDateTime: t.Date({
      example: null,
      description: 'The end date and time of the marketing event in ISO 8601 format',
    }),
    startDateTime: t.Date({
      example: null,
      description: 'The start date and time of the marketing event in ISO 8601 format',
    }),
  },
  { example: null },
)

export const MarketingEventDefaultResponseSchema = t.Object(
  {
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event.' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled.',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed.',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event.' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event.' }),
    eventOrganizer: t.String({
      example: null,
      description: 'The name of the organizer of the marketing event.',
    }),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event.' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'The URL in the external event application where the marketing event can be managed.',
      }),
    ),
    objectId: t.Optional(
      t.String({ example: null, description: 'The ID of the marketing event CRM object' }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event.' }),
    ),
  },
  { example: null },
)

export const MarketingEventPublicReadResponseSchema = t.Object(
  {
    attendees: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of HubSpot contacts that attended this marketing event.',
    }),
    cancellations: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The creation date and time of the marketing event.',
    }),
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event.' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled.',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed.',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event.' }),
    ),
    eventName: t.String({ example: null, description: 'The name of the marketing event.' }),
    eventOrganizer: t.String({
      example: null,
      description: 'The name of the organizer of the marketing event.',
    }),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event.' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed.',
      }),
    ),
    externalEventId: t.String({
      example: null,
      description: 'The id of the marketing event in the external event application.',
    }),
    id: t.String({ example: null, description: 'The ID of the marketing event CRM object.' }),
    noShows: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
    }),
    objectId: t.Optional(
      t.String({ example: null, description: 'The ID of the marketing event CRM object.' }),
    ),
    registrants: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of HubSpot contacts that registered for this marketing event.',
    }),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event.' }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The update date and time of the marketing event.',
    }),
  },
  { example: null },
)

export const MarketingEventPublicUpdateRequestV2Schema = t.Object(
  {
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description: 'An array of custom properties associated with the event.',
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event' }),
    ),
    eventName: t.Optional(
      t.String({ example: null, description: 'The name of the marketing event' }),
    ),
    eventOrganizer: t.Optional(
      t.String({ example: null, description: 'The name of the organizer of the marketing event' }),
    ),
    eventType: t.Optional(
      t.String({ example: null, description: 'The type of the marketing event' }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed',
      }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event' }),
    ),
  },
  { example: null },
)

export const MarketingEventUpdateRequestParamsSchema = t.Object(
  {
    customProperties: t.Array(PropertyValueSchema, {
      example: null,
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    }),
    endDateTime: t.Optional(
      t.Date({ example: null, description: 'The end date and time of the marketing event.' }),
    ),
    eventCancelled: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been cancelled. Defaults to `false`',
      }),
    ),
    eventCompleted: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the marketing event has been completed. Defaults to `false`',
      }),
    ),
    eventDescription: t.Optional(
      t.String({ example: null, description: 'The description of the marketing event.' }),
    ),
    eventName: t.Optional(
      t.String({ example: null, description: 'The name of the marketing event.' }),
    ),
    eventOrganizer: t.Optional(
      t.String({ example: null, description: 'The name of the organizer of the marketing event.' }),
    ),
    eventType: t.Optional(
      t.String({
        example: null,
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
      }),
    ),
    eventUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A URL in the external event application where the marketing event can be managed.',
      }),
    ),
    startDateTime: t.Optional(
      t.Date({ example: null, description: 'The start date and time of the marketing event.' }),
    ),
  },
  { example: null },
)
