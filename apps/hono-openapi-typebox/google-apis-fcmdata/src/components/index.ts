import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema = Type.Object(
  {
    delayedDeviceDoze: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were delayed because the device was in doze mode. Only [normal priority messages](https://firebase.google.com/docs/cloud-messaging/concept-options#setting-the-priority-of-a-message) should be delayed due to doze mode.',
      }),
    ),
    delayedDeviceOffline: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were delayed because the target device was not connected at the time of sending. These messages were eventually delivered when the device reconnected.',
      }),
    ),
    delayedMessageThrottled: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were delayed due to message throttling, such as [collapsible message throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_throttling) or [maximum message rate throttling](https://firebase.google.com/docs/cloud-messaging/concept-options#device_throttling).',
      }),
    ),
    delayedUserStopped: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were delayed because the intended device user-profile was [stopped](https://firebase.google.com/docs/cloud-messaging/android/receive#handling_messages) on the target device at the time of the send. The messages were eventually delivered when the user-profile was started again.',
      }),
    ),
    deliveredNoDelay: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were delivered to the device without delay from the FCM system.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents',
    description:
      'Overview of delivery performance for messages that were successfully delivered. All percentages are calculated with countMessagesAccepted as the denominator. These categories are not mutually exclusive; a message can be delayed for multiple reasons.',
  },
)

export type GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents = Static<
  typeof GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema = Type.Object(
  {
    priorityLowered: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that had their priority lowered from high to normal. See [documentation for setting message priority](https://firebase.google.com/docs/cloud-messaging/android/message-priority).',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseFcmDataV1beta1MessageInsightPercents',
    description:
      'Additional information about message delivery. All percentages are calculated with countMessagesAccepted as the denominator.',
  },
)

export type GoogleFirebaseFcmDataV1beta1MessageInsightPercents = Static<
  typeof GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema = Type.Object(
  {
    delivered: Type.Optional(
      Type.Number({
        description:
          'The percentage of all accepted messages that were successfully delivered to the device.',
      }),
    ),
    droppedAppForceStopped: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were dropped because the application was force stopped on the device at the time of delivery and retries were unsuccessful.',
      }),
    ),
    droppedDeviceInactive: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were dropped because the target device is inactive. FCM will drop messages if the target device is deemed inactive by our servers. If a device does reconnect, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
      }),
    ),
    droppedTooManyPendingMessages: Type.Optional(
      Type.Number({
        description:
          'The percentage of accepted messages that were dropped due to [too many undelivered non-collapsible messages](https://firebase.google.com/docs/cloud-messaging/concept-options#collapsible_and_non-collapsible_messages). Specifically, each app instance can only have 100 pending messages stored on our servers for a device which is disconnected. When that device reconnects, those messages are delivered. When there are more than the maximum pending messages, we call [OnDeletedMessages()](https://firebase.google.com/docs/cloud-messaging/android/receive#override-ondeletedmessages) in our SDK instead of delivering the messages.',
      }),
    ),
    pending: Type.Optional(
      Type.Number({
        description:
          'The percentage of messages accepted on this day that were not dropped and not delivered, due to the device being disconnected (as of the end of the America/Los_Angeles day when the message was sent to FCM). A portion of these messages will be delivered the next day when the device connects but others may be destined to devices that ultimately never reconnect.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseFcmDataV1beta1MessageOutcomePercents',
    description:
      'Percentage breakdown of message delivery outcomes. These categories are mutually exclusive. All percentages are calculated with countMessagesAccepted as the denominator. These categories may not account for all message outcomes.',
  },
)

export type GoogleFirebaseFcmDataV1beta1MessageOutcomePercents = Static<
  typeof GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema
>

export const GoogleFirebaseFcmDataV1beta1DataSchema = Type.Object(
  {
    countMessagesAccepted: Type.Optional(
      Type.String({
        description:
          'Count of messages accepted by FCM intended to Android devices. The targeted device must have opted in to the collection of usage and diagnostic information.',
      }),
    ),
    deliveryPerformancePercents: Type.Optional(
      GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema,
    ),
    messageInsightPercents: Type.Optional(GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema),
    messageOutcomePercents: Type.Optional(GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema),
  },
  { ref: 'GoogleFirebaseFcmDataV1beta1Data', description: 'Data detailing messaging delivery' },
)

export type GoogleFirebaseFcmDataV1beta1Data = Static<typeof GoogleFirebaseFcmDataV1beta1DataSchema>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema = Type.Object(
  {
    analyticsLabel: Type.Optional(
      Type.String({
        description:
          'The analytics label associated with the messages sent. All messages sent without an analytics label will be grouped together in a single entry.',
      }),
    ),
    appId: Type.Optional(
      Type.String({ description: 'The app ID to which the messages were sent.' }),
    ),
    data: Type.Optional(GoogleFirebaseFcmDataV1beta1DataSchema),
    date: Type.Optional(GoogleTypeDateSchema),
  },
  {
    ref: 'GoogleFirebaseFcmDataV1beta1AndroidDeliveryData',
    description: 'Message delivery data for a given date, app, and analytics label combination.',
  },
)

export type GoogleFirebaseFcmDataV1beta1AndroidDeliveryData = Static<
  typeof GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema
>

export const GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema = Type.Object(
  {
    androidDeliveryData: Type.Optional(
      Type.Array(GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema, {
        description:
          'The delivery data for the provided app. There will be one entry per combination of app, date, and analytics label.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse',
    description: 'Response message for ListAndroidDeliveryData.',
  },
)

export type GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse = Static<
  typeof GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
