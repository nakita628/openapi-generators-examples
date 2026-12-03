import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppInfoSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the application', examples: [null] }),
    name: z.string().meta({ description: 'The name of the application', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AppInfo = z.infer<typeof AppInfoSchema>

export const AttendanceCountersSchema = z
  .object({
    attended: z
      .int32()
      .meta({
        description: 'Number of attended contact records of a marketing event',
        examples: [null],
      }),
    cancelled: z
      .int32()
      .meta({
        description: 'Number of cancelled contact records of a marketing event',
        examples: [null],
      }),
    noShows: z
      .int32()
      .meta({
        description: 'Number of no-show contact records of a marketing event',
        examples: [null],
      }),
    registered: z
      .int32()
      .meta({
        description: 'Number of registered contact records of a marketing event',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AttendanceCounters = z.infer<typeof AttendanceCountersSchema>

export const MaskedSubstringSchema = z
  .object({
    end: z
      .int32()
      .meta({
        description: 'An integer indicating the ending position of the masked substring.',
        examples: [null],
      }),
    label: z.string().meta({ examples: [null] }),
    start: z
      .int32()
      .meta({
        description: 'An integer indicating the starting position of the masked substring.',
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
          'An array of masked substring objects, each defining a specific portion of a string to be masked. Each object in the array specifies the start and end positions of the substring to be masked.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MaskedSubstrings = z.infer<typeof MaskedSubstringsSchema>

export const PropertyValueSchema = z
  .object({
    dataSensitivity: z
      .enum(['high', 'none', 'standard'])
      .meta({ description: 'Level of data sensitivity', examples: [null] }),
    isEncrypted: z
      .boolean()
      .meta({ description: 'Indicates whether the property is encrypted', examples: [null] }),
    isLargeValue: z
      .boolean()
      .meta({
        description:
          'Indicates whether the property value is stored as a large value in the storage',
        examples: [null],
      }),
    maskedSubstrings: MaskedSubstringsSchema,
    name: z.string().meta({ description: 'Name of custom property', examples: [null] }),
    persistenceTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp that indicates when the value being written is persisted in storage',
        examples: [null],
      }),
    requestId: z.string().meta({ description: 'The ID of the request', examples: [null] }),
    selectedByUser: z
      .boolean()
      .meta({ description: 'Indicates whether the property is selected', examples: [null] }),
    selectedByUserTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Timestamp of when the property was selected by the user',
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
      .meta({ description: 'Source of the property', examples: [null] }),
    sourceId: z
      .string()
      .meta({ description: 'ID of the source of the property', examples: [null] }),
    sourceLabel: z
      .string()
      .meta({ description: 'Label of the source of the property', examples: [null] }),
    sourceMetadata: z
      .string()
      .meta({ description: 'Source metadata encoded as a base64 string', examples: [null] }),
    sourceUpstreamDeployable: z
      .string()
      .meta({
        description: 'Indicates which upstream service made the property change',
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
          'An array of integers representing IDs associated with the source of the property value.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the request', examples: [null] }),
    unit: z.string().meta({ description: 'The unit', examples: [null] }),
    updatedByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who last updated the property', examples: [null] }),
    useTimestampAsPersistenceTimestamp: z
      .boolean()
      .meta({
        description:
          'Indicates if the persistence timestamp is the same as storage version timestamp',
        examples: [null],
      }),
    value: z.string().meta({ description: 'Custom property value', examples: [null] }),
  })
  .meta({
    description:
      'Represents a single custom property of a marketing event, storing its name, value, metadata (like source, timestamp, and sensitivity), and related audit information for tracking changes.',
    examples: [null],
  })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const MarketingEventCreateRequestParamsSchema = z
  .object({
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled.  Defaults to `false`',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed.  Defaults to `false`',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event.', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event.', examples: [null] }),
    eventType: z
      .string()
      .meta({
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        examples: [null],
      })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      })
      .exactOptional(),
    externalAccountId: z
      .string()
      .meta({
        description:
          'The accountId that is associated with this marketing event in the external event application.',
        examples: [null],
      }),
    externalEventId: z
      .string()
      .meta({
        description: 'The id of the marketing event in the external event application.',
        examples: [null],
      }),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type MarketingEventCreateRequestParams = z.infer<
  typeof MarketingEventCreateRequestParamsSchema
>

export const BatchInputMarketingEventCreateRequestParamsSchema = z
  .object({
    inputs: z
      .array(MarketingEventCreateRequestParamsSchema)
      .meta({
        description:
          'An array of MarketingEventCreateRequestParams objects, each containing the necessary details to create a marketing event. This includes properties such as event name, organizer, and custom properties.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventCreateRequestParams = z.infer<
  typeof BatchInputMarketingEventCreateRequestParamsSchema
>

export const MarketingEventEmailSubscriberSchema = z
  .object({
    contactProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'The key-value set that contains properties of the contact.',
        examples: [null],
      }),
    email: z
      .string()
      .meta({
        description: 'The email address of the contact in HubSpot to associate with the event.',
        examples: [null],
      }),
    interactionDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'The key-value set that contains properties of the marketing event.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MarketingEventEmailSubscriber = z.infer<typeof MarketingEventEmailSubscriberSchema>

export const BatchInputMarketingEventEmailSubscriberSchema = z
  .object({
    inputs: z
      .array(MarketingEventEmailSubscriberSchema)
      .meta({
        description: 'List of marketing event details to create or update',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventEmailSubscriber = z.infer<
  typeof BatchInputMarketingEventEmailSubscriberSchema
>

export const MarketingEventExternalUniqueIdentifierSchema = z
  .object({
    appId: z
      .int32()
      .meta({
        description: 'The id of the application that created the marketing event in HubSpot.',
        examples: [null],
      }),
    externalAccountId: z
      .string()
      .meta({
        description:
          'The accountId that is associated with this marketing event in the external event application.',
        examples: [null],
      }),
    externalEventId: z
      .string()
      .meta({
        description: 'The id of the marketing event in the external event application.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MarketingEventExternalUniqueIdentifier = z.infer<
  typeof MarketingEventExternalUniqueIdentifierSchema
>

export const BatchInputMarketingEventExternalUniqueIdentifierSchema = z
  .object({
    inputs: z
      .array(MarketingEventExternalUniqueIdentifierSchema)
      .meta({
        description:
          'An array of MarketingEventExternalUniqueIdentifier objects, each representing a unique identifier for a marketing event. This is required for batch operations.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventExternalUniqueIdentifier = z.infer<
  typeof BatchInputMarketingEventExternalUniqueIdentifierSchema
>

export const MarketingEventPublicObjectIdDeleteRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicObjectIdDeleteRequest = z.infer<
  typeof MarketingEventPublicObjectIdDeleteRequestSchema
>

export const BatchInputMarketingEventPublicObjectIdDeleteRequestSchema = z
  .object({
    inputs: z
      .array(MarketingEventPublicObjectIdDeleteRequestSchema)
      .meta({
        description:
          'An array of marketing event public object IDs to be deleted. Each item in the array is a MarketingEventPublicObjectIdDeleteRequest object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventPublicObjectIdDeleteRequest = z.infer<
  typeof BatchInputMarketingEventPublicObjectIdDeleteRequestSchema
>

export const MarketingEventPublicUpdateRequestFullV2Schema = z
  .object({
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          'An array of custom properties associated with the event, where each property is defined by a PropertyValue object.',
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event', examples: [null] })
      .exactOptional(),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event', examples: [null] })
      .exactOptional(),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicUpdateRequestFullV2 = z.infer<
  typeof MarketingEventPublicUpdateRequestFullV2Schema
>

export const BatchInputMarketingEventPublicUpdateRequestFullV2Schema = z
  .object({
    inputs: z
      .array(MarketingEventPublicUpdateRequestFullV2Schema)
      .meta({
        description:
          'An array of MarketingEventPublicUpdateRequestFullV2 objects, each representing a marketing event update request. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventPublicUpdateRequestFullV2 = z.infer<
  typeof BatchInputMarketingEventPublicUpdateRequestFullV2Schema
>

export const MarketingEventSubscriberSchema = z
  .object({
    interactionDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Timestamp in milliseconds at which the contact subscribed to the event.',
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'The key-value set of the properties of the contact',
        examples: [null],
      }),
    vid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the contact in HubSpot', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventSubscriber = z.infer<typeof MarketingEventSubscriberSchema>

export const BatchInputMarketingEventSubscriberSchema = z
  .object({
    inputs: z
      .array(MarketingEventSubscriberSchema)
      .meta({
        description: 'List of HubSpot contacts to subscribe to the marketing event',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputMarketingEventSubscriber = z.infer<
  typeof BatchInputMarketingEventSubscriberSchema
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

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The category of the error', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({ description: 'The object that contains details of the errors', examples: [null] }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The ID of the request', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Results of the request', examples: [null] }),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    status: z.string().meta({ description: 'Status of the response', examples: [null] }),
    subCategory: z
      .object({})
      .meta({ description: 'The Sub-category of the error', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const MarketingEventPublicDefaultResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation date and time of the marketing event.',
        examples: [null],
      }),
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event.', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event.', examples: [null] }),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event.', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    objectId: z
      .string()
      .meta({ description: 'The ID of the marketing event CRM object.', examples: [null] })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The update date and time of the marketing event.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicDefaultResponse = z.infer<
  typeof MarketingEventPublicDefaultResponseSchema
>

export const BatchResponseMarketingEventPublicDefaultResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request was completed.', examples: [null] }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Result of the request.', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the request.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request was sent.', examples: [null] })
      .exactOptional(),
    results: z
      .array(MarketingEventPublicDefaultResponseSchema)
      .meta({
        description:
          'An array of results from the batch operation, each item representing a response for an individual marketing event.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request started processing.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of the response.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponse = z.infer<
  typeof BatchResponseMarketingEventPublicDefaultResponseSchema
>

export const CrmPropertyWrapperSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the property in the CRM', examples: [null] }),
    value: z
      .string()
      .meta({ description: 'The value of the property in the CRM', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CrmPropertyWrapper = z.infer<typeof CrmPropertyWrapperSchema>

export const MarketingEventPublicDefaultResponseV2Schema = z
  .object({
    appInfo: AppInfoSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date and time of the marketing event', examples: [null] }),
    customProperties: z
      .array(CrmPropertyWrapperSchema)
      .meta({
        description:
          'An array of custom properties associated with the marketing event, each represented by a CrmPropertyWrapper object.',
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event', examples: [null] })
      .exactOptional(),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The update date and time of the marketing event', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicDefaultResponseV2 = z.infer<
  typeof MarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2Schema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request was processed.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Result object of the request.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request was sent.', examples: [null] })
      .exactOptional(),
    results: z
      .array(MarketingEventPublicDefaultResponseV2Schema)
      .meta({
        description:
          'An array containing the results of the batch operation, with each item representing a marketing event response.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the request started processing.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'The status of the response.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponseV2 = z.infer<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2Schema
>

export const BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request finished processing',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Result of the request', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(MarketingEventPublicDefaultResponseV2Schema)
      .meta({
        description:
          'An array containing the results of the batch operation, each represented as a MarketingEventPublicDefaultResponseV2 object.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request started processing',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'The status of the request processing', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseMarketingEventPublicDefaultResponseV2WithErrors = z.infer<
  typeof BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema
>

export const SubscriberEmailResponseSchema = z
  .object({
    email: z.string().meta({ description: 'The email of the contact', examples: [null] }),
    vid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The internal ID of the contact', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SubscriberEmailResponse = z.infer<typeof SubscriberEmailResponseSchema>

export const BatchResponseSubscriberEmailResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request finished processing',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each providing details about the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Result of the request', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SubscriberEmailResponseSchema)
      .meta({
        description:
          'An array of results from the batch operation, each containing details about a subscriber email response.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request started processing',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'The status of the request processing', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseSubscriberEmailResponse = z.infer<
  typeof BatchResponseSubscriberEmailResponseSchema
>

export const SubscriberVidResponseSchema = z
  .object({
    vid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The internal ID of the contact', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SubscriberVidResponse = z.infer<typeof SubscriberVidResponseSchema>

export const BatchResponseSubscriberVidResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request finished processing',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects, each detailing an error encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Result of the request', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the processing',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request was made',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SubscriberVidResponseSchema)
      .meta({
        description:
          'An array of SubscriberVidResponse objects, each representing the result of processing an individual subscriber VID.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp that represents when the request started processing',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'The status of the request processing', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseSubscriberVidResponse = z.infer<
  typeof BatchResponseSubscriberVidResponseSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({ description: 'The ID element at the start of the page', examples: [null] }),
    link: z
      .string()
      .meta({ description: 'Link to the next page', examples: [null] })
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

export const MarketingEventPublicReadResponseV2Schema = z
  .object({
    appInfo: AppInfoSchema.exactOptional(),
    attendees: z
      .int32()
      .meta({
        description: 'Number of attended contact records of a marketing event',
        examples: [null],
      })
      .exactOptional(),
    cancellations: z
      .int32()
      .meta({
        description: 'Number of cancelled contact records of a marketing event',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date and time of the marketing event', examples: [null] }),
    customProperties: z
      .array(CrmPropertyWrapperSchema)
      .meta({
        description: 'An array of custom properties associated with the event.',
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event', examples: [null] })
      .exactOptional(),
    eventStatus: z
      .string()
      .meta({ description: 'The status of the marketing event', examples: [null] })
      .exactOptional(),
    eventStatusV2: z
      .string()
      .meta({
        description: 'The version 2 status of the event, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      })
      .exactOptional(),
    externalEventId: z
      .string()
      .meta({
        description:
          'The ID that is associated with this marketing event in the external event application',
        examples: [null],
      })
      .exactOptional(),
    noShows: z
      .int32()
      .meta({
        description: 'Number of no-show contact records of a marketing event',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
    registrants: z
      .int32()
      .meta({
        description: 'Number of registered contact records of a marketing event',
        examples: [null],
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The update date and time of the marketing event', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicReadResponseV2 = z.infer<
  typeof MarketingEventPublicReadResponseV2Schema
>

export const CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(MarketingEventPublicReadResponseV2Schema)
      .meta({
        description:
          'An array of marketing event public read responses, each containing details about a specific marketing event.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging = z.infer<
  typeof CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema
>

export const SearchPublicResponseWrapperSchema = z
  .object({
    appId: z
      .int32()
      .meta({
        description: 'The ID of the source application of the marketing event',
        examples: [null],
      }),
    externalAccountId: z
      .string()
      .meta({
        description:
          'The account ID associated with this marketing event in the external application',
        examples: [null],
      }),
    externalEventId: z
      .string()
      .meta({
        description: 'The ID of the marketing event in the external event application',
        examples: [null],
      }),
    objectId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SearchPublicResponseWrapper = z.infer<typeof SearchPublicResponseWrapperSchema>

export const CollectionResponseSearchPublicResponseWrapperNoPagingSchema = z
  .object({
    results: z
      .array(SearchPublicResponseWrapperSchema)
      .meta({
        description:
          'An array of search result objects, each represented by a SearchPublicResponseWrapper. This property contains the search results returned by the API.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseSearchPublicResponseWrapperNoPaging = z.infer<
  typeof CollectionResponseSearchPublicResponseWrapperNoPagingSchema
>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string that serves as a cursor indicating the position before the first item in the current set of results, used to fetch the previous set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const MarketingEventIdentifiersResponseSchema = z
  .object({
    appInfo: AppInfoSchema.exactOptional(),
    externalAccountId: z
      .string()
      .meta({
        description:
          'The accountId that is associated with this marketing event in the external event application',
        examples: [null],
      })
      .exactOptional(),
    externalEventId: z
      .string()
      .meta({
        description:
          'The ID that is associated with this marketing event in the external event application',
        examples: [null],
      }),
    marketingEventName: z
      .string()
      .meta({ description: 'The name of the marketing event', examples: [null] }),
    objectId: z
      .string()
      .meta({
        description: 'The internal ID of the marketing event in HubSpot CRM',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MarketingEventIdentifiersResponse = z.infer<
  typeof MarketingEventIdentifiersResponseSchema
>

export const CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(MarketingEventIdentifiersResponseSchema)
      .meta({
        description:
          'An array containing the marketing event identifiers. Each item in the array is a MarketingEventIdentifiersResponse object.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of marketing event identifiers.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalMarketingEventIdentifiersResponse = z.infer<
  typeof CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema
>

export const ContactAssociationSchema = z
  .object({
    contactId: z
      .string()
      .meta({ description: 'The internal ID of the contact in HubSpot', examples: [null] }),
    email: z
      .string()
      .meta({ description: 'The email of the contact in HubSpot', examples: [null] }),
    firstname: z
      .string()
      .meta({ description: 'The first name of the contact in HubSpot', examples: [null] })
      .exactOptional(),
    lastname: z
      .string()
      .meta({ description: 'The last name of the contact in HubSpot', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactAssociation = z.infer<typeof ContactAssociationSchema>

export const MarketingEventAssociationSchema = z
  .object({
    externalAccountId: z
      .string()
      .meta({
        description:
          'The account ID that is associated with this marketing event in the external event application',
        examples: [null],
      })
      .exactOptional(),
    externalEventId: z
      .string()
      .meta({
        description:
          'The event ID that is associated with this marketing event in the external event application',
        examples: [null],
      })
      .exactOptional(),
    marketingEventId: z
      .string()
      .meta({ description: 'The internal ID of the marketing event in HubSpot', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'The name of the marketing event in HubSpot', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventAssociation = z.infer<typeof MarketingEventAssociationSchema>

export const ParticipationAssociationsSchema = z
  .object({ contact: ContactAssociationSchema, marketingEvent: MarketingEventAssociationSchema })
  .meta({ examples: [null] })

export type ParticipationAssociations = z.infer<typeof ParticipationAssociationsSchema>

export const ParticipationPropertiesSchema = z
  .object({
    attendanceDurationSeconds: z
      .int32()
      .meta({ description: 'The number of seconds the participation lasted', examples: [null] })
      .exactOptional(),
    attendancePercentage: z
      .string()
      .meta({
        description: 'Percentage of the participation duration relative to the event duration',
        examples: [null],
      })
      .exactOptional(),
    attendanceState: z
      .enum(['ATTENDED', 'CANCELLED', 'EMPTY', 'NO_SHOW', 'REGISTERED'])
      .meta({ description: 'The state of the participation', examples: [null] }),
    occurredAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of when the participation occurred', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ParticipationProperties = z.infer<typeof ParticipationPropertiesSchema>

export const ParticipationBreakdownSchema = z
  .object({
    associations: ParticipationAssociationsSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation time and date of the target marketing event',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The internal ID of the target marketing event', examples: [null] }),
    properties: ParticipationPropertiesSchema,
  })
  .meta({ examples: [null] })

export type ParticipationBreakdown = z.infer<typeof ParticipationBreakdownSchema>

export const CollectionResponseWithTotalParticipationBreakdownSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(ParticipationBreakdownSchema)
      .meta({
        description:
          'An array of participation breakdown objects, each detailing a specific participation instance.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'An integer representing the total number of participation breakdowns available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalParticipationBreakdown = z.infer<
  typeof CollectionResponseWithTotalParticipationBreakdownSchema
>

export const PublicListSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the creation of the list', examples: [null] })
      .exactOptional(),
    createdById: z
      .string()
      .meta({ description: 'The ID of the user who created the list', examples: [null] })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the deletion of the list', examples: [null] })
      .exactOptional(),
    filtersUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last update of the list filters', examples: [null] })
      .exactOptional(),
    listId: z.string().meta({ description: 'An internal ID of the list', examples: [null] }),
    listVersion: z
      .int32()
      .meta({ description: 'A number that represents a version of the list', examples: [null] }),
    name: z.string().meta({ description: 'The name of the list', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({ description: 'The internal ID of the object type of the list', examples: [null] }),
    processingStatus: z
      .string()
      .meta({
        description: 'Represents the current processing status of the list',
        examples: [null],
      }),
    processingType: z
      .string()
      .meta({ description: 'Processing type of the list', examples: [null] }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the result list', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last update of the list', examples: [null] })
      .exactOptional(),
    updatedById: z
      .string()
      .meta({ description: 'The ID of the user who last updated the list', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicList = z.infer<typeof PublicListSchema>

export const CollectionResponseWithTotalPublicListSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicListSchema)
      .meta({
        description:
          'An array of public lists, where each list contains details such as list ID, version, name, and processing status.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of public lists available. It is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicList = z.infer<
  typeof CollectionResponseWithTotalPublicListSchema
>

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

export const EventDetailSettingsSchema = z
  .object({
    appId: z
      .int32()
      .meta({ description: 'The id of the application the settings are for', examples: [null] }),
    eventDetailsUrl: z
      .string()
      .meta({
        description: 'The url that will be used to fetch marketing event details by id',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type EventDetailSettings = z.infer<typeof EventDetailSettingsSchema>

export const EventDetailSettingsUrlSchema = z
  .object({
    eventDetailsUrl: z
      .string()
      .meta({
        description:
          'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type EventDetailSettingsUrl = z.infer<typeof EventDetailSettingsUrlSchema>

export const MarketingEventCompleteRequestParamsSchema = z
  .object({
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end date and time of the marketing event in ISO 8601 format',
        examples: [null],
      }),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start date and time of the marketing event in ISO 8601 format',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MarketingEventCompleteRequestParams = z.infer<
  typeof MarketingEventCompleteRequestParamsSchema
>

export const MarketingEventDefaultResponseSchema = z
  .object({
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event.', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event.', examples: [null] }),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event.', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'The URL in the external event application where the marketing event can be managed.',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The ID of the marketing event CRM object', examples: [null] })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type MarketingEventDefaultResponse = z.infer<typeof MarketingEventDefaultResponseSchema>

export const MarketingEventPublicReadResponseSchema = z
  .object({
    attendees: z
      .int32()
      .meta({
        description: 'The number of HubSpot contacts that attended this marketing event.',
        examples: [null],
      }),
    cancellations: z
      .int32()
      .meta({
        description:
          'The number of HubSpot contacts that registered for this marketing event, but later cancelled their registration.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation date and time of the marketing event.',
        examples: [null],
      }),
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled.',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed.',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event.', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event.', examples: [null] }),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event.', examples: [null] }),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event.', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      })
      .exactOptional(),
    externalEventId: z
      .string()
      .meta({
        description: 'The id of the marketing event in the external event application.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The ID of the marketing event CRM object.', examples: [null] }),
    noShows: z
      .int32()
      .meta({
        description:
          'The number of HubSpot contacts that registered for this marketing event, but did not attend. This field only had a value when the event is over.',
        examples: [null],
      }),
    objectId: z
      .string()
      .meta({ description: 'The ID of the marketing event CRM object.', examples: [null] })
      .exactOptional(),
    registrants: z
      .int32()
      .meta({
        description: 'The number of HubSpot contacts that registered for this marketing event.',
        examples: [null],
      }),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The update date and time of the marketing event.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicReadResponse = z.infer<
  typeof MarketingEventPublicReadResponseSchema
>

export const MarketingEventPublicUpdateRequestV2Schema = z
  .object({
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description: 'An array of custom properties associated with the event.',
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event', examples: [null] })
      .exactOptional(),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event', examples: [null] })
      .exactOptional(),
    eventType: z
      .string()
      .meta({ description: 'The type of the marketing event', examples: [null] })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed',
        examples: [null],
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type MarketingEventPublicUpdateRequestV2 = z.infer<
  typeof MarketingEventPublicUpdateRequestV2Schema
>

export const MarketingEventUpdateRequestParamsSchema = z
  .object({
    customProperties: z
      .array(PropertyValueSchema)
      .meta({
        description:
          "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
        examples: [null],
      }),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
      .exactOptional(),
    eventCancelled: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been cancelled. Defaults to `false`',
        examples: [null],
      })
      .exactOptional(),
    eventCompleted: z
      .boolean()
      .meta({
        description: 'Indicates if the marketing event has been completed. Defaults to `false`',
        examples: [null],
      })
      .exactOptional(),
    eventDescription: z
      .string()
      .meta({ description: 'The description of the marketing event.', examples: [null] })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The name of the marketing event.', examples: [null] })
      .exactOptional(),
    eventOrganizer: z
      .string()
      .meta({ description: 'The name of the organizer of the marketing event.', examples: [null] })
      .exactOptional(),
    eventType: z
      .string()
      .meta({
        description:
          'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
        examples: [null],
      })
      .exactOptional(),
    eventUrl: z
      .string()
      .meta({
        description:
          'A URL in the external event application where the marketing event can be managed.',
        examples: [null],
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date and time of the marketing event.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type MarketingEventUpdateRequestParams = z.infer<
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
      .default(10)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
})

export const getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler =
  defineHandler({
    param: z.object({
      externalAccountId: z.string().meta({ examples: [null] }),
      externalEventId: z.string().meta({ examples: [null] }),
    }),
    response: CollectionResponseWithTotalPublicListSchema,
  })

export const putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: z.object({
      externalAccountId: z.string().meta({ examples: [null] }),
      externalEventId: z.string().meta({ examples: [null] }),
      listId: z.string().meta({ examples: [null] }),
    }),
  })

export const deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler =
  defineHandler({
    param: z.object({
      externalAccountId: z.string().meta({ examples: [null] }),
      externalEventId: z.string().meta({ examples: [null] }),
      listId: z.string().meta({ examples: [null] }),
    }),
  })

export const getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler =
  defineHandler({
    param: z.object({ marketingEventId: z.string().meta({ examples: [null] }) }),
    response: CollectionResponseWithTotalPublicListSchema,
  })

export const putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: z.object({
      listId: z.string().meta({ examples: [null] }),
      marketingEventId: z.string().meta({ examples: [null] }),
    }),
  })

export const deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler =
  defineHandler({
    param: z.object({
      listId: z.string().meta({ examples: [null] }),
      marketingEventId: z.string().meta({ examples: [null] }),
    }),
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler =
  defineHandler({
    param: z.object({
      externalEventId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    query: z.object({
      externalAccountId: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    json: BatchInputMarketingEventSubscriberSchema,
    response: BatchResponseSubscriberVidResponseSchema,
  })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler =
  defineHandler({
    param: z.object({
      externalEventId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    query: z.object({
      externalAccountId: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    json: BatchInputMarketingEventEmailSubscriberSchema,
    response: BatchResponseSubscriberEmailResponseSchema,
  })

export const postMarketingMarketingEvents202609BatchArchiveHandler = defineHandler({
  json: BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
})

export const postMarketingMarketingEvents202609BatchUpdateHandler = defineHandler({
  json: BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  response: z.union([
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
  query: z.object({ q: z.string().meta({ examples: [null] }) }),
  response: CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
})

export const postMarketingMarketingEvents202609EventsUpsertHandler = defineHandler({
  json: BatchInputMarketingEventCreateRequestParamsSchema,
  response: BatchResponseMarketingEventPublicDefaultResponseSchema,
})

export const getMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
  response: MarketingEventPublicReadResponseSchema,
})

export const putMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  json: MarketingEventCreateRequestParamsSchema,
  response: MarketingEventPublicDefaultResponseSchema,
})

export const deleteMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
})

export const patchMarketingMarketingEvents202609EventsExternalEventIdHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
  json: MarketingEventUpdateRequestParamsSchema,
  response: MarketingEventPublicDefaultResponseSchema,
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
  response: MarketingEventDefaultResponseSchema,
})

export const postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler = defineHandler(
  {
    param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
    query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
    json: MarketingEventCompleteRequestParamsSchema,
    response: MarketingEventDefaultResponseSchema,
  },
)

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler =
  defineHandler({
    param: z.object({
      externalEventId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
    json: BatchInputMarketingEventEmailSubscriberSchema,
  })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler =
  defineHandler({
    param: z.object({
      externalEventId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    query: z.object({ externalAccountId: z.string().meta({ examples: [null] }) }),
    json: BatchInputMarketingEventSubscriberSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler =
  defineHandler({
    param: z.object({ contactIdentifier: z.string().meta({ examples: [null] }) }),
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
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      state: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler =
  defineHandler({
    param: z.object({
      externalAccountId: z.string().meta({ examples: [null] }),
      externalEventId: z.string().meta({ examples: [null] }),
    }),
    response: AttendanceCountersSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler =
  defineHandler({
    param: z.object({
      externalAccountId: z.string().meta({ examples: [null] }),
      externalEventId: z.string().meta({ examples: [null] }),
    }),
    query: z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      contactIdentifier: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      state: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler = defineHandler(
  {
    param: z.object({
      marketingEventId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: AttendanceCountersSchema,
  },
)

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler =
  defineHandler({
    param: z.object({
      marketingEventId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      contactIdentifier: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      state: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: CollectionResponseWithTotalParticipationBreakdownSchema,
  })

export const getMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: EventDetailSettingsSchema,
})

export const postMarketingMarketingEvents202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: EventDetailSettingsUrlSchema,
  response: EventDetailSettingsSchema,
})

export const getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler = defineHandler({
  param: z.object({ externalEventId: z.string().meta({ examples: [null] }) }),
  response: CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
})

export const getMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  response: MarketingEventPublicReadResponseV2Schema,
})

export const deleteMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const patchMarketingMarketingEvents202609ObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  json: MarketingEventPublicUpdateRequestV2Schema,
  response: MarketingEventPublicDefaultResponseV2Schema,
})

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputMarketingEventSubscriberSchema,
    response: BatchResponseSubscriberVidResponseSchema,
  })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      subscriberState: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputMarketingEventEmailSubscriberSchema,
    response: BatchResponseSubscriberEmailResponseSchema,
  })
