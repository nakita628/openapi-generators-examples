import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('Title to display at the notification.')),
      body: v.pipe(v.string(), v.description('Text below title on the expanded notification.')),
      icon: v.pipe(v.string(), v.description('Platform-specific icon for the notification.')),
      sound: v.pipe(v.string(), v.description('Platform-specific sound for the notification.')),
      collapseKey: v.pipe(
        v.string(),
        v.description('Platform-specific, used to group notifications together.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const PushSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
        ),
      ),
      notification: NotificationSchema,
      apns: v.pipe(
        v.partial(v.object({ notification: NotificationSchema })),
        v.description(
          'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        ),
      ),
      fcm: v.pipe(
        v.partial(v.object({ notification: NotificationSchema })),
        v.description(
          'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        ),
      ),
      web: v.pipe(
        v.partial(v.object({ notification: NotificationSchema })),
        v.description(
          'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Push' }),
)

export type Push = v.InferOutput<typeof PushSchema>

export const ExtrasSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ push: PushSchema })),
    v.description(
      'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
    ),
  ),
  v.metadata({ ref: 'Extras' }),
)

export type Extras = v.InferOutput<typeof ExtrasSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The event name, if provided.')),
        data: v.pipe(
          v.string(),
          v.description('The string encoded payload, with the encoding specified below.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
          ),
          v.metadata({ readOnly: true }),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          ),
          v.metadata({ readOnly: true }),
        ),
        encoding: v.pipe(
          v.string(),
          v.description(
            'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
          ),
        ),
        clientId: v.pipe(
          v.string(),
          v.description(
            'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
          ),
        ),
        connectionId: v.pipe(
          v.string(),
          v.description('The connection ID of the publisher of this message.'),
        ),
        extras: ExtrasSchema,
      }),
    ),
    v.description('Message object.'),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PresenceMessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique ID assigned by Ably to this presence update.'),
        v.metadata({ readOnly: true }),
      ),
      action: v.pipe(
        v.picklist(['ABSENT', 'PRESENT', 'ENTER', 'LEAVE', 'UPDATE']),
        v.description('The event signified by a PresenceMessage.'),
        v.metadata({ readOnly: true }),
      ),
      data: v.pipe(v.string(), v.description('The presence update payload, if provided.')),
      clientId: v.pipe(
        v.string(),
        v.description('The client ID of the publisher of this presence update.'),
      ),
      connectionId: v.pipe(
        v.string(),
        v.description('The connection ID of the publisher of this presence update.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      encoding: v.pipe(
        v.string(),
        v.description(
          'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        ),
      ),
      extras: ExtrasSchema,
    }),
  ),
  v.metadata({ ref: 'PresenceMessage' }),
)

export type PresenceMessage = v.InferOutput<typeof PresenceMessageSchema>

export const TokenRequestSchema = v.pipe(
  v.object({
    keyName: v.pipe(
      v.string(),
      v.description(
        'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
      ),
      v.metadata({ examples: ['xVLyHw.LMJZxw'] }),
    ),
    capability: v.pipe(
      v.object({}),
      v.description(
        'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
      ),
      v.metadata({ examples: [{ channel1: ['publish', 'subscribe'] }] }),
    ),
    clientId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
        ),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Time of creation of the Ably TokenRequest.'),
    ),
    nonce: v.pipe(
      v.string(),
      v.description(
        'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
      ),
    ),
  }),
  v.metadata({ ref: 'TokenRequest' }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const SignedTokenRequestSchema = v.pipe(
  v.intersect([
    TokenRequestSchema,
    v.object({
      mac: v.pipe(
        v.string(),
        v.description(
          'A signature, generated as an HMAC of each of the above components, using the key secret value.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'SignedTokenRequest' }),
)

export type SignedTokenRequest = v.InferOutput<typeof SignedTokenRequestSchema>

export const TokenDetailsSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(v.string(), v.description('The Ably Token.')),
      keyName: v.pipe(v.string(), v.description('Name of the key used to create the token')),
      issued: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp of token creation.'),
      ),
      expires: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp of token expiration.'),
      ),
      capability: v.pipe(
        v.string(),
        v.description('Regular expression representation of the capabilities of the token.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TokenDetails' }),
)

export type TokenDetails = v.InferOutput<typeof TokenDetailsSchema>

export const OccupancySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        publishers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of connections attached to the channel that are authorised to publish.',
          ),
        ),
        subscribers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of connections attached that are authorised to subscribe to messages.',
          ),
        ),
        presenceSubscribers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of connections that are authorised to subscribe to presence messages.',
          ),
        ),
        presenceConnections: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of connections that are authorised to enter members into the presence channel.',
          ),
        ),
        presenceMembers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of members currently entered into the presence channel.'),
        ),
      }),
    ),
    v.description(
      'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
    ),
  ),
  v.metadata({ ref: 'Occupancy' }),
)

export type Occupancy = v.InferOutput<typeof OccupancySchema>

export const ChannelStatusSchema = v.pipe(
  v.pipe(
    v.object({
      isActive: v.pipe(
        v.boolean(),
        v.description(
          'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
        ),
      ),
      occupancy: v.optional(OccupancySchema),
    }),
    v.description('A ChannelStatus instance.'),
  ),
  v.metadata({ ref: 'ChannelStatus' }),
)

export type ChannelStatus = v.InferOutput<typeof ChannelStatusSchema>

export const ChannelDetailsSchema = v.pipe(
  v.object({
    channelId: v.pipe(
      v.string(),
      v.description('The required name of the channel including any qualifier, if any.'),
    ),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
        ),
      ),
    ),
    isGlobalMaster: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
        ),
      ),
    ),
    status: v.optional(ChannelStatusSchema),
  }),
  v.metadata({ ref: 'ChannelDetails' }),
)

export type ChannelDetails = v.InferOutput<typeof ChannelDetailsSchema>

export const RecipientSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transportType: v.pipe(
          v.picklist(['apns', 'fcm', 'gcm', 'web']),
          v.description('Defines which push platform is being used.'),
        ),
        deviceToken: v.pipe(
          v.string(),
          v.description('when using APNs, specifies the required device token.'),
        ),
        registrationToken: v.pipe(
          v.partial(
            v.object({
              auth: v.pipe(
                v.string(),
                v.description(
                  'An Elliptic curve Diffie-Hellman public key on the P-256 curve. Obtained from a PushDescription using the `getKey` method.',
                ),
              ),
              p256dh: v.pipe(
                v.string(),
                v.description(
                  'An authentication secret, as described by [Message Encryption for Web Push](https://datatracker.ietf.org/doc/html/draft-ietf-webpush-encryption-08).',
                ),
              ),
            }),
          ),
          v.description('when using GCM or FCM, specifies the required registration token.'),
        ),
        encryptionKey: v.pipe(
          v.object({}),
          v.description('when using web push, specifies the required encryptionKey.'),
        ),
        clientId: v.pipe(
          v.string(),
          v.description('Client ID of recipient'),
          v.metadata({ writeOnly: true }),
        ),
        deviceId: v.pipe(
          v.string(),
          v.description('Client ID of recipient'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    ),
    v.description('Push recipient details for a device.'),
  ),
  v.metadata({ ref: 'Recipient' }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const DeviceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the device generated by the device itself.'),
      ),
      clientId: v.pipe(
        v.string(),
        v.description('Optional trusted client identifier for the device.'),
      ),
      formFactor: v.pipe(
        v.picklist(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded']),
        v.description('Form factor of the push device.'),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
        ),
      ),
      platform: v.pipe(
        v.picklist(['ios', 'android', 'browser']),
        v.description('Platform of the push device.'),
      ),
      deviceSecret: v.pipe(v.string(), v.description('Secret value for the device.')),
      'push.recipient': RecipientSchema,
      'push.state': v.pipe(
        v.picklist(['Active', 'Failing', 'Failed']),
        v.description('the current state of the push device.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceDetails' }),
)

export type DeviceDetails = v.InferOutput<typeof DeviceDetailsSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(v.string(), v.description("Message explaining the error's cause.")),
        code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code.')),
        statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.description('Status error code.')),
        href: v.pipe(v.string(), v.description('Link to help with error.')),
        serverId: v.pipe(v.string(), v.description('Server ID with which error was encountered.')),
      }),
    ),
    v.description('Returned error from failed REST.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FilterStartParamsSchema = resolver(v.string())
export const FilterLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const FilterEndParamsSchema = resolver(v.optional(v.string(), 'now'))
export const FilterDirectionParamsSchema = resolver(
  v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
)
export const ChannelIdParamsSchema = resolver(v.string())
export const KeyNameParamsSchema = resolver(v.string())
export const DeviceIdParamsSchema = resolver(v.string())
export const VersionHeaderParamsSchema = resolver(v.string())
export const ResponseFormatParamsSchema = resolver(v.picklist(['json', 'jsonp', 'msgpack', 'html']))

export const LinkHeaderSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/(<(.*)?>; rel=\"(first|current|last)?\",)*(<(.*)?>; rel=\"(first|current|last)?\")+/),
  ),
)
export const ServerIdHeaderSchema = resolver(v.string())
export const ErrorCodeHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const ErrorMessageHeaderSchema = resolver(v.string())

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
