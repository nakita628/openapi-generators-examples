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

export const AppInfoSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the application', examples: [null] }),
    name: Type.String({ description: 'The name of the application', examples: [null] }),
  },
  { ref: 'AppInfo', examples: [null] },
)

export type AppInfo = Static<typeof AppInfoSchema>

export const AttendanceCountersSchema = Type.Object(
  {
    attended: Type.Integer({
      description: 'Number of attended contact records of a marketing event',
      examples: [null],
    }),
    cancelled: Type.Integer({
      description: 'Number of cancelled contact records of a marketing event',
      examples: [null],
    }),
    noShows: Type.Integer({
      description: 'Number of no-show contact records of a marketing event',
      examples: [null],
    }),
    registered: Type.Integer({
      description: 'Number of registered contact records of a marketing event',
      examples: [null],
    }),
  },
  { ref: 'AttendanceCounters', examples: [null] },
)

export type AttendanceCounters = Static<typeof AttendanceCountersSchema>

export const MaskedSubstringSchema = Type.Object(
  {
    end: Type.Integer({
      description: 'An integer indicating the ending position of the masked substring.',
      examples: [null],
    }),
    label: Type.String({ examples: [null] }),
    start: Type.Integer({
      description: 'An integer indicating the starting position of the masked substring.',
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
        'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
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
      { description: 'Level of data sensitivity', examples: [null] },
    ),
    isEncrypted: Type.Boolean({
      description: 'Indicates whether the property is encrypted',
      examples: [null],
    }),
    isLargeValue: Type.Boolean({
      description: 'Indicates whether the property value is stored as a large value in the storage',
      examples: [null],
    }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: Type.String({ description: 'Name of custom property', examples: [null] }),
    persistenceTimestamp: Type.Integer({
      description:
        'The timestamp that indicates when the value being written is persisted in storage',
      examples: [null],
    }),
    requestId: Type.String({ description: 'The ID of the request', examples: [null] }),
    selectedByUser: Type.Boolean({
      description: 'Indicates whether the property is selected',
      examples: [null],
    }),
    selectedByUserTimestamp: Type.Integer({
      description: 'Timestamp of when the property was selected by the user',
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
      { description: 'Source of the property', examples: [null] },
    ),
    sourceId: Type.String({ description: 'ID of the source of the property', examples: [null] }),
    sourceLabel: Type.String({
      description: 'Label of the source of the property',
      examples: [null],
    }),
    sourceMetadata: Type.String({
      description: 'Source metadata encoded as a base64 string',
      examples: [null],
    }),
    sourceUpstreamDeployable: Type.String({
      description: 'Indicates which upstream service made the property change',
      examples: [null],
    }),
    sourceVid: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing IDs associated with the source of the property value.',
      examples: [null],
    }),
    timestamp: Type.Integer({ description: 'Timestamp of the request', examples: [null] }),
    unit: Type.String({ description: 'The unit', examples: [null] }),
    updatedByUserId: Type.Integer({
      description: 'The ID of the user who last updated the property',
      examples: [null],
    }),
    useTimestampAsPersistenceTimestamp: Type.Boolean({
      description:
        'Indicates if the persistence timestamp is the same as storage version timestamp',
      examples: [null],
    }),
    value: Type.String({ description: 'Custom property value', examples: [null] }),
  },
  {
    ref: 'PropertyValue',
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
    examples: [null],
  },
)

export type PropertyValue = Static<typeof PropertyValueSchema>

export const MarketingEventCreateRequestParamsSchema = Type.Object(
  {
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event.',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled.  Defaults to `false`',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed.  Defaults to `false`',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event.', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: Type.String({
      description: 'The name of the organizer of the marketing event.',
      examples: [null],
    }),
    eventType: Type.Optional(
      Type.String({
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        examples: [null],
      }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      }),
    ),
    externalAccountId: Type.String({
      description:
        'The accountId that is associated with this marketing event in the external event application.',
      examples: [null],
    }),
    externalEventId: Type.String({
      description: 'The id of the marketing event in the external event application.',
      examples: [null],
    }),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event.',
        examples: [null],
      }),
    ),
  },
  { ref: 'MarketingEventCreateRequestParams', examples: [null] },
)

export type MarketingEventCreateRequestParams = Static<
  typeof MarketingEventCreateRequestParamsSchema
>

export const BatchInputMarketingEventCreateRequestParamsSchema = Type.Object(
  {
    inputs: Type.Array(MarketingEventCreateRequestParamsSchema, {
      description:
        'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventCreateRequestParams', examples: [null] },
)

export type BatchInputMarketingEventCreateRequestParams = Static<
  typeof BatchInputMarketingEventCreateRequestParamsSchema
>

export const MarketingEventEmailSubscriberSchema = Type.Object(
  {
    contactProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'The key-value set that contains properties of the contact.',
      examples: [null],
    }),
    email: Type.String({
      description: 'The email address of the contact in HubSpot to associate with the event.',
      examples: [null],
    }),
    interactionDateTime: Type.Integer({
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
      examples: [null],
    }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'The key-value set that contains properties of the marketing event.',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventEmailSubscriber', examples: [null] },
)

export type MarketingEventEmailSubscriber = Static<typeof MarketingEventEmailSubscriberSchema>

export const BatchInputMarketingEventEmailSubscriberSchema = Type.Object(
  {
    inputs: Type.Array(MarketingEventEmailSubscriberSchema, {
      description: 'List of marketing event details to create or update',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventEmailSubscriber', examples: [null] },
)

export type BatchInputMarketingEventEmailSubscriber = Static<
  typeof BatchInputMarketingEventEmailSubscriberSchema
>

export const MarketingEventExternalUniqueIdentifierSchema = Type.Object(
  {
    appId: Type.Integer({
      description: 'The id of the application that created the marketing event in HubSpot.',
      examples: [null],
    }),
    externalAccountId: Type.String({
      description:
        'The accountId that is associated with this marketing event in the external event application.',
      examples: [null],
    }),
    externalEventId: Type.String({
      description: 'The id of the marketing event in the external event application.',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventExternalUniqueIdentifier', examples: [null] },
)

export type MarketingEventExternalUniqueIdentifier = Static<
  typeof MarketingEventExternalUniqueIdentifierSchema
>

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = Type.Object(
  {
    inputs: Type.Array(MarketingEventExternalUniqueIdentifierSchema, {
      description:
        'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventExternalUniqueIdentifier', examples: [null] },
)

export type BatchInputMarketingEventExternalUniqueIdentifier = Static<
  typeof BatchInputMarketingEventExternalUniqueIdentifierSchema
>

export const MarketingEventPublicObjectIdDeleteRequestSchema = Type.Object(
  {
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventPublicObjectIdDeleteRequest', examples: [null] },
)

export type MarketingEventPublicObjectIdDeleteRequest = Static<
  typeof MarketingEventPublicObjectIdDeleteRequestSchema
>

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = Type.Object(
  {
    inputs: Type.Array(MarketingEventPublicObjectIdDeleteRequestSchema, {
      description:
        'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventPublicObjectIdDeleteRequest', examples: [null] },
)

export type BatchInputMarketingEventPublicObjectIdDeleteRequest = Static<
  typeof BatchInputMarketingEventPublicObjectIdDeleteRequestSchema
>

export const MarketingEventPublicUpdateRequestFullV2Schema = Type.Object(
  {
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event', examples: [null] }),
    ),
    eventName: Type.Optional(
      Type.String({ description: 'The name of the marketing event', examples: [null] }),
    ),
    eventOrganizer: Type.Optional(
      Type.String({
        description: 'The name of the organizer of the marketing event',
        examples: [null],
      }),
    ),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      }),
    ),
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event',
        examples: [null],
      }),
    ),
  },
  { ref: 'MarketingEventPublicUpdateRequestFullV2', examples: [null] },
)

export type MarketingEventPublicUpdateRequestFullV2 = Static<
  typeof MarketingEventPublicUpdateRequestFullV2Schema
>

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = Type.Object(
  {
    inputs: Type.Array(MarketingEventPublicUpdateRequestFullV2Schema, {
      description:
        'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventPublicUpdateRequestFullV2', examples: [null] },
)

export type BatchInputMarketingEventPublicUpdateRequestFullV2 = Static<
  typeof BatchInputMarketingEventPublicUpdateRequestFullV2Schema
>

export const MarketingEventSubscriberSchema = Type.Object(
  {
    interactionDateTime: Type.Integer({
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
      examples: [null],
    }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'The key-value set of the properties of the contact',
      examples: [null],
    }),
    vid: Type.Integer({ description: 'The ID of the contact in HubSpot', examples: [null] }),
  },
  { ref: 'MarketingEventSubscriber', examples: [null] },
)

export type MarketingEventSubscriber = Static<typeof MarketingEventSubscriberSchema>

export const BatchInputMarketingEventSubscriberSchema = Type.Object(
  {
    inputs: Type.Array(MarketingEventSubscriberSchema, {
      description: 'List of HubSpot contacts to subscribe to the marketing event',
      examples: [null],
    }),
  },
  { ref: 'BatchInputMarketingEventSubscriber', examples: [null] },
)

export type BatchInputMarketingEventSubscriber = Static<
  typeof BatchInputMarketingEventSubscriberSchema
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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The category of the error', examples: [null] }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      { description: 'The object that contains details of the errors', examples: [null] },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(Type.String({ description: 'The ID of the request', examples: [null] })),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Results of the request',
      examples: [null],
    }),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    status: Type.String({ description: 'Status of the response', examples: [null] }),
    subCategory: Type.Optional(
      Type.Object({}, { description: 'The Sub-category of the error', examples: [null] }),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const MarketingEventPublicDefaultResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation date and time of the marketing event.',
      examples: [null],
    }),
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event.',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event.', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: Type.String({
      description: 'The name of the organizer of the marketing event.',
      examples: [null],
    }),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event.', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    objectId: Type.Optional(
      Type.String({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The update date and time of the marketing event.',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventPublicDefaultResponse', examples: [null] },
)

export type MarketingEventPublicDefaultResponse = Static<
  typeof MarketingEventPublicDefaultResponseSchema
>

export const BatchResponseMarketingEventPublicDefaultResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the request was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Result of the request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the request.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the request was sent.',
        examples: [null],
      }),
    ),
    results: Type.Array(MarketingEventPublicDefaultResponseSchema, {
      description:
        'An array of results from the batch operation, each item representing a response for an individual marketing event.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the request started processing.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'Status of the response.', examples: [null] },
    ),
  },
  { ref: 'BatchResponseMarketingEventPublicDefaultResponse', examples: [null] },
)

export type BatchResponseMarketingEventPublicDefaultResponse = Static<
  typeof BatchResponseMarketingEventPublicDefaultResponseSchema
>

export const CrmPropertyWrapperSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the property in the CRM', examples: [null] }),
    value: Type.String({ description: 'The value of the property in the CRM', examples: [null] }),
  },
  { ref: 'CrmPropertyWrapper', examples: [null] },
)

export type CrmPropertyWrapper = Static<typeof CrmPropertyWrapperSchema>

export const MarketingEventPublicDefaultResponseV2Schema = Type.Object(
  {
    appInfo: Type.Optional(AppInfoSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation date and time of the marketing event',
      examples: [null],
    }),
    customProperties: Type.Array(CrmPropertyWrapperSchema, {
      description:
        'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event', examples: [null] }),
    eventOrganizer: Type.Optional(
      Type.String({
        description: 'The name of the organizer of the marketing event',
        examples: [null],
      }),
    ),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      }),
    ),
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The update date and time of the marketing event',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventPublicDefaultResponseV2', examples: [null] },
)

export type MarketingEventPublicDefaultResponseV2 = Static<
  typeof MarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the request was processed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Result object of the request.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the request was sent.',
        examples: [null],
      }),
    ),
    results: Type.Array(MarketingEventPublicDefaultResponseV2Schema, {
      description:
        'An array containing the results of the batch operation, with each item representing a marketing event response.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the request started processing.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'The status of the response.', examples: [null] },
    ),
  },
  { ref: 'BatchResponseMarketingEventPublicDefaultResponseV2', examples: [null] },
)

export type BatchResponseMarketingEventPublicDefaultResponseV2 = Static<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request finished processing',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Result of the request',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      }),
    ),
    results: Type.Array(MarketingEventPublicDefaultResponseV2Schema, {
      description:
        'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request started processing',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'The status of the request processing', examples: [null] },
    ),
  },
  { ref: 'BatchResponseMarketingEventPublicDefaultResponseV2WithErrors', examples: [null] },
)

export type BatchResponseMarketingEventPublicDefaultResponseV2WithErrors = Static<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema
>

export const SubscriberEmailResponseSchema = Type.Object(
  {
    email: Type.String({ description: 'The email of the contact', examples: [null] }),
    vid: Type.Integer({ description: 'The internal ID of the contact', examples: [null] }),
  },
  { ref: 'SubscriberEmailResponse', examples: [null] },
)

export type SubscriberEmailResponse = Static<typeof SubscriberEmailResponseSchema>

export const BatchResponseSubscriberEmailResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request finished processing',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each providing details about the error.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Result of the request',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      }),
    ),
    results: Type.Array(SubscriberEmailResponseSchema, {
      description:
        'An array of results from the batch operation, each containing details about a subscriber email response.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request started processing',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'The status of the request processing', examples: [null] },
    ),
  },
  { ref: 'BatchResponseSubscriberEmailResponse', examples: [null] },
)

export type BatchResponseSubscriberEmailResponse = Static<
  typeof BatchResponseSubscriberEmailResponseSchema
>

export const SubscriberVidResponseSchema = Type.Object(
  { vid: Type.Integer({ description: 'The internal ID of the contact', examples: [null] }) },
  { ref: 'SubscriberVidResponse', examples: [null] },
)

export type SubscriberVidResponse = Static<typeof SubscriberVidResponseSchema>

export const BatchResponseSubscriberVidResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request finished processing',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects, each detailing an error encountered during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Result of the request',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      }),
    ),
    results: Type.Array(SubscriberVidResponseSchema, {
      description:
        'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp that represents when the request started processing',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'The status of the request processing', examples: [null] },
    ),
  },
  { ref: 'BatchResponseSubscriberVidResponse', examples: [null] },
)

export type BatchResponseSubscriberVidResponse = Static<
  typeof BatchResponseSubscriberVidResponseSchema
>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'The ID element at the start of the page',
      examples: [null],
    }),
    link: Type.Optional(Type.String({ description: 'Link to the next page', examples: [null] })),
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

export const MarketingEventPublicReadResponseV2Schema = Type.Object(
  {
    appInfo: Type.Optional(AppInfoSchema),
    attendees: Type.Optional(
      Type.Integer({
        description: 'Number of attended contact records of a marketing event',
        examples: [null],
      }),
    ),
    cancellations: Type.Optional(
      Type.Integer({
        description: 'Number of cancelled contact records of a marketing event',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation date and time of the marketing event',
      examples: [null],
    }),
    customProperties: Type.Array(CrmPropertyWrapperSchema, {
      description: 'An array of custom properties associated with the event.',
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event', examples: [null] }),
    eventOrganizer: Type.Optional(
      Type.String({
        description: 'The name of the organizer of the marketing event',
        examples: [null],
      }),
    ),
    eventStatus: Type.Optional(
      Type.String({ description: 'The status of the marketing event', examples: [null] }),
    ),
    eventStatusV2: Type.Optional(
      Type.String({
        description: 'The version 2 status of the event, represented as a string.',
        examples: [null],
      }),
    ),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      }),
    ),
    externalEventId: Type.Optional(
      Type.String({
        description:
          'The ID that is associated with this marketing event in the external event application',
        examples: [null],
      }),
    ),
    noShows: Type.Optional(
      Type.Integer({
        description: 'Number of no-show contact records of a marketing event',
        examples: [null],
      }),
    ),
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
    registrants: Type.Optional(
      Type.Integer({
        description: 'Number of registered contact records of a marketing event',
        examples: [null],
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The update date and time of the marketing event',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventPublicReadResponseV2', examples: [null] },
)

export type MarketingEventPublicReadResponseV2 = Static<
  typeof MarketingEventPublicReadResponseV2Schema
>

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(MarketingEventPublicReadResponseV2Schema, {
      description:
        'An array of marketing event public read responses, each containing details about a specific marketing event.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging', examples: [null] },
)

export type CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging = Static<
  typeof CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema
>

export const SearchPublicResponseWrapperSchema = Type.Object(
  {
    appId: Type.Integer({
      description: 'The ID of the source application of the marketing event',
      examples: [null],
    }),
    externalAccountId: Type.String({
      description:
        'The account ID associated with this marketing event in the external application',
      examples: [null],
    }),
    externalEventId: Type.String({
      description: 'The ID of the marketing event in the external event application',
      examples: [null],
    }),
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
  },
  { ref: 'SearchPublicResponseWrapper', examples: [null] },
)

export type SearchPublicResponseWrapper = Static<typeof SearchPublicResponseWrapperSchema>

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = Type.Object(
  {
    results: Type.Array(SearchPublicResponseWrapperSchema, {
      description:
        'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseSearchPublicResponseWrapperNoPaging', examples: [null] },
)

export type CollectionResponseSearchPublicResponseWrapperNoPaging = Static<
  typeof CollectionResponseSearchPublicResponseWrapperNoPagingSchema
>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string containing the URL link to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const MarketingEventIdentifiersResponseSchema = Type.Object(
  {
    appInfo: Type.Optional(AppInfoSchema),
    externalAccountId: Type.Optional(
      Type.String({
        description:
          'The accountId that is associated with this marketing event in the external event application',
        examples: [null],
      }),
    ),
    externalEventId: Type.String({
      description:
        'The ID that is associated with this marketing event in the external event application',
      examples: [null],
    }),
    marketingEventName: Type.String({
      description: 'The name of the marketing event',
      examples: [null],
    }),
    objectId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot CRM',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventIdentifiersResponse', examples: [null] },
)

export type MarketingEventIdentifiersResponse = Static<
  typeof MarketingEventIdentifiersResponseSchema
>

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(MarketingEventIdentifiersResponseSchema, {
      description:
        'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'An integer representing the total number of marketing event identifiers.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalMarketingEventIdentifiersResponse', examples: [null] },
)

export type CollectionResponseWithTotalMarketingEventIdentifiersResponse = Static<
  typeof CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema
>

export const ContactAssociationSchema = Type.Object(
  {
    contactId: Type.String({
      description: 'The internal ID of the contact in HubSpot',
      examples: [null],
    }),
    email: Type.String({ description: 'The email of the contact in HubSpot', examples: [null] }),
    firstname: Type.Optional(
      Type.String({ description: 'The first name of the contact in HubSpot', examples: [null] }),
    ),
    lastname: Type.Optional(
      Type.String({ description: 'The last name of the contact in HubSpot', examples: [null] }),
    ),
  },
  { ref: 'ContactAssociation', examples: [null] },
)

export type ContactAssociation = Static<typeof ContactAssociationSchema>

export const MarketingEventAssociationSchema = Type.Object(
  {
    externalAccountId: Type.Optional(
      Type.String({
        description:
          'The account ID that is associated with this marketing event in the external event application',
        examples: [null],
      }),
    ),
    externalEventId: Type.Optional(
      Type.String({
        description:
          'The event ID that is associated with this marketing event in the external event application',
        examples: [null],
      }),
    ),
    marketingEventId: Type.String({
      description: 'The internal ID of the marketing event in HubSpot',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the marketing event in HubSpot',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventAssociation', examples: [null] },
)

export type MarketingEventAssociation = Static<typeof MarketingEventAssociationSchema>

export const ParticipationAssociationsSchema = Type.Object(
  { contact: ContactAssociationSchema, marketingEvent: MarketingEventAssociationSchema },
  { ref: 'ParticipationAssociations', examples: [null] },
)

export type ParticipationAssociations = Static<typeof ParticipationAssociationsSchema>

export const ParticipationPropertiesSchema = Type.Object(
  {
    attendanceDurationSeconds: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the participation lasted',
        examples: [null],
      }),
    ),
    attendancePercentage: Type.Optional(
      Type.String({
        description: 'Percentage of the participation duration relative to the event duration',
        examples: [null],
      }),
    ),
    attendanceState: Type.Union(
      [
        Type.Literal('ATTENDED'),
        Type.Literal('CANCELLED'),
        Type.Literal('EMPTY'),
        Type.Literal('NO_SHOW'),
        Type.Literal('REGISTERED'),
      ],
      { description: 'The state of the participation', examples: [null] },
    ),
    occurredAt: Type.Integer({
      description: 'Timestamp of when the participation occurred',
      examples: [null],
    }),
  },
  { ref: 'ParticipationProperties', examples: [null] },
)

export type ParticipationProperties = Static<typeof ParticipationPropertiesSchema>

export const ParticipationBreakdownSchema = Type.Object(
  {
    associations: ParticipationAssociationsSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation time and date of the target marketing event',
      examples: [null],
    }),
    id: Type.String({
      description: 'The internal ID of the target marketing event',
      examples: [null],
    }),
    properties: ParticipationPropertiesSchema,
  },
  { ref: 'ParticipationBreakdown', examples: [null] },
)

export type ParticipationBreakdown = Static<typeof ParticipationBreakdownSchema>

export const CollectionResponseWithTotalParticipationBreakdownSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(ParticipationBreakdownSchema, {
      description:
        'An array of participation breakdown objects, each detailing a specific participation instance.',
      examples: [null],
    }),
    total: Type.Integer({
      description:
        'An integer representing the total number of participation breakdowns available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalParticipationBreakdown', examples: [null] },
)

export type CollectionResponseWithTotalParticipationBreakdown = Static<
  typeof CollectionResponseWithTotalParticipationBreakdownSchema
>

export const PublicListSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the creation of the list',
        examples: [null],
      }),
    ),
    createdById: Type.Optional(
      Type.String({ description: 'The ID of the user who created the list', examples: [null] }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the deletion of the list',
        examples: [null],
      }),
    ),
    filtersUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last update of the list filters',
        examples: [null],
      }),
    ),
    listId: Type.String({ description: 'An internal ID of the list', examples: [null] }),
    listVersion: Type.Integer({
      description: 'A number that represents a version of the list',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the list', examples: [null] }),
    objectTypeId: Type.String({
      description: 'The internal ID of the object type of the list',
      examples: [null],
    }),
    processingStatus: Type.String({
      description: 'Represents the current processing status of the list',
      examples: [null],
    }),
    processingType: Type.String({ description: 'Processing type of the list', examples: [null] }),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the result list', examples: [null] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last update of the list',
        examples: [null],
      }),
    ),
    updatedById: Type.Optional(
      Type.String({
        description: 'The ID of the user who last updated the list',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicList', examples: [null] },
)

export type PublicList = Static<typeof PublicListSchema>

export const CollectionResponseWithTotalPublicListSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicListSchema, {
      description:
        'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of public lists available. It is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicList', examples: [null] },
)

export type CollectionResponseWithTotalPublicList = Static<
  typeof CollectionResponseWithTotalPublicListSchema
>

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

export const EventDetailSettingsSchema = Type.Object(
  {
    appId: Type.Integer({
      description: 'The id of the application the settings are for',
      examples: [null],
    }),
    eventDetailsUrl: Type.String({
      description: 'The url that will be used to fetch marketing event details by id',
      examples: [null],
    }),
  },
  { ref: 'EventDetailSettings', examples: [null] },
)

export type EventDetailSettings = Static<typeof EventDetailSettingsSchema>

export const EventDetailSettingsUrlSchema = Type.Object(
  {
    eventDetailsUrl: Type.String({
      description:
        'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
      examples: [null],
    }),
  },
  { ref: 'EventDetailSettingsUrl', examples: [null] },
)

export type EventDetailSettingsUrl = Static<typeof EventDetailSettingsUrlSchema>

export const MarketingEventCompleteRequestParamsSchema = Type.Object(
  {
    endDateTime: Type.String({
      format: 'date-time',
      description: 'The end date and time of the marketing event in ISO 8601 format',
      examples: [null],
    }),
    startDateTime: Type.String({
      format: 'date-time',
      description: 'The start date and time of the marketing event in ISO 8601 format',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventCompleteRequestParams', examples: [null] },
)

export type MarketingEventCompleteRequestParams = Static<
  typeof MarketingEventCompleteRequestParamsSchema
>

export const MarketingEventDefaultResponseSchema = Type.Object(
  {
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event.',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event.', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: Type.String({
      description: 'The name of the organizer of the marketing event.',
      examples: [null],
    }),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event.', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'The URL in the external event application where the marketing event can be managed.',
        examples: [null],
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The ID of the marketing event CRM object', examples: [null] }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event.',
        examples: [null],
      }),
    ),
  },
  { ref: 'MarketingEventDefaultResponse', examples: [null] },
)

export type MarketingEventDefaultResponse = Static<typeof MarketingEventDefaultResponseSchema>

export const MarketingEventPublicReadResponseSchema = Type.Object(
  {
    attendees: Type.Integer({
      description: 'The number of HubSpot contacts that attended this marketing event.',
      examples: [null],
    }),
    cancellations: Type.Integer({
      description:
        'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation date and time of the marketing event.',
      examples: [null],
    }),
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event.',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event.', examples: [null] }),
    ),
    eventName: Type.String({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: Type.String({
      description: 'The name of the organizer of the marketing event.',
      examples: [null],
    }),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event.', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      }),
    ),
    externalEventId: Type.String({
      description: 'The id of the marketing event in the external event application.',
      examples: [null],
    }),
    id: Type.String({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    noShows: Type.Integer({
      description:
        'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
      examples: [null],
    }),
    objectId: Type.Optional(
      Type.String({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    ),
    registrants: Type.Integer({
      description: 'The number of HubSpot contacts that registered for this marketing event.',
      examples: [null],
    }),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The update date and time of the marketing event.',
      examples: [null],
    }),
  },
  { ref: 'MarketingEventPublicReadResponse', examples: [null] },
)

export type MarketingEventPublicReadResponse = Static<typeof MarketingEventPublicReadResponseSchema>

export const MarketingEventPublicUpdateRequestV2Schema = Type.Object(
  {
    customProperties: Type.Array(PropertyValueSchema, {
      description: 'An array of custom properties associated with the event.',
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event', examples: [null] }),
    ),
    eventName: Type.Optional(
      Type.String({ description: 'The name of the marketing event', examples: [null] }),
    ),
    eventOrganizer: Type.Optional(
      Type.String({
        description: 'The name of the organizer of the marketing event',
        examples: [null],
      }),
    ),
    eventType: Type.Optional(
      Type.String({ description: 'The type of the marketing event', examples: [null] }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event',
        examples: [null],
      }),
    ),
  },
  { ref: 'MarketingEventPublicUpdateRequestV2', examples: [null] },
)

export type MarketingEventPublicUpdateRequestV2 = Static<
  typeof MarketingEventPublicUpdateRequestV2Schema
>

export const MarketingEventUpdateRequestParamsSchema = Type.Object(
  {
    customProperties: Type.Array(PropertyValueSchema, {
      description:
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      examples: [null],
    }),
    endDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date and time of the marketing event.',
        examples: [null],
      }),
    ),
    eventCancelled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been cancelled. Defaults to `false`',
        examples: [null],
      }),
    ),
    eventCompleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the marketing event has been completed. Defaults to `false`',
        examples: [null],
      }),
    ),
    eventDescription: Type.Optional(
      Type.String({ description: 'The description of the marketing event.', examples: [null] }),
    ),
    eventName: Type.Optional(
      Type.String({ description: 'The name of the marketing event.', examples: [null] }),
    ),
    eventOrganizer: Type.Optional(
      Type.String({
        description: 'The name of the organizer of the marketing event.',
        examples: [null],
      }),
    ),
    eventType: Type.Optional(
      Type.String({
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        examples: [null],
      }),
    ),
    eventUrl: Type.Optional(
      Type.String({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      }),
    ),
    startDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date and time of the marketing event.',
        examples: [null],
      }),
    ),
  },
  { ref: 'MarketingEventUpdateRequestParams', examples: [null] },
)

export type MarketingEventUpdateRequestParams = Static<
  typeof MarketingEventUpdateRequestParamsSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.marketing_events.read': '', 'crm.objects.marketing_events.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.marketing_events.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.marketing_events.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
