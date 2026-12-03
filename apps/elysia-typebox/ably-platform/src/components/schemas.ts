import { t } from 'elysia'

export const NotificationSchema = t.Object({
  title: t.Optional(t.String({ description: 'Title to display at the notification.' })),
  body: t.Optional(t.String({ description: 'Text below title on the expanded notification.' })),
  icon: t.Optional(t.String({ description: 'Platform-specific icon for the notification.' })),
  sound: t.Optional(t.String({ description: 'Platform-specific sound for the notification.' })),
  collapseKey: t.Optional(
    t.String({ description: 'Platform-specific, used to group notifications together.' }),
  ),
})

export const PushSchema = t.Object({
  data: t.Optional(
    t.String({
      description:
        'Arbitrary [key-value string-to-string payload](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example).',
    }),
  ),
  notification: t.Optional(NotificationSchema),
  apns: t.Optional(
    t.Object(
      { notification: t.Optional(NotificationSchema) },
      {
        description:
          'Extends and overrides generic values when delivering via APNs. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
      },
    ),
  ),
  fcm: t.Optional(
    t.Object(
      { notification: t.Optional(NotificationSchema) },
      {
        description:
          'Extends and overrides generic values when delivering via GCM/FCM. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
      },
    ),
  ),
  web: t.Optional(
    t.Object(
      { notification: t.Optional(NotificationSchema) },
      {
        description:
          'Extends and overrides generic values when delivering via web. [See examples](https://www.ably.io/documentation/general/push/publish#payload-structure)',
      },
    ),
  ),
})

export const ExtrasSchema = t.Object(
  { push: t.Optional(PushSchema) },
  {
    description:
      'Extras object. Currently only allows for [push](https://www.ably.io/documentation/general/push/publish#channel-broadcast-example) extra.',
  },
)

export const MessageSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The event name, if provided.' })),
    data: t.Optional(
      t.String({ description: 'The string encoded payload, with the encoding specified below.' }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        readOnly: true,
      }),
    ),
    timestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    encoding: t.Optional(
      t.String({
        description:
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      }),
    ),
    clientId: t.Optional(
      t.String({
        description:
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
      }),
    ),
    connectionId: t.Optional(
      t.String({ description: 'The connection ID of the publisher of this message.' }),
    ),
    extras: t.Optional(ExtrasSchema),
  },
  { description: 'Message object.' },
)

export const PresenceMessageSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      description: 'Unique ID assigned by Ably to this presence update.',
      readOnly: true,
    }),
  ),
  action: t.ReadonlyOptional(
    t.UnionEnum(['ABSENT', 'PRESENT', 'ENTER', 'LEAVE', 'UPDATE'], {
      description: 'The event signified by a PresenceMessage.',
      readOnly: true,
      default: undefined,
    }),
  ),
  data: t.Optional(t.String({ description: 'The presence update payload, if provided.' })),
  clientId: t.Optional(
    t.String({ description: 'The client ID of the publisher of this presence update.' }),
  ),
  connectionId: t.Optional(
    t.String({ description: 'The connection ID of the publisher of this presence update.' }),
  ),
  timestamp: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Timestamp when the presence update was received by Ably, as milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  encoding: t.Optional(
    t.String({
      description:
        'This will typically be empty as all presence updates received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
    }),
  ),
  extras: t.Optional(ExtrasSchema),
})

export const TokenRequestSchema = t.Object({
  keyName: t.String({
    example: 'xVLyHw.LMJZxw',
    description:
      'Name of the key used for the TokenRequest. The keyName comprises of the app ID and key ID on an API Key.',
  }),
  capability: t.Object(
    {},
    {
      example: { channel1: ['publish', 'subscribe'] },
      description:
        'The [capabilities](https://www.ably.io/documentation/core-features/authentication#capabilities-explained) (i.e. a set of channel names/namespaces and, for each, a set of operations) which should be a subset of the set of capabilities associated with the key specified in keyName.',
    },
  ),
  clientId: t.Optional(
    t.String({
      description:
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) to be assosciated with the token. Can be set to * to allow for any client ID to be used.',
    }),
  ),
  timestamp: t.Integer({
    maximum: 9007199254740991,
    description: 'Time of creation of the Ably TokenRequest.',
  }),
  nonce: t.String({
    description:
      'An unquoted, un-escaped random string of at least 16 characters. Used to ensure the Ably TokenRequest cannot be reused.',
  }),
})

export const SignedTokenRequestSchema = t.Intersect([
  TokenRequestSchema,
  t.Object({
    mac: t.String({
      description:
        'A signature, generated as an HMAC of each of the above components, using the key secret value.',
    }),
  }),
])

export const TokenDetailsSchema = t.Object({
  token: t.Optional(t.String({ description: 'The Ably Token.' })),
  keyName: t.Optional(t.String({ description: 'Name of the key used to create the token' })),
  issued: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Timestamp of token creation.' }),
  ),
  expires: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Timestamp of token expiration.' }),
  ),
  capability: t.Optional(
    t.String({
      description: 'Regular expression representation of the capabilities of the token.',
    }),
  ),
})

export const OccupancySchema = t.Object(
  {
    publishers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of connections attached to the channel that are authorised to publish.',
      }),
    ),
    subscribers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of connections attached that are authorised to subscribe to messages.',
      }),
    ),
    presenceSubscribers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of connections that are authorised to subscribe to presence messages.',
      }),
    ),
    presenceConnections: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of connections that are authorised to enter members into the presence channel.',
      }),
    ),
    presenceMembers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of members currently entered into the presence channel.',
      }),
    ),
  },
  {
    description:
      'An Occupancy instance indicating the occupancy of a channel. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
  },
)

export const ChannelStatusSchema = t.Object(
  {
    isActive: t.Boolean({
      description:
        'A required boolean value indicating whether the channel that is the subject of the event is active. For events indicating regional activity of a channel this indicates activity in that region, not global activity.',
    }),
    occupancy: t.Optional(OccupancySchema),
  },
  { description: 'A ChannelStatus instance.' },
)

export const ChannelDetailsSchema = t.Object({
  channelId: t.String({
    description: 'The required name of the channel including any qualifier, if any.',
  }),
  region: t.Optional(
    t.String({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies the region.',
    }),
  ),
  isGlobalMaster: t.Optional(
    t.Boolean({
      description:
        'In events relating to the activity of a channel in a specific region, this optionally identifies whether or not that region is responsible for global coordination of the channel.',
    }),
  ),
  status: t.Optional(ChannelStatusSchema),
})

export const RecipientSchema = t.Object(
  {
    transportType: t.Optional(
      t.UnionEnum(['apns', 'fcm', 'gcm', 'web'], {
        description: 'Defines which push platform is being used.',
        default: undefined,
      }),
    ),
    deviceToken: t.Optional(
      t.String({ description: 'when using APNs, specifies the required device token.' }),
    ),
    registrationToken: t.Optional(
      t.String({
        description: 'when using GCM or FCM, specifies the required registration token.',
      }),
    ),
    encryptionKey: t.Optional(
      t.Object({}, { description: 'when using web push, specifies the required encryptionKey.' }),
    ),
    clientId: t.Optional(t.String({ description: 'Client ID of recipient', writeOnly: true })),
    deviceId: t.Optional(t.String({ description: 'Client ID of recipient', writeOnly: true })),
  },
  { description: 'Push recipient details for a device.' },
)

export const DeviceDetailsSchema = t.Object({
  id: t.Optional(
    t.String({ description: 'Unique identifier for the device generated by the device itself.' }),
  ),
  clientId: t.Optional(
    t.String({ description: 'Optional trusted client identifier for the device.' }),
  ),
  formFactor: t.Optional(
    t.UnionEnum(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded'], {
      description: 'Form factor of the push device.',
      default: undefined,
    }),
  ),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
      },
    ),
  ),
  platform: t.Optional(
    t.UnionEnum(['ios', 'android', 'browser'], {
      description: 'Platform of the push device.',
      default: undefined,
    }),
  ),
  deviceSecret: t.Optional(t.String({ description: 'Secret value for the device.' })),
  'push.recipient': t.Optional(RecipientSchema),
  'push.state': t.ReadonlyOptional(
    t.UnionEnum(['Active', 'Failing', 'Failed'], {
      description: 'the current state of the push device.',
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const ErrorSchema = t.Object(
  {
    message: t.Optional(t.String({ description: "Message explaining the error's cause." })),
    code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Error code.' })),
    statusCode: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Status error code.' }),
    ),
    href: t.Optional(t.String({ description: 'Link to help with error.' })),
    serverId: t.Optional(t.String({ description: 'Server ID with which error was encountered.' })),
  },
  { description: 'Returned error from failed REST.' },
)
