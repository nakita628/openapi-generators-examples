import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema = z
  .object({
    delayedDeviceDoze: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were delayed because the device was in doze mode. Only [normal priority messages](https://firebase.google.com/docs/cloud-messaging/concept-options#setting-the-priority-of-a-message) should be delayed due to doze mode.',
      })
      .exactOptional(),
    delayedDeviceOffline: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were delayed because the target device was not connected at the time of sending. These messages were eventually delivered when the device reconnected.',
      })
      .exactOptional(),
    delayedMessageThrottled: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were delayed due to message throttling, such as [collapsible message throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_throttling) or [maximum message rate throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#device_throttling).',
      })
      .exactOptional(),
    delayedUserStopped: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were delayed because the intended device user-profile was [stopped](https://firebase.google.com/docs/cloud-messaging/android/receive#handling_messages) on the target device at the time of the send. The messages were eventually delivered when the user-profile was started again.',
      })
      .exactOptional(),
    deliveredNoDelay: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were delivered to the device without delay from the FCM system.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Overview of delivery performance for messages that were successfully delivered. All percentages are calculated with countMessagesAccepted as the denominator. These categories are not mutually exclusive; a message can be delayed for multiple reasons.',
  })

export type GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema = z
  .object({
    priorityLowered: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that had their priority lowered from high to normal. See [documentation for setting message priority](https://firebase.google.com/docs/cloud-messaging/android/message-priority).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional information about message delivery. All percentages are calculated with countMessagesAccepted as the denominator.',
  })

export type GoogleFirebaseFcmDataV1beta1MessageInsightPercents = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema = z
  .object({
    delivered: z
      .float32()
      .meta({
        description:
          'The percentage of all accepted messages that were successfully delivered to the device.',
      })
      .exactOptional(),
    droppedAppForceStopped: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were dropped because the application was force stopped on the device at the time of delivery and retries were unsuccessful.',
      })
      .exactOptional(),
    droppedDeviceInactive: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were dropped because the target device is inactive. FCM will drop messages if the target device is deemed inactive by our servers. If a device does reconnect, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
      })
      .exactOptional(),
    droppedTooManyPendingMessages: z
      .float32()
      .meta({
        description:
          'The percentage of accepted messages that were dropped due to [too many undelivered non-collapsible messages](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_and_non-collapsible_messages). Specifically, each app instance can only have 100 pending messages stored on our servers for a device which is disconnected. When that device reconnects, those messages are delivered. When there are more than the maximum pending messages, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
      })
      .exactOptional(),
    pending: z
      .float32()
      .meta({
        description:
          'The percentage of messages accepted on this day that were not dropped and not delivered, due to the device being disconnected (as of the end of the America/Los_Angeles day when the message was sent to FCM). A portion of these messages will be delivered the next day when the device connects but others may be destined to devices that ultimately never reconnect.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Percentage breakdown of message delivery outcomes. These categories are mutually exclusive. All percentages are calculated with countMessagesAccepted as the denominator. These categories may not account for all message outcomes.',
  })

export type GoogleFirebaseFcmDataV1beta1MessageOutcomePercents = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1DataSchema = z
  .object({
    countMessagesAccepted: z
      .string()
      .meta({
        description:
          'Count of messages accepted by FCM intended to Android devices. The targeted device must have opted in to the collection of usage and diagnostic information.',
      })
      .exactOptional(),
    deliveryPerformancePercents: GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema.meta(
      {
        description:
          'Additional information about delivery performance for messages that were successfully delivered.',
      },
    ).exactOptional(),
    messageInsightPercents: GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema.meta({
      description: 'Additional general insights about message delivery.',
    }).exactOptional(),
    messageOutcomePercents: GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema.meta({
      description: 'Mutually exclusive breakdown of message delivery outcomes.',
    }).exactOptional(),
  })
  .meta({ description: 'Data detailing messaging delivery' })

export type GoogleFirebaseFcmDataV1beta1Data = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1DataSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema = z
  .object({
    analyticsLabel: z
      .string()
      .meta({
        description:
          'The analytics label associated with the messages sent. All messages sent without an analytics label will be grouped together in a single entry.',
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The app ID to which the messages were sent.' })
      .exactOptional(),
    data: GoogleFirebaseFcmDataV1beta1DataSchema.meta({
      description: 'The data for the specified appId, date, and analyticsLabel.',
    }).exactOptional(),
    date: GoogleTypeDateSchema.meta({
      description: 'The date represented by this entry.',
    }).exactOptional(),
  })
  .meta({
    description: 'Message delivery data for a given date, app, and analytics label combination.',
  })

export type GoogleFirebaseFcmDataV1beta1AndroidDeliveryData = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema
>

export const GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema = z
  .object({
    androidDeliveryData: z
      .array(GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema)
      .meta({
        description:
          'The delivery data for the provided app. There will be one entry per combination of app, date, and analytics label.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListAndroidDeliveryData.' })

export type GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse = z.infer<
  typeof GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1ParentDeliveryDataHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema,
})
