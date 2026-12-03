import { defineHandler } from 'hono/factory'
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
])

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
})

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
})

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
})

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
})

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
})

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
})()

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
})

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
})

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
})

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
})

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
})()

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
})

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
})()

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
})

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
})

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
})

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
})

export type ConversationTag = Schema.Schema.Type<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = Schema.Struct({
  principalUri: Schema.String.annotate({ description: 'Principal URI of the calendar owner' }),
  calendarName: Schema.String.annotate({ description: 'Name of the calendar' }),
  calendarColor: Schema.NullOr(Schema.String).annotate({ description: 'Color of the calendar' }),
})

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
})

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
})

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
})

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
})

export type InvitationList = Schema.Schema.Type<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the language' }),
  metadata: Schema.Struct({
    separator: Schema.String.annotate({ description: 'Word separator character' }),
    rtl: Schema.Boolean.annotate({ description: 'Whether the language is right-to-left' }),
  }).annotate({ description: 'Metadata of the language' }),
})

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
})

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
})

export type MatrixDirectoryRoom = Schema.Schema.Type<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = Schema.Struct({
  mxid: Schema.String.annotate({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  displayName: Schema.String.annotate({ description: 'Empty when the user has no display name' }),
})

export type MatrixDirectoryUser = Schema.Schema.Type<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'SnowflakeID' }),
  name: Schema.String,
  serverName: Schema.String,
  baseUrl: Schema.String,
  enabled: Schema.Boolean,
  specVersions: Schema.Array(Schema.String),
})

export type MatrixHomeserver = Schema.Schema.Type<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`',
  }),
  name: Schema.String.annotate({ description: 'Name shown to users' }),
})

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
})()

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
})

export type MatrixVerification = Schema.Schema.Type<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = Schema.Array(
  Schema.Record(Schema.String, Schema.Struct({})),
)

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
})

export type Matterbridge = Schema.Schema.Type<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = Schema.Struct({
  log: Schema.String.annotate({ description: 'Log output of the Matterbridge process' }),
  running: Schema.Boolean.annotate({ description: 'Whether the Matterbridge process is running' }),
})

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
})()

export type MatterbridgeWithProcessState = Schema.Schema.Type<
  typeof MatterbridgeWithProcessStateSchema
>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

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
})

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
})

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
})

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
})()

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  spreed: Schema.optionalKey(CapabilitiesSchema),
})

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
})

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const RoomLastMessageSchema = Schema.Union([ChatMessageSchema, BaseMessageSchema])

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
})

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
})()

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type ThreadInfo = Schema.Schema.Type<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      darkTheme: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emoji: Schema.String.annotate({ description: 'Emoji' }),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Color of the emoji' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mxid: Schema.String,
      darkTheme: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BanSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      actorType: Schema.Literals(['users', 'guests', 'emails', 'ip']).annotate({
        description: 'Type of actor to ban, or `ip` when banning a clients remote address',
      }),
      actorId: Schema.String.annotate({
        description: 'Actor ID or the IP address or range in case of type `ip`',
      }),
      internalNote: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Optional internal note (max. 4000 characters)',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: BanSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      banId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BotSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      botId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(BotSchema) }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      botId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(BotSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.Union([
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
        .annotate({ description: 'Mode of the breakout rooms' }),
      amount: Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(20n),
        )
        .annotate({
          description:
            'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
        }),
      attendeeMap: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('[]'))).annotate({
        description: 'Mapping of the attendees to breakout rooms',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.String.annotate({ description: 'Message to broadcast' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attendeeMap: Schema.String.annotate({
        description: 'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
    ),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
    ),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ target: Schema.String.annotate({ description: 'Target breakout room' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(DashboardEventSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(DashboardEventSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(CallPeerSchema) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      flags: Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(15n),
        )
        .annotate({ description: 'New flags' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      flags: Schema.NullOr(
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
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(15n),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'In-Call flags' }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Join the call silently',
      }),
      recordingConsent: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
      }),
      silentFor: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Send no call notification for previous participants' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literal('csv').pipe(Schema.withDecodingDefaultType(Effect.succeed('csv'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.String.annotate({
        description: 'Federated session id to update the flags with',
      }),
      flags: Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(15n),
        )
        .annotate({ description: 'New flags' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.String.annotate({ description: 'Federated session id to join with' }),
      flags: Schema.NullOr(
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
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(15n),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'In-Call flags' }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Join the call silently',
      }),
      recordingConsent: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Agreement to be recorded' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      attendeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      attendeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lookIntoFuture: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(200n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
      lastKnownMessageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      lastCommonReadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      timeout: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(30n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
      setReadMarker: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))).pipe(
        Schema.withDecodingDefaultType(Effect.succeed(1n)),
      ),
      includeLastKnown: Schema.BigIntFromString.pipe(
        Schema.decodeTo(Schema.Literals([0n, 1n])),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      noStatusUpdate: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))).pipe(
        Schema.withDecodingDefaultType(Effect.succeed(0n)),
      ),
      markNotificationsAsRead: Schema.BigIntFromString.pipe(
        Schema.decodeTo(Schema.Literals([0n, 1n])),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'the message to send' }),
      actorDisplayName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
        { description: 'for guests' },
      ),
      referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'for the message to be able to later identify it again',
      }),
      replyTo: Schema.Union([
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Parent id which this message is a reply to' }),
      replyToToken: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Parent token to which reply is initiated',
      }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'If sent silent the chat message will not create any notifications',
      }),
      threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ScheduledMessageSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The message to send' }),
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
        .annotate({ description: 'When to send the scheduled message' }),
      replyTo: Schema.Union([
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Parent id which this scheduled message is a reply to' }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'If sent silent the scheduled message will not create any notifications when sent',
      }),
      threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Thread id without quoting a specific message (requires `threads` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The scheduled message to send' }),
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
        .annotate({ description: 'When to send the scheduled message' }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'If sent silent the scheduled message will not create any notifications',
      }),
      threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'The thread title if scheduled message is creating a thread',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        messageId: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({}) }) }),
    ),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectType: Schema.String,
      lastKnownMessageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(200n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, ChatMessageSchema),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectType: Schema.String.annotate({ description: 'Type of the object' }),
      objectId: Schema.String.annotate({ description: 'ID of the object' }),
      metaData: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
      }),
      actorDisplayName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
        { description: 'Guest name' },
      ),
      referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Reference ID',
      }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromMessageId: Schema.Union([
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
        .annotate({ description: 'Offset from where on the summary should be generated' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          taskId: Schema.Union([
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
          nextOffset: Schema.optionalKey(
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
          ),
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(100n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.String.annotate({ description: 'the message to send' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'Timestamp of the reminder' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        messageId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-nextcloud-federation': Schema.optionalKey(Schema.String),
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({
          meta: OCSMetaSchema,
          data: Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
        }),
      }),
    ),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ChatReminderUpcomingSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      lastReadMessage: Schema.NullOr(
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
            Schema.isGreaterThanOrEqualToBigInt(-2n),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'ID if the last read message (Optional only with `chat-read-last` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(20n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(7n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Array(ChatMessageSchema)),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      pinUntil: Schema.Union([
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Unix timestamp when to unpin the message' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(ChatMessageWithParentSchema) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(20n))),
      includeStatus: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ChatMentionSuggestionSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileNames: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Desired filenames to probe' }),
      allowUpdate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Allow recipients to modify shared files',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          folder: Schema.String,
          renames: Schema.Array(Schema.Record(Schema.String, Schema.String)),
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filePath: Schema.String.annotate({
        description:
          'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
      }),
      referenceId: Schema.String.annotate({
        description: 'Client-generated reference ID for the message',
      }),
      talkMetaData: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'JSON-encoded metadata (caption, messageType, silent, …)',
      }),
      fileName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
      }),
      allowUpdate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Allow recipients to modify shared files',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ renames: Schema.Array(Schema.Record(Schema.String, Schema.String)) }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationTagSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the tag' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String.annotate({ description: 'New name for the tag' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderedIds: Schema.Array(Schema.String).annotate({ description: 'Ordered list of tag IDs' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationTagSchema) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collapsed: Schema.Boolean.annotate({ description: 'Whether the tag should be collapsed' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      fileId: Schema.String.check(Schema.isPattern(/^.+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({ token: Schema.String }) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      shareToken: Schema.String.check(Schema.isPattern(/^.+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          token: Schema.String,
          userId: Schema.String,
          userDisplayName: Schema.String,
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ displayName: Schema.String.annotate({ description: 'New display name' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({
          meta: OCSMetaSchema,
          data: Schema.Struct({
            originLanguages: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
            targetLanguages: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
            defaultTargetLanguageId: Schema.String,
          }),
        }),
      }),
    ),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        languageId: Schema.String.annotate({ description: 'the ID of the language to set' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        targetLanguageId: Schema.String.annotate({ description: 'the ID of the language to set' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          canLink: Schema.Boolean,
          account: Schema.NullOr(MatrixAccountSchema),
          connected: Schema.Boolean,
          homeservers: Schema.Array(MatrixLinkHomeserverSchema),
        }),
      }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ password: Schema.String.annotate({ description: 'Matrix password' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      homeserverId: Schema.String.annotate({ description: 'Id of the homeserver' }),
      user: Schema.String.annotate({ description: 'Matrix localpart or full user id' }),
      password: Schema.String.annotate({ description: 'Matrix password' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ account: MatrixAccountSchema, connected: Schema.Boolean }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      recoveryKey: Schema.String.annotate({
        description: 'Recovery key as shown by Matrix clients',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          restored: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(20n))),
      since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          rooms: Schema.Array(MatrixDirectoryRoomSchema),
          nextBatch: Schema.NullOr(Schema.String),
          total: Schema.NullOr(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          users: Schema.Array(MatrixDirectoryUserSchema),
          limited: Schema.Boolean,
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
      }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Name of the room, ignored for direct chats',
      }),
      topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Topic of the room',
      }),
      invites: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Matrix user ids to invite' }),
      direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Create a direct chat with the only invited user',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reference: Schema.String.annotate({
        description: 'Room alias like `#room:example.org`, room id or a matrix.to link',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: 'If the bridge should be enabled' }),
      parts: MatterbridgeConfigFieldsSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed([])),
      ).annotate({ description: 'New parts' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      question: Schema.String.annotate({ description: 'Question of the poll' }),
      options: Schema.Array(Schema.String).annotate({ description: 'Options of the poll' }),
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
        .annotate({ description: 'Mode how the results will be shown' }),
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
        )
        .annotate({ description: 'Number of maximum votes per voter' }),
      draft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
      }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Thread id which this poll should be posted into (also requires `threads` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
    ]),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pollId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      question: Schema.String.annotate({ description: 'Question of the poll' }),
      options: Schema.Array(Schema.String).annotate({ description: 'Options of the poll' }),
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
        .annotate({ description: 'Mode how the results will be shown' }),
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
        )
        .annotate({ description: 'Number of maximum votes per voter' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(PollDraftSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pollId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pollId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      optionIds: Schema.Array(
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
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'IDs of the selected options' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pollId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ]),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pollId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
      format: Schema.Literals(['ods', 'csv']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationPresetSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      shareToken: Schema.String.annotate({ description: 'Token of the file share' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          token: Schema.String,
          name: Schema.String,
          displayName: Schema.String,
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ reaction: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ reaction: Schema.String.annotate({ description: 'Emoji to add' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
      }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reaction: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Type of the recording' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        timestamp: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ),
  },
)

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskId: Schema.Union([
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
        .annotate({ description: 'ID of the failed task' }),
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'Timestamp of the notification to be dismissed' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileId: Schema.Union([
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
        .annotate({ description: 'ID of the file' }),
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'Timestamp of the notification to be dismissed' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      noStatusUpdate: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))).pipe(
        Schema.withDecodingDefaultType(Effect.succeed(0n)),
      ),
      includeStatus: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      modifiedSince: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      includeLastMessage: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-external-service-jwt': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomType: Schema.optionalKey(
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
          )
          .annotate({ description: 'Type of the room' }),
      ),
      invite: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
        jsonSchemaDeprecated: true,
      }),
      roomName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      }),
      source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
        jsonSchemaDeprecated: true,
      }),
      objectType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      }),
      objectId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      }),
      password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
      }),
      readOnly: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
          .annotate({
            description:
              'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
          }),
      ),
      listable: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
          .annotate({
            description:
              'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
          }),
      ),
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
        }),
      lobbyState: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
          .annotate({
            description:
              'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
          }),
      ),
      lobbyTimer: Schema.NullOr(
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
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
        }),
      sipEnabled: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
          .annotate({
            description:
              'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
          }),
      ),
      permissions: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(511n),
          )
          .annotate({
            description:
              'Default permissions for participants (only available with `conversation-creation-all` capability)',
          }),
      ),
      recordingConsent: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
          .annotate({
            description:
              'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
          }),
      ),
      mentionPermissions: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
          .annotate({
            description:
              'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
          }),
      ),
      description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
      }),
      emoji: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
        }),
      avatarColor: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
        }),
      participants: InvitationListSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed([])),
      ).annotate({
        description:
          'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
      }),
      owner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
      }),
      preset: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Identifier of the preset that was used (only available with `conversation-preset` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
      }),
    ]),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerm: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-external-service-jwt': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomName: Schema.String.annotate({ description: 'New name' }),
      owner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.Union([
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
        .annotate({ description: 'New level' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.Union([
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
        .annotate({ description: 'New level' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.String.annotate({
        description:
          'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeStatus: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-external-service-jwt': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String.annotate({
        description: 'User ID of an owner of the conversation that will be used as actor',
      }),
      participants: InvitationListSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed([])),
      ).annotate({
        description: 'List of participants the conversation should have grouped by type',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
      }),
    ]),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      newParticipant: Schema.String.annotate({ description: 'New participant' }),
      source: Schema.Literals([
        'users',
        'groups',
        'circles',
        'emails',
        'federated_users',
        'phones',
        'teams',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('users')))
        .annotate({ description: 'Source of the participant' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          type: Schema.optionalKey(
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
          ),
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        includeStatus: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
      }),
    ),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attendeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'New password (only available with `conversation-creation-password` capability)',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
        .annotate({ description: 'New read-only state' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.Union([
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
        .annotate({ description: 'Scope where the room is listable' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .annotate({ description: 'New mention permissions' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ password: Schema.String.annotate({ description: 'New password' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagIds: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'IDs of tags to assign (empty array to unassign all)' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Password of the room',
      }),
      force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Create a new session if necessary',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
        .annotate({ description: 'of the room' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'ID of the attendee' }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attendeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
      participantType: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      mode: Schema.Literals(['call', 'default']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(511n),
        )
        .annotate({ description: 'New permissions' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'ID of the attendee' }),
        method: Schema.Literals(['set', 'remove', 'add']).annotate({
          description: "Method of updating permissions ('set', 'remove', 'add')",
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(511n),
          )
          .annotate({ description: 'New permissions' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
      }),
    ),
  },
)

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        method: Schema.Literals(['set', 'remove', 'add']).annotate({
          description: "Method of updating permissions ('set', 'remove', 'add')",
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(511n),
          )
          .annotate({ description: 'New permissions' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
    ),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
        .annotate({ description: 'New state' }),
      timer: Schema.NullOr(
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
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Timer when the lobby will be removed' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
        .annotate({ description: 'New state' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        attendeeId: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ).annotate({ description: 'ID of the attendee' }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
      }),
    ),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      seconds: Schema.Union([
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
        .annotate({ description: 'New time' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      testRun: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          invites: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          duplicates: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          invalid: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          invalidLines: Schema.optionalKey(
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
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ),
          ),
          type: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(-1n),
                Schema.isLessThanOrEqualToBigInt(6n),
              ),
          ),
        }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Union([CapabilitiesSchema, Schema.Unknown]),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      calendarUri: Schema.String.annotate({
        description:
          "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
      }),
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
        .annotate({ description: 'Unix timestamp when the meeting starts' }),
      attendeeIds: Schema.NullOr(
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
        ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
        }),
      end: Schema.NullOr(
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
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description: 'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
        }),
      title: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Title or summary of the event, falling back to the conversation name if none is given',
        }),
      description: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Description of the event, falling back to the conversation description if none is given',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .annotate({ description: 'Unix timestamp until notifications are muted' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.Literals([
        'attachment_folder',
        'read_status_privacy',
        'typing_privacy',
        'play_sounds',
      ]).annotate({ description: 'Key to update' }),
      value: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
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
          ]),
        ).annotate({ description: 'New value for the key' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefaultType(Effect.succeed('v3'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-recording-random': Schema.optionalKey(Schema.String),
      'talk-recording-checksum': Schema.optionalKey(Schema.String),
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefaultType(Effect.succeed('v3'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Array(
          Schema.Struct({
            type: Schema.String,
            data: Schema.Union([Schema.Array(SignalingSessionSchema), Schema.String]),
          }),
        ),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefaultType(Effect.succeed('v3'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ messages: Schema.String.annotate({ description: 'JSON encoded messages' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(50n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ThreadInfoSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(100n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
      offset: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ThreadInfoSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      threadId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      threadTitle: Schema.String.annotate({ description: 'New thread title, must not be empty' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        messageId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-nextcloud-federation': Schema.optionalKey(Schema.String),
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        level: Schema.Union([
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
          )
          .annotate({ description: 'New level' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
    ),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloudId: Schema.String,
      darkTheme: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ cloudId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloudId: Schema.String,
      darkTheme: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ cloudId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(FederationInviteSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Federated session id to join with' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-federation': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-bot-random': Schema.optionalKey(Schema.String),
      'x-nextcloud-talk-bot-signature': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The message to send' }),
      referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'For the message to be able to later identify it again',
      }),
      replyTo: Schema.Union([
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Parent id which this message is a reply to' }),
      silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'If sent silent the chat message will not create any notifications',
      }),
      threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      }),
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
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description:
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-bot-random': Schema.optionalKey(Schema.String),
      'x-nextcloud-talk-bot-signature': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ reaction: Schema.String.annotate({ description: 'Reaction to add' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      messageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reaction: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-bot-random': Schema.optionalKey(Schema.String),
      'x-nextcloud-talk-bot-signature': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-bot-random': Schema.optionalKey(Schema.String),
      'x-nextcloud-talk-bot-signature': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String.annotate({ description: 'Conversation token' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BotWithDetailsSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ host: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          expiration_in_days: Schema.NullOr(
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
          ),
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.String.annotate({ description: 'Server URL' }),
        name: Schema.String.annotate({ description: 'Display name of the user' }),
        email: Schema.String.annotate({ description: 'Email of the user' }),
        language: Schema.String.annotate({ description: 'Language of the user' }),
        country: Schema.String.annotate({ description: 'Country of the user' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({
          meta: OCSMetaSchema,
          data: Schema.Record(Schema.String, Schema.Struct({})),
        }),
      }),
    ),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(MatrixHomeserverSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      serverName: Schema.String.annotate({ description: 'Matrix server name, e.g. example.org' }),
      name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Label shown to users',
      }),
      baseUrl: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Optional client API base URL override',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
  ),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'New label' }),
      enabled: Schema.NullOr(Schema.Boolean)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Whether users may link accounts on it' }),
      baseUrl: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'New client API base URL' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      id: Schema.String.check(Schema.isPattern(/^\d+$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({ version: Schema.String }) }),
    }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      serverId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({ version: Schema.Number }) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sipGroups: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'New SIP groups' }),
      dialInInfo: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'New dial info',
      }),
      sharedSecret: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'New shared secret',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefaultType(Effect.succeed('v3'))),
      serverId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          version: Schema.String,
          warning: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-recording-random': Schema.optionalKey(Schema.String),
      'talk-recording-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-recording-random': Schema.optionalKey(Schema.String),
      'talk-recording-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String.annotate({ description: 'User that will own the recording file.' }),
      fileName: Schema.String.annotate({
        description:
          'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          token: Schema.String,
          password: Schema.String,
          fileName: Schema.String,
        }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-recording-random': Schema.optionalKey(Schema.String),
      'talk-recording-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
        }),
      ),
      fileName: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
      pin: Schema.String.check(Schema.isPattern(/^\d{7,32}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      pin: Schema.String.annotate({ description: 'PIN the participant used to dial-in' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneNumber: Schema.String.annotate({ description: 'Phone number that is called' }),
      caller: Schema.String.annotate({ description: 'Phone number of the person calling in' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.annotate({ description: 'E164 formatted phone number' }),
      options: Schema.Struct({
        actorId: Schema.optionalKey(Schema.String),
        actorType: Schema.optionalKey(Schema.String),
        attendeeId: Schema.optionalKey(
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
        ),
      })
        .pipe(Schema.withDecodingDefault(Effect.succeed({})))
        .annotate({ description: 'Additional details to verify the validity of the request' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefaultType(Effect.succeed('v4'))),
      token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ callId: Schema.String, options: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'talk-sipbridge-random': Schema.optionalKey(Schema.String),
      'talk-sipbridge-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
    }),
  ),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefaultType(Effect.succeed('v3'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'spreed-signaling-random': Schema.optionalKey(Schema.String),
      'spreed-signaling-checksum': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          type: Schema.String,
          error: Schema.optionalKey(Schema.Struct({ code: Schema.String, message: Schema.String })),
          auth: Schema.optionalKey(
            Schema.Struct({
              version: Schema.String,
              userid: Schema.optionalKey(Schema.String),
              user: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
            }),
          ),
          room: Schema.optionalKey(
            Schema.Struct({
              version: Schema.String,
              roomid: Schema.optionalKey(Schema.String),
              properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
              permissions: Schema.optionalKey(Schema.Array(Schema.String)),
              session: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
            }),
          ),
        }),
      }),
    }),
  ),
})
