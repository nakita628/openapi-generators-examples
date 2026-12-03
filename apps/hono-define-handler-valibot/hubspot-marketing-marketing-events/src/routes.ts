import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the application'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the application'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AppInfo = v.InferOutput<typeof AppInfoSchema>

export const AttendanceCountersSchema = v.pipe(
  v.object({
    attended: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of attended contact records of a marketing event'),
      v.metadata({ examples: [null] }),
    ),
    cancelled: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of cancelled contact records of a marketing event'),
      v.metadata({ examples: [null] }),
    ),
    noShows: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of no-show contact records of a marketing event'),
      v.metadata({ examples: [null] }),
    ),
    registered: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of registered contact records of a marketing event'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AttendanceCounters = v.InferOutput<typeof AttendanceCountersSchema>

export const MaskedSubstringSchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the ending position of the masked substring.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: [null] })),
    start: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the starting position of the masked substring.'),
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
        'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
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
      v.description('Level of data sensitivity'),
      v.metadata({ examples: [null] }),
    ),
    isEncrypted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the property is encrypted'),
      v.metadata({ examples: [null] }),
    ),
    isLargeValue: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the property value is stored as a large value in the storage',
      ),
      v.metadata({ examples: [null] }),
    ),
    maskedSubstrings: MaskedSubstringsSchema,
    name: v.pipe(
      v.string(),
      v.description('Name of custom property'),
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
      v.description(
        'The timestamp that indicates when the value being written is persisted in storage',
      ),
      v.metadata({ examples: [null] }),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('The ID of the request'),
      v.metadata({ examples: [null] }),
    ),
    selectedByUser: v.pipe(
      v.boolean(),
      v.description('Indicates whether the property is selected'),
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
      v.description('Timestamp of when the property was selected by the user'),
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
      v.description('Source of the property'),
      v.metadata({ examples: [null] }),
    ),
    sourceId: v.pipe(
      v.string(),
      v.description('ID of the source of the property'),
      v.metadata({ examples: [null] }),
    ),
    sourceLabel: v.pipe(
      v.string(),
      v.description('Label of the source of the property'),
      v.metadata({ examples: [null] }),
    ),
    sourceMetadata: v.pipe(
      v.string(),
      v.description('Source metadata encoded as a base64 string'),
      v.metadata({ examples: [null] }),
    ),
    sourceUpstreamDeployable: v.pipe(
      v.string(),
      v.description('Indicates which upstream service made the property change'),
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
        'An array of integers representing IDs associated with the source of the property value.',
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
      v.description('Timestamp of the request'),
      v.metadata({ examples: [null] }),
    ),
    unit: v.pipe(v.string(), v.description('The unit'), v.metadata({ examples: [null] })),
    updatedByUserId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the user who last updated the property'),
      v.metadata({ examples: [null] }),
    ),
    useTimestampAsPersistenceTimestamp: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the persistence timestamp is the same as storage version timestamp',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('Custom property value'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  ),
  v.metadata({ examples: [null] }),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const MarketingEventCreateRequestParamsSchema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled.  Defaults to `false`'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed.  Defaults to `false`'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.pipe(
      v.string(),
      v.description('The name of the organizer of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalAccountId: v.pipe(
      v.string(),
      v.description(
        'The accountId that is associated with this marketing event in the external event application.',
      ),
      v.metadata({ examples: [null] }),
    ),
    externalEventId: v.pipe(
      v.string(),
      v.description('The id of the marketing event in the external event application.'),
      v.metadata({ examples: [null] }),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventCreateRequestParams = v.InferOutput<
  typeof MarketingEventCreateRequestParamsSchema
>

export const BatchInputMarketingEventCreateRequestParamsSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventCreateRequestParamsSchema),
      v.description(
        'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventCreateRequestParams = v.InferOutput<
  typeof BatchInputMarketingEventCreateRequestParamsSchema
>

export const MarketingEventEmailSubscriberSchema = v.pipe(
  v.object({
    contactProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('The key-value set that contains properties of the contact.'),
      v.metadata({ examples: [null] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The email address of the contact in HubSpot to associate with the event.'),
      v.metadata({ examples: [null] }),
    ),
    interactionDateTime: v.pipe(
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
      v.description('Timestamp in milliseconds at which the contact subscribed to the event.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('The key-value set that contains properties of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventEmailSubscriber = v.InferOutput<
  typeof MarketingEventEmailSubscriberSchema
>

export const BatchInputMarketingEventEmailSubscriberSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventEmailSubscriberSchema),
      v.description('List of marketing event details to create or update'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventEmailSubscriber = v.InferOutput<
  typeof BatchInputMarketingEventEmailSubscriberSchema
>

export const MarketingEventExternalUniqueIdentifierSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the application that created the marketing event in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    externalAccountId: v.pipe(
      v.string(),
      v.description(
        'The accountId that is associated with this marketing event in the external event application.',
      ),
      v.metadata({ examples: [null] }),
    ),
    externalEventId: v.pipe(
      v.string(),
      v.description('The id of the marketing event in the external event application.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventExternalUniqueIdentifier = v.InferOutput<
  typeof MarketingEventExternalUniqueIdentifierSchema
>

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventExternalUniqueIdentifierSchema),
      v.description(
        'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventExternalUniqueIdentifier = v.InferOutput<
  typeof BatchInputMarketingEventExternalUniqueIdentifierSchema
>

export const MarketingEventPublicObjectIdDeleteRequestSchema = v.pipe(
  v.object({
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicObjectIdDeleteRequest = v.InferOutput<
  typeof MarketingEventPublicObjectIdDeleteRequestSchema
>

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventPublicObjectIdDeleteRequestSchema),
      v.description(
        'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventPublicObjectIdDeleteRequest = v.InferOutput<
  typeof BatchInputMarketingEventPublicObjectIdDeleteRequestSchema
>

export const MarketingEventPublicUpdateRequestFullV2Schema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventOrganizer: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the organizer of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicUpdateRequestFullV2 = v.InferOutput<
  typeof MarketingEventPublicUpdateRequestFullV2Schema
>

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventPublicUpdateRequestFullV2Schema),
      v.description(
        'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventPublicUpdateRequestFullV2 = v.InferOutput<
  typeof BatchInputMarketingEventPublicUpdateRequestFullV2Schema
>

export const MarketingEventSubscriberSchema = v.pipe(
  v.object({
    interactionDateTime: v.pipe(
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
      v.description('Timestamp in milliseconds at which the contact subscribed to the event.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('The key-value set of the properties of the contact'),
      v.metadata({ examples: [null] }),
    ),
    vid: v.pipe(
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
      v.description('The ID of the contact in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventSubscriber = v.InferOutput<typeof MarketingEventSubscriberSchema>

export const BatchInputMarketingEventSubscriberSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(MarketingEventSubscriberSchema),
      v.description('List of HubSpot contacts to subscribe to the marketing event'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputMarketingEventSubscriber = v.InferOutput<
  typeof BatchInputMarketingEventSubscriberSchema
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

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The category of the error'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The object that contains details of the errors'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects providing further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The ID of the request'), v.metadata({ examples: [null] })),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Results of the request'),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('The Sub-category of the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const MarketingEventPublicDefaultResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date and time of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.pipe(
      v.string(),
      v.description('The name of the organizer of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the marketing event CRM object.'),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the marketing event CRM object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The update date and time of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicDefaultResponse = v.InferOutput<
  typeof MarketingEventPublicDefaultResponseSchema
>

export const BatchResponseMarketingEventPublicDefaultResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the request was completed.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Result of the request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the request.'),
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
        v.description('Timestamp of when the request was sent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(MarketingEventPublicDefaultResponseSchema),
      v.description(
        'An array of results from the batch operation, each item representing a response for an individual marketing event.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the request started processing.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('Status of the response.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseMarketingEventPublicDefaultResponse = v.InferOutput<
  typeof BatchResponseMarketingEventPublicDefaultResponseSchema
>

export const CrmPropertyWrapperSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the property in the CRM'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the property in the CRM'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmPropertyWrapper = v.InferOutput<typeof CrmPropertyWrapperSchema>

export const MarketingEventPublicDefaultResponseV2Schema = v.pipe(
  v.object({
    appInfo: v.optional(AppInfoSchema),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date and time of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    customProperties: v.pipe(
      v.array(CrmPropertyWrapperSchema),
      v.description(
        'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the organizer of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The update date and time of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicDefaultResponseV2 = v.InferOutput<
  typeof MarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the request was processed.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Result object of the request.'),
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
        v.description('Timestamp of when the request was sent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(MarketingEventPublicDefaultResponseV2Schema),
      v.description(
        'An array containing the results of the batch operation, with each item representing a marketing event response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the request started processing.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('The status of the response.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseMarketingEventPublicDefaultResponseV2 = v.InferOutput<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request finished processing'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Result of the request'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the processing'),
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
        v.description('Timestamp that represents when the request was made'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(MarketingEventPublicDefaultResponseV2Schema),
      v.description(
        'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request started processing'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('The status of the request processing'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseMarketingEventPublicDefaultResponseV2WithErrors = v.InferOutput<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema
>

export const SubscriberEmailResponseSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('The email of the contact'),
      v.metadata({ examples: [null] }),
    ),
    vid: v.pipe(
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
      v.description('The internal ID of the contact'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriberEmailResponse = v.InferOutput<typeof SubscriberEmailResponseSchema>

export const BatchResponseSubscriberEmailResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request finished processing'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each providing details about the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Result of the request'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the processing'),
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
        v.description('Timestamp that represents when the request was made'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SubscriberEmailResponseSchema),
      v.description(
        'An array of results from the batch operation, each containing details about a subscriber email response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request started processing'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('The status of the request processing'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSubscriberEmailResponse = v.InferOutput<
  typeof BatchResponseSubscriberEmailResponseSchema
>

export const SubscriberVidResponseSchema = v.pipe(
  v.object({
    vid: v.pipe(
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
      v.description('The internal ID of the contact'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriberVidResponse = v.InferOutput<typeof SubscriberVidResponseSchema>

export const BatchResponseSubscriberVidResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request finished processing'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects, each detailing an error encountered during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Result of the request'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the processing'),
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
        v.description('Timestamp that represents when the request was made'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SubscriberVidResponseSchema),
      v.description(
        'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp that represents when the request started processing'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description('The status of the request processing'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSubscriberVidResponse = v.InferOutput<
  typeof BatchResponseSubscriberVidResponseSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('The ID element at the start of the page'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(v.string(), v.description('Link to the next page'), v.metadata({ examples: [null] })),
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

export const MarketingEventPublicReadResponseV2Schema = v.pipe(
  v.object({
    appInfo: v.optional(AppInfoSchema),
    attendees: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of attended contact records of a marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    cancellations: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of cancelled contact records of a marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date and time of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    customProperties: v.pipe(
      v.array(CrmPropertyWrapperSchema),
      v.description('An array of custom properties associated with the event.'),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the organizer of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventStatus: v.optional(
      v.pipe(
        v.string(),
        v.description('The status of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventStatusV2: v.optional(
      v.pipe(
        v.string(),
        v.description('The version 2 status of the event, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalEventId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID that is associated with this marketing event in the external event application',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    noShows: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of no-show contact records of a marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    registrants: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of registered contact records of a marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The update date and time of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicReadResponseV2 = v.InferOutput<
  typeof MarketingEventPublicReadResponseV2Schema
>

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(MarketingEventPublicReadResponseV2Schema),
      v.description(
        'An array of marketing event public read responses, each containing details about a specific marketing event.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging = v.InferOutput<
  typeof CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema
>

export const SearchPublicResponseWrapperSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the source application of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    externalAccountId: v.pipe(
      v.string(),
      v.description(
        'The account ID associated with this marketing event in the external application',
      ),
      v.metadata({ examples: [null] }),
    ),
    externalEventId: v.pipe(
      v.string(),
      v.description('The ID of the marketing event in the external event application'),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SearchPublicResponseWrapper = v.InferOutput<typeof SearchPublicResponseWrapperSchema>

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(SearchPublicResponseWrapperSchema),
      v.description(
        'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSearchPublicResponseWrapperNoPaging = v.InferOutput<
  typeof CollectionResponseSearchPublicResponseWrapperNoPagingSchema
>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description(
        'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the URL link to the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const MarketingEventIdentifiersResponseSchema = v.pipe(
  v.object({
    appInfo: v.optional(AppInfoSchema),
    externalAccountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The accountId that is associated with this marketing event in the external event application',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalEventId: v.pipe(
      v.string(),
      v.description(
        'The ID that is associated with this marketing event in the external event application',
      ),
      v.metadata({ examples: [null] }),
    ),
    marketingEventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event'),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot CRM'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventIdentifiersResponse = v.InferOutput<
  typeof MarketingEventIdentifiersResponseSchema
>

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(MarketingEventIdentifiersResponseSchema),
      v.description(
        'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the total number of marketing event identifiers.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalMarketingEventIdentifiersResponse = v.InferOutput<
  typeof CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema
>

export const ContactAssociationSchema = v.pipe(
  v.object({
    contactId: v.pipe(
      v.string(),
      v.description('The internal ID of the contact in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The email of the contact in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    firstname: v.optional(
      v.pipe(
        v.string(),
        v.description('The first name of the contact in HubSpot'),
        v.metadata({ examples: [null] }),
      ),
    ),
    lastname: v.optional(
      v.pipe(
        v.string(),
        v.description('The last name of the contact in HubSpot'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactAssociation = v.InferOutput<typeof ContactAssociationSchema>

export const MarketingEventAssociationSchema = v.pipe(
  v.object({
    externalAccountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The account ID that is associated with this marketing event in the external event application',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalEventId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The event ID that is associated with this marketing event in the external event application',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    marketingEventId: v.pipe(
      v.string(),
      v.description('The internal ID of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the marketing event in HubSpot'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventAssociation = v.InferOutput<typeof MarketingEventAssociationSchema>

export const ParticipationAssociationsSchema = v.pipe(
  v.object({ contact: ContactAssociationSchema, marketingEvent: MarketingEventAssociationSchema }),
  v.metadata({ examples: [null] }),
)

export type ParticipationAssociations = v.InferOutput<typeof ParticipationAssociationsSchema>

export const ParticipationPropertiesSchema = v.pipe(
  v.object({
    attendanceDurationSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of seconds the participation lasted'),
        v.metadata({ examples: [null] }),
      ),
    ),
    attendancePercentage: v.optional(
      v.pipe(
        v.string(),
        v.description('Percentage of the participation duration relative to the event duration'),
        v.metadata({ examples: [null] }),
      ),
    ),
    attendanceState: v.pipe(
      v.picklist(['ATTENDED', 'CANCELLED', 'EMPTY', 'NO_SHOW', 'REGISTERED']),
      v.description('The state of the participation'),
      v.metadata({ examples: [null] }),
    ),
    occurredAt: v.pipe(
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
      v.description('Timestamp of when the participation occurred'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ParticipationProperties = v.InferOutput<typeof ParticipationPropertiesSchema>

export const ParticipationBreakdownSchema = v.pipe(
  v.object({
    associations: ParticipationAssociationsSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time and date of the target marketing event'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The internal ID of the target marketing event'),
      v.metadata({ examples: [null] }),
    ),
    properties: ParticipationPropertiesSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type ParticipationBreakdown = v.InferOutput<typeof ParticipationBreakdownSchema>

export const CollectionResponseWithTotalParticipationBreakdownSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(ParticipationBreakdownSchema),
      v.description(
        'An array of participation breakdown objects, each detailing a specific participation instance.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the total number of participation breakdowns available.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalParticipationBreakdown = v.InferOutput<
  typeof CollectionResponseWithTotalParticipationBreakdownSchema
>

export const PublicListSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the creation of the list'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdById: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the user who created the list'),
        v.metadata({ examples: [null] }),
      ),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the deletion of the list'),
        v.metadata({ examples: [null] }),
      ),
    ),
    filtersUpdatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the last update of the list filters'),
        v.metadata({ examples: [null] }),
      ),
    ),
    listId: v.pipe(
      v.string(),
      v.description('An internal ID of the list'),
      v.metadata({ examples: [null] }),
    ),
    listVersion: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('A number that represents a version of the list'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the list'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('The internal ID of the object type of the list'),
      v.metadata({ examples: [null] }),
    ),
    processingStatus: v.pipe(
      v.string(),
      v.description('Represents the current processing status of the list'),
      v.metadata({ examples: [null] }),
    ),
    processingType: v.pipe(
      v.string(),
      v.description('Processing type of the list'),
      v.metadata({ examples: [null] }),
    ),
    size: v.optional(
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
        v.description('The size of the result list'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the last update of the list'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedById: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the user who last updated the list'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicList = v.InferOutput<typeof PublicListSchema>

export const CollectionResponseWithTotalPublicListSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicListSchema),
      v.description(
        'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of public lists available. It is an integer value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicList = v.InferOutput<
  typeof CollectionResponseWithTotalPublicListSchema
>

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

export const EventDetailSettingsSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the application the settings are for'),
      v.metadata({ examples: [null] }),
    ),
    eventDetailsUrl: v.pipe(
      v.string(),
      v.description('The url that will be used to fetch marketing event details by id'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type EventDetailSettings = v.InferOutput<typeof EventDetailSettingsSchema>

export const EventDetailSettingsUrlSchema = v.pipe(
  v.object({
    eventDetailsUrl: v.pipe(
      v.string(),
      v.description(
        'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type EventDetailSettingsUrl = v.InferOutput<typeof EventDetailSettingsUrlSchema>

export const MarketingEventCompleteRequestParamsSchema = v.pipe(
  v.object({
    endDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end date and time of the marketing event in ISO 8601 format'),
      v.metadata({ examples: [null] }),
    ),
    startDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start date and time of the marketing event in ISO 8601 format'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventCompleteRequestParams = v.InferOutput<
  typeof MarketingEventCompleteRequestParamsSchema
>

export const MarketingEventDefaultResponseSchema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.pipe(
      v.string(),
      v.description('The name of the organizer of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL in the external event application where the marketing event can be managed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the marketing event CRM object'),
        v.metadata({ examples: [null] }),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventDefaultResponse = v.InferOutput<
  typeof MarketingEventDefaultResponseSchema
>

export const MarketingEventPublicReadResponseSchema = v.pipe(
  v.object({
    attendees: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of HubSpot contacts that attended this marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    cancellations: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date and time of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.pipe(
      v.string(),
      v.description('The name of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventOrganizer: v.pipe(
      v.string(),
      v.description('The name of the organizer of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalEventId: v.pipe(
      v.string(),
      v.description('The id of the marketing event in the external event application.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the marketing event CRM object.'),
      v.metadata({ examples: [null] }),
    ),
    noShows: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the marketing event CRM object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    registrants: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of HubSpot contacts that registered for this marketing event.'),
      v.metadata({ examples: [null] }),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The update date and time of the marketing event.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicReadResponse = v.InferOutput<
  typeof MarketingEventPublicReadResponseSchema
>

export const MarketingEventPublicUpdateRequestV2Schema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description('An array of custom properties associated with the event.'),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventOrganizer: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the organizer of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventPublicUpdateRequestV2 = v.InferOutput<
  typeof MarketingEventPublicUpdateRequestV2Schema
>

export const MarketingEventUpdateRequestParamsSchema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.array(PropertyValueSchema),
      v.description(
        "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
      ),
      v.metadata({ examples: [null] }),
    ),
    endDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCancelled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been cancelled. Defaults to `false`'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventCompleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the marketing event has been completed. Defaults to `false`'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventOrganizer: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the organizer of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    eventUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL in the external event application where the marketing event can be managed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    startDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the marketing event.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarketingEventUpdateRequestParams = v.InferOutput<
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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getMarketingMarketingEvents202609Handler = defineHandler({
  query: v.object({
    after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ examples: [null], default: 10 }),
    ),
  }),
  response: CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
})

export const getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler =
  defineHandler({
    param: v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    response: CollectionResponseWithTotalPublicListSchema,
  })

export const putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler =
  defineHandler({
    param: v.object({ marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    response: CollectionResponseWithTotalPublicListSchema,
  })

export const putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: v.object({
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: v.object({
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler =
  defineHandler({
    param: v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.partial(
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    json: BatchInputMarketingEventSubscriberSchema,
    response: BatchResponseSubscriberVidResponseSchema,
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler =
  defineHandler({
    param: v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.partial(
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    json: BatchInputMarketingEventEmailSubscriberSchema,
    response: BatchResponseSubscriberEmailResponseSchema,
  })

export const postMarketingMarketingEvents202609BatchArchiveHandler = defineHandler({
  json: BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
})

export const postMarketingMarketingEvents202609BatchUpdateHandler = defineHandler({
  json: BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  response: v.union([
    BatchResponseMarketingEventPublicDefaultResponseV2Schema,
    BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
  ]),
})

export const postMarketingMarketingEvents202609EventsHandler = defineHandler({
  json: MarketingEventCreateRequestParamsSchema,
  response: MarketingEventDefaultResponseSchema,
})

export const postMarketingMarketingEvents202609EventsDeleteHandler = defineHandler({
  json: BatchInputMarketingEventExternalUniqueIdentifierSchema,
})

export const getMarketingMarketingEvents202609EventsSearchHandler = defineHandler({
  query: v.object({ q: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
})

export const postMarketingMarketingEvents202609EventsUpsertHandler = defineHandler({
  json: BatchInputMarketingEventCreateRequestParamsSchema,
  response: BatchResponseMarketingEventPublicDefaultResponseSchema,
})

export const getMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: MarketingEventPublicReadResponseSchema,
})

export const putMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: MarketingEventCreateRequestParamsSchema,
  response: MarketingEventPublicDefaultResponseSchema,
})

export const deleteMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const patchMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: MarketingEventUpdateRequestParamsSchema,
  response: MarketingEventPublicDefaultResponseSchema,
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: MarketingEventDefaultResponseSchema,
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler = defineHandler(
  {
    param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    json: MarketingEventCompleteRequestParamsSchema,
    response: MarketingEventDefaultResponseSchema,
  },
)

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler =
  defineHandler({
    param: v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    json: BatchInputMarketingEventEmailSubscriberSchema,
  })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler =
  defineHandler({
    param: v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    json: BatchInputMarketingEventSubscriberSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler =
  defineHandler({
    param: v.object({ contactIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    query: v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '10',
        ),
        v.metadata({ examples: [null], default: 10 }),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler =
  defineHandler({
    param: v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    response: AttendanceCountersSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler =
  defineHandler({
    param: v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '10',
        ),
        v.metadata({ examples: [null], default: 10 }),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler = defineHandler(
  {
    param: v.object({
      marketingEventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: AttendanceCountersSchema,
  },
)

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler =
  defineHandler({
    param: v.object({
      marketingEventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    query: v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '10',
        ),
        v.metadata({ examples: [null], default: 10 }),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: EventDetailSettingsSchema,
})

export const postMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: EventDetailSettingsUrlSchema,
  response: EventDetailSettingsSchema,
})

export const getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler = defineHandler({
  param: v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
})

export const getMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: MarketingEventPublicReadResponseV2Schema,
})

export const deleteMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const patchMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: MarketingEventPublicUpdateRequestV2Schema,
  response: MarketingEventPublicDefaultResponseV2Schema,
})

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputMarketingEventSubscriberSchema,
    response: BatchResponseSubscriberVidResponseSchema,
  })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputMarketingEventEmailSubscriberSchema,
    response: BatchResponseSubscriberEmailResponseSchema,
  })
