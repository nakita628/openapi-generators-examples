import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NotificationSchema = type({
  'title?': type('string').describe('Title to display at the notification.'),
  'body?': type('string').describe('Text below title on the expanded notification.'),
  'icon?': type('string').describe('Platform-specific icon for the notification.'),
  'sound?': type('string').describe('Platform-specific sound for the notification.'),
  'collapseKey?': type('string').describe(
    'Platform-specific, used to group notifications together.',
  ),
}).configure({ ref: 'Notification' })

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
}).configure({ ref: 'Push' })

export type Push = typeof PushSchema.infer

export const ExtrasSchema = type({ 'push?': PushSchema })
  .describe(
    'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
  )
  .configure({ ref: 'Extras' })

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
})
  .describe('Message object.')
  .configure({ ref: 'Message' })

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
}).configure({ ref: 'PresenceMessage' })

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
}).configure({ ref: 'TokenRequest' })

export type TokenRequest = typeof TokenRequestSchema.infer

export const SignedTokenRequestSchema = type(TokenRequestSchema)
  .and(
    type({
      mac: type('string').describe(
        'A signature, generated as an HMAC of each of the above components, using the key secret value.',
      ),
    }),
  )
  .configure({ ref: 'SignedTokenRequest' })

export type SignedTokenRequest = typeof SignedTokenRequestSchema.infer

export const TokenDetailsSchema = type({
  'token?': type('string').describe('The Ably Token.'),
  'keyName?': type('string').describe('Name of the key used to create the token'),
  'issued?': type('number.integer').describe('Timestamp of token creation.'),
  'expires?': type('number.integer').describe('Timestamp of token expiration.'),
  'capability?': type('string').describe(
    'Regular expression representation of the capabilities of the token.',
  ),
}).configure({ ref: 'TokenDetails' })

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
})
  .describe(
    'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  )
  .configure({ ref: 'Occupancy' })

export type Occupancy = typeof OccupancySchema.infer

export const ChannelStatusSchema = type({
  isActive: type('boolean').describe(
    'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  ),
  'occupancy?': OccupancySchema,
})
  .describe('A ChannelStatus instance.')
  .configure({ ref: 'ChannelStatus' })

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
}).configure({ ref: 'ChannelDetails' })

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
})
  .describe('Push recipient details for a device.')
  .configure({ ref: 'Recipient' })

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
}).configure({ ref: 'DeviceDetails' })

export type DeviceDetails = typeof DeviceDetailsSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe("Message explaining the error's cause."),
  'code?': type('number.integer').describe('Error code.'),
  'statusCode?': type('number.integer').describe('Status error code.'),
  'href?': type('string').describe('Link to help with error.'),
  'serverId?': type('string').describe('Server ID with which error was encountered.'),
})
  .describe('Returned error from failed REST.')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FilterStartParamsSchema = resolver(type('string'))
export const FilterLimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const FilterEndParamsSchema = resolver(type('string'))
export const FilterDirectionParamsSchema = resolver(type("'forwards' | 'backwards'"))
export const ChannelIdParamsSchema = resolver(type('string'))
export const KeyNameParamsSchema = resolver(type('string'))
export const DeviceIdParamsSchema = resolver(type('string'))
export const VersionHeaderParamsSchema = resolver(type('string'))
export const ResponseFormatParamsSchema = resolver(type("'json' | 'jsonp' | 'msgpack' | 'html'"))

export const LinkHeaderSchema = resolver(
  type('string').and(
    /(<(.*)?>; rel=\"(first|current|last)?\",)*(<(.*)?>; rel=\"(first|current|last)?\")+/,
  ),
)
export const ServerIdHeaderSchema = resolver(type('string'))
export const ErrorCodeHeaderSchema = resolver(type('number.integer'))
export const ErrorMessageHeaderSchema = resolver(type('string'))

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
    'application/json': { schema: resolver(ErrorSchema) },
    'application/x-msgpack': { schema: resolver(ErrorSchema) },
    'text/html': { schema: resolver(ErrorSchema) },
  },
  headers: {
    'x-ably-errorcode': { $ref: '#/components/headers/ErrorCode' },
    'x-ably-errormessage': { $ref: '#/components/headers/ErrorMessage' },
    'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
  },
}
