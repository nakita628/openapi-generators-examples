import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActorTypesSchema = type(
  "'users' | 'groups' | 'guests' | 'emails' | 'circles' | 'bridged' | 'bots' | 'federated_users' | 'phones'",
)

export type ActorTypes = typeof ActorTypesSchema.infer

export const BanSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the ban'),
  moderatorActorType: type('string').describe(
    'Actor type of the moderator that banned the participant',
  ),
  moderatorActorId: type('string').describe(
    'Actor id of the moderator that banned the participant',
  ),
  moderatorDisplayName: type('string').describe(
    'Display name of the moderator that banned the participant',
  ),
  bannedActorType: type('string').describe('Actor type of the banned participant'),
  bannedActorId: type('string').describe('Actor id of the banned participant'),
  bannedDisplayName: type('string').describe('Display name of the banned participant'),
  bannedTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp when the participant was banned'),
  internalNote: type('string').describe(
    'Internal note for the moderator to remember the reason for the ban',
  ),
})

export type Ban = typeof BanSchema.infer

export const RichObjectParameterSchema = type({
  type: type('string').describe(
    'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  ),
  id: type('string').describe('Object id'),
  name: type('string').describe('Visible name'),
  'server?': type('string').describe('Server URL for federated users'),
  'link?': type('string').describe('URL of the object'),
  'call-type?': type("'one2one' | 'group' | 'public'").describe('Type of the call'),
  'icon-url?': type('string').describe('URL of the icon'),
  'message-id?': type('string').describe('ID of a message that this object refers to'),
  'boardname?': type('string').describe('Name of the Deck board'),
  'stackname?': type('string').describe('Name of the Deck stack'),
  'size?': type('string').describe('File size in bytes'),
  'path?': type('string').describe(
    'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
  ),
  'mimetype?': type('string').describe('Mimetype of the file'),
  'preview-available?': type("'yes' | 'no'").describe(
    'Whether a preview is available for the file',
  ),
  'hide-download?': type("'yes' | 'no'").describe(
    'Whether the download should be hidden for the file',
  ),
  'mtime?': type('string').describe('Modification time of the file as UNIX timestamp'),
  'latitude?': type('string').describe('Latitude of a location'),
  'longitude?': type('string').describe('Longitude of a location'),
  'description?': type('string').describe('Description of the object'),
  'thumb?': type('string').describe('URL of a thumbnail'),
  'website?': type('string').describe('Website URL'),
  'visibility?': type("'0' | '1'").describe('Visibility of the object'),
  'assignable?': type("'0' | '1'").describe('Whether the object is assignable'),
  'conversation?': type('string').describe('Conversation token'),
  'etag?': type('string').describe('ETag of the object for caching'),
  'permissions?': type('string').describe('Permissions for the file'),
  'width?': type('string').describe('Width of the object (e.g. image, video)'),
  'height?': type('string').describe('Height of the object (e.g. image, video)'),
  'blurhash?': type('string').describe('Blurhash of the image'),
})

export type RichObjectParameter = typeof RichObjectParameterSchema.infer

export const BaseMessageSchema = type({
  actorDisplayName: type('string').describe(
    'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
  ),
  actorId: type('string').describe('Actor id of the message author'),
  actorType: type('string').describe(
    'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
  ),
  expirationTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
    ),
  message: type('string').describe(
    'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  ),
  messageParameters: type({ '[string]': RichObjectParameterSchema }).describe(
    'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  ),
  messageType: type('string').describe(
    'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  ),
  systemMessage: type('string').describe(
    'Empty for normal chat message or the type of the system message (untranslated)',
  ),
})

export type BaseMessage = typeof BaseMessageSchema.infer

export const BotSchema = type({
  description: type('string | null').describe(
    'A longer description of the bot helping moderators to decide if they want to enable this bot',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique numeric identifier of the bot on this server'),
  name: type('string').describe(
    'Display name of the bot shown as author when it posts a message or reaction',
  ),
  state: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
    ),
})

export type Bot = typeof BotSchema.infer

export const BotFeaturesSchema = type({
  features: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
    ),
})

export type BotFeatures = typeof BotFeaturesSchema.infer

export const BotWithDetailsSchema = type(BotSchema).and(
  type({
    error_count: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of consecutive errors'),
    features: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
      ),
    last_error_date: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('UNIX timestamp of the last error'),
    last_error_message: type('string').describe(
      'The last exception message or error response information when trying to reach the bot',
    ),
    url: type('string').describe('URL endpoint that is triggered by this bot'),
    url_hash: type('string').describe('Hash of the URL prefixed with `bot-` serves as `actorId`'),
  }),
)

export type BotWithDetails = typeof BotWithDetailsSchema.infer

export const CallPeerSchema = type({
  actorId: type('string').describe('The user id, guest random id or email address of the attendee'),
  actorType: type('string').describe(
    'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  displayName: type('string').describe('The display name of the attendee'),
  lastPing: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the last ping of the user (should be used for sorting)'),
  sessionId: type('string').describe('up to 512 character long string'),
  token: type('string').describe('Conversation token'),
})

export type CallPeer = typeof CallPeerSchema.infer

export const CapabilitiesSchema = type({
  features: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of features available on the server'),
  'features-local': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of features only available locally (not for federated conversations)'),
  config: type({
    attachments: type({
      allowed: type('boolean').describe('Whether file sharing is allowed in conversations'),
      'folder?': type('string').describe(
        "User's attachment folder (only available for logged in users)",
      ),
      'conversation-subfolders': type('boolean').describe(
        'Whether per-conversation subfolders are used for attachments',
      ),
      'default-allow-edit': type('boolean').describe(
        'Whether shared files are editable by default',
      ),
      'default-original-quality': type('boolean').describe(
        'Whether images are uploaded in original quality by default',
      ),
    }),
    call: type({
      enabled: type('boolean').describe('Whether calls are enabled'),
      'breakout-rooms': type('boolean').describe('Whether breakout rooms are enabled'),
      recording: type('boolean').describe('Whether call recording is enabled'),
      'recording-consent': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
        ),
      'supported-reactions': type('string[]').describe(
        'List of supported reaction emojis during calls',
      ),
      'predefined-backgrounds': type('string[]').describe(
        'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
      ),
      'predefined-backgrounds-v2': type('string[]').describe(
        'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
      ),
      'can-upload-background': type('boolean').describe(
        'Whether the user can upload custom virtual backgrounds',
      ),
      'sip-enabled': type('boolean').describe('Whether SIP is enabled on the server'),
      'sip-dialout-enabled': type('boolean').describe(
        'Whether SIP dial-out is enabled on the server',
      ),
      'default-phone-region': type('string').describe('Default phone region of the server'),
      'can-enable-sip': type('boolean').describe(
        'Whether the user can enable SIP for conversations',
      ),
      'start-without-media': type('boolean').describe(
        'Whether calls start without media by default',
      ),
      'max-duration': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum duration of a call in seconds, `0` means unlimited'),
      'blur-virtual-background': type('boolean').describe(
        'Whether the blur virtual background is available',
      ),
      'end-to-end-encryption': type('boolean').describe(
        'Whether end-to-end encryption is available',
      ),
      'live-transcription': type('boolean').describe('Whether live transcription is available'),
      'live-translation': type('boolean').describe('Whether live translation is available'),
      'live-transcription-target-language-id': type('string').describe(
        'The default target language for live transcription',
      ),
      'play-sounds': type('boolean').describe('Whether to play sounds for call events'),
      'grid-limit': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum number of participants shown in the grid view'),
      'grid-limit-enforced': type('boolean').describe(
        'Whether the grid limit is enforced by the server',
      ),
      'external-call-service?': type('string').describe(
        'URL of an external call service if one is used',
      ),
    }),
    chat: type({
      'max-length': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum length of a chat message'),
      'read-privacy': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
        ),
      'has-translation-providers': type('boolean').describe(
        'Whether translation providers are available',
      ),
      'has-translation-task-providers': type('boolean').describe(
        'Whether translation task providers are available',
      ),
      'typing-privacy': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
        ),
      'summary-threshold': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Minimum number of chat messages before a summary can be generated'),
      style: type("'split' | 'unified'").describe(
        'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
      ),
      'matterbridge-enabled': type('boolean').describe('Whether Matterbridge is enabled'),
      'mobile-preload-chat': type('boolean').describe(
        'Whether mobile clients should preload the chat messages of conversations',
      ),
    }),
    conversations: type({
      'can-create': type('boolean').describe('Whether the user can create conversations'),
      'force-passwords': type('boolean').describe(
        'Whether passwords are enforced for public conversations',
      ),
      'list-style': type("'two-lines' | 'compact'").describe(
        'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
      ),
      'description-length': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Maximum length of a conversation description'),
      'retention-event': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Retention period for event conversations in seconds, `0` means no retention'),
      'retention-phone': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Retention period for phone conversations in seconds, `0` means no retention'),
      'retention-instant-meetings': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Retention period for instant meetings in seconds, `0` means no retention'),
      'retention-classified': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'Retention period for classified conversations after a call in seconds, `0` means no retention',
        ),
      'sort-order': type("'activity' | 'alphabetical'").describe(
        'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
      ),
      'group-mode': type("'none' | 'group-first' | 'private-first'").describe(
        'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
      ),
      unarchive: type("'never' | 'mention' | 'always'").describe(
        'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
      ),
      'tags-show-unread': type("'never' | 'mention' | 'always'").describe(
        'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
      ),
    }),
    federation: type({
      enabled: type('boolean').describe('Whether federation is enabled'),
      'incoming-enabled': type('boolean').describe('Whether incoming federation is enabled'),
      'outgoing-enabled': type('boolean').describe('Whether outgoing federation is enabled'),
      'only-trusted-servers': type('boolean').describe(
        'Whether only trusted servers are allowed for federation',
      ),
    }),
    matrix: type({ enabled: type('boolean').describe('Whether Matrix accounts can be linked') }),
    previews: type({
      'max-gif-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum GIF file size in bytes for previews'),
    }),
    signaling: type({
      'session-ping-limit': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum number of sessions that can be pinged in a single request'),
      mode: type("'internal' | 'external'").describe(
        'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
      ),
      'hello-v2-token-key?': type('string').describe('Public key for hello v2 authentication'),
    }),
    experiments: type({
      enabled: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Bit-flag of enabled experiments'),
    }),
    'feature-hints': type({
      current: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      hidden: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    }),
    permissions: type({
      'max-default': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        ),
      'max-custom': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        ),
      default: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        ),
    }),
  }),
  'config-local': type({ '[string]': 'string[]' }).describe(
    'Map of config keys that are only available locally (not for federated conversations)',
  ),
  version: type('string').describe('Version of the Talk app'),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const ChatMentionSuggestionSchema = type({
  id: type('string').describe('The actor id of the suggestion'),
  label: type('string').describe('The display name of the suggestion'),
  source: type('string').describe('The source of the suggestion (e.g. `users`, `groups`, `calls`)'),
  mentionId: type('string').describe('The mention id to use for the mention'),
  'details?': type('string').describe(
    'Additional details of the suggestion (e.g. group description)',
  ),
  'status?': type('string').describe('User status of the suggestion'),
  'statusClearAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('UNIX timestamp when the user status will be cleared'),
  'statusIcon?': type('string | null').describe('User status icon'),
  'statusMessage?': type('string | null').describe('User status message'),
})

export type ChatMentionSuggestion = typeof ChatMentionSuggestionSchema.infer

export const ChatMessageMetaDataSchema = type({
  'pinnedActorType?': type('string').describe(
    'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
  ),
  'pinnedActorId?': type('string').describe(
    'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
  ),
  'pinnedActorDisplayName?': type('string').describe(
    'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
  ),
  'pinnedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp when the message was pinned - Required capability: `pinned-messages`'),
  'pinnedUntil?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
    ),
  'threadId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
    ),
  'threadTitle?': type('string').describe(
    'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
  ),
  'actorRole?': type("'owner' | 'moderator'").describe(
    'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
  ),
  'replyToMessageId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
    ),
  'replyToConversationToken?': type('string').describe(
    "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
  ),
  'replyToConversationName?': type('string').describe(
    "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
  ),
  'replyToActorDisplayName?': type('string').describe(
    "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
  ),
})

export type ChatMessageMetaData = typeof ChatMessageMetaDataSchema.infer

export const ChatMessageSchema = type(BaseMessageSchema).and(
  type({
    'deleted?': type('true').describe('Set to `true` when the message was deleted'),
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('ID of the comment'),
    isReplyable: type('boolean').describe(
      'True if the user can post a reply to this message (only available with `chat-replies` capability)',
    ),
    markdown: type('boolean').describe(
      'Whether the message should be rendered as markdown or shown as plain text',
    ),
    reactions: type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }).describe(
      'An array map with relation between reaction emoji and total count of reactions with this emoji',
    ),
    'reactionsSelf?': type('string[]').describe(
      'When the user reacted this is the list of emojis the user reacted with',
    ),
    referenceId: type('string').describe(
      'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
    ),
    timestamp: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Timestamp in seconds and UTC time zone'),
    token: type('string').describe('Conversation token'),
    'lastEditActorDisplayName?': type('string').describe(
      'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
    ),
    'lastEditActorId?': type('string').describe(
      'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
    ),
    'lastEditActorType?': type('string').describe(
      'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
    ),
    'lastEditTimestamp?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
      ),
    'silent?': type('boolean').describe(
      'Whether the message was sent silently (only available with `silent-send-state` capability)',
    ),
    'threadId?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Thread ID if this message is part of a thread'),
    'isThread?': type('boolean').describe('Whether this message is the root of a thread'),
    'threadTitle?': type('string').describe(
      'Title of the thread if this message is the root of a thread',
    ),
    'threadReplies?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of replies in the thread if this message is the root of a thread'),
    'metaData?': ChatMessageMetaDataSchema.describe('Additional metadata of the message'),
  }),
)

export type ChatMessage = typeof ChatMessageSchema.infer

export const DeletedChatMessageSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the parent comment'),
  deleted: type('true').describe('`true` when the parent is deleted'),
})

export type DeletedChatMessage = typeof DeletedChatMessageSchema.infer

export const ChatMessageWithParentSchema = type(ChatMessageSchema).and(
  type({ 'parent?': type(ChatMessageSchema).or(DeletedChatMessageSchema) }),
)

export type ChatMessageWithParent = typeof ChatMessageWithParentSchema.infer

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = typeof ChatProxyMessageSchema.infer

export const ChatReminderSchema = type({
  messageId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the message the reminder is for'),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp when the reminder should trigger'),
  token: type('string').describe('Conversation token'),
  userId: type('string').describe('User id of the user that set the reminder'),
})

export type ChatReminder = typeof ChatReminderSchema.infer

export const ChatReminderUpcomingSchema = type({
  actorDisplayName: type('string').describe('Display name of the message author'),
  actorId: type('string').describe('Actor id of the message author'),
  actorType: type('string').describe('Actor type of the message author'),
  message: type('string').describe('Message string with placeholders'),
  messageId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the message the reminder is for'),
  messageParameters: type({ '[string]': RichObjectParameterSchema }).describe(
    'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  ),
  reminderTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp when the reminder should trigger'),
  roomToken: type('string').describe('Conversation token'),
})

export type ChatReminderUpcoming = typeof ChatReminderUpcomingSchema.infer

export const ConversationPresetSchema = type({
  identifier: type('string').describe(
    'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
  ),
  name: type('string').describe("Translated name of the preset in user's language"),
  description: type('string').describe("Translated description of the preset in user's language"),
  parameters: type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe('List of parameters that should be set'),
})

export type ConversationPreset = typeof ConversationPresetSchema.infer

export const ConversationTagSchema = type({
  id: type('string').describe('SnowflakeID'),
  name: type('string').describe('Display name'),
  sortOrder: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sort order from 0 (top) to higher (bottom)'),
  collapsed: type('boolean').describe('Whether the tag list should be open or collapsed'),
  type: type("'custom' | 'favorites' | 'other'").describe(
    'favorites and other are special tags and have a fixed sorting position',
  ),
})

export type ConversationTag = typeof ConversationTagSchema.infer

export const DashboardEventCalendarSchema = type({
  principalUri: type('string').describe('Principal URI of the calendar owner'),
  calendarName: type('string').describe('Name of the calendar'),
  calendarColor: type('string | null').describe('Color of the calendar'),
})

export type DashboardEventCalendar = typeof DashboardEventCalendarSchema.infer

export const DashboardEventAttachmentSchema = type({
  calendars: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of calendar principal URIs this attachment belongs to'),
  fmttype: type('string').describe('MIME type of the attachment'),
  filename: type('string').describe('File name of the attachment'),
  fileid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File id of the attachment'),
  preview: type('boolean').describe('Whether a preview is available for the attachment'),
  previewLink: type('string | null').describe('Link to the preview of the attachment'),
})

export type DashboardEventAttachment = typeof DashboardEventAttachmentSchema.infer

export const DashboardEventSchema = type({
  calendars: type(type(DashboardEventCalendarSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of calendars this event belongs to'),
  eventName: type('string').describe('Name of the event'),
  eventDescription: type('string | null').describe('Description of the event'),
  eventAttachments: type({ '[string]': DashboardEventAttachmentSchema }).describe(
    'Attachments of the event',
  ),
  eventLink: type('string').describe('Link to the event'),
  start: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp of the event start'),
  end: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp of the event end'),
  roomToken: type('string').describe('Conversation token'),
  roomAvatarVersion: type('string').describe('Version of conversation avatar for caching'),
  roomName: type('string').describe('Name of the conversation'),
  roomDisplayName: type('string').describe('Display name of the conversation'),
  roomType: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
    ),
  roomActiveSince: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('UNIX timestamp since when a call is active, or null if no call'),
  invited: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of invited attendees'),
  accepted: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of accepted attendees'),
  tentative: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of tentative attendees'),
  declined: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of declined attendees'),
})

export type DashboardEvent = typeof DashboardEventSchema.infer

export const FederationInviteSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the invitation'),
  state: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('State of the invitation'),
  localCloudId: type('string').describe('Cloud ID of the local user'),
  localToken: type('string').describe('Token of the local conversation'),
  remoteAttendeeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Attendee ID on the remote server'),
  remoteServerUrl: type('string').describe('URL of the remote server'),
  remoteToken: type('string').describe('Token on the remote server'),
  roomName: type('string').describe('Name of the conversation on the remote server'),
  userId: type('string').describe('User id of the invited user'),
  inviterCloudId: type('string').describe('Cloud ID of the inviter'),
  inviterDisplayName: type('string').describe('Display name of the inviter'),
})

export type FederationInvite = typeof FederationInviteSchema.infer

export const InvitationListSchema = type({
  'users?': type('string[]').describe('List of user ids that could not be invited'),
  'federated_users?': type('string[]').describe(
    'List of federated user ids that could not be invited',
  ),
  'groups?': type('string[]').describe('List of group ids that could not be invited'),
  'emails?': type('string[]').describe('List of email addresses that could not be invited'),
  'phones?': type('string[]').describe('List of phone numbers that could not be invited'),
  'teams?': type('string[]').describe('List of team ids that could not be invited'),
})

export type InvitationList = typeof InvitationListSchema.infer

export const LiveTranscriptionLanguageSchema = type({
  name: type('string').describe('Name of the language'),
  metadata: type({
    separator: type('string').describe('Word separator character'),
    rtl: type('boolean').describe('Whether the language is right-to-left'),
  }).describe('Metadata of the language'),
})

export type LiveTranscriptionLanguage = typeof LiveTranscriptionLanguageSchema.infer

export const MatrixAccountSchema = type({
  id: type('string').describe('SnowflakeID'),
  homeserverId: type('string').describe('SnowflakeID of the homeserver'),
  mxid: type('string').describe('Full Matrix user id, e.g. `@alice:example.org`'),
  deviceId: type('string').describe('Matrix device id of Talk'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe(
      '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
    ),
  lastError: type('string | null').describe(
    'Error reported by the homeserver when it rejected the access token or the last sync failed',
  ),
  lastSync: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the last sync, `0` if it never synced'),
  verified: type('boolean | null').describe(
    'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
  ),
})

export type MatrixAccount = typeof MatrixAccountSchema.infer

export const MatrixDirectoryRoomSchema = type({
  roomId: type('string').describe('Matrix room id, e.g. `!abc:example.org`'),
  alias: type('string').describe(
    'Canonical alias, e.g. `#room:example.org`, empty when the room has none',
  ),
  name: type('string').describe('Empty when the room has no name'),
  topic: 'string',
  members: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of joined members'),
  joinRule: type('string').describe(
    'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
  ),
  token: type('string | null').describe(
    'Token of the conversation when the room is already mirrored for the user, null otherwise',
  ),
})

export type MatrixDirectoryRoom = typeof MatrixDirectoryRoomSchema.infer

export const MatrixDirectoryUserSchema = type({
  mxid: type('string').describe('Full Matrix user id, e.g. `@alice:example.org`'),
  displayName: type('string').describe('Empty when the user has no display name'),
})

export type MatrixDirectoryUser = typeof MatrixDirectoryUserSchema.infer

export const MatrixHomeserverSchema = type({
  id: type('string').describe('SnowflakeID'),
  name: 'string',
  serverName: 'string',
  baseUrl: 'string',
  enabled: 'boolean',
  specVersions: 'string[]',
})

export type MatrixHomeserver = typeof MatrixHomeserverSchema.infer

export const MatrixIdentityProviderSchema = type({
  id: type('string').describe('Id of the identity provider on the homeserver, e.g. `oidc-github`'),
  name: type('string').describe('Name shown to users'),
})

export type MatrixIdentityProvider = typeof MatrixIdentityProviderSchema.infer

export const MatrixLinkHomeserverSchema = type(MatrixHomeserverSchema).and(
  type({
    passwordLogin: type('boolean').describe('Whether the homeserver offers a password login'),
    ssoLogin: type('boolean').describe('Whether the homeserver offers single sign-on'),
    ssoProviders: type(MatrixIdentityProviderSchema)
      .array()
      .describe(
        'Identity providers of the single sign-on, empty when the homeserver does not list them',
      ),
  }),
)

export type MatrixLinkHomeserver = typeof MatrixLinkHomeserverSchema.infer

export const MatrixVerificationSchema = type({
  state: type('string').describe(
    'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
  ),
  emoji: type(type({ emoji: 'string', name: 'string' }))
    .array()
    .describe('Emoji to compare with the other device, once the keys were exchanged'),
  reason: type('string | null').describe('Why the verification was cancelled'),
})

export type MatrixVerification = typeof MatrixVerificationSchema.infer

export const MatterbridgeConfigFieldsSchema = type(type({ '[string]': type({}) })).array()

export type MatterbridgeConfigFields = typeof MatterbridgeConfigFieldsSchema.infer

export const MatterbridgeSchema = type({
  enabled: type('boolean').describe('Whether the bridge is enabled'),
  parts: MatterbridgeConfigFieldsSchema.describe('Bridge configuration parts'),
  pid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Process ID of the Matterbridge process'),
})

export type Matterbridge = typeof MatterbridgeSchema.infer

export const MatterbridgeProcessStateSchema = type({
  log: type('string').describe('Log output of the Matterbridge process'),
  running: type('boolean').describe('Whether the Matterbridge process is running'),
})

export type MatterbridgeProcessState = typeof MatterbridgeProcessStateSchema.infer

export const MatterbridgeWithProcessStateSchema = type(MatterbridgeSchema).and(
  MatterbridgeProcessStateSchema,
)

export type MatterbridgeWithProcessState = typeof MatterbridgeWithProcessStateSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const ParticipantSchema = type({
  actorId: type('string').describe('The unique identifier for the given actor type'),
  'invitedActorId?': type('string').describe('The cloud id of the invited user'),
  actorType: type('string').describe(
    'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  attendeeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique attendee id'),
  attendeePermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  attendeePin: type('string').describe(
    'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
  ),
  displayName: type('string').describe('Can be empty for guests'),
  inCall: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    ),
  lastPing: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the last ping of the user (should be used for sorting)'),
  participantType: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    ),
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  roomToken: type('string').describe('Only available with `breakout-rooms-v1` capability'),
  sessionIds: type('string[]').describe(
    'Array of session ids, each are up to 512 character long strings, or empty if no session',
  ),
  'actorAvatarVersion?': type('string').describe(
    "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
  ),
  'status?': type('string').describe(
    'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
  ),
  'statusClearAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    ),
  'statusIcon?': type('string | null').describe(
    'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
  ),
  'statusMessage?': type('string | null').describe(
    'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
  ),
  'phoneNumber?': type('string | null').describe(
    'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
  ),
  'callId?': type('string | null').describe(
    'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
  ),
})

export type Participant = typeof ParticipantSchema.infer

export const PollDraftSchema = type({
  actorDisplayName: type('string').describe('Display name of the poll author'),
  actorId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Actor ID identifying the poll author'),
  actorType: ActorTypesSchema.describe(
    'Actor type of the poll author (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('ID of the poll'),
  maxVotes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Maximum amount of options a user can vote for, `0` means unlimited'),
  options: type('string[]').describe('The options participants can vote for'),
  question: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The question of the poll'),
  resultMode: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe(
      'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
    ),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n')
    .describe(
      'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
    ),
})

export type PollDraft = typeof PollDraftSchema.infer

export const PollVoteSchema = type({
  actorDisplayName: type('string').describe('The display name of the participant that voted'),
  actorId: type('string').describe('The actor id of the participant that voted'),
  actorType: type('string').describe(
    'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  optionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The option that was voted for'),
})

export type PollVote = typeof PollVoteSchema.infer

export const PollSchema = type(PollDraftSchema).and(
  type({
    'details?': type(PollVoteSchema)
      .array()
      .describe(
        'Detailed list who voted for which option (only available for public closed polls)',
      ),
    'numVoters?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .describe(
        'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
      ),
    'votedSelf?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .array()
      .describe('Array of option ids the participant voted for'),
    'votes?': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }).describe(
      "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
    ),
  }),
)

export type Poll = typeof PollSchema.infer

export const PublicCapabilitiesSchema = type({ 'spreed?': CapabilitiesSchema })

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const ReactionSchema = type({
  actorDisplayName: type('string').describe('Display name of the reaction author'),
  actorId: type('string').describe('Actor id of the reacting participant'),
  actorType: type('string').describe('`guests` or `users`'),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp in seconds and UTC time zone'),
})

export type Reaction = typeof ReactionSchema.infer

export const RoomLastMessageSchema = type(ChatMessageSchema).or(BaseMessageSchema)

export type RoomLastMessage = typeof RoomLastMessageSchema.infer

export const RoomSchema = type({
  actorId: type('string').describe('The unique identifier for the given actor type'),
  'invitedActorId?': type('string').describe('The cloud id of the invited user'),
  actorType: type('string').describe(
    'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  attendeeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique attendee id'),
  attendeePermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  attendeePin: type('string | null').describe(
    'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
  ),
  avatarVersion: type('string').describe(
    'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
  ),
  breakoutRoomMode: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
    ),
  breakoutRoomStatus: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
    ),
  callFlag: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
    ),
  callPermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  callRecording: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n | 4n | 5n')
    .describe(
      'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
    ),
  callStartTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the call was started (only available with `recording-v1` capability)',
    ),
  canDeleteConversation: type('boolean').describe(
    'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
  ),
  canEnableSIP: type('boolean').describe(
    'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
  ),
  canLeaveConversation: type('boolean').describe(
    'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
  ),
  canStartCall: type('boolean').describe(
    'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
  ),
  defaultPermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  description: type('string').describe(
    'Description of the conversation (can also be empty) (only available with `room-description` capability)',
  ),
  displayName: type('string').describe(
    '`name` if non-empty, otherwise it falls back to a list of participants',
  ),
  hasCall: type('boolean').describe('Flag if the conversation has an active call'),
  hasPassword: type('boolean').describe('Flag if the conversation has a password'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the conversation'),
  isCustomAvatar: type('boolean').describe(
    'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
  ),
  isFavorite: type('boolean').describe('Flag if the conversation is favorited by the user'),
  lastActivity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the last activity in the conversation, in seconds and UTC time zone'),
  lastCommonReadMessage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
    ),
  'lastMessage?': RoomLastMessageSchema.describe(
    'Last message in a conversation if available, otherwise empty. **Note:** Even when given the message will not contain the `parent` or `reactionsSelf` attribute due to performance reasons',
  ),
  lastPing: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Timestamp of the user's session making the request"),
  lastReadMessage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'ID of the last read message in a room (only available with `chat-read-marker` capability)',
    ),
  listable: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
    ),
  liveTranscriptionLanguageId: type('string').describe(
    'ID of the language to use for live transcriptions in the room,',
  ),
  lobbyState: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
    ),
  lobbyTimer: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
    ),
  mentionPermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe(
      'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
    ),
  messageExpiration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
    ),
  name: type('string').describe('Name of the conversation (can also be empty)'),
  notificationCalls: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
    ),
  notificationLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    ),
  objectId: type('string').describe(
    'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
  ),
  objectType: type('string').describe(
    'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
  ),
  participantFlags: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
    ),
  participantType: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    ),
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  readOnly: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
    ),
  recordingConsent: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
    ),
  'remoteServer?': 'string',
  'remoteToken?': 'string',
  sessionId: type('string').describe(
    "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
  ),
  sipEnabled: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
    ),
  'status?': type('string').describe(
    'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
  ),
  'statusClearAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
    ),
  'statusIcon?': type('string | null').describe(
    'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
  ),
  'statusMessage?': type('string | null').describe(
    'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
  ),
  token: type('string').describe(
    'Token identifier of the conversation which is used for further interaction',
  ),
  type: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
    ),
  unreadMention: type('boolean').describe('Flag if the user was mentioned since their last visit'),
  unreadMentionDirect: type('boolean').describe(
    'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
  ),
  unreadMessages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
    ),
  isArchived: type('boolean').describe(
    'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
  ),
  isImportant: type('boolean').describe('Required capability: `important-conversations`'),
  isSensitive: type('boolean').describe('Required capability: `sensitive-conversations`'),
  tagIds: type('string[]').describe(
    'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
  ),
  lastPinnedId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Required capability: `pinned-messages`'),
  hiddenPinnedId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Required capability: `pinned-messages`'),
  hasScheduledMessages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Required capability: `scheduled-messages` (local)'),
  attributes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
    ),
  muteUntil: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
    ),
})

export type Room = typeof RoomSchema.infer

export const RoomWithInvalidInvitationsSchema = type(RoomSchema).and(
  type({
    invalidParticipants: InvitationListSchema.describe(
      'List of participants that could not be invited grouped by source type',
    ),
  }),
)

export type RoomWithInvalidInvitations = typeof RoomWithInvalidInvitationsSchema.infer

export const ScheduledMessageSchema = type({
  id: type('string').describe('SnowflakeID'),
  actorId: type('string').describe('Actor id of the message author'),
  actorType: type('string').describe('Actor type of the message author'),
  threadId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Thread ID if the scheduled message is for a thread'),
  'threadTitle?': type('string').describe(
    'Title of the thread if the scheduled message is for a thread',
  ),
  'parent?': ChatMessageSchema.describe('Parent message if the scheduled message is a reply'),
  message: type('string').describe('Message string with placeholders'),
  messageType: type('string').describe(
    'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp when the scheduled message was created'),
  sendAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp when the message should be sent'),
  silent: type('boolean').describe(
    'Whether the message should be sent silently without creating chat notifications',
  ),
  'originalSendAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Set only if sending failed to persist the original timestamp and expose it'),
})

export type ScheduledMessage = typeof ScheduledMessageSchema.infer

export const SignalingFederationSettingsSchema = type({
  server: type('string').describe('URL of the signaling server for federation'),
  nextcloudServer: type('string').describe('URL of the Nextcloud server for federation'),
  'joinAuthParams?': type({ token: 'string' }).describe(
    'Authentication parameters for the federation join request',
  ),
  helloAuthParams: type({ token: 'string' }).describe(
    'Authentication parameters for the hello request',
  ),
  roomId: type('string').describe('Room id on the federated server'),
})

export type SignalingFederationSettings = typeof SignalingFederationSettingsSchema.infer

export const SignalingSessionSchema = type({
  actorId: type('string').describe('The unique identifier for the given actor type'),
  actorType: type('string').describe(
    'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  ),
  inCall: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    ),
  lastPing: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the last ping of the user'),
  participantPermissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    ),
  roomId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the conversation'),
  sessionId: type('string').describe('up to 512 character long string'),
  userId: type('string').describe('User id of the participant (empty for guests)'),
})

export type SignalingSession = typeof SignalingSessionSchema.infer

export const SignalingSettingsSchema = type({
  federation: type(SignalingFederationSettingsSchema)
    .or('null')
    .describe('Federation signaling settings, or null if not federated'),
  'helloAuthParams?': type({
    '1.0': type({ userid: 'string | null', ticket: 'string' }),
    '2.0': type({ token: 'string' }),
  }).describe('Authentication parameters for the hello request'),
  hideWarning: type('boolean').describe(
    'Whether the warning about the signaling server should be hidden',
  ),
  server: type('string').describe('URL of the signaling server'),
  signalingMode: type('string').describe(
    'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
  ),
  sipDialinInfo: type('string').describe('SIP dial-in information'),
  stunservers: type(type({ urls: 'string[]' }))
    .array()
    .describe('STUN servers'),
  'ticket?': type('string').describe('Authentication ticket for the signaling server'),
  turnservers: type(type({ urls: 'string[]', username: 'string', credential: 'string' }))
    .array()
    .describe('TURN servers'),
  userId: type('string | null').describe('User id of the current user'),
})

export type SignalingSettings = typeof SignalingSettingsSchema.infer

export const ThreadSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Identifier of the thread'),
  roomToken: type('string').describe('Conversation token'),
  title: type('string').describe('Title of the thread'),
  lastMessageId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('ID of the last message in the thread'),
  lastActivity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('UNIX timestamp of the last activity in the thread'),
  numReplies: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of replies in the thread'),
})

export type Thread = typeof ThreadSchema.infer

export const ThreadAttendeeSchema = type({
  notificationLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n')
    .describe(
      'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    ),
})

export type ThreadAttendee = typeof ThreadAttendeeSchema.infer

export const ThreadInfoSchema = type({
  thread: ThreadSchema.describe('Thread details'),
  attendee: ThreadAttendeeSchema.describe('Attendee details for the current user in this thread'),
  first: type(ChatMessageSchema).or('null').describe('First message in the thread (root message)'),
  last: type(ChatMessageSchema).or('null').describe('Last message in the thread'),
})

export type ThreadInfo = typeof ThreadInfoSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'darkTheme?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      emoji: type('string').describe('Emoji'),
      'color?': type('string | null').describe('Color of the emoji'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      mxid: 'string',
      'darkTheme?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(BanSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      actorType: type("'users' | 'guests' | 'emails' | 'ip'").describe(
        'Type of actor to ban, or `ip` when banning a clients remote address',
      ),
      actorId: type('string').describe('Actor ID or the IP address or range in case of type `ip`'),
      'internalNote?': type('string').describe('Optional internal note (max. 4000 characters)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: BanSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      banId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      botId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).or('null') }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      botId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).or('null') }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      mode: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n | 2n | 3n')
        .describe('Mode of the breakout rooms'),
      amount: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20'))
        .describe(
          'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
        ),
      'attendeeMap?': type('string').describe('Mapping of the attendees to breakout rooms'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ message: type('string').describe('Message to broadcast') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      attendeeMap: type('string').describe(
        'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
    },
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
    },
  })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ target: type('string').describe('Target breakout room') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(DashboardEventSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(DashboardEventSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(CallPeerSchema).array() }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      flags: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15'))
        .describe('New flags'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'flags?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15')),
      )
        .or('null')
        .describe('In-Call flags'),
      'silent?': type('boolean').describe('Join the call silently'),
      'recordingConsent?': type('boolean').describe(
        'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
      ),
      'silentFor?': type('string[]').describe(
        'Send no call notification for previous participants',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'format?': "'csv'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      sessionId: type('string').describe('Federated session id to update the flags with'),
      flags: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15'))
        .describe('New flags'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      sessionId: type('string').describe('Federated session id to join with'),
      'flags?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15')),
      )
        .or('null')
        .describe('In-Call flags'),
      'silent?': type('boolean').describe('Join the call silently'),
      'recordingConsent?': type('boolean').describe('Agreement to be recorded'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ sessionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v4'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      attendeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v4'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      attendeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      lookIntoFuture: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      'lastKnownMessageId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'lastCommonReadId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'timeout?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
      'setReadMarker?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'includeLastKnown?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'noStatusUpdate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'markNotificationsAsRead?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'threadId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe('the message to send'),
      'actorDisplayName?': type('string').describe('for guests'),
      'referenceId?': type('string').describe(
        'for the message to be able to later identify it again',
      ),
      'replyTo?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Parent id which this message is a reply to'),
      'replyToToken?': type('string').describe('Parent token to which reply is initiated'),
      'silent?': type('boolean').describe(
        'If sent silent the chat message will not create any notifications',
      ),
      'threadTitle?': type('string').describe(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
      'threadId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ScheduledMessageSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe('The message to send'),
      sendAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('When to send the scheduled message'),
      'replyTo?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Parent id which this scheduled message is a reply to'),
      'silent?': type('boolean').describe(
        'If sent silent the scheduled message will not create any notifications when sent',
      ),
      'threadTitle?': type('string').describe(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
      'threadId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Thread id without quoting a specific message (requires `threads` capability)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe('The scheduled message to send'),
      sendAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('When to send the scheduled message'),
      'silent?': type('boolean').describe(
        'If sent silent the scheduled message will not create any notifications',
      ),
      'threadTitle?': type('string').describe(
        'The thread title if scheduled message is creating a thread',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('string').and(/^[0-9]+$/),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) })['~standard'],
    },
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      objectType: 'string',
      'lastKnownMessageId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': ChatMessageSchema }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      objectType: type('string').describe('Type of the object'),
      objectId: type('string').describe('ID of the object'),
      'metaData?': type('string').describe(
        'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
      ),
      'actorDisplayName?': type('string').describe('Guest name'),
      'referenceId?': type('string').describe('Reference ID'),
      'threadId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      fromMessageId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Offset from where on the summary should be generated'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          taskId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'nextOffset?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'threadId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).array() }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ message: type('string').describe('the message to send') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ChatReminderSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      timestamp: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Timestamp of the reminder'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ChatReminderSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler(
  {
    param: {
      '~standard': type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-nextcloud-federation?': 'string',
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ 'error?': 'string' }) }) })[
        '~standard'
      ],
    },
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatReminderUpcomingSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'lastReadMessage?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -2n || ctx.mustBe('at least -2')),
      )
        .or('null')
        .describe('ID if the last read message (Optional only with `chat-read-last` capability)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ '[string]': type(ChatMessageSchema).array() }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'pinUntil?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp when to unpin the message'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      search: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'includeStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ChatMentionSuggestionSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'fileNames?': type('string[]').describe('Desired filenames to probe'),
      'allowUpdate?': type('boolean').describe('Allow recipients to modify shared files'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ folder: 'string', renames: type(type({ '[string]': 'string' })).array() }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      filePath: type('string').describe(
        'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
      ),
      referenceId: type('string').describe('Client-generated reference ID for the message'),
      'talkMetaData?': type('string').describe(
        'JSON-encoded metadata (caption, messageType, silent, …)',
      ),
      'fileName?': type('string').describe(
        'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
      ),
      'allowUpdate?': type('boolean').describe('Allow recipients to modify shared files'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ renames: type(type({ '[string]': 'string' })).array() }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ConversationTagSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ name: type('string').describe('Name of the tag') })['~standard'] },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", tagId: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ name: type('string').describe('New name for the tag') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", tagId: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ orderedIds: type('string[]').describe('Ordered list of tag IDs') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ConversationTagSchema).array() }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", tagId: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      collapsed: type('boolean').describe('Whether the tag should be collapsed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", fileId: type('string').and(/^.+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", shareToken: type('string').and(/^.+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ token: 'string', userId: 'string', userDisplayName: 'string' }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ displayName: type('string').describe('New display name') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ '[string]': LiveTranscriptionLanguageSchema }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler =
  defineHandler({
    param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            originLanguages: type({ '[string]': LiveTranscriptionLanguageSchema }),
            targetLanguages: type({ '[string]': LiveTranscriptionLanguageSchema }),
            defaultTargetLanguageId: 'string',
          }),
        }),
      })['~standard'],
    },
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({ languageId: type('string').describe('the ID of the language to set') })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })[
        '~standard'
      ],
    },
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        targetLanguageId: type('string').describe('the ID of the language to set'),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })[
        '~standard'
      ],
    },
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          canLink: 'boolean',
          account: type(MatrixAccountSchema).or('null'),
          connected: 'boolean',
          homeservers: type(MatrixLinkHomeserverSchema).array(),
        }),
      }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ password: type('string').describe('Matrix password') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixAccountSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      homeserverId: type('string').describe('Id of the homeserver'),
      user: type('string').describe('Matrix localpart or full user id'),
      password: type('string').describe('Matrix password'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixAccountSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ account: MatrixAccountSchema, connected: 'boolean' }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      recoveryKey: type('string').describe('Recovery key as shown by Matrix clients'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          restored: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'since?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          rooms: type(MatrixDirectoryRoomSchema).array(),
          nextBatch: 'string | null',
          total: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).or('null'),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ users: type(MatrixDirectoryUserSchema).array(), limited: 'boolean' }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('Name of the room, ignored for direct chats'),
      'topic?': type('string').describe('Topic of the room'),
      'invites?': type('string[]').describe('Matrix user ids to invite'),
      'direct?': type('boolean').describe('Create a direct chat with the only invited user'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      reference: type('string').describe(
        'Room alias like `#room:example.org`, room id or a matrix.to link',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      enabled: type('boolean').describe('If the bridge should be enabled'),
      'parts?': MatterbridgeConfigFieldsSchema.describe('New parts'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      question: type('string').describe('Question of the poll'),
      options: type('string[]').describe('Options of the poll'),
      resultMode: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('Mode how the results will be shown'),
      maxVotes: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of maximum votes per voter'),
      'draft?': type('boolean').describe(
        'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
      ),
      'threadId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Thread id which this poll should be posted into (also requires `threads` capability)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ ocs: type({ meta: OCSMetaSchema, data: PollDraftSchema }) })).or(
      type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) }),
    )['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pollId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      question: type('string').describe('Question of the poll'),
      options: type('string[]').describe('Options of the poll'),
      resultMode: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('Mode how the results will be shown'),
      maxVotes: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of maximum votes per voter'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PollDraftSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(PollDraftSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pollId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pollId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'optionIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('IDs of the selected options'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pollId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) })).or(
      type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
    )['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pollId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      format: "'ods' | 'csv'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ConversationPresetSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ shareToken: type('string').describe('Token of the file share') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ token: 'string', name: 'string', displayName: 'string' }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  query: { '~standard': type({ 'reaction?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(ReactionSchema).array() }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ reaction: type('string').describe('Emoji to add') })['~standard'] },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(ReactionSchema).array() }) }),
    })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  query: { '~standard': type({ reaction: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(ReactionSchema).array() }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      status: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Type of the recording'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler = defineHandler(
  {
    param: {
      '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })[
        '~standard'
      ],
    },
  },
)

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      taskId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('ID of the failed task'),
      timestamp: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Timestamp of the notification to be dismissed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      fileId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('ID of the file'),
      timestamp: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Timestamp of the notification to be dismissed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  query: {
    '~standard': type({
      'noStatusUpdate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n'),
      'includeStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'modifiedSince?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'includeLastMessage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-talk-external-service-jwt?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'roomType?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Type of the room'),
      'invite?': type('string').describe(
        'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
      ),
      'roomName?': type('string').describe(
        'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      ),
      'source?': type('string').describe(
        "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
      ),
      'objectType?': type('string').describe(
        'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      ),
      'objectId?': type('string').describe(
        'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      ),
      'password?': type('string').describe(
        'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
      ),
      'readOnly?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
        ),
      'listable?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n | 2n')
        .describe(
          'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
        ),
      'messageExpiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
        ),
      'lobbyState?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
        ),
      'lobbyTimer?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe(
          'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
        ),
      'sipEnabled?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n | 2n')
        .describe(
          'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
        ),
      'permissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
        .describe(
          'Default permissions for participants (only available with `conversation-creation-all` capability)',
        ),
      'recordingConsent?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
        ),
      'mentionPermissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe(
          'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
        ),
      'description?': type('string').describe(
        'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
      ),
      'emoji?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
        ),
      'avatarColor?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
        ),
      'participants?': InvitationListSchema.describe(
        'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
      ),
      'owner?': type('string').describe(
        'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
      ),
      'preset?': type('string | null').describe(
        'Identifier of the preset that was used (only available with `conversation-preset` capability)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })).or(
      type({ ocs: type({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
    )['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  query: { '~standard': type({ 'searchTerm?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-talk-external-service-jwt?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      roomName: type('string').describe('New name'),
      'owner?': type('string').describe(
        'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      level: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('New level'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      level: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('New level'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      description: type('string').describe(
        'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'includeStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-talk-external-service-jwt?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      owner: type('string').describe(
        'User ID of an owner of the conversation that will be used as actor',
      ),
      'participants?': InvitationListSchema.describe(
        'List of participants the conversation should have grouped by type',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })).or(
      type({ ocs: type({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
    )['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      newParticipant: type('string').describe('New participant'),
      'source?': type(
        "'users' | 'groups' | 'circles' | 'emails' | 'federated_users' | 'phones' | 'teams'",
      ).describe('Source of the participant'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          'type?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'includeStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }),
      })['~standard'],
    },
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      attendeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'password?': type('string').describe(
        'New password (only available with `conversation-creation-password` capability)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      state: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('New read-only state'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      scope: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n | 2n')
        .describe('Scope where the room is listable'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      mentionPermissions: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('New mention permissions'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ password: type('string').describe('New password') })['~standard'] },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tagIds?': type('string[]').describe('IDs of tags to assign (empty array to unassign all)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'password?': type('string').describe('Password of the room'),
      'force?': type('boolean').describe('Create a new session if necessary'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })[
        '~standard'
      ],
    },
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      state: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('of the room'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      attendeeId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('ID of the attendee'),
      'participantType?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      attendeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'participantType?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v4'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      mode: "'call' | 'default'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissions: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
        .describe('New permissions'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler = defineHandler(
  {
    param: {
      '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('ID of the attendee'),
        method: type("'set' | 'remove' | 'add'").describe(
          "Method of updating permissions ('set', 'remove', 'add')",
        ),
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe('New permissions'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }),
      })['~standard'],
    },
  },
)

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        method: type("'set' | 'remove' | 'add'").describe(
          "Method of updating permissions ('set', 'remove', 'add')",
        ),
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe('New permissions'),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
    },
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      state: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n')
        .describe('New state'),
      'timer?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Timer when the lobby will be removed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      state: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('0n | 1n | 2n')
        .describe('New state'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      recordingConsent: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler =
  defineHandler({
    param: {
      '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'attendeeId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('ID of the attendee'),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })[
        '~standard'
      ],
    },
  })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      seconds: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('New time'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'testRun?': type('boolean').describe(
        'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          invites: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          duplicates: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          'invalid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          'invalidLines?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).array(),
          'type?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6')),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(CapabilitiesSchema).or('unknown') }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      calendarUri: type('string').describe(
        "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
      ),
      start: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp when the meeting starts'),
      'attendeeIds?': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      )
        .or('null')
        .describe(
          'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
        ),
      'end?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Unix timestamp when the meeting ends, falls back to 60 minutes after start'),
      'title?': type('string | null').describe(
        'Title or summary of the event, falling back to the conversation name if none is given',
      ),
      'description?': type('string | null').describe(
        'Description of the event, falling back to the conversation description if none is given',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      muteUntil: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp until notifications are muted'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      key: type(
        "'attachment_folder' | 'read_status_privacy' | 'typing_privacy' | 'play_sounds'",
      ).describe('Key to update'),
      'value?': type(
        type('string').or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      )
        .or('null')
        .describe('New value for the key'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v3'" })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'talk-recording-random?': 'string',
      'talk-recording-checksum?': 'string',
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v3'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(
          type({ type: 'string', data: type(type(SignalingSessionSchema).array()).or('string') }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v3'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ messages: type('string').describe('JSON encoded messages') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ThreadInfoSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ThreadInfoSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) })['~standard'],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      threadId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      threadTitle: type('string').describe('New thread title, must not be empty'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-nextcloud-federation?': 'string',
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        level: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New level'),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) })[
        '~standard'
      ],
    },
  })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      cloudId: 'string',
      'darkTheme?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: { '~standard': type({ cloudId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      cloudId: 'string',
      'darkTheme?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
    })['~standard'],
  },
  query: { '~standard': type({ cloudId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(FederationInviteSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'sessionId?': type('string | null').describe('Federated session id to join with'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ sessionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-federation?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-nextcloud-talk-bot-random?': 'string',
      'x-nextcloud-talk-bot-signature?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe('The message to send'),
      'referenceId?': type('string').describe(
        'For the message to be able to later identify it again',
      ),
      'replyTo?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Parent id which this message is a reply to'),
      'silent?': type('boolean').describe(
        'If sent silent the chat message will not create any notifications',
      ),
      'threadTitle?': type('string').describe(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
      'threadId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-nextcloud-talk-bot-random?': 'string',
      'x-nextcloud-talk-bot-signature?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ reaction: type('string').describe('Reaction to add') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      messageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ reaction: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-talk-bot-random?': 'string',
      'x-nextcloud-talk-bot-signature?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-talk-bot-random?': 'string',
      'x-nextcloud-talk-bot-signature?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ token: type('string').describe('Conversation token') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: BotFeaturesSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(BotWithDetailsSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  query: { '~standard': type({ host: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          expiration_in_days: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler =
  defineHandler({
    param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        url: type('string').describe('Server URL'),
        name: type('string').describe('Display name of the user'),
        email: type('string').describe('Email of the user'),
        language: type('string').describe('Language of the user'),
        country: type('string').describe('Country of the user'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }),
      })['~standard'],
    },
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler =
  defineHandler({
    param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(MatrixHomeserverSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      serverName: type('string').describe('Matrix server name, e.g. example.org'),
      'name?': type('string').describe('Label shown to users'),
      'baseUrl?': type('string').describe('Optional client API base URL override'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string | null').describe('New label'),
      'enabled?': type('boolean | null').describe('Whether users may link accounts on it'),
      'baseUrl?': type('string | null').describe('New client API base URL'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ version: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v1'",
      serverId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ version: 'number' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'sipGroups?': type('string[]').describe('New SIP groups'),
      'dialInInfo?': type('string').describe('New dial info'),
      'sharedSecret?': type('string').describe('New shared secret'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v3'",
      serverId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          version: 'string',
          'warning?': 'string',
          'features?': type('string[]').and(type('unknown[] >= 1')),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'" })['~standard'] },
  header: {
    '~standard': type({
      'talk-recording-random?': 'string',
      'talk-recording-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'talk-recording-random?': 'string',
      'talk-recording-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      owner: type('string').describe('User that will own the recording file.'),
      fileName: type('string').describe(
        'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ token: 'string', password: 'string', fileName: 'string' }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'talk-recording-random?': 'string',
      'talk-recording-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'owner?': type('string | null').describe(
        'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
      ),
      'fileName?': type('string | null').describe(
        'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler = defineHandler({
  param: {
    '~standard': type({
      apiVersion: "'v4'",
      token: type('string').and(/^[a-z0-9]{4,30}$/),
      pin: type('string').and(/^\d{7,32}$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ pin: type('string').describe('PIN the participant used to dial-in') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v4'" })['~standard'] },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      phoneNumber: type('string').describe('Phone number that is called'),
      caller: type('string').describe('Phone number of the person calling in'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      number: type('string').describe('E164 formatted phone number'),
      'options?': type({
        'actorId?': 'string',
        'actorType?': 'string',
        'attendeeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }).describe('Additional details to verify the validity of the request'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler = defineHandler({
  param: {
    '~standard': type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ callId: 'string', 'options?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'talk-sipbridge-random?': 'string',
      'talk-sipbridge-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v3'" })['~standard'] },
  header: {
    '~standard': type({
      'spreed-signaling-random?': 'string',
      'spreed-signaling-checksum?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          type: 'string',
          'error?': type({ code: 'string', message: 'string' }),
          'auth?': type({
            version: 'string',
            'userid?': 'string',
            'user?': type({ '[string]': type({}) }),
          }),
          'room?': type({
            version: 'string',
            'roomid?': 'string',
            'properties?': type({ '[string]': type({}) }),
            'permissions?': 'string[]',
            'session?': type({ '[string]': type({}) }),
          }),
        }),
      }),
    })['~standard'],
  },
})
