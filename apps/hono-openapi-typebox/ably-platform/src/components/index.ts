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

export const NotificationSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Title to display at the notification.' })),
    body: Type.Optional(
      Type.String({ description: 'Text below title on the expanded notification.' }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'Platform-specific icon for the notification.' }),
    ),
    sound: Type.Optional(
      Type.String({ description: 'Platform-specific sound for the notification.' }),
    ),
    collapseKey: Type.Optional(
      Type.String({ description: 'Platform-specific, used to group notifications together.' }),
    ),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const PushSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
      }),
    ),
    notification: Type.Optional(NotificationSchema),
    apns: Type.Optional(
      Type.Object(
        { notification: Type.Optional(NotificationSchema) },
        {
          description:
            'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        },
      ),
    ),
    fcm: Type.Optional(
      Type.Object(
        { notification: Type.Optional(NotificationSchema) },
        {
          description:
            'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        },
      ),
    ),
    web: Type.Optional(
      Type.Object(
        { notification: Type.Optional(NotificationSchema) },
        {
          description:
            'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        },
      ),
    ),
  },
  { ref: 'Push' },
)

export type Push = Static<typeof PushSchema>

export const ExtrasSchema = Type.Object(
  { push: Type.Optional(PushSchema) },
  {
    ref: 'Extras',
    description:
      'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
  },
)

export type Extras = Static<typeof ExtrasSchema>

export const MessageSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The event name, if provided.' })),
    data: Type.Optional(
      Type.String({
        description: 'The string encoded payload, with the encoding specified below.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        readOnly: true,
      }),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description:
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      }),
    ),
    clientId: Type.Optional(
      Type.String({
        description:
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
      }),
    ),
    connectionId: Type.Optional(
      Type.String({ description: 'The connection ID of the publisher of this message.' }),
    ),
    extras: Type.Optional(ExtrasSchema),
  },
  { ref: 'Message', description: 'Message object.' },
)

export type Message = Static<typeof MessageSchema>

export const PresenceMessageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique ID assigned by Ably to this presence update.',
        readOnly: true,
      }),
    ),
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABSENT'),
          Type.Literal('PRESENT'),
          Type.Literal('ENTER'),
          Type.Literal('LEAVE'),
          Type.Literal('UPDATE'),
        ],
        { description: 'The event signified by a PresenceMessage.', readOnly: true },
      ),
    ),
    data: Type.Optional(Type.String({ description: 'The presence update payload, if provided.' })),
    clientId: Type.Optional(
      Type.String({ description: 'The client ID of the publisher of this presence update.' }),
    ),
    connectionId: Type.Optional(
      Type.String({ description: 'The connection ID of the publisher of this presence update.' }),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description:
          'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      }),
    ),
    extras: Type.Optional(ExtrasSchema),
  },
  { ref: 'PresenceMessage' },
)

export type PresenceMessage = Static<typeof PresenceMessageSchema>

export const TokenRequestSchema = Type.Object(
  {
    keyName: Type.String({
      description:
        'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
      examples: ['xVLyHw.LMJZxw'],
    }),
    capability: Type.Object(
      {},
      {
        description:
          'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
        examples: [{ channel1: ['publish', 'subscribe'] }],
      },
    ),
    clientId: Type.Optional(
      Type.String({
        description:
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
      }),
    ),
    timestamp: Type.Integer({ description: 'Time of creation of the Ably TokenRequest.' }),
    nonce: Type.String({
      description:
        'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
    }),
  },
  { ref: 'TokenRequest' },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const SignedTokenRequestSchema = Type.Intersect(
  [
    TokenRequestSchema,
    Type.Object({
      mac: Type.String({
        description:
          'A signature, generated as an HMAC of each of the above components, using the key secret value.',
      }),
    }),
  ],
  { ref: 'SignedTokenRequest' },
)

export type SignedTokenRequest = Static<typeof SignedTokenRequestSchema>

export const TokenDetailsSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The Ably Token.' })),
    keyName: Type.Optional(
      Type.String({ description: 'Name of the key used to create the token' }),
    ),
    issued: Type.Optional(Type.Integer({ description: 'Timestamp of token creation.' })),
    expires: Type.Optional(Type.Integer({ description: 'Timestamp of token expiration.' })),
    capability: Type.Optional(
      Type.String({
        description: 'Regular expression representation of the capabilities of the token.',
      }),
    ),
  },
  { ref: 'TokenDetails' },
)

export type TokenDetails = Static<typeof TokenDetailsSchema>

export const OccupancySchema = Type.Object(
  {
    publishers: Type.Optional(
      Type.Integer({
        description:
          'The number of connections attached to the channel that are authorised to publish.',
      }),
    ),
    subscribers: Type.Optional(
      Type.Integer({
        description:
          'The number of connections attached that are authorised to subscribe to messages.',
      }),
    ),
    presenceSubscribers: Type.Optional(
      Type.Integer({
        description:
          'The number of connections that are authorised to subscribe to presence messages.',
      }),
    ),
    presenceConnections: Type.Optional(
      Type.Integer({
        description:
          'The number of connections that are authorised to enter members into the presence channel.',
      }),
    ),
    presenceMembers: Type.Optional(
      Type.Integer({
        description: 'The number of members currently entered into the presence channel.',
      }),
    ),
  },
  {
    ref: 'Occupancy',
    description:
      'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  },
)

export type Occupancy = Static<typeof OccupancySchema>

export const ChannelStatusSchema = Type.Object(
  {
    isActive: Type.Boolean({
      description:
        'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
    }),
    occupancy: Type.Optional(OccupancySchema),
  },
  { ref: 'ChannelStatus', description: 'A ChannelStatus instance.' },
)

export type ChannelStatus = Static<typeof ChannelStatusSchema>

export const ChannelDetailsSchema = Type.Object(
  {
    channelId: Type.String({
      description: 'The required name of the channel including any qualifier, if any.',
    }),
    region: Type.Optional(
      Type.String({
        description:
          'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
      }),
    ),
    isGlobalMaster: Type.Optional(
      Type.Boolean({
        description:
          'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
      }),
    ),
    status: Type.Optional(ChannelStatusSchema),
  },
  { ref: 'ChannelDetails' },
)

export type ChannelDetails = Static<typeof ChannelDetailsSchema>

export const RecipientSchema = Type.Object(
  {
    transportType: Type.Optional(
      Type.Union(
        [Type.Literal('apns'), Type.Literal('fcm'), Type.Literal('gcm'), Type.Literal('web')],
        { description: 'Defines which push platform is being used.' },
      ),
    ),
    deviceToken: Type.Optional(
      Type.String({ description: 'when using APNs, specifies the required device token.' }),
    ),
    registrationToken: Type.Optional(
      Type.Object(
        {
          auth: Type.Optional(
            Type.String({
              description:
                'An Elliptic curve Diffie-Hellman public key on the P-256 curve. Obtained from a PushDescription using the `getKey` method.',
            }),
          ),
          p256dh: Type.Optional(
            Type.String({
              description:
                'An authentication secret, as described by [Message Encryption for Web Push](https://datatracker.ietf.org/doc/html/draft-ietf-webpush-encryption-08).',
            }),
          ),
        },
        { description: 'when using GCM or FCM, specifies the required registration token.' },
      ),
    ),
    encryptionKey: Type.Optional(
      Type.Object(
        {},
        { description: 'when using web push, specifies the required encryptionKey.' },
      ),
    ),
    clientId: Type.Optional(
      Type.String({ description: 'Client ID of recipient', writeOnly: true }),
    ),
    deviceId: Type.Optional(
      Type.String({ description: 'Client ID of recipient', writeOnly: true }),
    ),
  },
  { ref: 'Recipient', description: 'Push recipient details for a device.' },
)

export type Recipient = Static<typeof RecipientSchema>

export const DeviceDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the device generated by the device itself.',
      }),
    ),
    clientId: Type.Optional(
      Type.String({ description: 'Optional trusted client identifier for the device.' }),
    ),
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('phone'),
          Type.Literal('tablet'),
          Type.Literal('desktop'),
          Type.Literal('tv'),
          Type.Literal('watch'),
          Type.Literal('car'),
          Type.Literal('embedded'),
        ],
        { description: 'Form factor of the push device.' },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
        },
      ),
    ),
    platform: Type.Optional(
      Type.Union([Type.Literal('ios'), Type.Literal('android'), Type.Literal('browser')], {
        description: 'Platform of the push device.',
      }),
    ),
    deviceSecret: Type.Optional(Type.String({ description: 'Secret value for the device.' })),
    'push.recipient': Type.Optional(RecipientSchema),
    'push.state': Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('Failing'), Type.Literal('Failed')], {
        description: 'the current state of the push device.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DeviceDetails' },
)

export type DeviceDetails = Static<typeof DeviceDetailsSchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: "Message explaining the error's cause." })),
    code: Type.Optional(Type.Integer({ description: 'Error code.' })),
    statusCode: Type.Optional(Type.Integer({ description: 'Status error code.' })),
    href: Type.Optional(Type.String({ description: 'Link to help with error.' })),
    serverId: Type.Optional(
      Type.String({ description: 'Server ID with which error was encountered.' }),
    ),
  },
  { ref: 'Error', description: 'Returned error from failed REST.' },
)

export type Error = Static<typeof ErrorSchema>

export const FilterStartParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const FilterEndParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'now' }))),
)
export const FilterDirectionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], { default: 'backwards' }),
    ),
  ),
)
export const ChannelIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DeviceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResponseFormatParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('json'),
      Type.Literal('jsonp'),
      Type.Literal('msgpack'),
      Type.Literal('html'),
    ]),
  ),
)

export const LinkHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '(<(.*)?>; rel=\\"(first|current|last)?\\",)*(<(.*)?>; rel=\\"(first|current|last)?\\")+',
    }),
  ),
)
export const ServerIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const ErrorCodeHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const ErrorMessageHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Basic Authentication using an [API key](https://www.ably.io/documentation/core-features/authentication#basic-authentication).',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Token Authentication using an [Ably Token](https://www.ably.io/documentation/core-features/authentication#basic-authentication), or optionally an [Ably JWT](https://www.ably.io/documentation/core-features/authentication#ably-jwt-process).',
}

export const ErrorResponse = {
  description: 'Error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
    'application/x-msgpack': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
    'text/html': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
  },
  headers: {
    'x-ably-errorcode': { $ref: '#/components/headers/ErrorCode' },
    'x-ably-errormessage': { $ref: '#/components/headers/ErrorMessage' },
    'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
  },
}
