import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppInfoSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the application',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the application',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AppInfo = Schema.Schema.Type<typeof AppInfoSchema>

export const AttendanceCountersSchema = Schema.Struct({
  attended: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of attended contact records of a marketing event',
    jsonSchemaExamples: [null],
  }),
  cancelled: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of cancelled contact records of a marketing event',
    jsonSchemaExamples: [null],
  }),
  noShows: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of no-show contact records of a marketing event',
    jsonSchemaExamples: [null],
  }),
  registered: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of registered contact records of a marketing event',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AttendanceCounters = Schema.Schema.Type<typeof AttendanceCountersSchema>

export const MaskedSubstringSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the ending position of the masked substring.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: [null] }),
  start: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the starting position of the masked substring.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MaskedSubstring = Schema.Schema.Type<typeof MaskedSubstringSchema>

export const MaskedSubstringsSchema = Schema.Struct({
  substrings: Schema.Array(MaskedSubstringSchema).annotate({
    description:
      'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MaskedSubstrings = Schema.Schema.Type<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = Schema.Struct({
  dataSensitivity: Schema.Literals(['high', 'none', 'standard']).annotate({
    description: 'Level of data sensitivity',
    jsonSchemaExamples: [null],
  }),
  isEncrypted: Schema.Boolean.annotate({
    description: 'Indicates whether the property is encrypted',
    jsonSchemaExamples: [null],
  }),
  isLargeValue: Schema.Boolean.annotate({
    description: 'Indicates whether the property value is stored as a large value in the storage',
    jsonSchemaExamples: [null],
  }),
  maskedSubstrings: MaskedSubstringsSchema,
  name: Schema.String.annotate({
    description: 'Name of custom property',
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
      description:
        'The timestamp that indicates when the value being written is persisted in storage',
      jsonSchemaExamples: [null],
    }),
  requestId: Schema.String.annotate({
    description: 'The ID of the request',
    jsonSchemaExamples: [null],
  }),
  selectedByUser: Schema.Boolean.annotate({
    description: 'Indicates whether the property is selected',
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
      description: 'Timestamp of when the property was selected by the user',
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
  ]).annotate({ description: 'Source of the property', jsonSchemaExamples: [null] }),
  sourceId: Schema.String.annotate({
    description: 'ID of the source of the property',
    jsonSchemaExamples: [null],
  }),
  sourceLabel: Schema.String.annotate({
    description: 'Label of the source of the property',
    jsonSchemaExamples: [null],
  }),
  sourceMetadata: Schema.String.annotate({
    description: 'Source metadata encoded as a base64 string',
    jsonSchemaExamples: [null],
  }),
  sourceUpstreamDeployable: Schema.String.annotate({
    description: 'Indicates which upstream service made the property change',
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
      'An array of integers representing IDs associated with the source of the property value.',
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
    .annotate({ description: 'Timestamp of the request', jsonSchemaExamples: [null] }),
  unit: Schema.String.annotate({ description: 'The unit', jsonSchemaExamples: [null] }),
  updatedByUserId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the user who last updated the property',
    jsonSchemaExamples: [null],
  }),
  useTimestampAsPersistenceTimestamp: Schema.Boolean.annotate({
    description: 'Indicates if the persistence timestamp is the same as storage version timestamp',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'Custom property value',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
  jsonSchemaExamples: [null],
})

export type PropertyValue = Schema.Schema.Type<typeof PropertyValueSchema>

export const MarketingEventCreateRequestParamsSchema = Schema.Struct({
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled.  Defaults to `false`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed.  Defaults to `false`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.String.annotate({
    description: 'The name of the organizer of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalAccountId: Schema.String.annotate({
    description:
      'The accountId that is associated with this marketing event in the external event application.',
    jsonSchemaExamples: [null],
  }),
  externalEventId: Schema.String.annotate({
    description: 'The id of the marketing event in the external event application.',
    jsonSchemaExamples: [null],
  }),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventCreateRequestParams = Schema.Schema.Type<
  typeof MarketingEventCreateRequestParamsSchema
>

export const BatchInputMarketingEventCreateRequestParamsSchema = Schema.Struct({
  inputs: Schema.Array(MarketingEventCreateRequestParamsSchema).annotate({
    description:
      'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventCreateRequestParams = Schema.Schema.Type<
  typeof BatchInputMarketingEventCreateRequestParamsSchema
>

export const MarketingEventEmailSubscriberSchema = Schema.Struct({
  contactProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The key-value set that contains properties of the contact.',
    jsonSchemaExamples: [null],
  }),
  email: Schema.String.annotate({
    description: 'The email address of the contact in HubSpot to associate with the event.',
    jsonSchemaExamples: [null],
  }),
  interactionDateTime: Schema.Union([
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
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
      jsonSchemaExamples: [null],
    }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The key-value set that contains properties of the marketing event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventEmailSubscriber = Schema.Schema.Type<
  typeof MarketingEventEmailSubscriberSchema
>

export const BatchInputMarketingEventEmailSubscriberSchema = Schema.Struct({
  inputs: Schema.Array(MarketingEventEmailSubscriberSchema).annotate({
    description: 'List of marketing event details to create or update',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventEmailSubscriber = Schema.Schema.Type<
  typeof BatchInputMarketingEventEmailSubscriberSchema
>

export const MarketingEventExternalUniqueIdentifierSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The id of the application that created the marketing event in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  externalAccountId: Schema.String.annotate({
    description:
      'The accountId that is associated with this marketing event in the external event application.',
    jsonSchemaExamples: [null],
  }),
  externalEventId: Schema.String.annotate({
    description: 'The id of the marketing event in the external event application.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventExternalUniqueIdentifier = Schema.Schema.Type<
  typeof MarketingEventExternalUniqueIdentifierSchema
>

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = Schema.Struct({
  inputs: Schema.Array(MarketingEventExternalUniqueIdentifierSchema).annotate({
    description:
      'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventExternalUniqueIdentifier = Schema.Schema.Type<
  typeof BatchInputMarketingEventExternalUniqueIdentifierSchema
>

export const MarketingEventPublicObjectIdDeleteRequestSchema = Schema.Struct({
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicObjectIdDeleteRequest = Schema.Schema.Type<
  typeof MarketingEventPublicObjectIdDeleteRequestSchema
>

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = Schema.Struct({
  inputs: Schema.Array(MarketingEventPublicObjectIdDeleteRequestSchema).annotate({
    description:
      'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventPublicObjectIdDeleteRequest = Schema.Schema.Type<
  typeof BatchInputMarketingEventPublicObjectIdDeleteRequestSchema
>

export const MarketingEventPublicUpdateRequestFullV2Schema = Schema.Struct({
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventOrganizer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organizer of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed',
      jsonSchemaExamples: [null],
    }),
  ),
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicUpdateRequestFullV2 = Schema.Schema.Type<
  typeof MarketingEventPublicUpdateRequestFullV2Schema
>

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = Schema.Struct({
  inputs: Schema.Array(MarketingEventPublicUpdateRequestFullV2Schema).annotate({
    description:
      'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventPublicUpdateRequestFullV2 = Schema.Schema.Type<
  typeof BatchInputMarketingEventPublicUpdateRequestFullV2Schema
>

export const MarketingEventSubscriberSchema = Schema.Struct({
  interactionDateTime: Schema.Union([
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
      description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
      jsonSchemaExamples: [null],
    }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The key-value set of the properties of the contact',
    jsonSchemaExamples: [null],
  }),
  vid: Schema.Union([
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
    .annotate({ description: 'The ID of the contact in HubSpot', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventSubscriber = Schema.Schema.Type<typeof MarketingEventSubscriberSchema>

export const BatchInputMarketingEventSubscriberSchema = Schema.Struct({
  inputs: Schema.Array(MarketingEventSubscriberSchema).annotate({
    description: 'List of HubSpot contacts to subscribe to the marketing event',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputMarketingEventSubscriber = Schema.Schema.Type<
  typeof BatchInputMarketingEventSubscriberSchema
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

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The category of the error',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'The object that contains details of the errors',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the request', jsonSchemaExamples: [null] }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({ description: 'Results of the request', jsonSchemaExamples: [null] }),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The Sub-category of the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const MarketingEventPublicDefaultResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation date and time of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.String.annotate({
    description: 'The name of the organizer of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The ID of the marketing event CRM object.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the marketing event CRM object.',
      jsonSchemaExamples: [null],
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The update date and time of the marketing event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicDefaultResponse = Schema.Schema.Type<
  typeof MarketingEventPublicDefaultResponseSchema
>

export const BatchResponseMarketingEventPublicDefaultResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the request was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each item detailing a specific error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Result of the request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the request.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the request was sent.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(MarketingEventPublicDefaultResponseSchema).annotate({
    description:
      'An array of results from the batch operation, each item representing a response for an individual marketing event.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the request started processing.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'Status of the response.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponse = Schema.Schema.Type<
  typeof BatchResponseMarketingEventPublicDefaultResponseSchema
>

export const CrmPropertyWrapperSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the property in the CRM',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The value of the property in the CRM',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CrmPropertyWrapper = Schema.Schema.Type<typeof CrmPropertyWrapperSchema>

export const MarketingEventPublicDefaultResponseV2Schema = Schema.Struct({
  appInfo: Schema.optionalKey(AppInfoSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation date and time of the marketing event',
    jsonSchemaExamples: [null],
  }),
  customProperties: Schema.Array(CrmPropertyWrapperSchema).annotate({
    description:
      'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organizer of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed',
      jsonSchemaExamples: [null],
    }),
  ),
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The update date and time of the marketing event',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicDefaultResponseV2 = Schema.Schema.Type<
  typeof MarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the request was processed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Result object of the request.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the request was sent.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(MarketingEventPublicDefaultResponseV2Schema).annotate({
    description:
      'An array containing the results of the batch operation, with each item representing a marketing event response.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the request started processing.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the response.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponseV2 = Schema.Schema.Type<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request finished processing',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each represented as a StandardError object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Result of the request',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the processing',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp that represents when the request was made',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(MarketingEventPublicDefaultResponseV2Schema).annotate({
    description:
      'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request started processing',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the request processing',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponseV2WithErrors = Schema.Schema.Type<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema
>

export const SubscriberEmailResponseSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email of the contact',
    jsonSchemaExamples: [null],
  }),
  vid: Schema.Union([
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
    .annotate({ description: 'The internal ID of the contact', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type SubscriberEmailResponse = Schema.Schema.Type<typeof SubscriberEmailResponseSchema>

export const BatchResponseSubscriberEmailResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request finished processing',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each providing details about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Result of the request',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the processing',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp that represents when the request was made',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SubscriberEmailResponseSchema).annotate({
    description:
      'An array of results from the batch operation, each containing details about a subscriber email response.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request started processing',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the request processing',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseSubscriberEmailResponse = Schema.Schema.Type<
  typeof BatchResponseSubscriberEmailResponseSchema
>

export const SubscriberVidResponseSchema = Schema.Struct({
  vid: Schema.Union([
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
    .annotate({ description: 'The internal ID of the contact', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type SubscriberVidResponse = Schema.Schema.Type<typeof SubscriberVidResponseSchema>

export const BatchResponseSubscriberVidResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request finished processing',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects, each detailing an error encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Result of the request',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the processing',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp that represents when the request was made',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SubscriberVidResponseSchema).annotate({
    description:
      'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp that represents when the request started processing',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description: 'The status of the request processing',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseSubscriberVidResponse = Schema.Schema.Type<
  typeof BatchResponseSubscriberVidResponseSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'The ID element at the start of the page',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to the next page', jsonSchemaExamples: [null] }),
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

export const MarketingEventPublicReadResponseV2Schema = Schema.Struct({
  appInfo: Schema.optionalKey(AppInfoSchema),
  attendees: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of attended contact records of a marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  cancellations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of cancelled contact records of a marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation date and time of the marketing event',
    jsonSchemaExamples: [null],
  }),
  customProperties: Schema.Array(CrmPropertyWrapperSchema).annotate({
    description: 'An array of custom properties associated with the event.',
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organizer of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventStatusV2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version 2 status of the event, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed',
      jsonSchemaExamples: [null],
    }),
  ),
  externalEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that is associated with this marketing event in the external event application',
      jsonSchemaExamples: [null],
    }),
  ),
  noShows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of no-show contact records of a marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
  registrants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of registered contact records of a marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The update date and time of the marketing event',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicReadResponseV2 = Schema.Schema.Type<
  typeof MarketingEventPublicReadResponseV2Schema
>

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema =
  Schema.Struct({
    paging: Schema.optionalKey(ForwardPagingSchema),
    results: Schema.Array(MarketingEventPublicReadResponseV2Schema).annotate({
      description:
        'An array of marketing event public read responses, each containing details about a specific marketing event.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema
>

export const SearchPublicResponseWrapperSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the source application of the marketing event',
    jsonSchemaExamples: [null],
  }),
  externalAccountId: Schema.String.annotate({
    description: 'The account ID associated with this marketing event in the external application',
    jsonSchemaExamples: [null],
  }),
  externalEventId: Schema.String.annotate({
    description: 'The ID of the marketing event in the external event application',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SearchPublicResponseWrapper = Schema.Schema.Type<
  typeof SearchPublicResponseWrapperSchema
>

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = Schema.Struct({
  results: Schema.Array(SearchPublicResponseWrapperSchema).annotate({
    description:
      'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseSearchPublicResponseWrapperNoPaging = Schema.Schema.Type<
  typeof CollectionResponseSearchPublicResponseWrapperNoPagingSchema
>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL link to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const MarketingEventIdentifiersResponseSchema = Schema.Struct({
  appInfo: Schema.optionalKey(AppInfoSchema),
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accountId that is associated with this marketing event in the external event application',
      jsonSchemaExamples: [null],
    }),
  ),
  externalEventId: Schema.String.annotate({
    description:
      'The ID that is associated with this marketing event in the external event application',
    jsonSchemaExamples: [null],
  }),
  marketingEventName: Schema.String.annotate({
    description: 'The name of the marketing event',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot CRM',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventIdentifiersResponse = Schema.Schema.Type<
  typeof MarketingEventIdentifiersResponseSchema
>

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(MarketingEventIdentifiersResponseSchema).annotate({
    description:
      'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the total number of marketing event identifiers.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalMarketingEventIdentifiersResponse = Schema.Schema.Type<
  typeof CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema
>

export const ContactAssociationSchema = Schema.Struct({
  contactId: Schema.String.annotate({
    description: 'The internal ID of the contact in HubSpot',
    jsonSchemaExamples: [null],
  }),
  email: Schema.String.annotate({
    description: 'The email of the contact in HubSpot',
    jsonSchemaExamples: [null],
  }),
  firstname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact in HubSpot',
      jsonSchemaExamples: [null],
    }),
  ),
  lastname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact in HubSpot',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactAssociation = Schema.Schema.Type<typeof ContactAssociationSchema>

export const MarketingEventAssociationSchema = Schema.Struct({
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account ID that is associated with this marketing event in the external event application',
      jsonSchemaExamples: [null],
    }),
  ),
  externalEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event ID that is associated with this marketing event in the external event application',
      jsonSchemaExamples: [null],
    }),
  ),
  marketingEventId: Schema.String.annotate({
    description: 'The internal ID of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the marketing event in HubSpot',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventAssociation = Schema.Schema.Type<typeof MarketingEventAssociationSchema>

export const ParticipationAssociationsSchema = Schema.Struct({
  contact: ContactAssociationSchema,
  marketingEvent: MarketingEventAssociationSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ParticipationAssociations = Schema.Schema.Type<typeof ParticipationAssociationsSchema>

export const ParticipationPropertiesSchema = Schema.Struct({
  attendanceDurationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of seconds the participation lasted',
      jsonSchemaExamples: [null],
    }),
  ),
  attendancePercentage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percentage of the participation duration relative to the event duration',
      jsonSchemaExamples: [null],
    }),
  ),
  attendanceState: Schema.Literals([
    'ATTENDED',
    'CANCELLED',
    'EMPTY',
    'NO_SHOW',
    'REGISTERED',
  ]).annotate({ description: 'The state of the participation', jsonSchemaExamples: [null] }),
  occurredAt: Schema.Union([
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
      description: 'Timestamp of when the participation occurred',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ParticipationProperties = Schema.Schema.Type<typeof ParticipationPropertiesSchema>

export const ParticipationBreakdownSchema = Schema.Struct({
  associations: ParticipationAssociationsSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation time and date of the target marketing event',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The internal ID of the target marketing event',
    jsonSchemaExamples: [null],
  }),
  properties: ParticipationPropertiesSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ParticipationBreakdown = Schema.Schema.Type<typeof ParticipationBreakdownSchema>

export const CollectionResponseWithTotalParticipationBreakdownSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(ParticipationBreakdownSchema).annotate({
    description:
      'An array of participation breakdown objects, each detailing a specific participation instance.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the total number of participation breakdowns available.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalParticipationBreakdown = Schema.Schema.Type<
  typeof CollectionResponseWithTotalParticipationBreakdownSchema
>

export const PublicListSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the creation of the list',
      jsonSchemaExamples: [null],
    }),
  ),
  createdById: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user who created the list',
      jsonSchemaExamples: [null],
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the deletion of the list',
      jsonSchemaExamples: [null],
    }),
  ),
  filtersUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the last update of the list filters',
      jsonSchemaExamples: [null],
    }),
  ),
  listId: Schema.String.annotate({
    description: 'An internal ID of the list',
    jsonSchemaExamples: [null],
  }),
  listVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'A number that represents a version of the list',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({ description: 'The name of the list', jsonSchemaExamples: [null] }),
  objectTypeId: Schema.String.annotate({
    description: 'The internal ID of the object type of the list',
    jsonSchemaExamples: [null],
  }),
  processingStatus: Schema.String.annotate({
    description: 'Represents the current processing status of the list',
    jsonSchemaExamples: [null],
  }),
  processingType: Schema.String.annotate({
    description: 'Processing type of the list',
    jsonSchemaExamples: [null],
  }),
  size: Schema.optionalKey(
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
      .annotate({ description: 'The size of the result list', jsonSchemaExamples: [null] }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the last update of the list',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedById: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user who last updated the list',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicList = Schema.Schema.Type<typeof PublicListSchema>

export const CollectionResponseWithTotalPublicListSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicListSchema).annotate({
    description:
      'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of public lists available. It is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicList = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicListSchema
>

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

export const EventDetailSettingsSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The id of the application the settings are for',
    jsonSchemaExamples: [null],
  }),
  eventDetailsUrl: Schema.String.annotate({
    description: 'The url that will be used to fetch marketing event details by id',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type EventDetailSettings = Schema.Schema.Type<typeof EventDetailSettingsSchema>

export const EventDetailSettingsUrlSchema = Schema.Struct({
  eventDetailsUrl: Schema.String.annotate({
    description:
      'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type EventDetailSettingsUrl = Schema.Schema.Type<typeof EventDetailSettingsUrlSchema>

export const MarketingEventCompleteRequestParamsSchema = Schema.Struct({
  endDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end date and time of the marketing event in ISO 8601 format',
    jsonSchemaExamples: [null],
  }),
  startDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start date and time of the marketing event in ISO 8601 format',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventCompleteRequestParams = Schema.Schema.Type<
  typeof MarketingEventCompleteRequestParamsSchema
>

export const MarketingEventDefaultResponseSchema = Schema.Struct({
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.String.annotate({
    description: 'The name of the organizer of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL in the external event application where the marketing event can be managed.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the marketing event CRM object',
      jsonSchemaExamples: [null],
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventDefaultResponse = Schema.Schema.Type<
  typeof MarketingEventDefaultResponseSchema
>

export const MarketingEventPublicReadResponseSchema = Schema.Struct({
  attendees: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of HubSpot contacts that attended this marketing event.',
    jsonSchemaExamples: [null],
  }),
  cancellations: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation date and time of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'The name of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventOrganizer: Schema.String.annotate({
    description: 'The name of the organizer of the marketing event.',
    jsonSchemaExamples: [null],
  }),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalEventId: Schema.String.annotate({
    description: 'The id of the marketing event in the external event application.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The ID of the marketing event CRM object.',
    jsonSchemaExamples: [null],
  }),
  noShows: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the marketing event CRM object.',
      jsonSchemaExamples: [null],
    }),
  ),
  registrants: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of HubSpot contacts that registered for this marketing event.',
    jsonSchemaExamples: [null],
  }),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The update date and time of the marketing event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicReadResponse = Schema.Schema.Type<
  typeof MarketingEventPublicReadResponseSchema
>

export const MarketingEventPublicUpdateRequestV2Schema = Schema.Struct({
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description: 'An array of custom properties associated with the event.',
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventOrganizer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organizer of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed',
      jsonSchemaExamples: [null],
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventPublicUpdateRequestV2 = Schema.Schema.Type<
  typeof MarketingEventPublicUpdateRequestV2Schema
>

export const MarketingEventUpdateRequestParamsSchema = Schema.Struct({
  customProperties: Schema.Array(PropertyValueSchema).annotate({
    description:
      "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
    jsonSchemaExamples: [null],
  }),
  endDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been cancelled. Defaults to `false`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventCompleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the marketing event has been completed. Defaults to `false`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventOrganizer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organizer of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
      jsonSchemaExamples: [null],
    }),
  ),
  eventUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL in the external event application where the marketing event can be managed.',
      jsonSchemaExamples: [null],
    }),
  ),
  startDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date and time of the marketing event.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type MarketingEventUpdateRequestParams = Schema.Schema.Type<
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
  ),
})

export const getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema),
  })

export const putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema),
  })

export const putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema),
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema),
  })

export const postMarketingMarketingEvents202609BatchArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema),
})

export const postMarketingMarketingEvents202609BatchUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputMarketingEventPublicUpdateRequestFullV2Schema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseMarketingEventPublicDefaultResponseV2Schema,
      BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
    ]),
  ),
})

export const postMarketingMarketingEvents202609EventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarketingEventCreateRequestParamsSchema),
  response: Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema),
})

export const postMarketingMarketingEvents202609EventsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputMarketingEventExternalUniqueIdentifierSchema),
})

export const getMarketingMarketingEvents202609EventsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseSearchPublicResponseWrapperNoPagingSchema),
})

export const postMarketingMarketingEvents202609EventsUpsertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputMarketingEventCreateRequestParamsSchema),
  response: Schema.toStandardSchemaV1(BatchResponseMarketingEventPublicDefaultResponseSchema),
})

export const getMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(MarketingEventPublicReadResponseSchema),
})

export const putMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(MarketingEventCreateRequestParamsSchema),
  response: Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema),
})

export const deleteMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(MarketingEventUpdateRequestParamsSchema),
  response: Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema),
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema),
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    json: Schema.toStandardSchemaV1(MarketingEventCompleteRequestParamsSchema),
    response: Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema),
  },
)

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema),
  })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema),
  })

export const getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ contactIdentifier: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
          .annotate({ jsonSchemaExamples: [null] }),
        state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttendanceCountersSchema),
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        contactIdentifier: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
          .annotate({ jsonSchemaExamples: [null] }),
        state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
  })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketingEventId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttendanceCountersSchema),
  },
)

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketingEventId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        contactIdentifier: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
          .annotate({ jsonSchemaExamples: [null] }),
        state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
  })

export const getMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EventDetailSettingsSchema),
})

export const postMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(EventDetailSettingsUrlSchema),
  response: Schema.toStandardSchemaV1(EventDetailSettingsSchema),
})

export const getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
  ),
})

export const getMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(MarketingEventPublicReadResponseV2Schema),
})

export const deleteMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(MarketingEventPublicUpdateRequestV2Schema),
  response: Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseV2Schema),
})

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema),
  })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema),
  })
