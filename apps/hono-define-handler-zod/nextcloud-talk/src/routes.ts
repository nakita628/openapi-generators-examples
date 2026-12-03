import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActorTypesSchema = z.enum([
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

export type ActorTypes = z.infer<typeof ActorTypesSchema>

export const BanSchema = z.object({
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

export type Ban = z.infer<typeof BanSchema>

export const RichObjectParameterSchema = z.object({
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
  visibility: z.enum(['0', '1']).meta({ description: 'Visibility of the object' }).exactOptional(),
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

export type RichObjectParameter = z.infer<typeof RichObjectParameterSchema>

export const BaseMessageSchema = z.object({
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
      description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
    }),
  systemMessage: z
    .string()
    .meta({
      description: 'Empty for normal chat message or the type of the system message (untranslated)',
    }),
})

export type BaseMessage = z.infer<typeof BaseMessageSchema>

export const BotSchema = z.object({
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

export type Bot = z.infer<typeof BotSchema>

export const BotFeaturesSchema = z.object({
  features: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
    }),
})

export type BotFeatures = z.infer<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = z.intersection(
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

export type BotWithDetails = z.infer<typeof BotWithDetailsSchema>

export const CallPeerSchema = z.object({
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

export type CallPeer = z.infer<typeof CallPeerSchema>

export const CapabilitiesSchema = z.object({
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
        .meta({ description: 'Minimum number of chat messages before a summary can be generated' }),
      style: z
        .enum(['split', 'unified'])
        .meta({
          description:
            'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
        }),
      'matterbridge-enabled': z.boolean().meta({ description: 'Whether Matterbridge is enabled' }),
      'mobile-preload-chat': z
        .boolean()
        .meta({
          description: 'Whether mobile clients should preload the chat messages of conversations',
        }),
    }),
    conversations: z.object({
      'can-create': z.boolean().meta({ description: 'Whether the user can create conversations' }),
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
        .meta({ description: 'Maximum number of sessions that can be pinged in a single request' }),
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

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = z.object({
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
  statusMessage: z.string().nullable().meta({ description: 'User status message' }).exactOptional(),
})

export type ChatMentionSuggestion = z.infer<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = z.object({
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
      description: 'Timestamp when the message was pinned - Required capability: `pinned-messages`',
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

export type ChatMessageMetaData = z.infer<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = z.intersection(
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

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the parent comment' }),
  deleted: z.literal(true).meta({ description: '`true` when the parent is deleted' }),
})

export type DeletedChatMessage = z.infer<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = z.intersection(
  ChatMessageSchema,
  z.object({ parent: z.union([ChatMessageSchema, DeletedChatMessageSchema]).exactOptional() }),
)

export type ChatMessageWithParent = z.infer<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = z.infer<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = z.object({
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

export type ChatReminder = z.infer<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = z.object({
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

export type ChatReminderUpcoming = z.infer<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = z.object({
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

export type ConversationPreset = z.infer<typeof ConversationPresetSchema>

export const ConversationTagSchema = z.object({
  id: z.string().meta({ description: 'SnowflakeID' }),
  name: z.string().meta({ description: 'Display name' }),
  sortOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Sort order from 0 (top) to higher (bottom)' }),
  collapsed: z.boolean().meta({ description: 'Whether the tag list should be open or collapsed' }),
  type: z
    .enum(['custom', 'favorites', 'other'])
    .meta({
      description: 'favorites and other are special tags and have a fixed sorting position',
    }),
})

export type ConversationTag = z.infer<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = z.object({
  principalUri: z.string().meta({ description: 'Principal URI of the calendar owner' }),
  calendarName: z.string().meta({ description: 'Name of the calendar' }),
  calendarColor: z.string().nullable().meta({ description: 'Color of the calendar' }),
})

export type DashboardEventCalendar = z.infer<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = z.object({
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
  previewLink: z.string().nullable().meta({ description: 'Link to the preview of the attachment' }),
})

export type DashboardEventAttachment = z.infer<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = z.object({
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
  roomAvatarVersion: z.string().meta({ description: 'Version of conversation avatar for caching' }),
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

export type DashboardEvent = z.infer<typeof DashboardEventSchema>

export const FederationInviteSchema = z.object({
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

export type FederationInvite = z.infer<typeof FederationInviteSchema>

export const InvitationListSchema = z.object({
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

export type InvitationList = z.infer<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = z.object({
  name: z.string().meta({ description: 'Name of the language' }),
  metadata: z
    .object({
      separator: z.string().meta({ description: 'Word separator character' }),
      rtl: z.boolean().meta({ description: 'Whether the language is right-to-left' }),
    })
    .meta({ description: 'Metadata of the language' }),
})

export type LiveTranscriptionLanguage = z.infer<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = z.object({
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

export type MatrixAccount = z.infer<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = z.object({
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

export type MatrixDirectoryRoom = z.infer<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = z.object({
  mxid: z.string().meta({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  displayName: z.string().meta({ description: 'Empty when the user has no display name' }),
})

export type MatrixDirectoryUser = z.infer<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = z.object({
  id: z.string().meta({ description: 'SnowflakeID' }),
  name: z.string(),
  serverName: z.string(),
  baseUrl: z.string(),
  enabled: z.boolean(),
  specVersions: z.array(z.string()),
})

export type MatrixHomeserver = z.infer<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`' }),
  name: z.string().meta({ description: 'Name shown to users' }),
})

export type MatrixIdentityProvider = z.infer<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = z.intersection(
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

export type MatrixLinkHomeserver = z.infer<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = z.object({
  state: z
    .string()
    .meta({
      description:
        'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
    }),
  emoji: z
    .array(z.object({ emoji: z.string(), name: z.string() }))
    .meta({ description: 'Emoji to compare with the other device, once the keys were exchanged' }),
  reason: z.string().nullable().meta({ description: 'Why the verification was cancelled' }),
})

export type MatrixVerification = z.infer<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = z.array(z.record(z.string(), z.object({})))

export type MatterbridgeConfigFields = z.infer<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the bridge is enabled' }),
  parts: MatterbridgeConfigFieldsSchema.meta({ description: 'Bridge configuration parts' }),
  pid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Process ID of the Matterbridge process' }),
})

export type Matterbridge = z.infer<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = z.object({
  log: z.string().meta({ description: 'Log output of the Matterbridge process' }),
  running: z.boolean().meta({ description: 'Whether the Matterbridge process is running' }),
})

export type MatterbridgeProcessState = z.infer<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = z.intersection(
  MatterbridgeSchema,
  MatterbridgeProcessStateSchema,
)

export type MatterbridgeWithProcessState = z.infer<typeof MatterbridgeWithProcessStateSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const ParticipantSchema = z.object({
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
  roomToken: z.string().meta({ description: 'Only available with `breakout-rooms-v1` capability' }),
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

export type Participant = z.infer<typeof ParticipantSchema>

export const PollDraftSchema = z.object({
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

export type PollDraft = z.infer<typeof PollDraftSchema>

export const PollVoteSchema = z.object({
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

export type PollVote = z.infer<typeof PollVoteSchema>

export const PollSchema = z.intersection(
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

export type Poll = z.infer<typeof PollSchema>

export const PublicCapabilitiesSchema = z.object({ spreed: CapabilitiesSchema.exactOptional() })

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const ReactionSchema = z.object({
  actorDisplayName: z.string().meta({ description: 'Display name of the reaction author' }),
  actorId: z.string().meta({ description: 'Actor id of the reacting participant' }),
  actorType: z.string().meta({ description: '`guests` or `users`' }),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Timestamp in seconds and UTC time zone' }),
})

export type Reaction = z.infer<typeof ReactionSchema>

export const RoomLastMessageSchema = z.union([ChatMessageSchema, BaseMessageSchema])

export type RoomLastMessage = z.infer<typeof RoomLastMessageSchema>

export const RoomSchema = z.object({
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
  isImportant: z.boolean().meta({ description: 'Required capability: `important-conversations`' }),
  isSensitive: z.boolean().meta({ description: 'Required capability: `sensitive-conversations`' }),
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

export type Room = z.infer<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = z.intersection(
  RoomSchema,
  z.object({
    invalidParticipants: InvitationListSchema.meta({
      description: 'List of participants that could not be invited grouped by source type',
    }),
  }),
)

export type RoomWithInvalidInvitations = z.infer<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = z.object({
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
      description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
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

export type ScheduledMessage = z.infer<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = z.object({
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

export type SignalingFederationSettings = z.infer<typeof SignalingFederationSettingsSchema>

export const SignalingSessionSchema = z.object({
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

export type SignalingSession = z.infer<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = z.object({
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

export type SignalingSettings = z.infer<typeof SignalingSettingsSchema>

export const ThreadSchema = z.object({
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

export type Thread = z.infer<typeof ThreadSchema>

export const ThreadAttendeeSchema = z.object({
  notificationLevel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
    .meta({
      description:
        'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    }),
})

export type ThreadAttendee = z.infer<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = z.object({
  thread: ThreadSchema.meta({ description: 'Thread details' }),
  attendee: ThreadAttendeeSchema.meta({
    description: 'Attendee details for the current user in this thread',
  }),
  first: ChatMessageSchema.nullable().meta({
    description: 'First message in the thread (root message)',
  }),
  last: ChatMessageSchema.nullable().meta({ description: 'Last message in the thread' }),
})

export type ThreadInfo = z.infer<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ darkTheme: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    emoji: z.string().meta({ description: 'Emoji' }),
    color: z.string().nullable().meta({ description: 'Color of the emoji' }).exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({ mxid: z.string(), darkTheme: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BanSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    actorType: z
      .enum(['users', 'guests', 'emails', 'ip'])
      .meta({ description: 'Type of actor to ban, or `ip` when banning a clients remote address' }),
    actorId: z
      .string()
      .meta({ description: 'Actor ID or the IP address or range in case of type `ip`' }),
    internalNote: z
      .string()
      .default('')
      .meta({ description: 'Optional internal note (max. 4000 characters)' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BanSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    banId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    botId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    botId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    mode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
      .meta({ description: 'Mode of the breakout rooms' }),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(20n))
      .meta({
        description:
          'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
      }),
    attendeeMap: z
      .string()
      .default('[]')
      .meta({ description: 'Mapping of the attendees to breakout rooms' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ message: z.string().meta({ description: 'Message to broadcast' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    attendeeMap: z
      .string()
      .meta({
        description: 'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
      }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ target: z.string().meta({ description: 'Target breakout room' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CallPeerSchema) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    flags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(15n))
      .meta({ description: 'New flags' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    flags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(15n))
      .nullable()
      .default(null)
      .meta({ description: 'In-Call flags' })
      .exactOptional(),
    silent: z
      .boolean()
      .default(false)
      .meta({ description: 'Join the call silently' })
      .exactOptional(),
    recordingConsent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
      })
      .exactOptional(),
    silentFor: z
      .array(z.string())
      .default([])
      .meta({ description: 'Send no call notification for previous participants' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ format: z.literal('csv').default('csv').exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    sessionId: z.string().meta({ description: 'Federated session id to update the flags with' }),
    flags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(15n))
      .meta({ description: 'New flags' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    sessionId: z.string().meta({ description: 'Federated session id to join with' }),
    flags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(15n))
      .nullable()
      .default(null)
      .meta({ description: 'In-Call flags' })
      .exactOptional(),
    silent: z
      .boolean()
      .default(false)
      .meta({ description: 'Join the call silently' })
      .exactOptional(),
    recordingConsent: z
      .boolean()
      .default(false)
      .meta({ description: 'Agreement to be recorded' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ sessionId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    attendeeId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    attendeeId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    lookIntoFuture: z.coerce.bigint().pipe(z.union([z.literal(0n), z.literal(1n)])),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
    lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    lastCommonReadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    timeout: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(30n).exactOptional(),
    setReadMarker: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(1n)
      .exactOptional(),
    includeLastKnown: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(0n)
      .exactOptional(),
    noStatusUpdate: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(0n)
      .exactOptional(),
    markNotificationsAsRead: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(1n)
      .exactOptional(),
    threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    message: z.string().meta({ description: 'the message to send' }),
    actorDisplayName: z.string().default('').meta({ description: 'for guests' }).exactOptional(),
    referenceId: z
      .string()
      .default('')
      .meta({ description: 'for the message to be able to later identify it again' })
      .exactOptional(),
    replyTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .default(0n)
      .meta({ description: 'Parent id which this message is a reply to' })
      .exactOptional(),
    replyToToken: z
      .string()
      .default('')
      .meta({ description: 'Parent token to which reply is initiated' })
      .exactOptional(),
    silent: z
      .boolean()
      .default(false)
      .meta({ description: 'If sent silent the chat message will not create any notifications' })
      .exactOptional(),
    threadTitle: z
      .string()
      .default('')
      .meta({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      })
      .exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ScheduledMessageSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    message: z.string().meta({ description: 'The message to send' }),
    sendAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When to send the scheduled message' }),
    replyTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .default(0n)
      .meta({ description: 'Parent id which this scheduled message is a reply to' })
      .exactOptional(),
    silent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If sent silent the scheduled message will not create any notifications when sent',
      })
      .exactOptional(),
    threadTitle: z
      .string()
      .default('')
      .meta({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      })
      .exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description: 'Thread id without quoting a specific message (requires `threads` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    message: z.string().meta({ description: 'The scheduled message to send' }),
    sendAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When to send the scheduled message' }),
    silent: z
      .boolean()
      .default(false)
      .meta({
        description: 'If sent silent the scheduled message will not create any notifications',
      })
      .exactOptional(),
    threadTitle: z
      .string()
      .default('')
      .meta({ description: 'The thread title if scheduled message is creating a thread' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler(
  {
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.string().regex(/^[0-9]+$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    objectType: z.string(),
    lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), ChatMessageSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    objectType: z.string().meta({ description: 'Type of the object' }),
    objectId: z.string().meta({ description: 'ID of the object' }),
    metaData: z
      .string()
      .default('')
      .meta({
        description:
          'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
      })
      .exactOptional(),
    actorDisplayName: z.string().default('').meta({ description: 'Guest name' }).exactOptional(),
    referenceId: z.string().default('').meta({ description: 'Reference ID' }).exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fromMessageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Offset from where on the summary should be generated' }),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        nextOffset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({ message: z.string().meta({ description: 'the message to send' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Timestamp of the reminder' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler(
  {
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
    header: z.object({
      'x-nextcloud-federation': z.string().exactOptional(),
      'ocs-apirequest': z.stringbool().default(true),
    }),
    response: z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ error: z.string().exactOptional() }) }),
    }),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatReminderUpcomingSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    lastReadMessage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-2n))
      .nullable()
      .default(null)
      .meta({
        description: 'ID if the last read message (Optional only with `chat-read-last` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(20n)).default(7n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ChatMessageSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    pinUntil: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .default(0n)
      .meta({ description: 'Unix timestamp when to unpin the message' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    search: z.string(),
    limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    includeStatus: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMentionSuggestionSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fileNames: z
      .array(z.string())
      .default([])
      .meta({ description: 'Desired filenames to probe' })
      .exactOptional(),
    allowUpdate: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow recipients to modify shared files' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ folder: z.string(), renames: z.array(z.record(z.string(), z.string())) }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    filePath: z
      .string()
      .meta({
        description:
          'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
      }),
    referenceId: z.string().meta({ description: 'Client-generated reference ID for the message' }),
    talkMetaData: z
      .string()
      .default('')
      .meta({ description: 'JSON-encoded metadata (caption, messageType, silent, …)' })
      .exactOptional(),
    fileName: z
      .string()
      .default('')
      .meta({
        description:
          'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
      })
      .exactOptional(),
    allowUpdate: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow recipients to modify shared files' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ renames: z.array(z.record(z.string(), z.string())) }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ name: z.string().meta({ description: 'Name of the tag' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ name: z.string().meta({ description: 'New name for the tag' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    orderedIds: z.array(z.string()).meta({ description: 'Ordered list of tag IDs' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    collapsed: z.boolean().meta({ description: 'Whether the tag should be collapsed' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), fileId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    shareToken: z.string().regex(/^.+$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ token: z.string(), userId: z.string(), userDisplayName: z.string() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ displayName: z.string().meta({ description: 'New display name' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.record(z.string(), LiveTranscriptionLanguageSchema),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler =
  defineHandler({
    param: z.object({ apiVersion: z.literal('v1').default('v1') }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          originLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
          targetLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
          defaultTargetLanguageId: z.string(),
        }),
      }),
    }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      languageId: z.string().meta({ description: 'the ID of the language to set' }),
    }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      targetLanguageId: z.string().meta({ description: 'the ID of the language to set' }),
    }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        canLink: z.boolean(),
        account: MatrixAccountSchema.nullable(),
        connected: z.boolean(),
        homeservers: z.array(MatrixLinkHomeserverSchema),
      }),
    }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ password: z.string().meta({ description: 'Matrix password' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    homeserverId: z.string().meta({ description: 'Id of the homeserver' }),
    user: z.string().meta({ description: 'Matrix localpart or full user id' }),
    password: z.string().meta({ description: 'Matrix password' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ account: MatrixAccountSchema, connected: z.boolean() }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    recoveryKey: z.string().meta({ description: 'Recovery key as shown by Matrix clients' }),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        restored: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    since: z.string().default('').exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        rooms: z.array(MatrixDirectoryRoomSchema),
        nextBatch: z.string().nullable(),
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ users: z.array(MatrixDirectoryUserSchema), limited: z.boolean() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    name: z
      .string()
      .default('')
      .meta({ description: 'Name of the room, ignored for direct chats' })
      .exactOptional(),
    topic: z.string().default('').meta({ description: 'Topic of the room' }).exactOptional(),
    invites: z
      .array(z.string())
      .default([])
      .meta({ description: 'Matrix user ids to invite' })
      .exactOptional(),
    direct: z
      .boolean()
      .default(false)
      .meta({ description: 'Create a direct chat with the only invited user' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    reference: z
      .string()
      .meta({ description: 'Room alias like `#room:example.org`, room id or a matrix.to link' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    enabled: z.boolean().meta({ description: 'If the bridge should be enabled' }),
    parts: MatterbridgeConfigFieldsSchema.default([])
      .meta({ description: 'New parts' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    question: z.string().meta({ description: 'Question of the poll' }),
    options: z.array(z.string()).meta({ description: 'Options of the poll' }),
    resultMode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'Mode how the results will be shown' }),
    maxVotes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of maximum votes per voter' }),
    draft: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
      })
      .exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'Thread id which this poll should be posted into (also requires `threads` capability)',
      })
      .exactOptional(),
  }),
  response: z.union([
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }),
  ]),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pollId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    question: z.string().meta({ description: 'Question of the poll' }),
    options: z.array(z.string()).meta({ description: 'Options of the poll' }),
    resultMode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'Mode how the results will be shown' }),
    maxVotes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of maximum votes per voter' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PollDraftSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    optionIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .default([])
      .meta({ description: 'IDs of the selected options' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.union([
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }),
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  ]),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
    format: z.enum(['ods', 'csv']),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationPresetSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ shareToken: z.string().meta({ description: 'Token of the file share' }) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ token: z.string(), name: z.string(), displayName: z.string() }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  query: z.object({ reaction: z.string().nullable().exactOptional() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({ reaction: z.string().meta({ description: 'Emoji to add' }) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  query: z.object({ reaction: z.string() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Type of the recording' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler = defineHandler(
  {
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    query: z.object({ timestamp: z.coerce.bigint().pipe(z.int64().min(0n)) }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  },
)

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    taskId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'ID of the failed task' }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Timestamp of the notification to be dismissed' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'ID of the file' }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Timestamp of the notification to be dismissed' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  query: z.object({
    noStatusUpdate: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(0n)
      .exactOptional(),
    includeStatus: z.stringbool().default(false).exactOptional(),
    modifiedSince: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    includeLastMessage: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({
    'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    roomType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Type of the room' })
      .exactOptional(),
    invite: z
      .string()
      .default('')
      .meta({
        description:
          'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
        deprecated: true,
      })
      .exactOptional(),
    roomName: z
      .string()
      .default('')
      .meta({
        description:
          'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      })
      .exactOptional(),
    source: z
      .string()
      .default('')
      .meta({
        description:
          "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
        deprecated: true,
      })
      .exactOptional(),
    objectType: z
      .string()
      .default('')
      .meta({
        description: 'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      })
      .exactOptional(),
    objectId: z
      .string()
      .default('')
      .meta({
        description: 'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      })
      .exactOptional(),
    password: z
      .string()
      .default('')
      .meta({
        description:
          'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
      })
      .exactOptional(),
    readOnly: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    listable: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
      .meta({
        description:
          'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    messageExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .default(0n)
      .meta({
        description:
          'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    lobbyState: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    lobbyTimer: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .default(null)
      .meta({
        description:
          'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    sipEnabled: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
      .meta({
        description:
          'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(511n))
      .meta({
        description:
          'Default permissions for participants (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    recordingConsent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    mentionPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({
        description:
          'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    description: z
      .string()
      .default('')
      .meta({
        description:
          'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    emoji: z
      .string()
      .min(1)
      .nullable()
      .default(null)
      .meta({
        description:
          'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    avatarColor: z
      .string()
      .min(1)
      .nullable()
      .default(null)
      .meta({
        description:
          'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    participants: InvitationListSchema.default([])
      .meta({
        description:
          'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
      })
      .exactOptional(),
    owner: z
      .string()
      .default('')
      .meta({
        description:
          'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
      })
      .exactOptional(),
    preset: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Identifier of the preset that was used (only available with `conversation-preset` capability)',
      })
      .exactOptional(),
  }),
  response: z.union([
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
  ]),
})

export const getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  query: z.object({ searchTerm: z.string().default('').exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    roomName: z.string().meta({ description: 'New name' }),
    owner: z
      .string()
      .default('')
      .meta({
        description:
          'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'New level' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'New level' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    description: z
      .string()
      .meta({
        description:
          'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
      }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ includeStatus: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    owner: z
      .string()
      .meta({ description: 'User ID of an owner of the conversation that will be used as actor' }),
    participants: InvitationListSchema.default([])
      .meta({ description: 'List of participants the conversation should have grouped by type' })
      .exactOptional(),
  }),
  response: z.union([
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
  ]),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    newParticipant: z.string().meta({ description: 'New participant' }),
    source: z
      .enum(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams'])
      .default('users')
      .meta({ description: 'Source of the participant' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    query: z.object({ includeStatus: z.stringbool().default(false).exactOptional() }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }),
    }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    password: z
      .string()
      .default('')
      .meta({
        description:
          'New password (only available with `conversation-creation-password` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'New read-only state' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    scope: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
      .meta({ description: 'Scope where the room is listable' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    mentionPermissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'New mention permissions' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ password: z.string().meta({ description: 'New password' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    tagIds: z
      .array(z.string())
      .default([])
      .meta({ description: 'IDs of tags to assign (empty array to unassign all)' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    password: z.string().default('').meta({ description: 'Password of the room' }).exactOptional(),
    force: z
      .boolean()
      .default(true)
      .meta({ description: 'Create a new session if necessary' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'of the room' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    attendeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'ID of the attendee' }),
    participantType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)),
    participantType: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    mode: z.enum(['call', 'default']),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(511n))
      .meta({ description: 'New permissions' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler = defineHandler(
  {
    param: z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      attendeeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'ID of the attendee' }),
      method: z
        .enum(['set', 'remove', 'add'])
        .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({ description: 'New permissions' }),
    }),
    response: z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }),
    }),
  },
)

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      method: z
        .enum(['set', 'remove', 'add'])
        .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({ description: 'New permissions' }),
    }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'New state' }),
    timer: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .default(null)
      .meta({ description: 'Timer when the lobby will be removed' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    state: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
      .meta({ description: 'New state' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    recordingConsent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
      }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      attendeeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .nullable()
        .meta({ description: 'ID of the attendee' })
        .exactOptional(),
    }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'New time' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    testRun: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        invites: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        duplicates: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        invalid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        invalidLines: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n)),
          )
          .exactOptional(),
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n).max(6n))
          .exactOptional(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.union([CapabilitiesSchema, z.any()]) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    calendarUri: z
      .string()
      .meta({
        description:
          "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
      }),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp when the meeting starts' }),
    attendeeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .nullable()
      .default(null)
      .meta({
        description:
          'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
      })
      .exactOptional(),
    end: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({
        description: 'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
      })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Title or summary of the event, falling back to the conversation name if none is given',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Description of the event, falling back to the conversation description if none is given',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    muteUntil: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp until notifications are muted' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    key: z
      .enum(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds'])
      .meta({ description: 'Key to update' }),
    value: z
      .xor([
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .nullable()
      .meta({ description: 'New value for the key' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v3').default('v3') }),
  query: z.object({ token: z.string().default('').exactOptional() }),
  header: z.object({
    'talk-recording-random': z.string().exactOptional(),
    'talk-recording-checksum': z.string().exactOptional(),
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v3').default('v3'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.array(
        z.object({ type: z.string(), data: z.xor([z.array(SignalingSessionSchema), z.string()]) }),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v3').default('v3'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ messages: z.string().meta({ description: 'JSON encoded messages' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(50n).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    threadTitle: z.string().meta({ description: 'New thread title, must not be empty' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler =
  defineHandler({
    param: z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
    header: z.object({
      'x-nextcloud-federation': z.string().exactOptional(),
      'ocs-apirequest': z.stringbool().default(true),
    }),
    json: z.object({
      level: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'New level' }),
    }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({
    cloudId: z.string(),
    darkTheme: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({ cloudId: z.string() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({
    cloudId: z.string(),
    darkTheme: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
  }),
  query: z.object({ cloudId: z.string() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    id: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    id: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(FederationInviteSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    sessionId: z
      .string()
      .nullable()
      .meta({ description: 'Federated session id to join with' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ sessionId: z.string() }),
  header: z.object({
    'x-nextcloud-federation': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'x-nextcloud-talk-bot-random': z.string().exactOptional(),
    'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    message: z.string().meta({ description: 'The message to send' }),
    referenceId: z
      .string()
      .default('')
      .meta({ description: 'For the message to be able to later identify it again' })
      .exactOptional(),
    replyTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Parent id which this message is a reply to' })
      .exactOptional(),
    silent: z
      .boolean()
      .default(false)
      .meta({ description: 'If sent silent the chat message will not create any notifications' })
      .exactOptional(),
    threadTitle: z
      .string()
      .default('')
      .meta({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      })
      .exactOptional(),
    threadId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64()),
  }),
  header: z.object({
    'x-nextcloud-talk-bot-random': z.string().exactOptional(),
    'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({ reaction: z.string().meta({ description: 'Reaction to add' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    messageId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ reaction: z.string() }),
  header: z.object({
    'x-nextcloud-talk-bot-random': z.string().exactOptional(),
    'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({
    'x-nextcloud-talk-bot-random': z.string().exactOptional(),
    'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({ token: z.string().meta({ description: 'Conversation token' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotWithDetailsSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  query: z.object({ host: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        expiration_in_days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable(),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler =
  defineHandler({
    param: z.object({ apiVersion: z.literal('v1').default('v1') }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    json: z.object({
      url: z.string().meta({ description: 'Server URL' }),
      name: z.string().meta({ description: 'Display name of the user' }),
      email: z.string().meta({ description: 'Email of the user' }),
      language: z.string().meta({ description: 'Language of the user' }),
      country: z.string().meta({ description: 'Country of the user' }),
    }),
    response: z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
    }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler =
  defineHandler({
    param: z.object({ apiVersion: z.literal('v1').default('v1') }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(MatrixHomeserverSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    serverName: z.string().meta({ description: 'Matrix server name, e.g. example.org' }),
    name: z.string().default('').meta({ description: 'Label shown to users' }).exactOptional(),
    baseUrl: z
      .string()
      .default('')
      .meta({ description: 'Optional client API base URL override' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    name: z.string().nullable().default(null).meta({ description: 'New label' }).exactOptional(),
    enabled: z
      .boolean()
      .nullable()
      .default(null)
      .meta({ description: 'Whether users may link accounts on it' })
      .exactOptional(),
    baseUrl: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New client API base URL' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.string() }) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.number() }) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    sipGroups: z
      .array(z.string())
      .default([])
      .meta({ description: 'New SIP groups' })
      .exactOptional(),
    dialInInfo: z.string().default('').meta({ description: 'New dial info' }).exactOptional(),
    sharedSecret: z.string().default('').meta({ description: 'New shared secret' }).exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v3').default('v3'),
    serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        version: z.string(),
        warning: z.string().exactOptional(),
        features: z.array(z.string()).min(1).exactOptional(),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1') }),
  header: z.object({
    'talk-recording-random': z.string().exactOptional(),
    'talk-recording-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'talk-recording-random': z.string().exactOptional(),
    'talk-recording-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    owner: z.string().meta({ description: 'User that will own the recording file.' }),
    fileName: z
      .string()
      .meta({
        description:
          'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
      }),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ token: z.string(), password: z.string(), fileName: z.string() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v1').default('v1'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'talk-recording-random': z.string().exactOptional(),
    'talk-recording-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    owner: z
      .string()
      .nullable()
      .meta({
        description:
          'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
      })
      .exactOptional(),
    fileName: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
    pin: z.string().regex(/^\d{7,32}$/),
  }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({ pin: z.string().meta({ description: 'PIN the participant used to dial-in' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v4').default('v4') }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    phoneNumber: z.string().meta({ description: 'Phone number that is called' }),
    caller: z.string().meta({ description: 'Phone number of the person calling in' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    number: z.string().meta({ description: 'E164 formatted phone number' }),
    options: z
      .object({
        actorId: z.string().exactOptional(),
        actorType: z.string().exactOptional(),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      })
      .default({})
      .meta({ description: 'Additional details to verify the validity of the request' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler = defineHandler({
  param: z.object({
    apiVersion: z.literal('v4').default('v4'),
    token: z.string().regex(/^[a-z0-9]{4,30}$/),
  }),
  query: z.object({ callId: z.string(), options: z.string().exactOptional() }),
  header: z.object({
    'talk-sipbridge-random': z.string().exactOptional(),
    'talk-sipbridge-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v3').default('v3') }),
  header: z.object({
    'spreed-signaling-random': z.string().exactOptional(),
    'spreed-signaling-checksum': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        type: z.string(),
        error: z.object({ code: z.string(), message: z.string() }).exactOptional(),
        auth: z
          .object({
            version: z.string(),
            userid: z.string().exactOptional(),
            user: z.record(z.string(), z.object({})).exactOptional(),
          })
          .exactOptional(),
        room: z
          .object({
            version: z.string(),
            roomid: z.string().exactOptional(),
            properties: z.record(z.string(), z.object({})).exactOptional(),
            permissions: z.array(z.string()).exactOptional(),
            session: z.record(z.string(), z.object({})).exactOptional(),
          })
          .exactOptional(),
      }),
    }),
  }),
})
