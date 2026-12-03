import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema = type({
  'delayedDeviceDoze?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were delayed because the device was in doze mode. Only [normal priority messages](https://firebase.google.com/docs/cloud-messaging/concept-options#setting-the-priority-of-a-message) should be delayed due to doze mode.',
    ),
  'delayedDeviceOffline?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were delayed because the target device was not connected at the time of sending. These messages were eventually delivered when the device reconnected.',
    ),
  'delayedMessageThrottled?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were delayed due to message throttling, such as [collapsible message throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_throttling) or [maximum message rate throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#device_throttling).',
    ),
  'delayedUserStopped?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were delayed because the intended device user-profile was [stopped](https://firebase.google.com/docs/cloud-messaging/android/receive#handling_messages) on the target device at the time of the send. The messages were eventually delivered when the user-profile was started again.',
    ),
  'deliveredNoDelay?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were delivered to the device without delay from the FCM system.',
    ),
}).describe(
  'Overview of delivery performance for messages that were successfully delivered. All percentages are calculated with countMessagesAccepted as the denominator. These categories are not mutually exclusive; a message can be delayed for multiple reasons.',
)

export type GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents =
  typeof GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema.infer

export const GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema = type({
  'priorityLowered?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that had their priority lowered from high to normal. See [documentation for setting message priority](https://firebase.google.com/docs/cloud-messaging/android/message-priority).',
    ),
}).describe(
  'Additional information about message delivery. All percentages are calculated with countMessagesAccepted as the denominator.',
)

export type GoogleFirebaseFcmDataV1beta1MessageInsightPercents =
  typeof GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema.infer

export const GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema = type({
  'delivered?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of all accepted messages that were successfully delivered to the device.',
    ),
  'droppedAppForceStopped?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were dropped because the application was force stopped on the device at the time of delivery and retries were unsuccessful.',
    ),
  'droppedDeviceInactive?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were dropped because the target device is inactive. FCM will drop messages if the target device is deemed inactive by our servers. If a device does reconnect, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
    ),
  'droppedTooManyPendingMessages?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of accepted messages that were dropped due to [too many undelivered non-collapsible messages](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_and_non-collapsible_messages). Specifically, each app instance can only have 100 pending messages stored on our servers for a device which is disconnected. When that device reconnects, those messages are delivered. When there are more than the maximum pending messages, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
    ),
  'pending?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percentage of messages accepted on this day that were not dropped and not delivered, due to the device being disconnected (as of the end of the America/Los_Angeles day when the message was sent to FCM). A portion of these messages will be delivered the next day when the device connects but others may be destined to devices that ultimately never reconnect.',
    ),
}).describe(
  'Percentage breakdown of message delivery outcomes. These categories are mutually exclusive. All percentages are calculated with countMessagesAccepted as the denominator. These categories may not account for all message outcomes.',
)

export type GoogleFirebaseFcmDataV1beta1MessageOutcomePercents =
  typeof GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema.infer

export const GoogleFirebaseFcmDataV1beta1DataSchema = type({
  'countMessagesAccepted?': type('string').describe(
    'Count of messages accepted by FCM intended to Android devices. The targeted device must have opted in to the collection of usage and diagnostic information.',
  ),
  'deliveryPerformancePercents?':
    GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema.describe(
      'Additional information about delivery performance for messages that were successfully delivered.',
    ),
  'messageInsightPercents?': GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema.describe(
    'Additional general insights about message delivery.',
  ),
  'messageOutcomePercents?': GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema.describe(
    'Mutually exclusive breakdown of message delivery outcomes.',
  ),
}).describe('Data detailing messaging delivery')

export type GoogleFirebaseFcmDataV1beta1Data = typeof GoogleFirebaseFcmDataV1beta1DataSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema = type({
  'analyticsLabel?': type('string').describe(
    'The analytics label associated with the messages sent. All messages sent without an analytics label will be grouped together in a single entry.',
  ),
  'appId?': type('string').describe('The app ID to which the messages were sent.'),
  'data?': GoogleFirebaseFcmDataV1beta1DataSchema.describe(
    'The data for the specified appId, date, and analyticsLabel.',
  ),
  'date?': GoogleTypeDateSchema.describe('The date represented by this entry.'),
}).describe('Message delivery data for a given date, app, and analytics label combination.')

export type GoogleFirebaseFcmDataV1beta1AndroidDeliveryData =
  typeof GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema.infer

export const GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema = type({
  'androidDeliveryData?': type(GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema)
    .array()
    .describe(
      'The delivery data for the provided app. There will be one entry per combination of app, date, and analytics label.',
    ),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListAndroidDeliveryData.')

export type GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse =
  typeof GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema['~standard'],
  },
})
