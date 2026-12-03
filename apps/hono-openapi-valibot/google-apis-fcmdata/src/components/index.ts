import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        delayedDeviceDoze: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were delayed because the device was in doze mode. Only [normal priority messages](https://firebase.google.com/docs/cloud-messaging/concept-options#setting-the-priority-of-a-message) should be delayed due to doze mode.',
          ),
        ),
        delayedDeviceOffline: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were delayed because the target device was not connected at the time of sending. These messages were eventually delivered when the device reconnected.',
          ),
        ),
        delayedMessageThrottled: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were delayed due to message throttling, such as [collapsible message throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_throttling) or [maximum message rate throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#device_throttling).',
          ),
        ),
        delayedUserStopped: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were delayed because the intended device user-profile was [stopped](https://firebase.google.com/docs/cloud-messaging/android/receive#handling_messages) on the target device at the time of the send. The messages were eventually delivered when the user-profile was started again.',
          ),
        ),
        deliveredNoDelay: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were delivered to the device without delay from the FCM system.',
          ),
        ),
      }),
    ),
    v.description(
      'Overview of delivery performance for messages that were successfully delivered. All percentages are calculated with countMessagesAccepted as the denominator. These categories are not mutually exclusive; a message can be delayed for multiple reasons.',
    ),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents' }),
)

export type GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        priorityLowered: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that had their priority lowered from high to normal. See [documentation for setting message priority](https://firebase.google.com/docs/cloud-messaging/android/message-priority).',
          ),
        ),
      }),
    ),
    v.description(
      'Additional information about message delivery. All percentages are calculated with countMessagesAccepted as the denominator.',
    ),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1MessageInsightPercents' }),
)

export type GoogleFirebaseFcmDataV1beta1MessageInsightPercents = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        delivered: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of all accepted messages that were successfully delivered to the device.',
          ),
        ),
        droppedAppForceStopped: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were dropped because the application was force stopped on the device at the time of delivery and retries were unsuccessful.',
          ),
        ),
        droppedDeviceInactive: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were dropped because the target device is inactive. FCM will drop messages if the target device is deemed inactive by our servers. If a device does reconnect, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
          ),
        ),
        droppedTooManyPendingMessages: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of accepted messages that were dropped due to [too many undelivered non-collapsible messages](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_and_non-collapsible_messages). Specifically, each app instance can only have 100 pending messages stored on our servers for a device which is disconnected. When that device reconnects, those messages are delivered. When there are more than the maximum pending messages, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
          ),
        ),
        pending: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of messages accepted on this day that were not dropped and not delivered, due to the device being disconnected (as of the end of the America/Los_Angeles day when the message was sent to FCM). A portion of these messages will be delivered the next day when the device connects but others may be destined to devices that ultimately never reconnect.',
          ),
        ),
      }),
    ),
    v.description(
      'Percentage breakdown of message delivery outcomes. These categories are mutually exclusive. All percentages are calculated with countMessagesAccepted as the denominator. These categories may not account for all message outcomes.',
    ),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1MessageOutcomePercents' }),
)

export type GoogleFirebaseFcmDataV1beta1MessageOutcomePercents = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1DataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        countMessagesAccepted: v.pipe(
          v.string(),
          v.description(
            'Count of messages accepted by FCM intended to Android devices. The targeted device must have opted in to the collection of usage and diagnostic information.',
          ),
        ),
        deliveryPerformancePercents: v.pipe(
          GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema,
          v.description(
            'Additional information about delivery performance for messages that were successfully delivered.',
          ),
        ),
        messageInsightPercents: v.pipe(
          GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema,
          v.description('Additional general insights about message delivery.'),
        ),
        messageOutcomePercents: v.pipe(
          GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema,
          v.description('Mutually exclusive breakdown of message delivery outcomes.'),
        ),
      }),
    ),
    v.description('Data detailing messaging delivery'),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1Data' }),
)

export type GoogleFirebaseFcmDataV1beta1Data = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1DataSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeDate' }),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyticsLabel: v.pipe(
          v.string(),
          v.description(
            'The analytics label associated with the messages sent. All messages sent without an analytics label will be grouped together in a single entry.',
          ),
        ),
        appId: v.pipe(v.string(), v.description('The app ID to which the messages were sent.')),
        data: v.pipe(
          GoogleFirebaseFcmDataV1beta1DataSchema,
          v.description('The data for the specified appId, date, and analyticsLabel.'),
        ),
        date: v.pipe(GoogleTypeDateSchema, v.description('The date represented by this entry.')),
      }),
    ),
    v.description('Message delivery data for a given date, app, and analytics label combination.'),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1AndroidDeliveryData' }),
)

export type GoogleFirebaseFcmDataV1beta1AndroidDeliveryData = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema
>

export const GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidDeliveryData: v.pipe(
          v.array(GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema),
          v.description(
            'The delivery data for the provided app. There will be one entry per combination of app, date, and analytics label.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description('Response message for ListAndroidDeliveryData.'),
  ),
  v.metadata({ ref: 'GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse' }),
)

export type GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse = v.InferOutput<
  typeof GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
