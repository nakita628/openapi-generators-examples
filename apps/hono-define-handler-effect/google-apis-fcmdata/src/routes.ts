import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema = Schema.Struct({
  delayedDeviceDoze: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were delayed because the device was in doze mode. Only [normal priority messages](https://firebase.google.com/docs/cloud-messaging/concept-options#setting-the-priority-of-a-message) should be delayed due to doze mode.',
    }),
  ),
  delayedDeviceOffline: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were delayed because the target device was not connected at the time of sending. These messages were eventually delivered when the device reconnected.',
    }),
  ),
  delayedMessageThrottled: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were delayed due to message throttling, such as [collapsible message throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_throttling) or [maximum message rate throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#device_throttling).',
    }),
  ),
  delayedUserStopped: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were delayed because the intended device user-profile was [stopped](https://firebase.google.com/docs/cloud-messaging/android/receive#handling_messages) on the target device at the time of the send. The messages were eventually delivered when the user-profile was started again.',
    }),
  ),
  deliveredNoDelay: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were delivered to the device without delay from the FCM system.',
    }),
  ),
}).annotate({
  description:
    'Overview of delivery performance for messages that were successfully delivered. All percentages are calculated with countMessagesAccepted as the denominator. These categories are not mutually exclusive; a message can be delayed for multiple reasons.',
})

export type GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema = Schema.Struct({
  priorityLowered: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that had their priority lowered from high to normal. See [documentation for setting message priority](https://firebase.google.com/docs/cloud-messaging/android/message-priority).',
    }),
  ),
}).annotate({
  description:
    'Additional information about message delivery. All percentages are calculated with countMessagesAccepted as the denominator.',
})

export type GoogleFirebaseFcmDataV1beta1MessageInsightPercents = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema = Schema.Struct({
  delivered: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of all accepted messages that were successfully delivered to the device.',
    }),
  ),
  droppedAppForceStopped: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were dropped because the application was force stopped on the device at the time of delivery and retries were unsuccessful.',
    }),
  ),
  droppedDeviceInactive: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were dropped because the target device is inactive. FCM will drop messages if the target device is deemed inactive by our servers. If a device does reconnect, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
    }),
  ),
  droppedTooManyPendingMessages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of accepted messages that were dropped due to [too many undelivered non-collapsible messages](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_and_non-collapsible_messages). Specifically, each app instance can only have 100 pending messages stored on our servers for a device which is disconnected. When that device reconnects, those messages are delivered. When there are more than the maximum pending messages, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
    }),
  ),
  pending: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percentage of messages accepted on this day that were not dropped and not delivered, due to the device being disconnected (as of the end of the America/Los_Angeles day when the message was sent to FCM). A portion of these messages will be delivered the next day when the device connects but others may be destined to devices that ultimately never reconnect.',
    }),
  ),
}).annotate({
  description:
    'Percentage breakdown of message delivery outcomes. These categories are mutually exclusive. All percentages are calculated with countMessagesAccepted as the denominator. These categories may not account for all message outcomes.',
})

export type GoogleFirebaseFcmDataV1beta1MessageOutcomePercents = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1DataSchema = Schema.Struct({
  countMessagesAccepted: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of messages accepted by FCM intended to Android devices. The targeted device must have opted in to the collection of usage and diagnostic information.',
    }),
  ),
  deliveryPerformancePercents: Schema.optionalKey(
    GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema.annotate({
      description:
        'Additional information about delivery performance for messages that were successfully delivered.',
    }),
  ),
  messageInsightPercents: Schema.optionalKey(
    GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema.annotate({
      description: 'Additional general insights about message delivery.',
    }),
  ),
  messageOutcomePercents: Schema.optionalKey(
    GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema.annotate({
      description: 'Mutually exclusive breakdown of message delivery outcomes.',
    }),
  ),
}).annotate({ description: 'Data detailing messaging delivery' })

export type GoogleFirebaseFcmDataV1beta1Data = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1DataSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema = Schema.Struct({
  analyticsLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The analytics label associated with the messages sent. All messages sent without an analytics label will be grouped together in a single entry.',
    }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The app ID to which the messages were sent.' }),
  ),
  data: Schema.optionalKey(
    GoogleFirebaseFcmDataV1beta1DataSchema.annotate({
      description: 'The data for the specified appId, date, and analyticsLabel.',
    }),
  ),
  date: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({ description: 'The date represented by this entry.' }),
  ),
}).annotate({
  description: 'Message delivery data for a given date, app, and analytics label combination.',
})

export type GoogleFirebaseFcmDataV1beta1AndroidDeliveryData = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema
>

export const GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema = Schema.Struct({
  androidDeliveryData: Schema.optionalKey(
    Schema.Array(GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema).annotate({
      description:
        'The delivery data for the provided app. There will be one entry per combination of app, date, and analytics label.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListAndroidDeliveryData.' })

export type GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse = Schema.Schema.Type<
  typeof GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema,
  ),
})
