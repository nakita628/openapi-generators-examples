import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActorTypesSchema = Schema.Literals([
  'users',
  'groups',
  'guests',
  'emails',
  'circles',
  'bridged',
  'bots',
  'federated_users',
  'phones',
]).annotate({ identifier: 'ActorTypes' })

export type ActorTypes = Schema.Schema.Type<typeof ActorTypesSchema>

export const BanSchema = Schema.Struct({
  id: Schema.Union([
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
    .annotate({ description: 'Identifier of the ban' }),
  moderatorActorType: Schema.String.annotate({
    description: 'Actor type of the moderator that banned the participant',
  }),
  moderatorActorId: Schema.String.annotate({
    description: 'Actor id of the moderator that banned the participant',
  }),
  moderatorDisplayName: Schema.String.annotate({
    description: 'Display name of the moderator that banned the participant',
  }),
  bannedActorType: Schema.String.annotate({ description: 'Actor type of the banned participant' }),
  bannedActorId: Schema.String.annotate({ description: 'Actor id of the banned participant' }),
  bannedDisplayName: Schema.String.annotate({
    description: 'Display name of the banned participant',
  }),
  bannedTime: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp when the participant was banned' }),
  internalNote: Schema.String.annotate({
    description: 'Internal note for the moderator to remember the reason for the ban',
  }),
}).annotate({ identifier: 'Ban' })

export type Ban = Schema.Schema.Type<typeof BanSchema>

export const RichObjectParameterSchema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  id: Schema.String.annotate({ description: 'Object id' }),
  name: Schema.String.annotate({ description: 'Visible name' }),
  server: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server URL for federated users' }),
  ),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the object' })),
  'call-type': Schema.optionalKey(
    Schema.Literals(['one2one', 'group', 'public']).annotate({ description: 'Type of the call' }),
  ),
  'icon-url': Schema.optionalKey(Schema.String.annotate({ description: 'URL of the icon' })),
  'message-id': Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of a message that this object refers to' }),
  ),
  boardname: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Deck board' })),
  stackname: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Deck stack' })),
  size: Schema.optionalKey(Schema.String.annotate({ description: 'File size in bytes' })),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
    }),
  ),
  mimetype: Schema.optionalKey(Schema.String.annotate({ description: 'Mimetype of the file' })),
  'preview-available': Schema.optionalKey(
    Schema.Literals(['yes', 'no']).annotate({
      description: 'Whether a preview is available for the file',
    }),
  ),
  'hide-download': Schema.optionalKey(
    Schema.Literals(['yes', 'no']).annotate({
      description: 'Whether the download should be hidden for the file',
    }),
  ),
  mtime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Modification time of the file as UNIX timestamp' }),
  ),
  latitude: Schema.optionalKey(Schema.String.annotate({ description: 'Latitude of a location' })),
  longitude: Schema.optionalKey(Schema.String.annotate({ description: 'Longitude of a location' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the object' }),
  ),
  thumb: Schema.optionalKey(Schema.String.annotate({ description: 'URL of a thumbnail' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'Website URL' })),
  visibility: Schema.optionalKey(
    Schema.Literals(['0', '1']).annotate({ description: 'Visibility of the object' }),
  ),
  assignable: Schema.optionalKey(
    Schema.Literals(['0', '1']).annotate({ description: 'Whether the object is assignable' }),
  ),
  conversation: Schema.optionalKey(Schema.String.annotate({ description: 'Conversation token' })),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of the object for caching' }),
  ),
  permissions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Permissions for the file' }),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({ description: 'Width of the object (e.g. image, video)' }),
  ),
  height: Schema.optionalKey(
    Schema.String.annotate({ description: 'Height of the object (e.g. image, video)' }),
  ),
  blurhash: Schema.optionalKey(Schema.String.annotate({ description: 'Blurhash of the image' })),
}).annotate({ identifier: 'RichObjectParameter' })

export type RichObjectParameter = Schema.Schema.Type<typeof RichObjectParameterSchema>

export const BaseMessageSchema = Schema.Struct({
  actorDisplayName: Schema.String.annotate({
    description:
      'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
  }),
  actorId: Schema.String.annotate({ description: 'Actor id of the message author' }),
  actorType: Schema.String.annotate({
    description:
      'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
  }),
  expirationTimestamp: Schema.Union([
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
        'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
    }),
  message: Schema.String.annotate({
    description:
      'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  messageParameters: Schema.Record(Schema.String, RichObjectParameterSchema).annotate({
    description:
      'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  messageType: Schema.String.annotate({
    description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  }),
  systemMessage: Schema.String.annotate({
    description: 'Empty for normal chat message or the type of the system message (untranslated)',
  }),
}).annotate({ identifier: 'BaseMessage' })

export type BaseMessage = Schema.Schema.Type<typeof BaseMessageSchema>

export const BotSchema = Schema.Struct({
  description: Schema.NullOr(Schema.String).annotate({
    description:
      'A longer description of the bot helping moderators to decide if they want to enable this bot',
  }),
  id: Schema.Union([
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
    .annotate({ description: 'Unique numeric identifier of the bot on this server' }),
  name: Schema.String.annotate({
    description: 'Display name of the bot shown as author when it posts a message or reaction',
  }),
  state: Schema.Union([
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
        'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
    }),
}).annotate({ identifier: 'Bot' })

export type Bot = Schema.Schema.Type<typeof BotSchema>

export const BotFeaturesSchema = Schema.Struct({
  features: Schema.Union([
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
        'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
    }),
}).annotate({ identifier: 'BotFeatures' })

export type BotFeatures = Schema.Schema.Type<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = (() => {
  const M0 = BotSchema
  const M1 = Schema.Struct({
    error_count: Schema.Union([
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
      .annotate({ description: 'Number of consecutive errors' }),
    features: Schema.Union([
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
          'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
      }),
    last_error_date: Schema.Union([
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
      .annotate({ description: 'UNIX timestamp of the last error' }),
    last_error_message: Schema.String.annotate({
      description:
        'The last exception message or error response information when trying to reach the bot',
    }),
    url: Schema.String.annotate({ description: 'URL endpoint that is triggered by this bot' }),
    url_hash: Schema.String.annotate({
      description: 'Hash of the URL prefixed with `bot-` serves as `actorId`',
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
})().annotate({ identifier: 'BotWithDetails' })

export type BotWithDetails = Schema.Schema.Type<typeof BotWithDetailsSchema>

export const CallPeerSchema = Schema.Struct({
  actorId: Schema.String.annotate({
    description: 'The user id, guest random id or email address of the attendee',
  }),
  actorType: Schema.String.annotate({
    description:
      'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  displayName: Schema.String.annotate({ description: 'The display name of the attendee' }),
  lastPing: Schema.Union([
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
      description: 'Timestamp of the last ping of the user (should be used for sorting)',
    }),
  sessionId: Schema.String.annotate({ description: 'up to 512 character long string' }),
  token: Schema.String.annotate({ description: 'Conversation token' }),
}).annotate({ identifier: 'CallPeer' })

export type CallPeer = Schema.Schema.Type<typeof CallPeerSchema>

export const CapabilitiesSchema = Schema.Struct({
  features: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of features available on the server' }),
  'features-local': Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of features only available locally (not for federated conversations)',
    }),
  config: Schema.Struct({
    attachments: Schema.Struct({
      allowed: Schema.Boolean.annotate({
        description: 'Whether file sharing is allowed in conversations',
      }),
      folder: Schema.optionalKey(
        Schema.String.annotate({
          description: "User's attachment folder (only available for logged in users)",
        }),
      ),
      'conversation-subfolders': Schema.Boolean.annotate({
        description: 'Whether per-conversation subfolders are used for attachments',
      }),
      'default-allow-edit': Schema.Boolean.annotate({
        description: 'Whether shared files are editable by default',
      }),
      'default-original-quality': Schema.Boolean.annotate({
        description: 'Whether images are uploaded in original quality by default',
      }),
    }),
    call: Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: 'Whether calls are enabled' }),
      'breakout-rooms': Schema.Boolean.annotate({
        description: 'Whether breakout rooms are enabled',
      }),
      recording: Schema.Boolean.annotate({ description: 'Whether call recording is enabled' }),
      'recording-consent': Schema.Union([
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
            'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
        }),
      'supported-reactions': Schema.Array(Schema.String).annotate({
        description: 'List of supported reaction emojis during calls',
      }),
      'predefined-backgrounds': Schema.Array(Schema.String).annotate({
        description:
          'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
      }),
      'predefined-backgrounds-v2': Schema.Array(Schema.String).annotate({
        description:
          'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
      }),
      'can-upload-background': Schema.Boolean.annotate({
        description: 'Whether the user can upload custom virtual backgrounds',
      }),
      'sip-enabled': Schema.Boolean.annotate({
        description: 'Whether SIP is enabled on the server',
      }),
      'sip-dialout-enabled': Schema.Boolean.annotate({
        description: 'Whether SIP dial-out is enabled on the server',
      }),
      'default-phone-region': Schema.String.annotate({
        description: 'Default phone region of the server',
      }),
      'can-enable-sip': Schema.Boolean.annotate({
        description: 'Whether the user can enable SIP for conversations',
      }),
      'start-without-media': Schema.Boolean.annotate({
        description: 'Whether calls start without media by default',
      }),
      'max-duration': Schema.Union([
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
        .annotate({ description: 'Maximum duration of a call in seconds, `0` means unlimited' }),
      'blur-virtual-background': Schema.Boolean.annotate({
        description: 'Whether the blur virtual background is available',
      }),
      'end-to-end-encryption': Schema.Boolean.annotate({
        description: 'Whether end-to-end encryption is available',
      }),
      'live-transcription': Schema.Boolean.annotate({
        description: 'Whether live transcription is available',
      }),
      'live-translation': Schema.Boolean.annotate({
        description: 'Whether live translation is available',
      }),
      'live-transcription-target-language-id': Schema.String.annotate({
        description: 'The default target language for live transcription',
      }),
      'play-sounds': Schema.Boolean.annotate({
        description: 'Whether to play sounds for call events',
      }),
      'grid-limit': Schema.Union([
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
        .annotate({ description: 'Maximum number of participants shown in the grid view' }),
      'grid-limit-enforced': Schema.Boolean.annotate({
        description: 'Whether the grid limit is enforced by the server',
      }),
      'external-call-service': Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of an external call service if one is used' }),
      ),
    }),
    chat: Schema.Struct({
      'max-length': Schema.Union([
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
        .annotate({ description: 'Maximum length of a chat message' }),
      'read-privacy': Schema.Union([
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
            'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
        }),
      'has-translation-providers': Schema.Boolean.annotate({
        description: 'Whether translation providers are available',
      }),
      'has-translation-task-providers': Schema.Boolean.annotate({
        description: 'Whether translation task providers are available',
      }),
      'typing-privacy': Schema.Union([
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
            'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
        }),
      'summary-threshold': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
        .annotate({
          description: 'Minimum number of chat messages before a summary can be generated',
        }),
      style: Schema.Literals(['split', 'unified']).annotate({
        description:
          'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
      }),
      'matterbridge-enabled': Schema.Boolean.annotate({
        description: 'Whether Matterbridge is enabled',
      }),
      'mobile-preload-chat': Schema.Boolean.annotate({
        description: 'Whether mobile clients should preload the chat messages of conversations',
      }),
    }),
    conversations: Schema.Struct({
      'can-create': Schema.Boolean.annotate({
        description: 'Whether the user can create conversations',
      }),
      'force-passwords': Schema.Boolean.annotate({
        description: 'Whether passwords are enforced for public conversations',
      }),
      'list-style': Schema.Literals(['two-lines', 'compact']).annotate({
        description:
          'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
      }),
      'description-length': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
        .annotate({ description: 'Maximum length of a conversation description' }),
      'retention-event': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'Retention period for event conversations in seconds, `0` means no retention',
        }),
      'retention-phone': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'Retention period for phone conversations in seconds, `0` means no retention',
        }),
      'retention-instant-meetings': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description: 'Retention period for instant meetings in seconds, `0` means no retention',
        }),
      'retention-classified': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'Retention period for classified conversations after a call in seconds, `0` means no retention',
        }),
      'sort-order': Schema.Literals(['activity', 'alphabetical']).annotate({
        description:
          'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
      }),
      'group-mode': Schema.Literals(['none', 'group-first', 'private-first']).annotate({
        description:
          'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
      }),
      unarchive: Schema.Literals(['never', 'mention', 'always']).annotate({
        description:
          'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
      }),
      'tags-show-unread': Schema.Literals(['never', 'mention', 'always']).annotate({
        description:
          'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
      }),
    }),
    federation: Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: 'Whether federation is enabled' }),
      'incoming-enabled': Schema.Boolean.annotate({
        description: 'Whether incoming federation is enabled',
      }),
      'outgoing-enabled': Schema.Boolean.annotate({
        description: 'Whether outgoing federation is enabled',
      }),
      'only-trusted-servers': Schema.Boolean.annotate({
        description: 'Whether only trusted servers are allowed for federation',
      }),
    }),
    matrix: Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: 'Whether Matrix accounts can be linked' }),
    }),
    previews: Schema.Struct({
      'max-gif-size': Schema.Union([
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
        .annotate({ description: 'Maximum GIF file size in bytes for previews' }),
    }),
    signaling: Schema.Struct({
      'session-ping-limit': Schema.Union([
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
          description: 'Maximum number of sessions that can be pinged in a single request',
        }),
      mode: Schema.Literals(['internal', 'external']).annotate({
        description:
          'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
      }),
      'hello-v2-token-key': Schema.optionalKey(
        Schema.String.annotate({ description: 'Public key for hello v2 authentication' }),
      ),
    }),
    experiments: Schema.Struct({
      enabled: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'Bit-flag of enabled experiments' }),
    }),
    'feature-hints': Schema.Struct({
      current: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
        ),
      hidden: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    }),
    permissions: Schema.Struct({
      'max-default': Schema.Union([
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
            'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
      'max-custom': Schema.Union([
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
            'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
      default: Schema.Union([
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
            'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
    }),
  }),
  'config-local': Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'Map of config keys that are only available locally (not for federated conversations)',
  }),
  version: Schema.String.annotate({ description: 'Version of the Talk app' }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The actor id of the suggestion' }),
  label: Schema.String.annotate({ description: 'The display name of the suggestion' }),
  source: Schema.String.annotate({
    description: 'The source of the suggestion (e.g. `users`, `groups`, `calls`)',
  }),
  mentionId: Schema.String.annotate({ description: 'The mention id to use for the mention' }),
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional details of the suggestion (e.g. group description)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'User status of the suggestion' }),
  ),
  statusClearAt: Schema.optionalKey(
    Schema.NullOr(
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
        ),
    ).annotate({ description: 'UNIX timestamp when the user status will be cleared' }),
  ),
  statusIcon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User status icon' }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User status message' }),
  ),
}).annotate({ identifier: 'ChatMentionSuggestion' })

export type ChatMentionSuggestion = Schema.Schema.Type<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = Schema.Struct({
  pinnedActorType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedActorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedActorDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedAt: Schema.optionalKey(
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
          'Timestamp when the message was pinned - Required capability: `pinned-messages`',
      }),
  ),
  pinnedUntil: Schema.optionalKey(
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
          'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
      }),
  ),
  threadId: Schema.optionalKey(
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
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
      }),
  ),
  threadTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
    }),
  ),
  actorRole: Schema.optionalKey(
    Schema.Literals(['owner', 'moderator']).annotate({
      description:
        'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
    }),
  ),
  replyToMessageId: Schema.optionalKey(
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
          'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
      }),
  ),
  replyToConversationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
    }),
  ),
  replyToConversationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
    }),
  ),
  replyToActorDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
    }),
  ),
}).annotate({ identifier: 'ChatMessageMetaData' })

export type ChatMessageMetaData = Schema.Schema.Type<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = (() => {
  const M0 = BaseMessageSchema
  const M1 = Schema.Struct({
    deleted: Schema.optionalKey(
      Schema.Literal(true).annotate({ description: 'Set to `true` when the message was deleted' }),
    ),
    id: Schema.Union([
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
      .annotate({ description: 'ID of the comment' }),
    isReplyable: Schema.Boolean.annotate({
      description:
        'True if the user can post a reply to this message (only available with `chat-replies` capability)',
    }),
    markdown: Schema.Boolean.annotate({
      description: 'Whether the message should be rendered as markdown or shown as plain text',
    }),
    reactions: Schema.Record(
      Schema.String,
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
        ),
    ).annotate({
      description:
        'An array map with relation between reaction emoji and total count of reactions with this emoji',
    }),
    reactionsSelf: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'When the user reacted this is the list of emojis the user reacted with',
      }),
    ),
    referenceId: Schema.String.annotate({
      description:
        'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
    }),
    timestamp: Schema.Union([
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
      .annotate({ description: 'Timestamp in seconds and UTC time zone' }),
    token: Schema.String.annotate({ description: 'Conversation token' }),
    lastEditActorDisplayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditActorId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditActorType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditTimestamp: Schema.optionalKey(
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
            'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
        }),
    ),
    silent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the message was sent silently (only available with `silent-send-state` capability)',
      }),
    ),
    threadId: Schema.optionalKey(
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
        .annotate({ description: 'Thread ID if this message is part of a thread' }),
    ),
    isThread: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this message is the root of a thread' }),
    ),
    threadTitle: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Title of the thread if this message is the root of a thread',
      }),
    ),
    threadReplies: Schema.optionalKey(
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
          description: 'Number of replies in the thread if this message is the root of a thread',
        }),
    ),
    metaData: Schema.optionalKey(
      ChatMessageMetaDataSchema.annotate({ description: 'Additional metadata of the message' }),
    ),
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
})().annotate({ identifier: 'ChatMessage' })

export type ChatMessage = Schema.Schema.Type<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = Schema.Struct({
  id: Schema.Union([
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
    .annotate({ description: 'ID of the parent comment' }),
  deleted: Schema.Literal(true).annotate({ description: '`true` when the parent is deleted' }),
}).annotate({ identifier: 'DeletedChatMessage' })

export type DeletedChatMessage = Schema.Schema.Type<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = (() => {
  const M0 = ChatMessageSchema
  const M1 = Schema.Struct({
    parent: Schema.optionalKey(Schema.Union([ChatMessageSchema, DeletedChatMessageSchema])),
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
})().annotate({ identifier: 'ChatMessageWithParent' })

export type ChatMessageWithParent = Schema.Schema.Type<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = Schema.Schema.Type<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = Schema.Struct({
  messageId: Schema.Union([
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
    .annotate({ description: 'ID of the message the reminder is for' }),
  timestamp: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp when the reminder should trigger' }),
  token: Schema.String.annotate({ description: 'Conversation token' }),
  userId: Schema.String.annotate({ description: 'User id of the user that set the reminder' }),
}).annotate({ identifier: 'ChatReminder' })

export type ChatReminder = Schema.Schema.Type<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = Schema.Struct({
  actorDisplayName: Schema.String.annotate({ description: 'Display name of the message author' }),
  actorId: Schema.String.annotate({ description: 'Actor id of the message author' }),
  actorType: Schema.String.annotate({ description: 'Actor type of the message author' }),
  message: Schema.String.annotate({ description: 'Message string with placeholders' }),
  messageId: Schema.Union([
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
    .annotate({ description: 'ID of the message the reminder is for' }),
  messageParameters: Schema.Record(Schema.String, RichObjectParameterSchema).annotate({
    description:
      'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  reminderTimestamp: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp when the reminder should trigger' }),
  roomToken: Schema.String.annotate({ description: 'Conversation token' }),
}).annotate({ identifier: 'ChatReminderUpcoming' })

export type ChatReminderUpcoming = Schema.Schema.Type<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = Schema.Struct({
  identifier: Schema.String.annotate({
    description:
      'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
  }),
  name: Schema.String.annotate({ description: "Translated name of the preset in user's language" }),
  description: Schema.String.annotate({
    description: "Translated description of the preset in user's language",
  }),
  parameters: Schema.Record(
    Schema.String,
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
      ),
  ).annotate({ description: 'List of parameters that should be set' }),
}).annotate({ identifier: 'ConversationPreset' })

export type ConversationPreset = Schema.Schema.Type<typeof ConversationPresetSchema>

export const ConversationTagSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SnowflakeID' }),
  name: Schema.String.annotate({ description: 'Display name' }),
  sortOrder: Schema.Union([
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
    .annotate({ description: 'Sort order from 0 (top) to higher (bottom)' }),
  collapsed: Schema.Boolean.annotate({
    description: 'Whether the tag list should be open or collapsed',
  }),
  type: Schema.Literals(['custom', 'favorites', 'other']).annotate({
    description: 'favorites and other are special tags and have a fixed sorting position',
  }),
}).annotate({ identifier: 'ConversationTag' })

export type ConversationTag = Schema.Schema.Type<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = Schema.Struct({
  principalUri: Schema.String.annotate({ description: 'Principal URI of the calendar owner' }),
  calendarName: Schema.String.annotate({ description: 'Name of the calendar' }),
  calendarColor: Schema.NullOr(Schema.String).annotate({ description: 'Color of the calendar' }),
}).annotate({ identifier: 'DashboardEventCalendar' })

export type DashboardEventCalendar = Schema.Schema.Type<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = Schema.Struct({
  calendars: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of calendar principal URIs this attachment belongs to' }),
  fmttype: Schema.String.annotate({ description: 'MIME type of the attachment' }),
  filename: Schema.String.annotate({ description: 'File name of the attachment' }),
  fileid: Schema.Union([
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
    .annotate({ description: 'File id of the attachment' }),
  preview: Schema.Boolean.annotate({
    description: 'Whether a preview is available for the attachment',
  }),
  previewLink: Schema.NullOr(Schema.String).annotate({
    description: 'Link to the preview of the attachment',
  }),
}).annotate({ identifier: 'DashboardEventAttachment' })

export type DashboardEventAttachment = Schema.Schema.Type<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = Schema.Struct({
  calendars: Schema.Array(DashboardEventCalendarSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of calendars this event belongs to' }),
  eventName: Schema.String.annotate({ description: 'Name of the event' }),
  eventDescription: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the event',
  }),
  eventAttachments: Schema.Record(Schema.String, DashboardEventAttachmentSchema).annotate({
    description: 'Attachments of the event',
  }),
  eventLink: Schema.String.annotate({ description: 'Link to the event' }),
  start: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp of the event start' }),
  end: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp of the event end' }),
  roomToken: Schema.String.annotate({ description: 'Conversation token' }),
  roomAvatarVersion: Schema.String.annotate({
    description: 'Version of conversation avatar for caching',
  }),
  roomName: Schema.String.annotate({ description: 'Name of the conversation' }),
  roomDisplayName: Schema.String.annotate({ description: 'Display name of the conversation' }),
  roomType: Schema.Union([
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
        'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
    }),
  roomActiveSince: Schema.NullOr(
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
      ),
  ).annotate({ description: 'UNIX timestamp since when a call is active, or null if no call' }),
  invited: Schema.NullOr(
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
      ),
  ).annotate({ description: 'Number of invited attendees' }),
  accepted: Schema.NullOr(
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
      ),
  ).annotate({ description: 'Number of accepted attendees' }),
  tentative: Schema.NullOr(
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
      ),
  ).annotate({ description: 'Number of tentative attendees' }),
  declined: Schema.NullOr(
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
      ),
  ).annotate({ description: 'Number of declined attendees' }),
}).annotate({ identifier: 'DashboardEvent' })

export type DashboardEvent = Schema.Schema.Type<typeof DashboardEventSchema>

export const FederationInviteSchema = Schema.Struct({
  id: Schema.Union([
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
    .annotate({ description: 'Identifier of the invitation' }),
  state: Schema.Union([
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
    .annotate({ description: 'State of the invitation' }),
  localCloudId: Schema.String.annotate({ description: 'Cloud ID of the local user' }),
  localToken: Schema.String.annotate({ description: 'Token of the local conversation' }),
  remoteAttendeeId: Schema.Union([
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
    .annotate({ description: 'Attendee ID on the remote server' }),
  remoteServerUrl: Schema.String.annotate({ description: 'URL of the remote server' }),
  remoteToken: Schema.String.annotate({ description: 'Token on the remote server' }),
  roomName: Schema.String.annotate({
    description: 'Name of the conversation on the remote server',
  }),
  userId: Schema.String.annotate({ description: 'User id of the invited user' }),
  inviterCloudId: Schema.String.annotate({ description: 'Cloud ID of the inviter' }),
  inviterDisplayName: Schema.String.annotate({ description: 'Display name of the inviter' }),
}).annotate({ identifier: 'FederationInvite' })

export type FederationInvite = Schema.Schema.Type<typeof FederationInviteSchema>

export const InvitationListSchema = Schema.Struct({
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of user ids that could not be invited',
    }),
  ),
  federated_users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of federated user ids that could not be invited',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of group ids that could not be invited',
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of email addresses that could not be invited',
    }),
  ),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of phone numbers that could not be invited',
    }),
  ),
  teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of team ids that could not be invited',
    }),
  ),
}).annotate({ identifier: 'InvitationList' })

export type InvitationList = Schema.Schema.Type<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the language' }),
  metadata: Schema.Struct({
    separator: Schema.String.annotate({ description: 'Word separator character' }),
    rtl: Schema.Boolean.annotate({ description: 'Whether the language is right-to-left' }),
  }).annotate({ description: 'Metadata of the language' }),
}).annotate({ identifier: 'LiveTranscriptionLanguage' })

export type LiveTranscriptionLanguage = Schema.Schema.Type<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SnowflakeID' }),
  homeserverId: Schema.String.annotate({ description: 'SnowflakeID of the homeserver' }),
  mxid: Schema.String.annotate({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  deviceId: Schema.String.annotate({ description: 'Matrix device id of Talk' }),
  status: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
    .annotate({
      description:
        '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
    }),
  lastError: Schema.NullOr(Schema.String).annotate({
    description:
      'Error reported by the homeserver when it rejected the access token or the last sync failed',
  }),
  lastSync: Schema.Union([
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
    .annotate({ description: 'Unix timestamp of the last sync, `0` if it never synced' }),
  verified: Schema.NullOr(Schema.Boolean).annotate({
    description:
      'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
  }),
}).annotate({ identifier: 'MatrixAccount' })

export type MatrixAccount = Schema.Schema.Type<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = Schema.Struct({
  roomId: Schema.String.annotate({ description: 'Matrix room id, e.g. `!abc:example.org`' }),
  alias: Schema.String.annotate({
    description: 'Canonical alias, e.g. `#room:example.org`, empty when the room has none',
  }),
  name: Schema.String.annotate({ description: 'Empty when the room has no name' }),
  topic: Schema.String,
  members: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Number of joined members' }),
  joinRule: Schema.String.annotate({
    description:
      'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
  }),
  token: Schema.NullOr(Schema.String).annotate({
    description:
      'Token of the conversation when the room is already mirrored for the user, null otherwise',
  }),
}).annotate({ identifier: 'MatrixDirectoryRoom' })

export type MatrixDirectoryRoom = Schema.Schema.Type<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = Schema.Struct({
  mxid: Schema.String.annotate({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  displayName: Schema.String.annotate({ description: 'Empty when the user has no display name' }),
}).annotate({ identifier: 'MatrixDirectoryUser' })

export type MatrixDirectoryUser = Schema.Schema.Type<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SnowflakeID' }),
  name: Schema.String,
  serverName: Schema.String,
  baseUrl: Schema.String,
  enabled: Schema.Boolean,
  specVersions: Schema.Array(Schema.String),
}).annotate({ identifier: 'MatrixHomeserver' })

export type MatrixHomeserver = Schema.Schema.Type<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`',
  }),
  name: Schema.String.annotate({ description: 'Name shown to users' }),
}).annotate({ identifier: 'MatrixIdentityProvider' })

export type MatrixIdentityProvider = Schema.Schema.Type<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = (() => {
  const M0 = MatrixHomeserverSchema
  const M1 = Schema.Struct({
    passwordLogin: Schema.Boolean.annotate({
      description: 'Whether the homeserver offers a password login',
    }),
    ssoLogin: Schema.Boolean.annotate({
      description: 'Whether the homeserver offers single sign-on',
    }),
    ssoProviders: Schema.Array(MatrixIdentityProviderSchema).annotate({
      description:
        'Identity providers of the single sign-on, empty when the homeserver does not list them',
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
})().annotate({ identifier: 'MatrixLinkHomeserver' })

export type MatrixLinkHomeserver = Schema.Schema.Type<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = Schema.Struct({
  state: Schema.String.annotate({
    description:
      'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
  }),
  emoji: Schema.Array(Schema.Struct({ emoji: Schema.String, name: Schema.String })).annotate({
    description: 'Emoji to compare with the other device, once the keys were exchanged',
  }),
  reason: Schema.NullOr(Schema.String).annotate({
    description: 'Why the verification was cancelled',
  }),
}).annotate({ identifier: 'MatrixVerification' })

export type MatrixVerification = Schema.Schema.Type<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = Schema.Array(
  Schema.Record(Schema.String, Schema.Struct({})),
).annotate({ identifier: 'MatterbridgeConfigFields' })

export type MatterbridgeConfigFields = Schema.Schema.Type<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the bridge is enabled' }),
  parts: MatterbridgeConfigFieldsSchema.annotate({ description: 'Bridge configuration parts' }),
  pid: Schema.Union([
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
    .annotate({ description: 'Process ID of the Matterbridge process' }),
}).annotate({ identifier: 'Matterbridge' })

export type Matterbridge = Schema.Schema.Type<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = Schema.Struct({
  log: Schema.String.annotate({ description: 'Log output of the Matterbridge process' }),
  running: Schema.Boolean.annotate({ description: 'Whether the Matterbridge process is running' }),
}).annotate({ identifier: 'MatterbridgeProcessState' })

export type MatterbridgeProcessState = Schema.Schema.Type<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = (() => {
  const M0 = MatterbridgeSchema
  const M1 = MatterbridgeProcessStateSchema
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
})().annotate({ identifier: 'MatterbridgeWithProcessState' })

export type MatterbridgeWithProcessState = Schema.Schema.Type<
  typeof MatterbridgeWithProcessStateSchema
>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const ParticipantSchema = Schema.Struct({
  actorId: Schema.String.annotate({
    description: 'The unique identifier for the given actor type',
  }),
  invitedActorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cloud id of the invited user' }),
  ),
  actorType: Schema.String.annotate({
    description:
      'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  attendeeId: Schema.Union([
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
    .annotate({ description: 'Unique attendee id' }),
  attendeePermissions: Schema.Union([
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
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  attendeePin: Schema.String.annotate({
    description:
      'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
  }),
  displayName: Schema.String.annotate({ description: 'Can be empty for guests' }),
  inCall: Schema.Union([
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
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    }),
  lastPing: Schema.Union([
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
      description: 'Timestamp of the last ping of the user (should be used for sorting)',
    }),
  participantType: Schema.Union([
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
        'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    }),
  permissions: Schema.Union([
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
        'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  roomToken: Schema.String.annotate({
    description: 'Only available with `breakout-rooms-v1` capability',
  }),
  sessionIds: Schema.Array(Schema.String).annotate({
    description:
      'Array of session ids, each are up to 512 character long strings, or empty if no session',
  }),
  actorAvatarVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    }),
  ),
  statusClearAt: Schema.optionalKey(
    Schema.NullOr(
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
        ),
    ).annotate({
      description:
        'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    }),
  ),
  statusIcon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
    }),
  ),
  callId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
    }),
  ),
}).annotate({ identifier: 'Participant' })

export type Participant = Schema.Schema.Type<typeof ParticipantSchema>

export const PollDraftSchema = Schema.Struct({
  actorDisplayName: Schema.String.annotate({ description: 'Display name of the poll author' }),
  actorId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Actor ID identifying the poll author' }),
  actorType: ActorTypesSchema.annotate({
    description:
      'Actor type of the poll author (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  id: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({ description: 'ID of the poll' }),
  maxVotes: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description: 'Maximum amount of options a user can vote for, `0` means unlimited',
    }),
  options: Schema.Array(Schema.String).annotate({
    description: 'The options participants can vote for',
  }),
  question: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The question of the poll' }),
  resultMode: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
    .annotate({
      description:
        'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
    }),
  status: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
    .annotate({
      description:
        'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
    }),
}).annotate({ identifier: 'PollDraft' })

export type PollDraft = Schema.Schema.Type<typeof PollDraftSchema>

export const PollVoteSchema = Schema.Struct({
  actorDisplayName: Schema.String.annotate({
    description: 'The display name of the participant that voted',
  }),
  actorId: Schema.String.annotate({ description: 'The actor id of the participant that voted' }),
  actorType: Schema.String.annotate({
    description:
      'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  optionId: Schema.Union([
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
    .annotate({ description: 'The option that was voted for' }),
}).annotate({ identifier: 'PollVote' })

export type PollVote = Schema.Schema.Type<typeof PollVoteSchema>

export const PollSchema = (() => {
  const M0 = PollDraftSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(
      Schema.Array(PollVoteSchema).annotate({
        description:
          'Detailed list who voted for which option (only available for public closed polls)',
      }),
    ),
    numVoters: Schema.optionalKey(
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
        }),
    ),
    votedSelf: Schema.optionalKey(
      Schema.Array(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Array of option ids the participant voted for' }),
    ),
    votes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description:
          "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
      }),
    ),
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
})().annotate({ identifier: 'Poll' })

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  spreed: Schema.optionalKey(CapabilitiesSchema),
}).annotate({ identifier: 'PublicCapabilities' })

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const ReactionSchema = Schema.Struct({
  actorDisplayName: Schema.String.annotate({ description: 'Display name of the reaction author' }),
  actorId: Schema.String.annotate({ description: 'Actor id of the reacting participant' }),
  actorType: Schema.String.annotate({ description: '`guests` or `users`' }),
  timestamp: Schema.Union([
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
    .annotate({ description: 'Timestamp in seconds and UTC time zone' }),
}).annotate({ identifier: 'Reaction' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const RoomLastMessageSchema = Schema.Union([ChatMessageSchema, BaseMessageSchema]).annotate({
  identifier: 'RoomLastMessage',
})

export type RoomLastMessage = Schema.Schema.Type<typeof RoomLastMessageSchema>

export const RoomSchema = Schema.Struct({
  actorId: Schema.String.annotate({
    description: 'The unique identifier for the given actor type',
  }),
  invitedActorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cloud id of the invited user' }),
  ),
  actorType: Schema.String.annotate({
    description:
      'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  attendeeId: Schema.Union([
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
    .annotate({ description: 'Unique attendee id' }),
  attendeePermissions: Schema.Union([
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
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  attendeePin: Schema.NullOr(Schema.String).annotate({
    description:
      'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
  }),
  avatarVersion: Schema.String.annotate({
    description:
      'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
  }),
  breakoutRoomMode: Schema.Union([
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
        'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
    }),
  breakoutRoomStatus: Schema.Union([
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
        'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
    }),
  callFlag: Schema.Union([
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
        'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
    }),
  callPermissions: Schema.Union([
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
        'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  callRecording: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n, 3n, 4n, 5n])))
    .annotate({
      description:
        'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
    }),
  callStartTime: Schema.Union([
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
        'Timestamp when the call was started (only available with `recording-v1` capability)',
    }),
  canDeleteConversation: Schema.Boolean.annotate({
    description:
      'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
  }),
  canEnableSIP: Schema.Boolean.annotate({
    description:
      'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
  }),
  canLeaveConversation: Schema.Boolean.annotate({
    description:
      'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
  }),
  canStartCall: Schema.Boolean.annotate({
    description:
      'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
  }),
  defaultPermissions: Schema.Union([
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
        'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  description: Schema.String.annotate({
    description:
      'Description of the conversation (can also be empty) (only available with `room-description` capability)',
  }),
  displayName: Schema.String.annotate({
    description: '`name` if non-empty, otherwise it falls back to a list of participants',
  }),
  hasCall: Schema.Boolean.annotate({ description: 'Flag if the conversation has an active call' }),
  hasPassword: Schema.Boolean.annotate({ description: 'Flag if the conversation has a password' }),
  id: Schema.Union([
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
    .annotate({ description: 'Identifier of the conversation' }),
  isCustomAvatar: Schema.Boolean.annotate({
    description:
      'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
  }),
  isFavorite: Schema.Boolean.annotate({
    description: 'Flag if the conversation is favorited by the user',
  }),
  lastActivity: Schema.Union([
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
        'Timestamp of the last activity in the conversation, in seconds and UTC time zone',
    }),
  lastCommonReadMessage: Schema.Union([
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
        'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
    }),
  lastMessage: Schema.optionalKey(
    RoomLastMessageSchema.annotate({
      description:
        'Last message in a conversation if available, otherwise empty. **Note:** Even when given the message will not contain the `parent` or `reactionsSelf` attribute due to performance reasons',
    }),
  ),
  lastPing: Schema.Union([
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
    .annotate({ description: "Timestamp of the user's session making the request" }),
  lastReadMessage: Schema.Union([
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
        'ID of the last read message in a room (only available with `chat-read-marker` capability)',
    }),
  listable: Schema.Union([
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
        'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
    }),
  liveTranscriptionLanguageId: Schema.String.annotate({
    description: 'ID of the language to use for live transcriptions in the room,',
  }),
  lobbyState: Schema.Union([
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
        'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
    }),
  lobbyTimer: Schema.Union([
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
        'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
    }),
  mentionPermissions: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
    .annotate({
      description:
        'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
    }),
  messageExpiration: Schema.Union([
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
        'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
    }),
  name: Schema.String.annotate({ description: 'Name of the conversation (can also be empty)' }),
  notificationCalls: Schema.Union([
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
        'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
    }),
  notificationLevel: Schema.Union([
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
        'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    }),
  objectId: Schema.String.annotate({
    description:
      'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
  }),
  objectType: Schema.String.annotate({
    description:
      'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
  }),
  participantFlags: Schema.Union([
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
        '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
    }),
  participantType: Schema.Union([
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
        'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    }),
  permissions: Schema.Union([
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
        'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  readOnly: Schema.Union([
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
        'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
    }),
  recordingConsent: Schema.Union([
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
        'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
    }),
  remoteServer: Schema.optionalKey(Schema.String),
  remoteToken: Schema.optionalKey(Schema.String),
  sessionId: Schema.String.annotate({
    description:
      "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
  }),
  sipEnabled: Schema.Union([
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
        'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
    }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
    }),
  ),
  statusClearAt: Schema.optionalKey(
    Schema.NullOr(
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
        ),
    ).annotate({
      description:
        'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
    }),
  ),
  statusIcon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
    }),
  ),
  token: Schema.String.annotate({
    description: 'Token identifier of the conversation which is used for further interaction',
  }),
  type: Schema.Union([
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
        'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
    }),
  unreadMention: Schema.Boolean.annotate({
    description: 'Flag if the user was mentioned since their last visit',
  }),
  unreadMentionDirect: Schema.Boolean.annotate({
    description:
      'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
  }),
  unreadMessages: Schema.Union([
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
        'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
    }),
  isArchived: Schema.Boolean.annotate({
    description:
      'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
  }),
  isImportant: Schema.Boolean.annotate({
    description: 'Required capability: `important-conversations`',
  }),
  isSensitive: Schema.Boolean.annotate({
    description: 'Required capability: `sensitive-conversations`',
  }),
  tagIds: Schema.Array(Schema.String).annotate({
    description:
      'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
  }),
  lastPinnedId: Schema.Union([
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
    .annotate({ description: 'Required capability: `pinned-messages`' }),
  hiddenPinnedId: Schema.Union([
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
    .annotate({ description: 'Required capability: `pinned-messages`' }),
  hasScheduledMessages: Schema.Union([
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
    .annotate({ description: 'Required capability: `scheduled-messages` (local)' }),
  attributes: Schema.Union([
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
        'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
    }),
  muteUntil: Schema.Union([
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
        'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
    }),
}).annotate({ identifier: 'Room' })

export type Room = Schema.Schema.Type<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = (() => {
  const M0 = RoomSchema
  const M1 = Schema.Struct({
    invalidParticipants: InvitationListSchema.annotate({
      description: 'List of participants that could not be invited grouped by source type',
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
})().annotate({ identifier: 'RoomWithInvalidInvitations' })

export type RoomWithInvalidInvitations = Schema.Schema.Type<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SnowflakeID' }),
  actorId: Schema.String.annotate({ description: 'Actor id of the message author' }),
  actorType: Schema.String.annotate({ description: 'Actor type of the message author' }),
  threadId: Schema.Union([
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
    .annotate({ description: 'Thread ID if the scheduled message is for a thread' }),
  threadTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the thread if the scheduled message is for a thread',
    }),
  ),
  parent: Schema.optionalKey(
    ChatMessageSchema.annotate({
      description: 'Parent message if the scheduled message is a reply',
    }),
  ),
  message: Schema.String.annotate({ description: 'Message string with placeholders' }),
  messageType: Schema.String.annotate({
    description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  }),
  createdAt: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp when the scheduled message was created' }),
  sendAt: Schema.Union([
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
    .annotate({ description: 'UNIX timestamp when the message should be sent' }),
  silent: Schema.Boolean.annotate({
    description: 'Whether the message should be sent silently without creating chat notifications',
  }),
  originalSendAt: Schema.optionalKey(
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
        description: 'Set only if sending failed to persist the original timestamp and expose it',
      }),
  ),
}).annotate({ identifier: 'ScheduledMessage' })

export type ScheduledMessage = Schema.Schema.Type<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = Schema.Struct({
  server: Schema.String.annotate({ description: 'URL of the signaling server for federation' }),
  nextcloudServer: Schema.String.annotate({
    description: 'URL of the Nextcloud server for federation',
  }),
  joinAuthParams: Schema.optionalKey(
    Schema.Struct({ token: Schema.String }).annotate({
      description: 'Authentication parameters for the federation join request',
    }),
  ),
  helloAuthParams: Schema.Struct({ token: Schema.String }).annotate({
    description: 'Authentication parameters for the hello request',
  }),
  roomId: Schema.String.annotate({ description: 'Room id on the federated server' }),
}).annotate({ identifier: 'SignalingFederationSettings' })

export type SignalingFederationSettings = Schema.Schema.Type<
  typeof SignalingFederationSettingsSchema
>

export const SignalingSessionSchema = Schema.Struct({
  actorId: Schema.String.annotate({
    description: 'The unique identifier for the given actor type',
  }),
  actorType: Schema.String.annotate({
    description:
      'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  inCall: Schema.Union([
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
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    }),
  lastPing: Schema.Union([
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
    .annotate({ description: 'Timestamp of the last ping of the user' }),
  participantPermissions: Schema.Union([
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
        'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
  roomId: Schema.Union([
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
    .annotate({ description: 'Identifier of the conversation' }),
  sessionId: Schema.String.annotate({ description: 'up to 512 character long string' }),
  userId: Schema.String.annotate({ description: 'User id of the participant (empty for guests)' }),
}).annotate({ identifier: 'SignalingSession' })

export type SignalingSession = Schema.Schema.Type<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = Schema.Struct({
  federation: Schema.NullOr(SignalingFederationSettingsSchema).annotate({
    description: 'Federation signaling settings, or null if not federated',
  }),
  helloAuthParams: Schema.optionalKey(
    Schema.Struct({
      '1.0': Schema.Struct({ userid: Schema.NullOr(Schema.String), ticket: Schema.String }),
      '2.0': Schema.Struct({ token: Schema.String }),
    }).annotate({ description: 'Authentication parameters for the hello request' }),
  ),
  hideWarning: Schema.Boolean.annotate({
    description: 'Whether the warning about the signaling server should be hidden',
  }),
  server: Schema.String.annotate({ description: 'URL of the signaling server' }),
  signalingMode: Schema.String.annotate({
    description:
      'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
  }),
  sipDialinInfo: Schema.String.annotate({ description: 'SIP dial-in information' }),
  stunservers: Schema.Array(Schema.Struct({ urls: Schema.Array(Schema.String) })).annotate({
    description: 'STUN servers',
  }),
  ticket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication ticket for the signaling server' }),
  ),
  turnservers: Schema.Array(
    Schema.Struct({
      urls: Schema.Array(Schema.String),
      username: Schema.String,
      credential: Schema.String,
    }),
  ).annotate({ description: 'TURN servers' }),
  userId: Schema.NullOr(Schema.String).annotate({ description: 'User id of the current user' }),
}).annotate({ identifier: 'SignalingSettings' })

export type SignalingSettings = Schema.Schema.Type<typeof SignalingSettingsSchema>

export const ThreadSchema = Schema.Struct({
  id: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({ description: 'Identifier of the thread' }),
  roomToken: Schema.String.annotate({ description: 'Conversation token' }),
  title: Schema.String.annotate({ description: 'Title of the thread' }),
  lastMessageId: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'ID of the last message in the thread' }),
  lastActivity: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'UNIX timestamp of the last activity in the thread' }),
  numReplies: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Number of replies in the thread' }),
}).annotate({ identifier: 'Thread' })

export type Thread = Schema.Schema.Type<typeof ThreadSchema>

export const ThreadAttendeeSchema = Schema.Struct({
  notificationLevel: Schema.Union([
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
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n, 3n])))
    .annotate({
      description:
        'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    }),
}).annotate({ identifier: 'ThreadAttendee' })

export type ThreadAttendee = Schema.Schema.Type<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = Schema.Struct({
  thread: ThreadSchema.annotate({ description: 'Thread details' }),
  attendee: ThreadAttendeeSchema.annotate({
    description: 'Attendee details for the current user in this thread',
  }),
  first: Schema.NullOr(ChatMessageSchema).annotate({
    description: 'First message in the thread (root message)',
  }),
  last: Schema.NullOr(ChatMessageSchema).annotate({ description: 'Last message in the thread' }),
}).annotate({ identifier: 'ThreadInfo' })

export type ThreadInfo = Schema.Schema.Type<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
