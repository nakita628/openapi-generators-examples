import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppInfoSchema = type({
  id: type('string').describe('The ID of the application'),
  name: type('string').describe('The name of the application'),
})

export type AppInfo = typeof AppInfoSchema.infer

export const AttendanceCountersSchema = type({
  attended: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of attended contact records of a marketing event',
  ),
  cancelled: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of cancelled contact records of a marketing event',
  ),
  noShows: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of no-show contact records of a marketing event',
  ),
  registered: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of registered contact records of a marketing event',
  ),
})

export type AttendanceCounters = typeof AttendanceCountersSchema.infer

export const MaskedSubstringSchema = type({
  end: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the ending position of the masked substring.',
  ),
  label: 'string',
  start: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the starting position of the masked substring.',
  ),
})

export type MaskedSubstring = typeof MaskedSubstringSchema.infer

export const MaskedSubstringsSchema = type({
  substrings: type(MaskedSubstringSchema)
    .array()
    .describe(
      'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
    ),
})

export type MaskedSubstrings = typeof MaskedSubstringsSchema.infer

export const PropertyValueSchema = type({
  dataSensitivity: type("'high' | 'none' | 'standard'").describe('Level of data sensitivity'),
  isEncrypted: type('boolean').describe('Indicates whether the property is encrypted'),
  isLargeValue: type('boolean').describe(
    'Indicates whether the property value is stored as a large value in the storage',
  ),
  maskedSubstrings: MaskedSubstringsSchema,
  name: type('string').describe('Name of custom property'),
  persistenceTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp that indicates when the value being written is persisted in storage'),
  requestId: type('string').describe('The ID of the request'),
  selectedByUser: type('boolean').describe('Indicates whether the property is selected'),
  selectedByUserTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of when the property was selected by the user'),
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
    .describe('Source of the property'),
  sourceId: type('string').describe('ID of the source of the property'),
  sourceLabel: type('string').describe('Label of the source of the property'),
  sourceMetadata: type('string').describe('Source metadata encoded as a base64 string'),
  sourceUpstreamDeployable: type('string').describe(
    'Indicates which upstream service made the property change',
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
      'An array of integers representing IDs associated with the source of the property value.',
    ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the request'),
  unit: type('string').describe('The unit'),
  updatedByUserId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who last updated the property',
  ),
  useTimestampAsPersistenceTimestamp: type('boolean').describe(
    'Indicates if the persistence timestamp is the same as storage version timestamp',
  ),
  value: type('string').describe('Custom property value'),
}).describe(
  'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
)

export type PropertyValue = typeof PropertyValueSchema.infer

export const MarketingEventCreateRequestParamsSchema = type({
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event.'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled.  Defaults to `false`',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed.  Defaults to `false`',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event.'),
  eventName: type('string').describe('The name of the marketing event.'),
  eventOrganizer: type('string').describe('The name of the organizer of the marketing event.'),
  'eventType?': type('string').describe(
    'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
  ),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed.',
  ),
  externalAccountId: type('string').describe(
    'The accountId that is associated with this marketing event in the external event application.',
  ),
  externalEventId: type('string').describe(
    'The id of the marketing event in the external event application.',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event.'),
})

export type MarketingEventCreateRequestParams = typeof MarketingEventCreateRequestParamsSchema.infer

export const BatchInputMarketingEventCreateRequestParamsSchema = type({
  inputs: type(MarketingEventCreateRequestParamsSchema)
    .array()
    .describe(
      'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
    ),
})

export type BatchInputMarketingEventCreateRequestParams =
  typeof BatchInputMarketingEventCreateRequestParamsSchema.infer

export const MarketingEventEmailSubscriberSchema = type({
  contactProperties: type({ '[string]': 'string' }).describe(
    'The key-value set that contains properties of the contact.',
  ),
  email: type('string').describe(
    'The email address of the contact in HubSpot to associate with the event.',
  ),
  interactionDateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp in milliseconds at which the contact subscribed to the event.'),
  properties: type({ '[string]': 'string' }).describe(
    'The key-value set that contains properties of the marketing event.',
  ),
})

export type MarketingEventEmailSubscriber = typeof MarketingEventEmailSubscriberSchema.infer

export const BatchInputMarketingEventEmailSubscriberSchema = type({
  inputs: type(MarketingEventEmailSubscriberSchema)
    .array()
    .describe('List of marketing event details to create or update'),
})

export type BatchInputMarketingEventEmailSubscriber =
  typeof BatchInputMarketingEventEmailSubscriberSchema.infer

export const MarketingEventExternalUniqueIdentifierSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the application that created the marketing event in HubSpot.',
  ),
  externalAccountId: type('string').describe(
    'The accountId that is associated with this marketing event in the external event application.',
  ),
  externalEventId: type('string').describe(
    'The id of the marketing event in the external event application.',
  ),
})

export type MarketingEventExternalUniqueIdentifier =
  typeof MarketingEventExternalUniqueIdentifierSchema.infer

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = type({
  inputs: type(MarketingEventExternalUniqueIdentifierSchema)
    .array()
    .describe(
      'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
    ),
})

export type BatchInputMarketingEventExternalUniqueIdentifier =
  typeof BatchInputMarketingEventExternalUniqueIdentifierSchema.infer

export const MarketingEventPublicObjectIdDeleteRequestSchema = type({
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot'),
})

export type MarketingEventPublicObjectIdDeleteRequest =
  typeof MarketingEventPublicObjectIdDeleteRequestSchema.infer

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = type({
  inputs: type(MarketingEventPublicObjectIdDeleteRequestSchema)
    .array()
    .describe(
      'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
    ),
})

export type BatchInputMarketingEventPublicObjectIdDeleteRequest =
  typeof BatchInputMarketingEventPublicObjectIdDeleteRequestSchema.infer

export const MarketingEventPublicUpdateRequestFullV2Schema = type({
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event'),
  'eventName?': type('string').describe('The name of the marketing event'),
  'eventOrganizer?': type('string').describe('The name of the organizer of the marketing event'),
  'eventType?': type('string').describe('The type of the marketing event'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed',
  ),
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event'),
})

export type MarketingEventPublicUpdateRequestFullV2 =
  typeof MarketingEventPublicUpdateRequestFullV2Schema.infer

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = type({
  inputs: type(MarketingEventPublicUpdateRequestFullV2Schema)
    .array()
    .describe(
      'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
    ),
})

export type BatchInputMarketingEventPublicUpdateRequestFullV2 =
  typeof BatchInputMarketingEventPublicUpdateRequestFullV2Schema.infer

export const MarketingEventSubscriberSchema = type({
  interactionDateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp in milliseconds at which the contact subscribed to the event.'),
  properties: type({ '[string]': 'string' }).describe(
    'The key-value set of the properties of the contact',
  ),
  vid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the contact in HubSpot'),
})

export type MarketingEventSubscriber = typeof MarketingEventSubscriberSchema.infer

export const BatchInputMarketingEventSubscriberSchema = type({
  inputs: type(MarketingEventSubscriberSchema)
    .array()
    .describe('List of HubSpot contacts to subscribe to the marketing event'),
})

export type BatchInputMarketingEventSubscriber =
  typeof BatchInputMarketingEventSubscriberSchema.infer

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

export const StandardErrorSchema = type({
  category: type('string').describe('The category of the error'),
  context: type({ '[string]': 'string[]' }).describe(
    'The object that contains details of the errors',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('The ID of the request'),
  links: type({ '[string]': 'string' }).describe('Results of the request'),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  status: type('string').describe('Status of the response'),
  'subCategory?': type({}).describe('The Sub-category of the error'),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const MarketingEventPublicDefaultResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date and time of the marketing event.'),
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event.'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled.',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed.',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event.'),
  eventName: type('string').describe('The name of the marketing event.'),
  eventOrganizer: type('string').describe('The name of the organizer of the marketing event.'),
  'eventType?': type('string').describe('The type of the marketing event.'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed.',
  ),
  id: type('string').describe('The ID of the marketing event CRM object.'),
  'objectId?': type('string').describe('The ID of the marketing event CRM object.'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The update date and time of the marketing event.'),
})

export type MarketingEventPublicDefaultResponse =
  typeof MarketingEventPublicDefaultResponseSchema.infer

export const BatchResponseMarketingEventPublicDefaultResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each item detailing a specific error.',
    ),
  'links?': type({ '[string]': 'string' }).describe('Result of the request.'),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the request.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request was sent.'),
  results: type(MarketingEventPublicDefaultResponseSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each item representing a response for an individual marketing event.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request started processing.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'Status of the response.',
  ),
})

export type BatchResponseMarketingEventPublicDefaultResponse =
  typeof BatchResponseMarketingEventPublicDefaultResponseSchema.infer

export const CrmPropertyWrapperSchema = type({
  name: type('string').describe('The name of the property in the CRM'),
  value: type('string').describe('The value of the property in the CRM'),
})

export type CrmPropertyWrapper = typeof CrmPropertyWrapperSchema.infer

export const MarketingEventPublicDefaultResponseV2Schema = type({
  'appInfo?': AppInfoSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date and time of the marketing event'),
  customProperties: type(CrmPropertyWrapperSchema)
    .array()
    .describe(
      'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event'),
  eventName: type('string').describe('The name of the marketing event'),
  'eventOrganizer?': type('string').describe('The name of the organizer of the marketing event'),
  'eventType?': type('string').describe('The type of the marketing event'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed',
  ),
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The update date and time of the marketing event'),
})

export type MarketingEventPublicDefaultResponseV2 =
  typeof MarketingEventPublicDefaultResponseV2Schema.infer

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request was processed.'),
  'links?': type({ '[string]': 'string' }).describe('Result object of the request.'),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request was sent.'),
  results: type(MarketingEventPublicDefaultResponseV2Schema)
    .array()
    .describe(
      'An array containing the results of the batch operation, with each item representing a marketing event response.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the request started processing.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the response.',
  ),
})

export type BatchResponseMarketingEventPublicDefaultResponseV2 =
  typeof BatchResponseMarketingEventPublicDefaultResponseV2Schema.infer

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request finished processing'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each represented as a StandardError object.',
    ),
  'links?': type({ '[string]': 'string' }).describe('Result of the request'),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the processing',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request was made'),
  results: type(MarketingEventPublicDefaultResponseV2Schema)
    .array()
    .describe(
      'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request started processing'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the request processing',
  ),
})

export type BatchResponseMarketingEventPublicDefaultResponseV2WithErrors =
  typeof BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema.infer

export const SubscriberEmailResponseSchema = type({
  email: type('string').describe('The email of the contact'),
  vid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The internal ID of the contact'),
})

export type SubscriberEmailResponse = typeof SubscriberEmailResponseSchema.infer

export const BatchResponseSubscriberEmailResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request finished processing'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each providing details about the error.',
    ),
  'links?': type({ '[string]': 'string' }).describe('Result of the request'),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the processing',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request was made'),
  results: type(SubscriberEmailResponseSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each containing details about a subscriber email response.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request started processing'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the request processing',
  ),
})

export type BatchResponseSubscriberEmailResponse =
  typeof BatchResponseSubscriberEmailResponseSchema.infer

export const SubscriberVidResponseSchema = type({
  vid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The internal ID of the contact'),
})

export type SubscriberVidResponse = typeof SubscriberVidResponseSchema.infer

export const BatchResponseSubscriberVidResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request finished processing'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects, each detailing an error encountered during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe('Result of the request'),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the processing',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request was made'),
  results: type(SubscriberVidResponseSchema)
    .array()
    .describe(
      'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp that represents when the request started processing'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the request processing',
  ),
})

export type BatchResponseSubscriberVidResponse =
  typeof BatchResponseSubscriberVidResponseSchema.infer

export const NextPageSchema = type({
  after: type('string').describe('The ID element at the start of the page'),
  'link?': type('string').describe('Link to the next page'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const MarketingEventPublicReadResponseV2Schema = type({
  'appInfo?': AppInfoSchema,
  'attendees?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of attended contact records of a marketing event',
  ),
  'cancellations?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of cancelled contact records of a marketing event',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date and time of the marketing event'),
  customProperties: type(CrmPropertyWrapperSchema)
    .array()
    .describe('An array of custom properties associated with the event.'),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event'),
  eventName: type('string').describe('The name of the marketing event'),
  'eventOrganizer?': type('string').describe('The name of the organizer of the marketing event'),
  'eventStatus?': type('string').describe('The status of the marketing event'),
  'eventStatusV2?': type('string').describe(
    'The version 2 status of the event, represented as a string.',
  ),
  'eventType?': type('string').describe('The type of the marketing event'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed',
  ),
  'externalEventId?': type('string').describe(
    'The ID that is associated with this marketing event in the external event application',
  ),
  'noShows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of no-show contact records of a marketing event',
  ),
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot'),
  'registrants?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of registered contact records of a marketing event',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The update date and time of the marketing event'),
})

export type MarketingEventPublicReadResponseV2 =
  typeof MarketingEventPublicReadResponseV2Schema.infer

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(MarketingEventPublicReadResponseV2Schema)
    .array()
    .describe(
      'An array of marketing event public read responses, each containing details about a specific marketing event.',
    ),
})

export type CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging =
  typeof CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema.infer

export const SearchPublicResponseWrapperSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the source application of the marketing event',
  ),
  externalAccountId: type('string').describe(
    'The account ID associated with this marketing event in the external application',
  ),
  externalEventId: type('string').describe(
    'The ID of the marketing event in the external event application',
  ),
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot'),
})

export type SearchPublicResponseWrapper = typeof SearchPublicResponseWrapperSchema.infer

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = type({
  results: type(SearchPublicResponseWrapperSchema)
    .array()
    .describe(
      'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
    ),
})

export type CollectionResponseSearchPublicResponseWrapperNoPaging =
  typeof CollectionResponseSearchPublicResponseWrapperNoPagingSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
  ),
  'link?': type('string').describe(
    'A string containing the URL link to the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const MarketingEventIdentifiersResponseSchema = type({
  'appInfo?': AppInfoSchema,
  'externalAccountId?': type('string').describe(
    'The accountId that is associated with this marketing event in the external event application',
  ),
  externalEventId: type('string').describe(
    'The ID that is associated with this marketing event in the external event application',
  ),
  marketingEventName: type('string').describe('The name of the marketing event'),
  objectId: type('string').describe('The internal ID of the marketing event in HubSpot CRM'),
})

export type MarketingEventIdentifiersResponse = typeof MarketingEventIdentifiersResponseSchema.infer

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = type({
  'paging?': PagingSchema,
  results: type(MarketingEventIdentifiersResponseSchema)
    .array()
    .describe(
      'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the total number of marketing event identifiers.',
  ),
})

export type CollectionResponseWithTotalMarketingEventIdentifiersResponse =
  typeof CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema.infer

export const ContactAssociationSchema = type({
  contactId: type('string').describe('The internal ID of the contact in HubSpot'),
  email: type('string').describe('The email of the contact in HubSpot'),
  'firstname?': type('string').describe('The first name of the contact in HubSpot'),
  'lastname?': type('string').describe('The last name of the contact in HubSpot'),
})

export type ContactAssociation = typeof ContactAssociationSchema.infer

export const MarketingEventAssociationSchema = type({
  'externalAccountId?': type('string').describe(
    'The account ID that is associated with this marketing event in the external event application',
  ),
  'externalEventId?': type('string').describe(
    'The event ID that is associated with this marketing event in the external event application',
  ),
  marketingEventId: type('string').describe('The internal ID of the marketing event in HubSpot'),
  name: type('string').describe('The name of the marketing event in HubSpot'),
})

export type MarketingEventAssociation = typeof MarketingEventAssociationSchema.infer

export const ParticipationAssociationsSchema = type({
  contact: ContactAssociationSchema,
  marketingEvent: MarketingEventAssociationSchema,
})

export type ParticipationAssociations = typeof ParticipationAssociationsSchema.infer

export const ParticipationPropertiesSchema = type({
  'attendanceDurationSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of seconds the participation lasted'),
  'attendancePercentage?': type('string').describe(
    'Percentage of the participation duration relative to the event duration',
  ),
  attendanceState: type("'ATTENDED' | 'CANCELLED' | 'EMPTY' | 'NO_SHOW' | 'REGISTERED'").describe(
    'The state of the participation',
  ),
  occurredAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of when the participation occurred'),
})

export type ParticipationProperties = typeof ParticipationPropertiesSchema.infer

export const ParticipationBreakdownSchema = type({
  associations: ParticipationAssociationsSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time and date of the target marketing event'),
  id: type('string').describe('The internal ID of the target marketing event'),
  properties: ParticipationPropertiesSchema,
})

export type ParticipationBreakdown = typeof ParticipationBreakdownSchema.infer

export const CollectionResponseWithTotalParticipationBreakdownSchema = type({
  'paging?': PagingSchema,
  results: type(ParticipationBreakdownSchema)
    .array()
    .describe(
      'An array of participation breakdown objects, each detailing a specific participation instance.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the total number of participation breakdowns available.',
  ),
})

export type CollectionResponseWithTotalParticipationBreakdown =
  typeof CollectionResponseWithTotalParticipationBreakdownSchema.infer

export const PublicListSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the creation of the list'),
  'createdById?': type('string').describe('The ID of the user who created the list'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the deletion of the list'),
  'filtersUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last update of the list filters'),
  listId: type('string').describe('An internal ID of the list'),
  listVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A number that represents a version of the list',
  ),
  name: type('string').describe('The name of the list'),
  objectTypeId: type('string').describe('The internal ID of the object type of the list'),
  processingStatus: type('string').describe('Represents the current processing status of the list'),
  processingType: type('string').describe('Processing type of the list'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the result list'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last update of the list'),
  'updatedById?': type('string').describe('The ID of the user who last updated the list'),
})

export type PublicList = typeof PublicListSchema.infer

export const CollectionResponseWithTotalPublicListSchema = type({
  'paging?': PagingSchema,
  results: type(PublicListSchema)
    .array()
    .describe(
      'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of public lists available. It is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicList =
  typeof CollectionResponseWithTotalPublicListSchema.infer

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

export const EventDetailSettingsSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the application the settings are for',
  ),
  eventDetailsUrl: type('string').describe(
    'The url that will be used to fetch marketing event details by id',
  ),
})

export type EventDetailSettings = typeof EventDetailSettingsSchema.infer

export const EventDetailSettingsUrlSchema = type({
  eventDetailsUrl: type('string').describe(
    'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
  ),
})

export type EventDetailSettingsUrl = typeof EventDetailSettingsUrlSchema.infer

export const MarketingEventCompleteRequestParamsSchema = type({
  endDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event in ISO 8601 format'),
  startDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event in ISO 8601 format'),
})

export type MarketingEventCompleteRequestParams =
  typeof MarketingEventCompleteRequestParamsSchema.infer

export const MarketingEventDefaultResponseSchema = type({
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event.'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled.',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed.',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event.'),
  eventName: type('string').describe('The name of the marketing event.'),
  eventOrganizer: type('string').describe('The name of the organizer of the marketing event.'),
  'eventType?': type('string').describe('The type of the marketing event.'),
  'eventUrl?': type('string').describe(
    'The URL in the external event application where the marketing event can be managed.',
  ),
  'objectId?': type('string').describe('The ID of the marketing event CRM object'),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event.'),
})

export type MarketingEventDefaultResponse = typeof MarketingEventDefaultResponseSchema.infer

export const MarketingEventPublicReadResponseSchema = type({
  attendees: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of HubSpot contacts that attended this marketing event.',
  ),
  cancellations: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date and time of the marketing event.'),
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event.'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled.',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed.',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event.'),
  eventName: type('string').describe('The name of the marketing event.'),
  eventOrganizer: type('string').describe('The name of the organizer of the marketing event.'),
  'eventType?': type('string').describe('The type of the marketing event.'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed.',
  ),
  externalEventId: type('string').describe(
    'The id of the marketing event in the external event application.',
  ),
  id: type('string').describe('The ID of the marketing event CRM object.'),
  noShows: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
  ),
  'objectId?': type('string').describe('The ID of the marketing event CRM object.'),
  registrants: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of HubSpot contacts that registered for this marketing event.',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The update date and time of the marketing event.'),
})

export type MarketingEventPublicReadResponse = typeof MarketingEventPublicReadResponseSchema.infer

export const MarketingEventPublicUpdateRequestV2Schema = type({
  customProperties: type(PropertyValueSchema)
    .array()
    .describe('An array of custom properties associated with the event.'),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event'),
  'eventName?': type('string').describe('The name of the marketing event'),
  'eventOrganizer?': type('string').describe('The name of the organizer of the marketing event'),
  'eventType?': type('string').describe('The type of the marketing event'),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event'),
})

export type MarketingEventPublicUpdateRequestV2 =
  typeof MarketingEventPublicUpdateRequestV2Schema.infer

export const MarketingEventUpdateRequestParamsSchema = type({
  customProperties: type(PropertyValueSchema)
    .array()
    .describe(
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    ),
  'endDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the marketing event.'),
  'eventCancelled?': type('boolean').describe(
    'Indicates if the marketing event has been cancelled. Defaults to `false`',
  ),
  'eventCompleted?': type('boolean').describe(
    'Indicates if the marketing event has been completed. Defaults to `false`',
  ),
  'eventDescription?': type('string').describe('The description of the marketing event.'),
  'eventName?': type('string').describe('The name of the marketing event.'),
  'eventOrganizer?': type('string').describe('The name of the organizer of the marketing event.'),
  'eventType?': type('string').describe(
    'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
  ),
  'eventUrl?': type('string').describe(
    'A URL in the external event application where the marketing event can be managed.',
  ),
  'startDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the marketing event.'),
})

export type MarketingEventUpdateRequestParams = typeof MarketingEventUpdateRequestParamsSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getMarketingMarketingEvents202609Handler = defineHandler({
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
  response: {
    '~standard':
      CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema['~standard'],
  },
})

export const getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler =
  defineHandler({
    param: {
      '~standard': type({ externalAccountId: 'string', externalEventId: 'string' })['~standard'],
    },
    response: { '~standard': CollectionResponseWithTotalPublicListSchema['~standard'] },
  })

export const putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        externalAccountId: 'string',
        externalEventId: 'string',
        listId: 'string',
      })['~standard'],
    },
  })

export const deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        externalAccountId: 'string',
        externalEventId: 'string',
        listId: 'string',
      })['~standard'],
    },
  })

export const getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler =
  defineHandler({
    param: { '~standard': type({ marketingEventId: 'string' })['~standard'] },
    response: { '~standard': CollectionResponseWithTotalPublicListSchema['~standard'] },
  })

export const putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: { '~standard': type({ listId: 'string', marketingEventId: 'string' })['~standard'] },
  })

export const deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: { '~standard': type({ listId: 'string', marketingEventId: 'string' })['~standard'] },
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler =
  defineHandler({
    param: {
      '~standard': type({ externalEventId: 'string', subscriberState: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'externalAccountId?': 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventSubscriberSchema['~standard'] },
    response: { '~standard': BatchResponseSubscriberVidResponseSchema['~standard'] },
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler =
  defineHandler({
    param: {
      '~standard': type({ externalEventId: 'string', subscriberState: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'externalAccountId?': 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventEmailSubscriberSchema['~standard'] },
    response: { '~standard': BatchResponseSubscriberEmailResponseSchema['~standard'] },
  })

export const postMarketingMarketingEvents202609BatchArchiveHandler = defineHandler({
  json: { '~standard': BatchInputMarketingEventPublicObjectIdDeleteRequestSchema['~standard'] },
})

export const postMarketingMarketingEvents202609BatchUpdateHandler = defineHandler({
  json: { '~standard': BatchInputMarketingEventPublicUpdateRequestFullV2Schema['~standard'] },
  response: {
    '~standard': type(BatchResponseMarketingEventPublicDefaultResponseV2Schema).or(
      BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
    )['~standard'],
  },
})

export const postMarketingMarketingEvents202609EventsHandler = defineHandler({
  json: { '~standard': MarketingEventCreateRequestParamsSchema['~standard'] },
  response: { '~standard': MarketingEventDefaultResponseSchema['~standard'] },
})

export const postMarketingMarketingEvents202609EventsDeleteHandler = defineHandler({
  json: { '~standard': BatchInputMarketingEventExternalUniqueIdentifierSchema['~standard'] },
})

export const getMarketingMarketingEvents202609EventsSearchHandler = defineHandler({
  query: { '~standard': type({ q: 'string' })['~standard'] },
  response: {
    '~standard': CollectionResponseSearchPublicResponseWrapperNoPagingSchema['~standard'],
  },
})

export const postMarketingMarketingEvents202609EventsUpsertHandler = defineHandler({
  json: { '~standard': BatchInputMarketingEventCreateRequestParamsSchema['~standard'] },
  response: { '~standard': BatchResponseMarketingEventPublicDefaultResponseSchema['~standard'] },
})

export const getMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
  response: { '~standard': MarketingEventPublicReadResponseSchema['~standard'] },
})

export const putMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  json: { '~standard': MarketingEventCreateRequestParamsSchema['~standard'] },
  response: { '~standard': MarketingEventPublicDefaultResponseSchema['~standard'] },
})

export const deleteMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
})

export const patchMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
  json: { '~standard': MarketingEventUpdateRequestParamsSchema['~standard'] },
  response: { '~standard': MarketingEventPublicDefaultResponseSchema['~standard'] },
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
  response: { '~standard': MarketingEventDefaultResponseSchema['~standard'] },
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler = defineHandler(
  {
    param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
    query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
    json: { '~standard': MarketingEventCompleteRequestParamsSchema['~standard'] },
    response: { '~standard': MarketingEventDefaultResponseSchema['~standard'] },
  },
)

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler =
  defineHandler({
    param: {
      '~standard': type({ externalEventId: 'string', subscriberState: 'string' })['~standard'],
    },
    query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventEmailSubscriberSchema['~standard'] },
  })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler =
  defineHandler({
    param: {
      '~standard': type({ externalEventId: 'string', subscriberState: 'string' })['~standard'],
    },
    query: { '~standard': type({ externalAccountId: 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventSubscriberSchema['~standard'] },
  })

export const getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler =
  defineHandler({
    param: { '~standard': type({ contactIdentifier: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?': 'string',
      })['~standard'],
    },
    response: { '~standard': CollectionResponseWithTotalParticipationBreakdownSchema['~standard'] },
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler =
  defineHandler({
    param: {
      '~standard': type({ externalAccountId: 'string', externalEventId: 'string' })['~standard'],
    },
    response: { '~standard': AttendanceCountersSchema['~standard'] },
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler =
  defineHandler({
    param: {
      '~standard': type({ externalAccountId: 'string', externalEventId: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'after?': 'string',
        'contactIdentifier?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?': 'string',
      })['~standard'],
    },
    response: { '~standard': CollectionResponseWithTotalParticipationBreakdownSchema['~standard'] },
  })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        marketingEventId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    response: { '~standard': AttendanceCountersSchema['~standard'] },
  },
)

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler =
  defineHandler({
    param: {
      '~standard': type({
        marketingEventId: type('string')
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
        'contactIdentifier?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?': 'string',
      })['~standard'],
    },
    response: { '~standard': CollectionResponseWithTotalParticipationBreakdownSchema['~standard'] },
  })

export const getMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EventDetailSettingsSchema['~standard'] },
})

export const postMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': EventDetailSettingsUrlSchema['~standard'] },
  response: { '~standard': EventDetailSettingsSchema['~standard'] },
})

export const getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler = defineHandler({
  param: { '~standard': type({ externalEventId: 'string' })['~standard'] },
  response: {
    '~standard': CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema['~standard'],
  },
})

export const getMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string' })['~standard'] },
  response: { '~standard': MarketingEventPublicReadResponseV2Schema['~standard'] },
})

export const deleteMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string' })['~standard'] },
})

export const patchMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string' })['~standard'] },
  json: { '~standard': MarketingEventPublicUpdateRequestV2Schema['~standard'] },
  response: { '~standard': MarketingEventPublicDefaultResponseV2Schema['~standard'] },
})

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler =
  defineHandler({
    param: { '~standard': type({ objectId: 'string', subscriberState: 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventSubscriberSchema['~standard'] },
    response: { '~standard': BatchResponseSubscriberVidResponseSchema['~standard'] },
  })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler =
  defineHandler({
    param: { '~standard': type({ objectId: 'string', subscriberState: 'string' })['~standard'] },
    json: { '~standard': BatchInputMarketingEventEmailSubscriberSchema['~standard'] },
    response: { '~standard': BatchResponseSubscriberEmailResponseSchema['~standard'] },
  })
