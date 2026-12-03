import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NotificationSchema = z.object({
  title: z.string().meta({ description: 'Title to display at the notification.' }).exactOptional(),
  body: z
    .string()
    .meta({ description: 'Text below title on the expanded notification.' })
    .exactOptional(),
  icon: z
    .string()
    .meta({ description: 'Platform-specific icon for the notification.' })
    .exactOptional(),
  sound: z
    .string()
    .meta({ description: 'Platform-specific sound for the notification.' })
    .exactOptional(),
  collapseKey: z
    .string()
    .meta({ description: 'Platform-specific, used to group notifications together.' })
    .exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const PushSchema = z.object({
  data: z
    .string()
    .meta({
      description:
        'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
    })
    .exactOptional(),
  notification: NotificationSchema.exactOptional(),
  apns: z
    .object({ notification: NotificationSchema.exactOptional() })
    .meta({
      description:
        'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    })
    .exactOptional(),
  fcm: z
    .object({ notification: NotificationSchema.exactOptional() })
    .meta({
      description:
        'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    })
    .exactOptional(),
  web: z
    .object({ notification: NotificationSchema.exactOptional() })
    .meta({
      description:
        'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
    })
    .exactOptional(),
})

export type Push = z.infer<typeof PushSchema>

export const ExtrasSchema = z
  .object({ push: PushSchema.exactOptional() })
  .meta({
    description:
      'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
  })

export type Extras = z.infer<typeof ExtrasSchema>

export const MessageSchema = z
  .object({
    name: z.string().meta({ description: 'The event name, if provided.' }).exactOptional(),
    data: z
      .string()
      .meta({ description: 'The string encoded payload, with the encoding specified below.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        readOnly: true,
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description:
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({
        description:
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
      })
      .exactOptional(),
    connectionId: z
      .string()
      .meta({ description: 'The connection ID of the publisher of this message.' })
      .exactOptional(),
    extras: ExtrasSchema.exactOptional(),
  })
  .meta({ description: 'Message object.' })

export type Message = z.infer<typeof MessageSchema>

export const PresenceMessageSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique ID assigned by Ably to this presence update.', readOnly: true })
    .exactOptional(),
  action: z
    .enum(['ABSENT', 'PRESENT', 'ENTER', 'LEAVE', 'UPDATE'])
    .meta({ description: 'The event signified by a PresenceMessage.', readOnly: true })
    .exactOptional(),
  data: z
    .string()
    .meta({ description: 'The presence update payload, if provided.' })
    .exactOptional(),
  clientId: z
    .string()
    .meta({ description: 'The client ID of the publisher of this presence update.' })
    .exactOptional(),
  connectionId: z
    .string()
    .meta({ description: 'The connection ID of the publisher of this presence update.' })
    .exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  encoding: z
    .string()
    .meta({
      description:
        'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
    })
    .exactOptional(),
  extras: ExtrasSchema.exactOptional(),
})

export type PresenceMessage = z.infer<typeof PresenceMessageSchema>

export const TokenRequestSchema = z.object({
  keyName: z
    .string()
    .meta({
      description:
        'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
      examples: ['xVLyHw.LMJZxw'],
    }),
  capability: z
    .object({})
    .meta({
      description:
        'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
      examples: [{ channel1: ['publish', 'subscribe'] }],
    }),
  clientId: z
    .string()
    .meta({
      description:
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
    })
    .exactOptional(),
  timestamp: z.int().meta({ description: 'Time of creation of the Ably TokenRequest.' }),
  nonce: z
    .string()
    .meta({
      description:
        'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
    }),
})

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const SignedTokenRequestSchema = z.intersection(
  TokenRequestSchema,
  z.object({
    mac: z
      .string()
      .meta({
        description:
          'A signature, generated as an HMAC of each of the above components, using the key secret value.',
      }),
  }),
)

export type SignedTokenRequest = z.infer<typeof SignedTokenRequestSchema>

export const TokenDetailsSchema = z.object({
  token: z.string().meta({ description: 'The Ably Token.' }).exactOptional(),
  keyName: z
    .string()
    .meta({ description: 'Name of the key used to create the token' })
    .exactOptional(),
  issued: z.int().meta({ description: 'Timestamp of token creation.' }).exactOptional(),
  expires: z.int().meta({ description: 'Timestamp of token expiration.' }).exactOptional(),
  capability: z
    .string()
    .meta({ description: 'Regular expression representation of the capabilities of the token.' })
    .exactOptional(),
})

export type TokenDetails = z.infer<typeof TokenDetailsSchema>

export const OccupancySchema = z
  .object({
    publishers: z
      .int()
      .meta({
        description:
          'The number of connections attached to the channel that are authorised to publish.',
      })
      .exactOptional(),
    subscribers: z
      .int()
      .meta({
        description:
          'The number of connections attached that are authorised to subscribe to messages.',
      })
      .exactOptional(),
    presenceSubscribers: z
      .int()
      .meta({
        description:
          'The number of connections that are authorised to subscribe to presence messages.',
      })
      .exactOptional(),
    presenceConnections: z
      .int()
      .meta({
        description:
          'The number of connections that are authorised to enter members into the presence channel.',
      })
      .exactOptional(),
    presenceMembers: z
      .int()
      .meta({ description: 'The number of members currently entered into the presence channel.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  })

export type Occupancy = z.infer<typeof OccupancySchema>

export const ChannelStatusSchema = z
  .object({
    isActive: z
      .boolean()
      .meta({
        description:
          'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
      }),
    occupancy: OccupancySchema.exactOptional(),
  })
  .meta({ description: 'A ChannelStatus instance.' })

export type ChannelStatus = z.infer<typeof ChannelStatusSchema>

export const ChannelDetailsSchema = z.object({
  channelId: z
    .string()
    .meta({ description: 'The required name of the channel including any qualifier, if any.' }),
  region: z
    .string()
    .meta({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
    })
    .exactOptional(),
  isGlobalMaster: z
    .boolean()
    .meta({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
    })
    .exactOptional(),
  status: ChannelStatusSchema.exactOptional(),
})

export type ChannelDetails = z.infer<typeof ChannelDetailsSchema>

export const RecipientSchema = z
  .object({
    transportType: z
      .enum(['apns', 'fcm', 'gcm', 'web'])
      .meta({ description: 'Defines which push platform is being used.' })
      .exactOptional(),
    deviceToken: z
      .string()
      .meta({ description: 'when using APNs, specifies the required device token.' })
      .exactOptional(),
    registrationToken: z
      .object({
        auth: z
          .string()
          .meta({
            description:
              'An Elliptic curve Diffie-Hellman public key on the P-256 curve. Obtained from a PushDescription using the `getKey` method.',
          })
          .exactOptional(),
        p256dh: z
          .string()
          .meta({
            description:
              'An authentication secret, as described by [Message Encryption for Web Push](https://datatracker.ietf.org/doc/html/draft-ietf-webpush-encryption-08).',
          })
          .exactOptional(),
      })
      .meta({ description: 'when using GCM or FCM, specifies the required registration token.' })
      .exactOptional(),
    encryptionKey: z
      .object({})
      .meta({ description: 'when using web push, specifies the required encryptionKey.' })
      .exactOptional(),
    clientId: z
      .string()
      .meta({ description: 'Client ID of recipient', writeOnly: true })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({ description: 'Client ID of recipient', writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Push recipient details for a device.' })

export type Recipient = z.infer<typeof RecipientSchema>

export const DeviceDetailsSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique identifier for the device generated by the device itself.' })
    .exactOptional(),
  clientId: z
    .string()
    .meta({ description: 'Optional trusted client identifier for the device.' })
    .exactOptional(),
  formFactor: z
    .enum(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded'])
    .meta({ description: 'Form factor of the push device.' })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({
      description:
        'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
    })
    .exactOptional(),
  platform: z
    .enum(['ios', 'android', 'browser'])
    .meta({ description: 'Platform of the push device.' })
    .exactOptional(),
  deviceSecret: z.string().meta({ description: 'Secret value for the device.' }).exactOptional(),
  'push.recipient': RecipientSchema.exactOptional(),
  'push.state': z
    .enum(['Active', 'Failing', 'Failed'])
    .meta({ description: 'the current state of the push device.', readOnly: true })
    .exactOptional(),
})

export type DeviceDetails = z.infer<typeof DeviceDetailsSchema>

export const ErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ description: "Message explaining the error's cause." })
      .exactOptional(),
    code: z.int().meta({ description: 'Error code.' }).exactOptional(),
    statusCode: z.int().meta({ description: 'Status error code.' }).exactOptional(),
    href: z.string().meta({ description: 'Link to help with error.' }).exactOptional(),
    serverId: z
      .string()
      .meta({ description: 'Server ID with which error was encountered.' })
      .exactOptional(),
  })
  .meta({ description: 'Returned error from failed REST.' })

export type Error = z.infer<typeof ErrorSchema>

export const FilterStartParamsSchema = z.string()
export const FilterLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(100)
export const FilterEndParamsSchema = z.string().default('now')
export const FilterDirectionParamsSchema = z.enum(['forwards', 'backwards']).default('backwards')
export const ChannelIdParamsSchema = z.string()
export const KeyNameParamsSchema = z.string()
export const DeviceIdParamsSchema = z.string()
export const VersionHeaderParamsSchema = z.string()
export const ResponseFormatParamsSchema = z.enum(['json', 'jsonp', 'msgpack', 'html'])

export const LinkHeaderSchema = z
  .string()
  .regex(/(<(.*)?>; rel=\"(first|current|last)?\",)*(<(.*)?>; rel=\"(first|current|last)?\")+/)
export const ServerIdHeaderSchema = z.string()
export const ErrorCodeHeaderSchema = z.int()
export const ErrorMessageHeaderSchema = z.string()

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
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    start: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    end: z.string().default('now').exactOptional(),
    direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.array(MessageSchema),
})

export const postChannelsChannelIdMessagesHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  form: z
    .object({
      name: z.string().meta({ description: 'The event name, if provided.' }).exactOptional(),
      data: z
        .string()
        .meta({ description: 'The string encoded payload, with the encoding specified below.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
          readOnly: true,
        })
        .exactOptional(),
      timestamp: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          readOnly: true,
        })
        .exactOptional(),
      encoding: z
        .string()
        .meta({
          description:
            'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        })
        .exactOptional(),
      clientId: z
        .string()
        .meta({
          description:
            'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        })
        .exactOptional(),
      connectionId: z
        .string()
        .meta({ description: 'The connection ID of the publisher of this message.' })
        .exactOptional(),
      extras: ExtrasSchema.exactOptional(),
    })
    .meta({ description: 'Message object.' }),
  json: MessageSchema,
  response: z.object({
    channel: z.string().exactOptional(),
    messageId: z.string().exactOptional(),
  }),
})

export const getChannelsChannelIdPresenceHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    clientId: z.string().exactOptional(),
    connectionId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.array(PresenceMessageSchema),
})

export const getChannelsChannelIdPresenceHistoryHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    start: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    end: z.string().default('now').exactOptional(),
    direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.array(PresenceMessageSchema),
})

export const getChannelsChannelIdHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: ChannelDetailsSchema,
})

export const getChannelsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    prefix: z.string().exactOptional(),
    by: z.enum(['value', 'id']).exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.xor([z.array(ChannelDetailsSchema), z.array(z.string())]),
})

export const getPushDeviceRegistrationsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    deviceId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: DeviceDetailsSchema,
})

export const postPushDeviceRegistrationsHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  json: DeviceDetailsSchema,
  response: DeviceDetailsSchema,
})

export const deletePushDeviceRegistrationsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    deviceId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
})

export const getPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: z.object({ device_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: DeviceDetailsSchema,
})

export const putPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: z.object({ device_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  form: DeviceDetailsSchema,
  json: DeviceDetailsSchema,
  response: DeviceDetailsSchema,
})

export const deletePushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: z.object({ device_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
})

export const patchPushDeviceRegistrationsDeviceIdHandler = defineHandler({
  param: z.object({ device_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  form: DeviceDetailsSchema,
  json: DeviceDetailsSchema,
  response: DeviceDetailsSchema,
})

export const getPushDeviceRegistrationsDeviceIdResetUpdateTokenHandler = defineHandler({
  param: z.object({ device_id: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: DeviceDetailsSchema,
})

export const getPushChannelSubscriptionsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    channel: z.string().exactOptional(),
    deviceId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: DeviceDetailsSchema,
})

export const postPushChannelSubscriptionsHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  form: z.union([
    z.object({
      channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
      deviceId: z
        .string()
        .meta({ description: 'Must be set when clientId is empty, cannot be used with clientId.' })
        .exactOptional(),
    }),
    z.object({
      channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
      clientId: z
        .string()
        .meta({ description: 'Must be set when deviceId is empty, cannot be used with deviceId.' })
        .exactOptional(),
    }),
  ]),
  json: z.xor([
    z.object({
      channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
      deviceId: z
        .string()
        .meta({ description: 'Must be set when clientId is empty, cannot be used with clientId.' })
        .exactOptional(),
    }),
    z.object({
      channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
      clientId: z
        .string()
        .meta({ description: 'Must be set when deviceId is empty, cannot be used with deviceId.' })
        .exactOptional(),
    }),
  ]),
})

export const deletePushChannelSubscriptionsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    channel: z.string().exactOptional(),
    deviceId: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
})

export const getPushChannelsHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const postPushPublishHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  form: z.object({ recipient: RecipientSchema, push: PushSchema.exactOptional() }),
  json: z.object({ recipient: RecipientSchema, push: PushSchema.exactOptional() }),
})

export const postKeysKeyNameRequestTokenHandler = defineHandler({
  param: z.object({ keyName: z.string() }),
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  json: z.xor([TokenRequestSchema, SignedTokenRequestSchema]),
  response: TokenDetailsSchema,
})

export const getStatsHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    start: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    end: z.string().default('now').exactOptional(),
    direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
    unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
  }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.object({}),
})

export const getTimeHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  header: z.object({ 'x-ably-version': z.string().exactOptional() }),
  response: z.array(z.int()),
})
