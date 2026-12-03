import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActorTypesSchema = type(
  "'users' | 'groups' | 'guests' | 'emails' | 'circles' | 'bridged' | 'bots' | 'federated_users' | 'phones'",
).configure({ ref: 'ActorTypes' })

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
}).configure({ ref: 'Ban' })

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
}).configure({ ref: 'RichObjectParameter' })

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
}).configure({ ref: 'BaseMessage' })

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
}).configure({ ref: 'Bot' })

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
}).configure({ ref: 'BotFeatures' })

export type BotFeatures = typeof BotFeaturesSchema.infer

export const BotWithDetailsSchema = type(BotSchema)
  .and(
    type({
      error_count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of consecutive errors'),
      features: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
        ),
      last_error_date: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('UNIX timestamp of the last error'),
      last_error_message: type('string').describe(
        'The last exception message or error response information when trying to reach the bot',
      ),
      url: type('string').describe('URL endpoint that is triggered by this bot'),
      url_hash: type('string').describe('Hash of the URL prefixed with `bot-` serves as `actorId`'),
    }),
  )
  .configure({ ref: 'BotWithDetails' })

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
}).configure({ ref: 'CallPeer' })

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
}).configure({ ref: 'Capabilities' })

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
}).configure({ ref: 'ChatMentionSuggestion' })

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
}).configure({ ref: 'ChatMessageMetaData' })

export type ChatMessageMetaData = typeof ChatMessageMetaDataSchema.infer

export const ChatMessageSchema = type(BaseMessageSchema)
  .and(
    type({
      'deleted?': type('true').describe('Set to `true` when the message was deleted'),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of replies in the thread if this message is the root of a thread'),
      'metaData?': ChatMessageMetaDataSchema.describe('Additional metadata of the message'),
    }),
  )
  .configure({ ref: 'ChatMessage' })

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
}).configure({ ref: 'DeletedChatMessage' })

export type DeletedChatMessage = typeof DeletedChatMessageSchema.infer

export const ChatMessageWithParentSchema = type(ChatMessageSchema)
  .and(type({ 'parent?': type(ChatMessageSchema).or(DeletedChatMessageSchema) }))
  .configure({ ref: 'ChatMessageWithParent' })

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
}).configure({ ref: 'ChatReminder' })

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
}).configure({ ref: 'ChatReminderUpcoming' })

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
}).configure({ ref: 'ConversationPreset' })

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
}).configure({ ref: 'ConversationTag' })

export type ConversationTag = typeof ConversationTagSchema.infer

export const DashboardEventCalendarSchema = type({
  principalUri: type('string').describe('Principal URI of the calendar owner'),
  calendarName: type('string').describe('Name of the calendar'),
  calendarColor: type('string | null').describe('Color of the calendar'),
}).configure({ ref: 'DashboardEventCalendar' })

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
}).configure({ ref: 'DashboardEventAttachment' })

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
}).configure({ ref: 'DashboardEvent' })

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
}).configure({ ref: 'FederationInvite' })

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
}).configure({ ref: 'InvitationList' })

export type InvitationList = typeof InvitationListSchema.infer

export const LiveTranscriptionLanguageSchema = type({
  name: type('string').describe('Name of the language'),
  metadata: type({
    separator: type('string').describe('Word separator character'),
    rtl: type('boolean').describe('Whether the language is right-to-left'),
  }).describe('Metadata of the language'),
}).configure({ ref: 'LiveTranscriptionLanguage' })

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
}).configure({ ref: 'MatrixAccount' })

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
}).configure({ ref: 'MatrixDirectoryRoom' })

export type MatrixDirectoryRoom = typeof MatrixDirectoryRoomSchema.infer

export const MatrixDirectoryUserSchema = type({
  mxid: type('string').describe('Full Matrix user id, e.g. `@alice:example.org`'),
  displayName: type('string').describe('Empty when the user has no display name'),
}).configure({ ref: 'MatrixDirectoryUser' })

export type MatrixDirectoryUser = typeof MatrixDirectoryUserSchema.infer

export const MatrixHomeserverSchema = type({
  id: type('string').describe('SnowflakeID'),
  name: 'string',
  serverName: 'string',
  baseUrl: 'string',
  enabled: 'boolean',
  specVersions: 'string[]',
}).configure({ ref: 'MatrixHomeserver' })

export type MatrixHomeserver = typeof MatrixHomeserverSchema.infer

export const MatrixIdentityProviderSchema = type({
  id: type('string').describe('Id of the identity provider on the homeserver, e.g. `oidc-github`'),
  name: type('string').describe('Name shown to users'),
}).configure({ ref: 'MatrixIdentityProvider' })

export type MatrixIdentityProvider = typeof MatrixIdentityProviderSchema.infer

export const MatrixLinkHomeserverSchema = type(MatrixHomeserverSchema)
  .and(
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
  .configure({ ref: 'MatrixLinkHomeserver' })

export type MatrixLinkHomeserver = typeof MatrixLinkHomeserverSchema.infer

export const MatrixVerificationSchema = type({
  state: type('string').describe(
    'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
  ),
  emoji: type(type({ emoji: 'string', name: 'string' }))
    .array()
    .describe('Emoji to compare with the other device, once the keys were exchanged'),
  reason: type('string | null').describe('Why the verification was cancelled'),
}).configure({ ref: 'MatrixVerification' })

export type MatrixVerification = typeof MatrixVerificationSchema.infer

export const MatterbridgeConfigFieldsSchema = type(type({ '[string]': type({}) }))
  .array()
  .configure({ ref: 'MatterbridgeConfigFields' })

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
}).configure({ ref: 'Matterbridge' })

export type Matterbridge = typeof MatterbridgeSchema.infer

export const MatterbridgeProcessStateSchema = type({
  log: type('string').describe('Log output of the Matterbridge process'),
  running: type('boolean').describe('Whether the Matterbridge process is running'),
}).configure({ ref: 'MatterbridgeProcessState' })

export type MatterbridgeProcessState = typeof MatterbridgeProcessStateSchema.infer

export const MatterbridgeWithProcessStateSchema = type(MatterbridgeSchema)
  .and(MatterbridgeProcessStateSchema)
  .configure({ ref: 'MatterbridgeWithProcessState' })

export type MatterbridgeWithProcessState = typeof MatterbridgeWithProcessStateSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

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
}).configure({ ref: 'Participant' })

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
}).configure({ ref: 'PollDraft' })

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
}).configure({ ref: 'PollVote' })

export type PollVote = typeof PollVoteSchema.infer

export const PollSchema = type(PollDraftSchema)
  .and(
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
  .configure({ ref: 'Poll' })

export type Poll = typeof PollSchema.infer

export const PublicCapabilitiesSchema = type({ 'spreed?': CapabilitiesSchema }).configure({
  ref: 'PublicCapabilities',
})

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
}).configure({ ref: 'Reaction' })

export type Reaction = typeof ReactionSchema.infer

export const RoomLastMessageSchema = type(ChatMessageSchema)
  .or(BaseMessageSchema)
  .configure({ ref: 'RoomLastMessage' })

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
}).configure({ ref: 'Room' })

export type Room = typeof RoomSchema.infer

export const RoomWithInvalidInvitationsSchema = type(RoomSchema)
  .and(
    type({
      invalidParticipants: InvitationListSchema.describe(
        'List of participants that could not be invited grouped by source type',
      ),
    }),
  )
  .configure({ ref: 'RoomWithInvalidInvitations' })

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
}).configure({ ref: 'ScheduledMessage' })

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
}).configure({ ref: 'SignalingFederationSettings' })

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
}).configure({ ref: 'SignalingSession' })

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
}).configure({ ref: 'SignalingSettings' })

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
}).configure({ ref: 'Thread' })

export type Thread = typeof ThreadSchema.infer

export const ThreadAttendeeSchema = type({
  notificationLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n')
    .describe(
      'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    ),
}).configure({ ref: 'ThreadAttendee' })

export type ThreadAttendee = typeof ThreadAttendeeSchema.infer

export const ThreadInfoSchema = type({
  thread: ThreadSchema.describe('Thread details'),
  attendee: ThreadAttendeeSchema.describe('Attendee details for the current user in this thread'),
  first: type(ChatMessageSchema).or('null').describe('First message in the thread (root message)'),
  last: type(ChatMessageSchema).or('null').describe('Last message in the thread'),
}).configure({ ref: 'ThreadInfo' })

export type ThreadInfo = typeof ThreadInfoSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
