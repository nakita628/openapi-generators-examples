import * as z from 'zod'

export const ActorTypesSchema = z
  .enum([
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
  .meta({ ref: 'ActorTypes' })

export type ActorTypes = z.infer<typeof ActorTypesSchema>

export const BanSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Identifier of the ban' }),
    moderatorActorType: z
      .string()
      .meta({ description: 'Actor type of the moderator that banned the participant' }),
    moderatorActorId: z
      .string()
      .meta({ description: 'Actor id of the moderator that banned the participant' }),
    moderatorDisplayName: z
      .string()
      .meta({ description: 'Display name of the moderator that banned the participant' }),
    bannedActorType: z.string().meta({ description: 'Actor type of the banned participant' }),
    bannedActorId: z.string().meta({ description: 'Actor id of the banned participant' }),
    bannedDisplayName: z.string().meta({ description: 'Display name of the banned participant' }),
    bannedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp when the participant was banned' }),
    internalNote: z
      .string()
      .meta({ description: 'Internal note for the moderator to remember the reason for the ban' }),
  })
  .meta({ ref: 'Ban' })

export type Ban = z.infer<typeof BanSchema>

export const RichObjectParameterSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      }),
    id: z.string().meta({ description: 'Object id' }),
    name: z.string().meta({ description: 'Visible name' }),
    server: z.string().meta({ description: 'Server URL for federated users' }).exactOptional(),
    link: z.string().meta({ description: 'URL of the object' }).exactOptional(),
    'call-type': z
      .enum(['one2one', 'group', 'public'])
      .meta({ description: 'Type of the call' })
      .exactOptional(),
    'icon-url': z.string().meta({ description: 'URL of the icon' }).exactOptional(),
    'message-id': z
      .string()
      .meta({ description: 'ID of a message that this object refers to' })
      .exactOptional(),
    boardname: z.string().meta({ description: 'Name of the Deck board' }).exactOptional(),
    stackname: z.string().meta({ description: 'Name of the Deck stack' }).exactOptional(),
    size: z.string().meta({ description: 'File size in bytes' }).exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
      })
      .exactOptional(),
    mimetype: z.string().meta({ description: 'Mimetype of the file' }).exactOptional(),
    'preview-available': z
      .enum(['yes', 'no'])
      .meta({ description: 'Whether a preview is available for the file' })
      .exactOptional(),
    'hide-download': z
      .enum(['yes', 'no'])
      .meta({ description: 'Whether the download should be hidden for the file' })
      .exactOptional(),
    mtime: z
      .string()
      .meta({ description: 'Modification time of the file as UNIX timestamp' })
      .exactOptional(),
    latitude: z.string().meta({ description: 'Latitude of a location' }).exactOptional(),
    longitude: z.string().meta({ description: 'Longitude of a location' }).exactOptional(),
    description: z.string().meta({ description: 'Description of the object' }).exactOptional(),
    thumb: z.string().meta({ description: 'URL of a thumbnail' }).exactOptional(),
    website: z.string().meta({ description: 'Website URL' }).exactOptional(),
    visibility: z
      .enum(['0', '1'])
      .meta({ description: 'Visibility of the object' })
      .exactOptional(),
    assignable: z
      .enum(['0', '1'])
      .meta({ description: 'Whether the object is assignable' })
      .exactOptional(),
    conversation: z.string().meta({ description: 'Conversation token' }).exactOptional(),
    etag: z.string().meta({ description: 'ETag of the object for caching' }).exactOptional(),
    permissions: z.string().meta({ description: 'Permissions for the file' }).exactOptional(),
    width: z
      .string()
      .meta({ description: 'Width of the object (e.g. image, video)' })
      .exactOptional(),
    height: z
      .string()
      .meta({ description: 'Height of the object (e.g. image, video)' })
      .exactOptional(),
    blurhash: z.string().meta({ description: 'Blurhash of the image' }).exactOptional(),
  })
  .meta({ ref: 'RichObjectParameter' })

export type RichObjectParameter = z.infer<typeof RichObjectParameterSchema>

export const BaseMessageSchema = z
  .object({
    actorDisplayName: z
      .string()
      .meta({
        description:
          'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
      }),
    actorId: z.string().meta({ description: 'Actor id of the message author' }),
    actorType: z
      .string()
      .meta({
        description:
          'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
      }),
    expirationTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
      }),
    message: z
      .string()
      .meta({
        description:
          'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      }),
    messageParameters: z
      .record(z.string(), RichObjectParameterSchema)
      .meta({
        description:
          'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      }),
    messageType: z
      .string()
      .meta({
        description:
          'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
      }),
    systemMessage: z
      .string()
      .meta({
        description:
          'Empty for normal chat message or the type of the system message (untranslated)',
      }),
  })
  .meta({ ref: 'BaseMessage' })

export type BaseMessage = z.infer<typeof BaseMessageSchema>

export const BotSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'A longer description of the bot helping moderators to decide if they want to enable this bot',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique numeric identifier of the bot on this server' }),
    name: z
      .string()
      .meta({
        description: 'Display name of the bot shown as author when it posts a message or reaction',
      }),
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
      }),
  })
  .meta({ ref: 'Bot' })

export type Bot = z.infer<typeof BotSchema>

export const BotFeaturesSchema = z
  .object({
    features: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
      }),
  })
  .meta({ ref: 'BotFeatures' })

export type BotFeatures = z.infer<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = z
  .intersection(
    BotSchema,
    z.object({
      error_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of consecutive errors' }),
      features: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
        }),
      last_error_date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'UNIX timestamp of the last error' }),
      last_error_message: z
        .string()
        .meta({
          description:
            'The last exception message or error response information when trying to reach the bot',
        }),
      url: z.string().meta({ description: 'URL endpoint that is triggered by this bot' }),
      url_hash: z
        .string()
        .meta({ description: 'Hash of the URL prefixed with `bot-` serves as `actorId`' }),
    }),
  )
  .meta({ ref: 'BotWithDetails' })

export type BotWithDetails = z.infer<typeof BotWithDetailsSchema>

export const CallPeerSchema = z
  .object({
    actorId: z
      .string()
      .meta({ description: 'The user id, guest random id or email address of the attendee' }),
    actorType: z
      .string()
      .meta({
        description:
          'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      }),
    displayName: z.string().meta({ description: 'The display name of the attendee' }),
    lastPing: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the last ping of the user (should be used for sorting)' }),
    sessionId: z.string().meta({ description: 'up to 512 character long string' }),
    token: z.string().meta({ description: 'Conversation token' }),
  })
  .meta({ ref: 'CallPeer' })

export type CallPeer = z.infer<typeof CallPeerSchema>

export const CapabilitiesSchema = z
  .object({
    features: z
      .array(z.string())
      .min(1)
      .meta({ description: 'List of features available on the server' }),
    'features-local': z
      .array(z.string())
      .min(1)
      .meta({
        description: 'List of features only available locally (not for federated conversations)',
      }),
    config: z.object({
      attachments: z.object({
        allowed: z
          .boolean()
          .meta({ description: 'Whether file sharing is allowed in conversations' }),
        folder: z
          .string()
          .meta({ description: "User's attachment folder (only available for logged in users)" })
          .exactOptional(),
        'conversation-subfolders': z
          .boolean()
          .meta({ description: 'Whether per-conversation subfolders are used for attachments' }),
        'default-allow-edit': z
          .boolean()
          .meta({ description: 'Whether shared files are editable by default' }),
        'default-original-quality': z
          .boolean()
          .meta({ description: 'Whether images are uploaded in original quality by default' }),
      }),
      call: z.object({
        enabled: z.boolean().meta({ description: 'Whether calls are enabled' }),
        'breakout-rooms': z.boolean().meta({ description: 'Whether breakout rooms are enabled' }),
        recording: z.boolean().meta({ description: 'Whether call recording is enabled' }),
        'recording-consent': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
          }),
        'supported-reactions': z
          .array(z.string())
          .meta({ description: 'List of supported reaction emojis during calls' }),
        'predefined-backgrounds': z
          .array(z.string())
          .meta({
            description:
              'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
          }),
        'predefined-backgrounds-v2': z
          .array(z.string())
          .meta({
            description:
              'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
          }),
        'can-upload-background': z
          .boolean()
          .meta({ description: 'Whether the user can upload custom virtual backgrounds' }),
        'sip-enabled': z.boolean().meta({ description: 'Whether SIP is enabled on the server' }),
        'sip-dialout-enabled': z
          .boolean()
          .meta({ description: 'Whether SIP dial-out is enabled on the server' }),
        'default-phone-region': z
          .string()
          .meta({ description: 'Default phone region of the server' }),
        'can-enable-sip': z
          .boolean()
          .meta({ description: 'Whether the user can enable SIP for conversations' }),
        'start-without-media': z
          .boolean()
          .meta({ description: 'Whether calls start without media by default' }),
        'max-duration': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum duration of a call in seconds, `0` means unlimited' }),
        'blur-virtual-background': z
          .boolean()
          .meta({ description: 'Whether the blur virtual background is available' }),
        'end-to-end-encryption': z
          .boolean()
          .meta({ description: 'Whether end-to-end encryption is available' }),
        'live-transcription': z
          .boolean()
          .meta({ description: 'Whether live transcription is available' }),
        'live-translation': z
          .boolean()
          .meta({ description: 'Whether live translation is available' }),
        'live-transcription-target-language-id': z
          .string()
          .meta({ description: 'The default target language for live transcription' }),
        'play-sounds': z.boolean().meta({ description: 'Whether to play sounds for call events' }),
        'grid-limit': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum number of participants shown in the grid view' }),
        'grid-limit-enforced': z
          .boolean()
          .meta({ description: 'Whether the grid limit is enforced by the server' }),
        'external-call-service': z
          .string()
          .meta({ description: 'URL of an external call service if one is used' })
          .exactOptional(),
      }),
      chat: z.object({
        'max-length': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum length of a chat message' }),
        'read-privacy': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
          }),
        'has-translation-providers': z
          .boolean()
          .meta({ description: 'Whether translation providers are available' }),
        'has-translation-task-providers': z
          .boolean()
          .meta({ description: 'Whether translation task providers are available' }),
        'typing-privacy': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
          }),
        'summary-threshold': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description: 'Minimum number of chat messages before a summary can be generated',
          }),
        style: z
          .enum(['split', 'unified'])
          .meta({
            description:
              'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
          }),
        'matterbridge-enabled': z
          .boolean()
          .meta({ description: 'Whether Matterbridge is enabled' }),
        'mobile-preload-chat': z
          .boolean()
          .meta({
            description: 'Whether mobile clients should preload the chat messages of conversations',
          }),
      }),
      conversations: z.object({
        'can-create': z
          .boolean()
          .meta({ description: 'Whether the user can create conversations' }),
        'force-passwords': z
          .boolean()
          .meta({ description: 'Whether passwords are enforced for public conversations' }),
        'list-style': z
          .enum(['two-lines', 'compact'])
          .meta({
            description:
              'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
          }),
        'description-length': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Maximum length of a conversation description' }),
        'retention-event': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Retention period for event conversations in seconds, `0` means no retention',
          }),
        'retention-phone': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Retention period for phone conversations in seconds, `0` means no retention',
          }),
        'retention-instant-meetings': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description: 'Retention period for instant meetings in seconds, `0` means no retention',
          }),
        'retention-classified': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Retention period for classified conversations after a call in seconds, `0` means no retention',
          }),
        'sort-order': z
          .enum(['activity', 'alphabetical'])
          .meta({
            description:
              'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
          }),
        'group-mode': z
          .enum(['none', 'group-first', 'private-first'])
          .meta({
            description:
              'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
          }),
        unarchive: z
          .enum(['never', 'mention', 'always'])
          .meta({
            description:
              'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
          }),
        'tags-show-unread': z
          .enum(['never', 'mention', 'always'])
          .meta({
            description:
              'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
          }),
      }),
      federation: z.object({
        enabled: z.boolean().meta({ description: 'Whether federation is enabled' }),
        'incoming-enabled': z
          .boolean()
          .meta({ description: 'Whether incoming federation is enabled' }),
        'outgoing-enabled': z
          .boolean()
          .meta({ description: 'Whether outgoing federation is enabled' }),
        'only-trusted-servers': z
          .boolean()
          .meta({ description: 'Whether only trusted servers are allowed for federation' }),
      }),
      matrix: z.object({
        enabled: z.boolean().meta({ description: 'Whether Matrix accounts can be linked' }),
      }),
      previews: z.object({
        'max-gif-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum GIF file size in bytes for previews' }),
      }),
      signaling: z.object({
        'session-ping-limit': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Maximum number of sessions that can be pinged in a single request',
          }),
        mode: z
          .enum(['internal', 'external'])
          .meta({
            description:
              'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
          }),
        'hello-v2-token-key': z
          .string()
          .meta({ description: 'Public key for hello v2 authentication' })
          .exactOptional(),
      }),
      experiments: z.object({
        enabled: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Bit-flag of enabled experiments' }),
      }),
      'feature-hints': z.object({
        current: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        hidden: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
      permissions: z.object({
        'max-default': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          }),
        'max-custom': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          }),
        default: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          }),
      }),
    }),
    'config-local': z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'Map of config keys that are only available locally (not for federated conversations)',
      }),
    version: z.string().meta({ description: 'Version of the Talk app' }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = z
  .object({
    id: z.string().meta({ description: 'The actor id of the suggestion' }),
    label: z.string().meta({ description: 'The display name of the suggestion' }),
    source: z
      .string()
      .meta({ description: 'The source of the suggestion (e.g. `users`, `groups`, `calls`)' }),
    mentionId: z.string().meta({ description: 'The mention id to use for the mention' }),
    details: z
      .string()
      .meta({ description: 'Additional details of the suggestion (e.g. group description)' })
      .exactOptional(),
    status: z.string().meta({ description: 'User status of the suggestion' }).exactOptional(),
    statusClearAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'UNIX timestamp when the user status will be cleared' })
      .exactOptional(),
    statusIcon: z.string().nullable().meta({ description: 'User status icon' }).exactOptional(),
    statusMessage: z
      .string()
      .nullable()
      .meta({ description: 'User status message' })
      .exactOptional(),
  })
  .meta({ ref: 'ChatMentionSuggestion' })

export type ChatMentionSuggestion = z.infer<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = z
  .object({
    pinnedActorType: z
      .string()
      .meta({
        description:
          'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
      })
      .exactOptional(),
    pinnedActorId: z
      .string()
      .meta({
        description:
          'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
      })
      .exactOptional(),
    pinnedActorDisplayName: z
      .string()
      .meta({
        description:
          'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
      })
      .exactOptional(),
    pinnedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp when the message was pinned - Required capability: `pinned-messages`',
      })
      .exactOptional(),
    pinnedUntil: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
      })
      .exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
      })
      .exactOptional(),
    threadTitle: z
      .string()
      .meta({
        description:
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
      })
      .exactOptional(),
    actorRole: z
      .enum(['owner', 'moderator'])
      .meta({
        description:
          'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
      })
      .exactOptional(),
    replyToMessageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
      })
      .exactOptional(),
    replyToConversationToken: z
      .string()
      .meta({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
      })
      .exactOptional(),
    replyToConversationName: z
      .string()
      .meta({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
      })
      .exactOptional(),
    replyToActorDisplayName: z
      .string()
      .meta({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChatMessageMetaData' })

export type ChatMessageMetaData = z.infer<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = z
  .intersection(
    BaseMessageSchema,
    z.object({
      deleted: z
        .literal(true)
        .meta({ description: 'Set to `true` when the message was deleted' })
        .exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the comment' }),
      isReplyable: z
        .boolean()
        .meta({
          description:
            'True if the user can post a reply to this message (only available with `chat-replies` capability)',
        }),
      markdown: z
        .boolean()
        .meta({
          description: 'Whether the message should be rendered as markdown or shown as plain text',
        }),
      reactions: z
        .record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({
          description:
            'An array map with relation between reaction emoji and total count of reactions with this emoji',
        }),
      reactionsSelf: z
        .array(z.string())
        .meta({
          description: 'When the user reacted this is the list of emojis the user reacted with',
        })
        .exactOptional(),
      referenceId: z
        .string()
        .meta({
          description:
            'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
        }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Timestamp in seconds and UTC time zone' }),
      token: z.string().meta({ description: 'Conversation token' }),
      lastEditActorDisplayName: z
        .string()
        .meta({
          description:
            'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
        })
        .exactOptional(),
      lastEditActorId: z
        .string()
        .meta({
          description:
            'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
        })
        .exactOptional(),
      lastEditActorType: z
        .string()
        .meta({
          description:
            'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
        })
        .exactOptional(),
      lastEditTimestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
        })
        .exactOptional(),
      silent: z
        .boolean()
        .meta({
          description:
            'Whether the message was sent silently (only available with `silent-send-state` capability)',
        })
        .exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Thread ID if this message is part of a thread' })
        .exactOptional(),
      isThread: z
        .boolean()
        .meta({ description: 'Whether this message is the root of a thread' })
        .exactOptional(),
      threadTitle: z
        .string()
        .meta({ description: 'Title of the thread if this message is the root of a thread' })
        .exactOptional(),
      threadReplies: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Number of replies in the thread if this message is the root of a thread',
        })
        .exactOptional(),
      metaData: ChatMessageMetaDataSchema.meta({
        description: 'Additional metadata of the message',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'ChatMessage' })

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the parent comment' }),
    deleted: z.literal(true).meta({ description: '`true` when the parent is deleted' }),
  })
  .meta({ ref: 'DeletedChatMessage' })

export type DeletedChatMessage = z.infer<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = z
  .intersection(
    ChatMessageSchema,
    z.object({ parent: z.union([ChatMessageSchema, DeletedChatMessageSchema]).exactOptional() }),
  )
  .meta({ ref: 'ChatMessageWithParent' })

export type ChatMessageWithParent = z.infer<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = z.infer<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = z
  .object({
    messageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the message the reminder is for' }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp when the reminder should trigger' }),
    token: z.string().meta({ description: 'Conversation token' }),
    userId: z.string().meta({ description: 'User id of the user that set the reminder' }),
  })
  .meta({ ref: 'ChatReminder' })

export type ChatReminder = z.infer<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = z
  .object({
    actorDisplayName: z.string().meta({ description: 'Display name of the message author' }),
    actorId: z.string().meta({ description: 'Actor id of the message author' }),
    actorType: z.string().meta({ description: 'Actor type of the message author' }),
    message: z.string().meta({ description: 'Message string with placeholders' }),
    messageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the message the reminder is for' }),
    messageParameters: z
      .record(z.string(), RichObjectParameterSchema)
      .meta({
        description:
          'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      }),
    reminderTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp when the reminder should trigger' }),
    roomToken: z.string().meta({ description: 'Conversation token' }),
  })
  .meta({ ref: 'ChatReminderUpcoming' })

export type ChatReminderUpcoming = z.infer<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = z
  .object({
    identifier: z
      .string()
      .meta({
        description:
          'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
      }),
    name: z.string().meta({ description: "Translated name of the preset in user's language" }),
    description: z
      .string()
      .meta({ description: "Translated description of the preset in user's language" }),
    parameters: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'List of parameters that should be set' }),
  })
  .meta({ ref: 'ConversationPreset' })

export type ConversationPreset = z.infer<typeof ConversationPresetSchema>

export const ConversationTagSchema = z
  .object({
    id: z.string().meta({ description: 'SnowflakeID' }),
    name: z.string().meta({ description: 'Display name' }),
    sortOrder: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sort order from 0 (top) to higher (bottom)' }),
    collapsed: z
      .boolean()
      .meta({ description: 'Whether the tag list should be open or collapsed' }),
    type: z
      .enum(['custom', 'favorites', 'other'])
      .meta({
        description: 'favorites and other are special tags and have a fixed sorting position',
      }),
  })
  .meta({ ref: 'ConversationTag' })

export type ConversationTag = z.infer<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = z
  .object({
    principalUri: z.string().meta({ description: 'Principal URI of the calendar owner' }),
    calendarName: z.string().meta({ description: 'Name of the calendar' }),
    calendarColor: z.string().nullable().meta({ description: 'Color of the calendar' }),
  })
  .meta({ ref: 'DashboardEventCalendar' })

export type DashboardEventCalendar = z.infer<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = z
  .object({
    calendars: z
      .array(z.string())
      .min(1)
      .meta({ description: 'List of calendar principal URIs this attachment belongs to' }),
    fmttype: z.string().meta({ description: 'MIME type of the attachment' }),
    filename: z.string().meta({ description: 'File name of the attachment' }),
    fileid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File id of the attachment' }),
    preview: z.boolean().meta({ description: 'Whether a preview is available for the attachment' }),
    previewLink: z
      .string()
      .nullable()
      .meta({ description: 'Link to the preview of the attachment' }),
  })
  .meta({ ref: 'DashboardEventAttachment' })

export type DashboardEventAttachment = z.infer<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = z
  .object({
    calendars: z
      .array(DashboardEventCalendarSchema)
      .min(1)
      .meta({ description: 'List of calendars this event belongs to' }),
    eventName: z.string().meta({ description: 'Name of the event' }),
    eventDescription: z.string().nullable().meta({ description: 'Description of the event' }),
    eventAttachments: z
      .record(z.string(), DashboardEventAttachmentSchema)
      .meta({ description: 'Attachments of the event' }),
    eventLink: z.string().meta({ description: 'Link to the event' }),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp of the event start' }),
    end: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp of the event end' }),
    roomToken: z.string().meta({ description: 'Conversation token' }),
    roomAvatarVersion: z
      .string()
      .meta({ description: 'Version of conversation avatar for caching' }),
    roomName: z.string().meta({ description: 'Name of the conversation' }),
    roomDisplayName: z.string().meta({ description: 'Display name of the conversation' }),
    roomType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
      }),
    roomActiveSince: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'UNIX timestamp since when a call is active, or null if no call' }),
    invited: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of invited attendees' }),
    accepted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of accepted attendees' }),
    tentative: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of tentative attendees' }),
    declined: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of declined attendees' }),
  })
  .meta({ ref: 'DashboardEvent' })

export type DashboardEvent = z.infer<typeof DashboardEventSchema>

export const FederationInviteSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Identifier of the invitation' }),
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'State of the invitation' }),
    localCloudId: z.string().meta({ description: 'Cloud ID of the local user' }),
    localToken: z.string().meta({ description: 'Token of the local conversation' }),
    remoteAttendeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Attendee ID on the remote server' }),
    remoteServerUrl: z.string().meta({ description: 'URL of the remote server' }),
    remoteToken: z.string().meta({ description: 'Token on the remote server' }),
    roomName: z.string().meta({ description: 'Name of the conversation on the remote server' }),
    userId: z.string().meta({ description: 'User id of the invited user' }),
    inviterCloudId: z.string().meta({ description: 'Cloud ID of the inviter' }),
    inviterDisplayName: z.string().meta({ description: 'Display name of the inviter' }),
  })
  .meta({ ref: 'FederationInvite' })

export type FederationInvite = z.infer<typeof FederationInviteSchema>

export const InvitationListSchema = z
  .object({
    users: z
      .array(z.string())
      .meta({ description: 'List of user ids that could not be invited' })
      .exactOptional(),
    federated_users: z
      .array(z.string())
      .meta({ description: 'List of federated user ids that could not be invited' })
      .exactOptional(),
    groups: z
      .array(z.string())
      .meta({ description: 'List of group ids that could not be invited' })
      .exactOptional(),
    emails: z
      .array(z.string())
      .meta({ description: 'List of email addresses that could not be invited' })
      .exactOptional(),
    phones: z
      .array(z.string())
      .meta({ description: 'List of phone numbers that could not be invited' })
      .exactOptional(),
    teams: z
      .array(z.string())
      .meta({ description: 'List of team ids that could not be invited' })
      .exactOptional(),
  })
  .meta({ ref: 'InvitationList' })

export type InvitationList = z.infer<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the language' }),
    metadata: z
      .object({
        separator: z.string().meta({ description: 'Word separator character' }),
        rtl: z.boolean().meta({ description: 'Whether the language is right-to-left' }),
      })
      .meta({ description: 'Metadata of the language' }),
  })
  .meta({ ref: 'LiveTranscriptionLanguage' })

export type LiveTranscriptionLanguage = z.infer<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = z
  .object({
    id: z.string().meta({ description: 'SnowflakeID' }),
    homeserverId: z.string().meta({ description: 'SnowflakeID of the homeserver' }),
    mxid: z.string().meta({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
    deviceId: z.string().meta({ description: 'Matrix device id of Talk' }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
      }),
    lastError: z
      .string()
      .nullable()
      .meta({
        description:
          'Error reported by the homeserver when it rejected the access token or the last sync failed',
      }),
    lastSync: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of the last sync, `0` if it never synced' }),
    verified: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
      }),
  })
  .meta({ ref: 'MatrixAccount' })

export type MatrixAccount = z.infer<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = z
  .object({
    roomId: z.string().meta({ description: 'Matrix room id, e.g. `!abc:example.org`' }),
    alias: z
      .string()
      .meta({
        description: 'Canonical alias, e.g. `#room:example.org`, empty when the room has none',
      }),
    name: z.string().meta({ description: 'Empty when the room has no name' }),
    topic: z.string(),
    members: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Number of joined members' }),
    joinRule: z
      .string()
      .meta({
        description:
          'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
      }),
    token: z
      .string()
      .nullable()
      .meta({
        description:
          'Token of the conversation when the room is already mirrored for the user, null otherwise',
      }),
  })
  .meta({ ref: 'MatrixDirectoryRoom' })

export type MatrixDirectoryRoom = z.infer<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = z
  .object({
    mxid: z.string().meta({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
    displayName: z.string().meta({ description: 'Empty when the user has no display name' }),
  })
  .meta({ ref: 'MatrixDirectoryUser' })

export type MatrixDirectoryUser = z.infer<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = z
  .object({
    id: z.string().meta({ description: 'SnowflakeID' }),
    name: z.string(),
    serverName: z.string(),
    baseUrl: z.string(),
    enabled: z.boolean(),
    specVersions: z.array(z.string()),
  })
  .meta({ ref: 'MatrixHomeserver' })

export type MatrixHomeserver = z.infer<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`' }),
    name: z.string().meta({ description: 'Name shown to users' }),
  })
  .meta({ ref: 'MatrixIdentityProvider' })

export type MatrixIdentityProvider = z.infer<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = z
  .intersection(
    MatrixHomeserverSchema,
    z.object({
      passwordLogin: z
        .boolean()
        .meta({ description: 'Whether the homeserver offers a password login' }),
      ssoLogin: z.boolean().meta({ description: 'Whether the homeserver offers single sign-on' }),
      ssoProviders: z
        .array(MatrixIdentityProviderSchema)
        .meta({
          description:
            'Identity providers of the single sign-on, empty when the homeserver does not list them',
        }),
    }),
  )
  .meta({ ref: 'MatrixLinkHomeserver' })

export type MatrixLinkHomeserver = z.infer<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = z
  .object({
    state: z
      .string()
      .meta({
        description:
          'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
      }),
    emoji: z
      .array(z.object({ emoji: z.string(), name: z.string() }))
      .meta({
        description: 'Emoji to compare with the other device, once the keys were exchanged',
      }),
    reason: z.string().nullable().meta({ description: 'Why the verification was cancelled' }),
  })
  .meta({ ref: 'MatrixVerification' })

export type MatrixVerification = z.infer<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = z
  .array(z.record(z.string(), z.object({})))
  .meta({ ref: 'MatterbridgeConfigFields' })

export type MatterbridgeConfigFields = z.infer<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Whether the bridge is enabled' }),
    parts: MatterbridgeConfigFieldsSchema.meta({ description: 'Bridge configuration parts' }),
    pid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Process ID of the Matterbridge process' }),
  })
  .meta({ ref: 'Matterbridge' })

export type Matterbridge = z.infer<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = z
  .object({
    log: z.string().meta({ description: 'Log output of the Matterbridge process' }),
    running: z.boolean().meta({ description: 'Whether the Matterbridge process is running' }),
  })
  .meta({ ref: 'MatterbridgeProcessState' })

export type MatterbridgeProcessState = z.infer<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = z
  .intersection(MatterbridgeSchema, MatterbridgeProcessStateSchema)
  .meta({ ref: 'MatterbridgeWithProcessState' })

export type MatterbridgeWithProcessState = z.infer<typeof MatterbridgeWithProcessStateSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const ParticipantSchema = z
  .object({
    actorId: z.string().meta({ description: 'The unique identifier for the given actor type' }),
    invitedActorId: z
      .string()
      .meta({ description: 'The cloud id of the invited user' })
      .exactOptional(),
    actorType: z
      .string()
      .meta({
        description:
          'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      }),
    attendeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique attendee id' }),
    attendeePermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    attendeePin: z
      .string()
      .meta({
        description:
          'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
      }),
    displayName: z.string().meta({ description: 'Can be empty for guests' }),
    inCall: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
      }),
    lastPing: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the last ping of the user (should be used for sorting)' }),
    participantType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
      }),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    roomToken: z
      .string()
      .meta({ description: 'Only available with `breakout-rooms-v1` capability' }),
    sessionIds: z
      .array(z.string())
      .meta({
        description:
          'Array of session ids, each are up to 512 character long strings, or empty if no session',
      }),
    actorAvatarVersion: z
      .string()
      .meta({
        description:
          "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      })
      .exactOptional(),
    statusClearAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      })
      .exactOptional(),
    statusIcon: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
      })
      .exactOptional(),
    callId: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Participant' })

export type Participant = z.infer<typeof ParticipantSchema>

export const PollDraftSchema = z
  .object({
    actorDisplayName: z.string().meta({ description: 'Display name of the poll author' }),
    actorId: z.string().min(1).meta({ description: 'Actor ID identifying the poll author' }),
    actorType: ActorTypesSchema.meta({
      description:
        'Actor type of the poll author (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'ID of the poll' }),
    maxVotes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Maximum amount of options a user can vote for, `0` means unlimited' }),
    options: z.array(z.string()).meta({ description: 'The options participants can vote for' }),
    question: z.string().min(1).meta({ description: 'The question of the poll' }),
    resultMode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
      }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
      .meta({
        description:
          'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
      }),
  })
  .meta({ ref: 'PollDraft' })

export type PollDraft = z.infer<typeof PollDraftSchema>

export const PollVoteSchema = z
  .object({
    actorDisplayName: z
      .string()
      .meta({ description: 'The display name of the participant that voted' }),
    actorId: z.string().meta({ description: 'The actor id of the participant that voted' }),
    actorType: z
      .string()
      .meta({
        description:
          'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      }),
    optionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The option that was voted for' }),
  })
  .meta({ ref: 'PollVote' })

export type PollVote = z.infer<typeof PollVoteSchema>

export const PollSchema = z
  .intersection(
    PollDraftSchema,
    z.object({
      details: z
        .array(PollVoteSchema)
        .meta({
          description:
            'Detailed list who voted for which option (only available for public closed polls)',
        })
        .exactOptional(),
      numVoters: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({
          description:
            'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
        })
        .exactOptional(),
      votedSelf: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({ description: 'Array of option ids the participant voted for' })
        .exactOptional(),
      votes: z
        .record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({
          description:
            "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Poll' })

export type Poll = z.infer<typeof PollSchema>

export const PublicCapabilitiesSchema = z
  .object({ spreed: CapabilitiesSchema.exactOptional() })
  .meta({ ref: 'PublicCapabilities' })

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const ReactionSchema = z
  .object({
    actorDisplayName: z.string().meta({ description: 'Display name of the reaction author' }),
    actorId: z.string().meta({ description: 'Actor id of the reacting participant' }),
    actorType: z.string().meta({ description: '`guests` or `users`' }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp in seconds and UTC time zone' }),
  })
  .meta({ ref: 'Reaction' })

export type Reaction = z.infer<typeof ReactionSchema>

export const RoomLastMessageSchema = z
  .union([ChatMessageSchema, BaseMessageSchema])
  .meta({ ref: 'RoomLastMessage' })

export type RoomLastMessage = z.infer<typeof RoomLastMessageSchema>

export const RoomSchema = z
  .object({
    actorId: z.string().meta({ description: 'The unique identifier for the given actor type' }),
    invitedActorId: z
      .string()
      .meta({ description: 'The cloud id of the invited user' })
      .exactOptional(),
    actorType: z
      .string()
      .meta({
        description:
          'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      }),
    attendeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique attendee id' }),
    attendeePermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    attendeePin: z
      .string()
      .nullable()
      .meta({
        description:
          'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
      }),
    avatarVersion: z
      .string()
      .meta({
        description:
          'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
      }),
    breakoutRoomMode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
      }),
    breakoutRoomStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
      }),
    callFlag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
      }),
    callPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    callRecording: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(
        z.union([
          z.literal(0n),
          z.literal(1n),
          z.literal(2n),
          z.literal(3n),
          z.literal(4n),
          z.literal(5n),
        ]),
      )
      .meta({
        description:
          'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
      }),
    callStartTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp when the call was started (only available with `recording-v1` capability)',
      }),
    canDeleteConversation: z
      .boolean()
      .meta({
        description:
          'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
      }),
    canEnableSIP: z
      .boolean()
      .meta({
        description:
          'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
      }),
    canLeaveConversation: z
      .boolean()
      .meta({
        description:
          'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
      }),
    canStartCall: z
      .boolean()
      .meta({
        description:
          'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
      }),
    defaultPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    description: z
      .string()
      .meta({
        description:
          'Description of the conversation (can also be empty) (only available with `room-description` capability)',
      }),
    displayName: z
      .string()
      .meta({
        description: '`name` if non-empty, otherwise it falls back to a list of participants',
      }),
    hasCall: z.boolean().meta({ description: 'Flag if the conversation has an active call' }),
    hasPassword: z.boolean().meta({ description: 'Flag if the conversation has a password' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Identifier of the conversation' }),
    isCustomAvatar: z
      .boolean()
      .meta({
        description:
          'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
      }),
    isFavorite: z
      .boolean()
      .meta({ description: 'Flag if the conversation is favorited by the user' }),
    lastActivity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp of the last activity in the conversation, in seconds and UTC time zone',
      }),
    lastCommonReadMessage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
      }),
    lastMessage: RoomLastMessageSchema.meta({
      description:
        'Last message in a conversation if available, otherwise empty. **Note:** Even when given the message will not contain the `parent` or `reactionsSelf` attribute due to performance reasons',
    }).exactOptional(),
    lastPing: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Timestamp of the user's session making the request" }),
    lastReadMessage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'ID of the last read message in a room (only available with `chat-read-marker` capability)',
      }),
    listable: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
      }),
    liveTranscriptionLanguageId: z
      .string()
      .meta({ description: 'ID of the language to use for live transcriptions in the room,' }),
    lobbyState: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
      }),
    lobbyTimer: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
      }),
    mentionPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
      }),
    messageExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
      }),
    name: z.string().meta({ description: 'Name of the conversation (can also be empty)' }),
    notificationCalls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
      }),
    notificationLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
      }),
    objectId: z
      .string()
      .meta({
        description:
          'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
      }),
    objectType: z
      .string()
      .meta({
        description:
          'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
      }),
    participantFlags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
      }),
    participantType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
      }),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    readOnly: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
      }),
    recordingConsent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
      }),
    remoteServer: z.string().exactOptional(),
    remoteToken: z.string().exactOptional(),
    sessionId: z
      .string()
      .meta({
        description:
          "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
      }),
    sipEnabled: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
      }),
    status: z
      .string()
      .meta({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
      })
      .exactOptional(),
    statusClearAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      })
      .exactOptional(),
    statusIcon: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .nullable()
      .meta({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'Token identifier of the conversation which is used for further interaction',
      }),
    type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
      }),
    unreadMention: z
      .boolean()
      .meta({ description: 'Flag if the user was mentioned since their last visit' }),
    unreadMentionDirect: z
      .boolean()
      .meta({
        description:
          'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
      }),
    unreadMessages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
      }),
    isArchived: z
      .boolean()
      .meta({
        description:
          'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
      }),
    isImportant: z
      .boolean()
      .meta({ description: 'Required capability: `important-conversations`' }),
    isSensitive: z
      .boolean()
      .meta({ description: 'Required capability: `sensitive-conversations`' }),
    tagIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
      }),
    lastPinnedId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Required capability: `pinned-messages`' }),
    hiddenPinnedId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Required capability: `pinned-messages`' }),
    hasScheduledMessages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Required capability: `scheduled-messages` (local)' }),
    attributes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
      }),
    muteUntil: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
      }),
  })
  .meta({ ref: 'Room' })

export type Room = z.infer<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = z
  .intersection(
    RoomSchema,
    z.object({
      invalidParticipants: InvitationListSchema.meta({
        description: 'List of participants that could not be invited grouped by source type',
      }),
    }),
  )
  .meta({ ref: 'RoomWithInvalidInvitations' })

export type RoomWithInvalidInvitations = z.infer<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = z
  .object({
    id: z.string().meta({ description: 'SnowflakeID' }),
    actorId: z.string().meta({ description: 'Actor id of the message author' }),
    actorType: z.string().meta({ description: 'Actor type of the message author' }),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Thread ID if the scheduled message is for a thread' }),
    threadTitle: z
      .string()
      .meta({ description: 'Title of the thread if the scheduled message is for a thread' })
      .exactOptional(),
    parent: ChatMessageSchema.meta({
      description: 'Parent message if the scheduled message is a reply',
    }).exactOptional(),
    message: z.string().meta({ description: 'Message string with placeholders' }),
    messageType: z
      .string()
      .meta({
        description:
          'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
      }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp when the scheduled message was created' }),
    sendAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp when the message should be sent' }),
    silent: z
      .boolean()
      .meta({
        description:
          'Whether the message should be sent silently without creating chat notifications',
      }),
    originalSendAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Set only if sending failed to persist the original timestamp and expose it',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduledMessage' })

export type ScheduledMessage = z.infer<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = z
  .object({
    server: z.string().meta({ description: 'URL of the signaling server for federation' }),
    nextcloudServer: z.string().meta({ description: 'URL of the Nextcloud server for federation' }),
    joinAuthParams: z
      .object({ token: z.string() })
      .meta({ description: 'Authentication parameters for the federation join request' })
      .exactOptional(),
    helloAuthParams: z
      .object({ token: z.string() })
      .meta({ description: 'Authentication parameters for the hello request' }),
    roomId: z.string().meta({ description: 'Room id on the federated server' }),
  })
  .meta({ ref: 'SignalingFederationSettings' })

export type SignalingFederationSettings = z.infer<typeof SignalingFederationSettingsSchema>

export const SignalingSessionSchema = z
  .object({
    actorId: z.string().meta({ description: 'The unique identifier for the given actor type' }),
    actorType: z
      .string()
      .meta({
        description:
          'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      }),
    inCall: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
      }),
    lastPing: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the last ping of the user' }),
    participantPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    roomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Identifier of the conversation' }),
    sessionId: z.string().meta({ description: 'up to 512 character long string' }),
    userId: z.string().meta({ description: 'User id of the participant (empty for guests)' }),
  })
  .meta({ ref: 'SignalingSession' })

export type SignalingSession = z.infer<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = z
  .object({
    federation: SignalingFederationSettingsSchema.nullable().meta({
      description: 'Federation signaling settings, or null if not federated',
    }),
    helloAuthParams: z
      .object({
        '1.0': z.object({ userid: z.string().nullable(), ticket: z.string() }),
        '2.0': z.object({ token: z.string() }),
      })
      .meta({ description: 'Authentication parameters for the hello request' })
      .exactOptional(),
    hideWarning: z
      .boolean()
      .meta({ description: 'Whether the warning about the signaling server should be hidden' }),
    server: z.string().meta({ description: 'URL of the signaling server' }),
    signalingMode: z
      .string()
      .meta({
        description:
          'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
      }),
    sipDialinInfo: z.string().meta({ description: 'SIP dial-in information' }),
    stunservers: z
      .array(z.object({ urls: z.array(z.string()) }))
      .meta({ description: 'STUN servers' }),
    ticket: z
      .string()
      .meta({ description: 'Authentication ticket for the signaling server' })
      .exactOptional(),
    turnservers: z
      .array(z.object({ urls: z.array(z.string()), username: z.string(), credential: z.string() }))
      .meta({ description: 'TURN servers' }),
    userId: z.string().nullable().meta({ description: 'User id of the current user' }),
  })
  .meta({ ref: 'SignalingSettings' })

export type SignalingSettings = z.infer<typeof SignalingSettingsSchema>

export const ThreadSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Identifier of the thread' }),
    roomToken: z.string().meta({ description: 'Conversation token' }),
    title: z.string().meta({ description: 'Title of the thread' }),
    lastMessageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'ID of the last message in the thread' }),
    lastActivity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'UNIX timestamp of the last activity in the thread' }),
    numReplies: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Number of replies in the thread' }),
  })
  .meta({ ref: 'Thread' })

export type Thread = z.infer<typeof ThreadSchema>

export const ThreadAttendeeSchema = z
  .object({
    notificationLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
      .meta({
        description:
          'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
      }),
  })
  .meta({ ref: 'ThreadAttendee' })

export type ThreadAttendee = z.infer<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = z
  .object({
    thread: ThreadSchema.meta({ description: 'Thread details' }),
    attendee: ThreadAttendeeSchema.meta({
      description: 'Attendee details for the current user in this thread',
    }),
    first: ChatMessageSchema.nullable().meta({
      description: 'First message in the thread (root message)',
    }),
    last: ChatMessageSchema.nullable().meta({ description: 'Last message in the thread' }),
  })
  .meta({ ref: 'ThreadInfo' })

export type ThreadInfo = z.infer<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
