import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NotificationSchema = type({
  'title?': type('string').describe('Title to display at the notification.'),
  'body?': type('string').describe('Text below title on the expanded notification.'),
  'icon?': type('string').describe('Platform-specific icon for the notification.'),
  'sound?': type('string').describe('Platform-specific sound for the notification.'),
  'collapseKey?': type('string').describe(
    'Platform-specific, used to group notifications together.',
  ),
})

export type Notification = typeof NotificationSchema.infer

export const PushSchema = type({
  'data?': type('string').describe(
    'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
  ),
  'notification?': NotificationSchema,
  'apns?': type({ 'notification?': NotificationSchema }).describe(
    'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
  ),
  'fcm?': type({ 'notification?': NotificationSchema }).describe(
    'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
  ),
  'web?': type({ 'notification?': NotificationSchema }).describe(
    'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
  ),
})

export type Push = typeof PushSchema.infer

export const ExtrasSchema = type({ 'push?': PushSchema }).describe(
  'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
)

export type Extras = typeof ExtrasSchema.infer

export const MessageSchema = type({
  'name?': type('string').describe('The event name, if provided.'),
  'data?': type('string').describe(
    'The string encoded payload, with the encoding specified below.',
  ),
  'id?': type('string').describe(
    'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
  ),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
    ),
  'encoding?': type('string').describe(
    'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
  ),
  'clientId?': type('string').describe(
    'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
  ),
  'connectionId?': type('string').describe('The connection ID of the publisher of this message.'),
  'extras?': ExtrasSchema,
}).describe('Message object.')

export type Message = typeof MessageSchema.infer

export const PresenceMessageSchema = type({
  'id?': type('string').describe('Unique ID assigned by Ably to this presence update.'),
  'action?': type("'ABSENT' | 'PRESENT' | 'ENTER' | 'LEAVE' | 'UPDATE'").describe(
    'The event signified by a PresenceMessage.',
  ),
  'data?': type('string').describe('The presence update payload, if provided.'),
  'clientId?': type('string').describe('The client ID of the publisher of this presence update.'),
  'connectionId?': type('string').describe(
    'The connection ID of the publisher of this presence update.',
  ),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
    ),
  'encoding?': type('string').describe(
    'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
  ),
  'extras?': ExtrasSchema,
})

export type PresenceMessage = typeof PresenceMessageSchema.infer

export const TokenRequestSchema = type({
  keyName: type('string').describe(
    'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
  ),
  capability: type({}).describe(
    'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
  ),
  'clientId?': type('string').describe(
    'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
  ),
  timestamp: type('number.integer').describe('Time of creation of the Ably TokenRequest.'),
  nonce: type('string').describe(
    'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
  ),
})

export type TokenRequest = typeof TokenRequestSchema.infer

export const SignedTokenRequestSchema = type(TokenRequestSchema).and(
  type({
    mac: type('string').describe(
      'A signature, generated as an HMAC of each of the above components, using the key secret value.',
    ),
  }),
)

export type SignedTokenRequest = typeof SignedTokenRequestSchema.infer

export const TokenDetailsSchema = type({
  'token?': type('string').describe('The Ably Token.'),
  'keyName?': type('string').describe('Name of the key used to create the token'),
  'issued?': type('number.integer').describe('Timestamp of token creation.'),
  'expires?': type('number.integer').describe('Timestamp of token expiration.'),
  'capability?': type('string').describe(
    'Regular expression representation of the capabilities of the token.',
  ),
})

export type TokenDetails = typeof TokenDetailsSchema.infer

export const OccupancySchema = type({
  'publishers?': type('number.integer').describe(
    'The number of connections attached to the channel that are authorised to publish.',
  ),
  'subscribers?': type('number.integer').describe(
    'The number of connections attached that are authorised to subscribe to messages.',
  ),
  'presenceSubscribers?': type('number.integer').describe(
    'The number of connections that are authorised to subscribe to presence messages.',
  ),
  'presenceConnections?': type('number.integer').describe(
    'The number of connections that are authorised to enter members into the presence channel.',
  ),
  'presenceMembers?': type('number.integer').describe(
    'The number of members currently entered into the presence channel.',
  ),
}).describe(
  'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
)

export type Occupancy = typeof OccupancySchema.infer

export const ChannelStatusSchema = type({
  isActive: type('boolean').describe(
    'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  ),
  'occupancy?': OccupancySchema,
}).describe('A ChannelStatus instance.')

export type ChannelStatus = typeof ChannelStatusSchema.infer

export const ChannelDetailsSchema = type({
  channelId: type('string').describe(
    'The required name of the channel including any qualifier, if any.',
  ),
  'region?': type('string').describe(
    'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
  ),
  'isGlobalMaster?': type('boolean').describe(
    'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
  ),
  'status?': ChannelStatusSchema,
})

export type ChannelDetails = typeof ChannelDetailsSchema.infer

export const RecipientSchema = type({
  'transportType?': type("'apns' | 'fcm' | 'gcm' | 'web'").describe(
    'Defines which push platform is being used.',
  ),
  'deviceToken?': type('string').describe('when using APNs, specifies the required device token.'),
  'registrationToken?': type({
    'auth?': type('string').describe(
      'An Elliptic curve Diffie-Hellman public key on the P-256 curve. Obtained from a PushDescription using the `getKey` method.',
    ),
    'p256dh?': type('string').describe(
      'An authentication secret, as described by [Message Encryption for Web Push](https://datatracker.ietf.org/doc/html/draft-ietf-webpush-encryption-08).',
    ),
  }).describe('when using GCM or FCM, specifies the required registration token.'),
  'encryptionKey?': type({}).describe('when using web push, specifies the required encryptionKey.'),
  'clientId?': type('string').describe('Client ID of recipient'),
  'deviceId?': type('string').describe('Client ID of recipient'),
}).describe('Push recipient details for a device.')

export type Recipient = typeof RecipientSchema.infer

export const DeviceDetailsSchema = type({
  'id?': type('string').describe(
    'Unique identifier for the device generated by the device itself.',
  ),
  'clientId?': type('string').describe('Optional trusted client identifier for the device.'),
  'formFactor?': type(
    "'phone' | 'tablet' | 'desktop' | 'tv' | 'watch' | 'car' | 'embedded'",
  ).describe('Form factor of the push device.'),
  'metadata?': type({}).describe(
    'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
  ),
  'platform?': type("'ios' | 'android' | 'browser'").describe('Platform of the push device.'),
  'deviceSecret?': type('string').describe('Secret value for the device.'),
  'push.recipient?': RecipientSchema,
  'push.state?': type("'Active' | 'Failing' | 'Failed'").describe(
    'the current state of the push device.',
  ),
})

export type DeviceDetails = typeof DeviceDetailsSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe("Message explaining the error's cause."),
  'code?': type('number.integer').describe('Error code.'),
  'statusCode?': type('number.integer').describe('Status error code.'),
  'href?': type('string').describe('Link to help with error.'),
  'serverId?': type('string').describe('Server ID with which error was encountered.'),
}).describe('Returned error from failed REST.')

export type Error = typeof ErrorSchema.infer

export const FilterStartParamsSchema = type('string')
export const FilterLimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterEndParamsSchema = type('string')
export const FilterDirectionParamsSchema = type("'forwards' | 'backwards'")
export const ChannelIdParamsSchema = type('string')
export const KeyNameParamsSchema = type('string')
export const DeviceIdParamsSchema = type('string')
export const VersionHeaderParamsSchema = type('string')
export const ResponseFormatParamsSchema = type("'json' | 'jsonp' | 'msgpack' | 'html'")

export const LinkHeaderSchema = type('string').and(
  /(<(.*)?>; rel=\"(first|current|last)?\",)*(<(.*)?>; rel=\"(first|current|last)?\")+/,
)
export const ServerIdHeaderSchema = type('string')
export const ErrorCodeHeaderSchema = type('number.integer')
export const ErrorMessageHeaderSchema = type('string')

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
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'start?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': 'string',
      'direction?': "'forwards' | 'backwards'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type(MessageSchema).array()['~standard'] },
})

export const postChannelsChannelIdMessagesHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'name?': type('string').describe('The event name, if provided.'),
      'data?': type('string').describe(
        'The string encoded payload, with the encoding specified below.',
      ),
      'id?': type('string').describe(
        'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
      ),
      'timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        ),
      'encoding?': type('string').describe(
        'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      ),
      'clientId?': type('string').describe(
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
      ),
      'connectionId?': type('string').describe(
        'The connection ID of the publisher of this message.',
      ),
      'extras?': ExtrasSchema,
    }).describe('Message object.')['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': type({ 'channel?': 'string', 'messageId?': 'string' })['~standard'] },
})

export const getChannelsChannelIdPresenceHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'clientId?': 'string',
      'connectionId?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type(PresenceMessageSchema).array()['~standard'] },
})

export const getChannelsChannelIdPresenceHistoryHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'start?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': 'string',
      'direction?': "'forwards' | 'backwards'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type(PresenceMessageSchema).array()['~standard'] },
})

export const getChannelsChannelIdHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': ChannelDetailsSchema['~standard'] },
})

export const getChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'prefix?': 'string',
      'by?': "'value' | 'id'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type(type(ChannelDetailsSchema).array()).or('string[]')['~standard'] },
})

export const getPushDeviceRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'deviceId?': 'string',
      'clientId?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const postPushDeviceRegistrationsHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  json: { '~standard': DeviceDetailsSchema['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const deletePushDeviceRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'deviceId?': 'string',
      'clientId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
})

export const getPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: { '~standard': type({ device_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const putPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: { '~standard': type({ device_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  form: { '~standard': DeviceDetailsSchema['~standard'] },
  json: { '~standard': DeviceDetailsSchema['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const deletePushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: { '~standard': type({ device_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
})

export const patchPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: { '~standard': type({ device_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  form: { '~standard': DeviceDetailsSchema['~standard'] },
  json: { '~standard': DeviceDetailsSchema['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const getPushDeviceRegistrationsDeviceIdResetUpdateTokenHandler = defineHandler({
  param: { '~standard': type({ device_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const getPushChannelSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'channel?': 'string',
      'deviceId?': 'string',
      'clientId?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': DeviceDetailsSchema['~standard'] },
})

export const postPushChannelSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  form: {
    '~standard': type(
      type({
        'channel?': type('string').describe('Channel name.'),
        'deviceId?': type('string').describe(
          'Must be set when clientId is empty, cannot be used with clientId.',
        ),
      }),
    ).or(
      type({
        'channel?': type('string').describe('Channel name.'),
        'clientId?': type('string').describe(
          'Must be set when deviceId is empty, cannot be used with deviceId.',
        ),
      }),
    )['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'channel?': type('string').describe('Channel name.'),
        'deviceId?': type('string').describe(
          'Must be set when clientId is empty, cannot be used with clientId.',
        ),
      }),
    ).or(
      type({
        'channel?': type('string').describe('Channel name.'),
        'clientId?': type('string').describe(
          'Must be set when deviceId is empty, cannot be used with deviceId.',
        ),
      }),
    )['~standard'],
  },
})

export const deletePushChannelSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'channel?': 'string',
      'deviceId?': 'string',
      'clientId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
})

export const getPushChannelsHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postPushPublishHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  form: { '~standard': type({ recipient: RecipientSchema, 'push?': PushSchema })['~standard'] },
  json: { '~standard': type({ recipient: RecipientSchema, 'push?': PushSchema })['~standard'] },
})

export const postKeysKeyNameRequestTokenHandler = defineHandler({
  param: { '~standard': type({ keyName: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  json: { '~standard': type(TokenRequestSchema).or(SignedTokenRequestSchema)['~standard'] },
  response: { '~standard': TokenDetailsSchema['~standard'] },
})

export const getStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'start?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': 'string',
      'direction?': "'forwards' | 'backwards'",
      'unit?': "'minute' | 'hour' | 'day' | 'month'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getTimeHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })['~standard'] },
  header: { '~standard': type({ 'x-ably-version?': 'string' })['~standard'] },
  response: { '~standard': type('number.integer[]')['~standard'] },
})
