import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NotificationSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title to display at the notification.' }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text below title on the expanded notification.' }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({ description: 'Platform-specific icon for the notification.' }),
  ),
  sound: Schema.optionalKey(
    Schema.String.annotate({ description: 'Platform-specific sound for the notification.' }),
  ),
  collapseKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Platform-specific, used to group notifications together.',
    }),
  ),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const PushSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
    }),
  ),
  notification: Schema.optionalKey(NotificationSchema),
  apns: Schema.optionalKey(
    Schema.Struct({ notification: Schema.optionalKey(NotificationSchema) }).annotate({
      description:
        'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    }),
  ),
  fcm: Schema.optionalKey(
    Schema.Struct({ notification: Schema.optionalKey(NotificationSchema) }).annotate({
      description:
        'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    }),
  ),
  web: Schema.optionalKey(
    Schema.Struct({ notification: Schema.optionalKey(NotificationSchema) }).annotate({
      description:
        'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    }),
  ),
})

export type Push = Schema.Schema.Type<typeof PushSchema>

export const ExtrasSchema = Schema.Struct({ push: Schema.optionalKey(PushSchema) }).annotate({
  description:
    'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
})

export type Extras = Schema.Schema.Type<typeof ExtrasSchema>

export const MessageSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The event name, if provided.' })),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string encoded payload, with the encoding specified below.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
      readOnly: true,
    }),
  ),
  timestamp: Schema.optionalKey(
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
      .annotate({
        description:
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        readOnly: true,
      }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
    }),
  ),
  connectionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connection ID of the publisher of this message.' }),
  ),
  extras: Schema.optionalKey(ExtrasSchema),
}).annotate({ description: 'Message object.' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const PresenceMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique ID assigned by Ably to this presence update.',
      readOnly: true,
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['ABSENT', 'PRESENT', 'ENTER', 'LEAVE', 'UPDATE']).annotate({
      description: 'The event signified by a PresenceMessage.',
      readOnly: true,
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The presence update payload, if provided.' }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client ID of the publisher of this presence update.',
    }),
  ),
  connectionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The connection ID of the publisher of this presence update.',
    }),
  ),
  timestamp: Schema.optionalKey(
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
      .annotate({
        description:
          'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
        readOnly: true,
      }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
    }),
  ),
  extras: Schema.optionalKey(ExtrasSchema),
})

export type PresenceMessage = Schema.Schema.Type<typeof PresenceMessageSchema>

export const TokenRequestSchema = Schema.Struct({
  keyName: Schema.String.annotate({
    description:
      'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
    jsonSchemaExamples: ['xVLyHw.LMJZxw'],
  }),
  capability: Schema.Struct({}).annotate({
    description:
      'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
    jsonSchemaExamples: [{ channel1: ['publish', 'subscribe'] }],
  }),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
    }),
  ),
  timestamp: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time of creation of the Ably TokenRequest.',
  }),
  nonce: Schema.String.annotate({
    description:
      'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
  }),
})

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const SignedTokenRequestSchema = (() => {
  const M0 = TokenRequestSchema
  const M1 = Schema.Struct({
    mac: Schema.String.annotate({
      description:
        'A signature, generated as an HMAC of each of the above components, using the key secret value.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SignedTokenRequest = Schema.Schema.Type<typeof SignedTokenRequestSchema>

export const TokenDetailsSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String.annotate({ description: 'The Ably Token.' })),
  keyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the key used to create the token' }),
  ),
  issued: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Timestamp of token creation.' }),
  ),
  expires: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Timestamp of token expiration.' }),
  ),
  capability: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Regular expression representation of the capabilities of the token.',
    }),
  ),
})

export type TokenDetails = Schema.Schema.Type<typeof TokenDetailsSchema>

export const OccupancySchema = Schema.Struct({
  publishers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of connections attached to the channel that are authorised to publish.',
    }),
  ),
  subscribers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of connections attached that are authorised to subscribe to messages.',
    }),
  ),
  presenceSubscribers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of connections that are authorised to subscribe to presence messages.',
    }),
  ),
  presenceConnections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of connections that are authorised to enter members into the presence channel.',
    }),
  ),
  presenceMembers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of members currently entered into the presence channel.',
    }),
  ),
}).annotate({
  description:
    'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
})

export type Occupancy = Schema.Schema.Type<typeof OccupancySchema>

export const ChannelStatusSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({
    description:
      'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  }),
  occupancy: Schema.optionalKey(OccupancySchema),
}).annotate({ description: 'A ChannelStatus instance.' })

export type ChannelStatus = Schema.Schema.Type<typeof ChannelStatusSchema>

export const ChannelDetailsSchema = Schema.Struct({
  channelId: Schema.String.annotate({
    description: 'The required name of the channel including any qualifier, if any.',
  }),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
    }),
  ),
  isGlobalMaster: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
    }),
  ),
  status: Schema.optionalKey(ChannelStatusSchema),
})

export type ChannelDetails = Schema.Schema.Type<typeof ChannelDetailsSchema>

export const RecipientSchema = Schema.Struct({
  transportType: Schema.optionalKey(
    Schema.Literals(['apns', 'fcm', 'gcm', 'web']).annotate({
      description: 'Defines which push platform is being used.',
    }),
  ),
  deviceToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'when using APNs, specifies the required device token.',
    }),
  ),
  registrationToken: Schema.optionalKey(
    Schema.Struct({
      auth: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An Elliptic curve Diffie-Hellman public key on the P-256 curve. Obtained from a PushDescription using the `getKey` method.',
        }),
      ),
      p256dh: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An authentication secret, as described by [Message Encryption for Web Push](https://datatracker.ietf.org/doc/html/draft-ietf-webpush-encryption-08).',
        }),
      ),
    }).annotate({
      description: 'when using GCM or FCM, specifies the required registration token.',
    }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'when using web push, specifies the required encryptionKey.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID of recipient', writeOnly: true }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID of recipient', writeOnly: true }),
  ),
}).annotate({ description: 'Push recipient details for a device.' })

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const DeviceDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the device generated by the device itself.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional trusted client identifier for the device.' }),
  ),
  formFactor: Schema.optionalKey(
    Schema.Literals(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded']).annotate({
      description: 'Form factor of the push device.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
    }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals(['ios', 'android', 'browser']).annotate({
      description: 'Platform of the push device.',
    }),
  ),
  deviceSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret value for the device.' }),
  ),
  'push.recipient': Schema.optionalKey(RecipientSchema),
  'push.state': Schema.optionalKey(
    Schema.Literals(['Active', 'Failing', 'Failed']).annotate({
      description: 'the current state of the push device.',
      readOnly: true,
    }),
  ),
})

export type DeviceDetails = Schema.Schema.Type<typeof DeviceDetailsSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: "Message explaining the error's cause." }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code.' }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Status error code.' }),
  ),
  href: Schema.optionalKey(Schema.String.annotate({ description: 'Link to help with error.' })),
  serverId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server ID with which error was encountered.' }),
  ),
}).annotate({ description: 'Returned error from failed REST.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FilterStartParamsSchema = Schema.String
export const FilterLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const FilterEndParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('now')),
)
export const FilterDirectionParamsSchema = Schema.Literals(['forwards', 'backwards']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('backwards')),
)
export const ChannelIdParamsSchema = Schema.String
export const KeyNameParamsSchema = Schema.String
export const DeviceIdParamsSchema = Schema.String
export const VersionHeaderParamsSchema = Schema.String
export const ResponseFormatParamsSchema = Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])

export const LinkHeaderSchema = Schema.String.check(
  Schema.isPattern(
    /(<(.*)?>; rel=\"(first|current|last)?\",)*(<(.*)?>; rel=\"(first|current|last)?\")+/,
  ),
)
export const ServerIdHeaderSchema = Schema.String
export const ErrorCodeHeaderSchema = Schema.Number.check(Schema.isInt())
export const ErrorMessageHeaderSchema = Schema.String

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
    'application/json': { schema: ErrorSchema },
    'application/x-msgpack': { schema: ErrorSchema },
    'text/html': { schema: ErrorSchema },
  },
  headers: {
    'x-ably-errorcode': { $ref: '#/components/headers/ErrorCode' },
    'x-ably-errormessage': { $ref: '#/components/headers/ErrorMessage' },
    'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
  },
}

export const getChannelsChannelIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      start: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
      direction: Schema.Literals(['forwards', 'backwards']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('backwards')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageSchema)),
})

export const postChannelsChannelIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The event name, if provided.' }),
      ),
      data: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The string encoded payload, with the encoding specified below.',
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
          readOnly: true,
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          readOnly: true,
        }),
      ),
      encoding: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        }),
      ),
      clientId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        }),
      ),
      connectionId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The connection ID of the publisher of this message.',
        }),
      ),
      extras: Schema.optionalKey(ExtrasSchema),
    }).annotate({ description: 'Message object.' }),
  ),
  json: Schema.toStandardSchemaV1(MessageSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(Schema.String),
      messageId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getChannelsChannelIdPresenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      clientId: Schema.optionalKey(Schema.String),
      connectionId: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema)),
})

export const getChannelsChannelIdPresenceHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      start: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
      direction: Schema.Literals(['forwards', 'backwards']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('backwards')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema)),
})

export const getChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ChannelDetailsSchema),
})

export const getChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      prefix: Schema.optionalKey(Schema.String),
      by: Schema.optionalKey(Schema.Literals(['value', 'id'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(ChannelDetailsSchema), Schema.Array(Schema.String)]),
  ),
})

export const getPushDeviceRegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      deviceId: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const postPushDeviceRegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeviceDetailsSchema),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const deletePushDeviceRegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      deviceId: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const putPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(DeviceDetailsSchema),
  json: Schema.toStandardSchemaV1(DeviceDetailsSchema),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const deletePushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(DeviceDetailsSchema),
  json: Schema.toStandardSchemaV1(DeviceDetailsSchema),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const getPushDeviceRegistrationsDeviceIdResetUpdateTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const getPushChannelSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      channel: Schema.optionalKey(Schema.String),
      deviceId: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DeviceDetailsSchema),
})

export const postPushChannelSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
        deviceId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Must be set when clientId is empty, cannot be used with clientId.',
          }),
        ),
      }),
      Schema.Struct({
        channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
        clientId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
          }),
        ),
      }),
    ]),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
        deviceId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Must be set when clientId is empty, cannot be used with clientId.',
          }),
        ),
      }),
      Schema.Struct({
        channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
        clientId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
          }),
        ),
      }),
    ]),
  ),
})

export const deletePushChannelSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      channel: Schema.optionalKey(Schema.String),
      deviceId: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPushChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postPushPublishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ recipient: RecipientSchema, push: Schema.optionalKey(PushSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ recipient: RecipientSchema, push: Schema.optionalKey(PushSchema) }),
  ),
})

export const postKeysKeyNameRequestTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ keyName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([TokenRequestSchema, SignedTokenRequestSchema])),
  response: Schema.toStandardSchemaV1(TokenDetailsSchema),
})

export const getStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      start: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
      direction: Schema.Literals(['forwards', 'backwards']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('backwards')),
      ),
      unit: Schema.Literals(['minute', 'hour', 'day', 'month']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minute')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
})
