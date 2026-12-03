import { t } from 'elysia'

export const ActorTypesSchema = t.UnionEnum(
  [
    'users',
    'groups',
    'guests',
    'emails',
    'circles',
    'bridged',
    'bots',
    'federated_users',
    'phones',
  ],
  { default: undefined },
)

export const BanSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Identifier of the ban',
  }),
  moderatorActorType: t.String({
    description: 'Actor type of the moderator that banned the participant',
  }),
  moderatorActorId: t.String({
    description: 'Actor id of the moderator that banned the participant',
  }),
  moderatorDisplayName: t.String({
    description: 'Display name of the moderator that banned the participant',
  }),
  bannedActorType: t.String({ description: 'Actor type of the banned participant' }),
  bannedActorId: t.String({ description: 'Actor id of the banned participant' }),
  bannedDisplayName: t.String({ description: 'Display name of the banned participant' }),
  bannedTime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp when the participant was banned',
  }),
  internalNote: t.String({
    description: 'Internal note for the moderator to remember the reason for the ban',
  }),
})

export const RichObjectParameterSchema = t.Object({
  type: t.String({
    description:
      'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  id: t.String({ description: 'Object id' }),
  name: t.String({ description: 'Visible name' }),
  server: t.Optional(t.String({ description: 'Server URL for federated users' })),
  link: t.Optional(t.String({ description: 'URL of the object' })),
  'call-type': t.Optional(
    t.UnionEnum(['one2one', 'group', 'public'], {
      description: 'Type of the call',
      default: undefined,
    }),
  ),
  'icon-url': t.Optional(t.String({ description: 'URL of the icon' })),
  'message-id': t.Optional(t.String({ description: 'ID of a message that this object refers to' })),
  boardname: t.Optional(t.String({ description: 'Name of the Deck board' })),
  stackname: t.Optional(t.String({ description: 'Name of the Deck stack' })),
  size: t.Optional(t.String({ description: 'File size in bytes' })),
  path: t.Optional(
    t.String({
      description:
        'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
    }),
  ),
  mimetype: t.Optional(t.String({ description: 'Mimetype of the file' })),
  'preview-available': t.Optional(
    t.UnionEnum(['yes', 'no'], {
      description: 'Whether a preview is available for the file',
      default: undefined,
    }),
  ),
  'hide-download': t.Optional(
    t.UnionEnum(['yes', 'no'], {
      description: 'Whether the download should be hidden for the file',
      default: undefined,
    }),
  ),
  mtime: t.Optional(t.String({ description: 'Modification time of the file as UNIX timestamp' })),
  latitude: t.Optional(t.String({ description: 'Latitude of a location' })),
  longitude: t.Optional(t.String({ description: 'Longitude of a location' })),
  description: t.Optional(t.String({ description: 'Description of the object' })),
  thumb: t.Optional(t.String({ description: 'URL of a thumbnail' })),
  website: t.Optional(t.String({ description: 'Website URL' })),
  visibility: t.Optional(
    t.UnionEnum(['0', '1'], { description: 'Visibility of the object', default: undefined }),
  ),
  assignable: t.Optional(
    t.UnionEnum(['0', '1'], {
      description: 'Whether the object is assignable',
      default: undefined,
    }),
  ),
  conversation: t.Optional(t.String({ description: 'Conversation token' })),
  etag: t.Optional(t.String({ description: 'ETag of the object for caching' })),
  permissions: t.Optional(t.String({ description: 'Permissions for the file' })),
  width: t.Optional(t.String({ description: 'Width of the object (e.g. image, video)' })),
  height: t.Optional(t.String({ description: 'Height of the object (e.g. image, video)' })),
  blurhash: t.Optional(t.String({ description: 'Blurhash of the image' })),
})

export const BaseMessageSchema = t.Object({
  actorDisplayName: t.String({
    description:
      'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
  }),
  actorId: t.String({ description: 'Actor id of the message author' }),
  actorType: t.String({
    description:
      'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
  }),
  expirationTimestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
  }),
  message: t.String({
    description:
      'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  messageParameters: t.Record(t.String(), RichObjectParameterSchema, {
    description:
      'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  messageType: t.String({
    description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  }),
  systemMessage: t.String({
    description: 'Empty for normal chat message or the type of the system message (untranslated)',
  }),
})

export const BotSchema = t.Object({
  description: t.Union([
    t.String({
      description:
        'A longer description of the bot helping moderators to decide if they want to enable this bot',
    }),
    t.Null(),
  ]),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unique numeric identifier of the bot on this server',
  }),
  name: t.String({
    description: 'Display name of the bot shown as author when it posts a message or reaction',
  }),
  state: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
  }),
})

export const BotFeaturesSchema = t.Object({
  features: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
  }),
})

export const BotWithDetailsSchema = t.Intersect([
  BotSchema,
  t.Object({
    error_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of consecutive errors',
    }),
    features: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
    }),
    last_error_date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'UNIX timestamp of the last error',
    }),
    last_error_message: t.String({
      description:
        'The last exception message or error response information when trying to reach the bot',
    }),
    url: t.String({ description: 'URL endpoint that is triggered by this bot' }),
    url_hash: t.String({ description: 'Hash of the URL prefixed with `bot-` serves as `actorId`' }),
  }),
])

export const CallPeerSchema = t.Object({
  actorId: t.String({
    description: 'The user id, guest random id or email address of the attendee',
  }),
  actorType: t.String({
    description:
      'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  displayName: t.String({ description: 'The display name of the attendee' }),
  lastPing: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Timestamp of the last ping of the user (should be used for sorting)',
  }),
  sessionId: t.String({ description: 'up to 512 character long string' }),
  token: t.String({ description: 'Conversation token' }),
})

export const CapabilitiesSchema = t.Object({
  features: t.Array(t.String(), {
    minItems: 1,
    description: 'List of features available on the server',
  }),
  'features-local': t.Array(t.String(), {
    minItems: 1,
    description: 'List of features only available locally (not for federated conversations)',
  }),
  config: t.Object({
    attachments: t.Object({
      allowed: t.Boolean({ description: 'Whether file sharing is allowed in conversations' }),
      folder: t.Optional(
        t.String({ description: "User's attachment folder (only available for logged in users)" }),
      ),
      'conversation-subfolders': t.Boolean({
        description: 'Whether per-conversation subfolders are used for attachments',
      }),
      'default-allow-edit': t.Boolean({
        description: 'Whether shared files are editable by default',
      }),
      'default-original-quality': t.Boolean({
        description: 'Whether images are uploaded in original quality by default',
      }),
    }),
    call: t.Object({
      enabled: t.Boolean({ description: 'Whether calls are enabled' }),
      'breakout-rooms': t.Boolean({ description: 'Whether breakout rooms are enabled' }),
      recording: t.Boolean({ description: 'Whether call recording is enabled' }),
      'recording-consent': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
      }),
      'supported-reactions': t.Array(t.String(), {
        description: 'List of supported reaction emojis during calls',
      }),
      'predefined-backgrounds': t.Array(t.String(), {
        description:
          'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
      }),
      'predefined-backgrounds-v2': t.Array(t.String(), {
        description:
          'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
      }),
      'can-upload-background': t.Boolean({
        description: 'Whether the user can upload custom virtual backgrounds',
      }),
      'sip-enabled': t.Boolean({ description: 'Whether SIP is enabled on the server' }),
      'sip-dialout-enabled': t.Boolean({
        description: 'Whether SIP dial-out is enabled on the server',
      }),
      'default-phone-region': t.String({ description: 'Default phone region of the server' }),
      'can-enable-sip': t.Boolean({
        description: 'Whether the user can enable SIP for conversations',
      }),
      'start-without-media': t.Boolean({
        description: 'Whether calls start without media by default',
      }),
      'max-duration': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum duration of a call in seconds, `0` means unlimited',
      }),
      'blur-virtual-background': t.Boolean({
        description: 'Whether the blur virtual background is available',
      }),
      'end-to-end-encryption': t.Boolean({
        description: 'Whether end-to-end encryption is available',
      }),
      'live-transcription': t.Boolean({ description: 'Whether live transcription is available' }),
      'live-translation': t.Boolean({ description: 'Whether live translation is available' }),
      'live-transcription-target-language-id': t.String({
        description: 'The default target language for live transcription',
      }),
      'play-sounds': t.Boolean({ description: 'Whether to play sounds for call events' }),
      'grid-limit': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of participants shown in the grid view',
      }),
      'grid-limit-enforced': t.Boolean({
        description: 'Whether the grid limit is enforced by the server',
      }),
      'external-call-service': t.Optional(
        t.String({ description: 'URL of an external call service if one is used' }),
      ),
    }),
    chat: t.Object({
      'max-length': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum length of a chat message',
      }),
      'read-privacy': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
      }),
      'has-translation-providers': t.Boolean({
        description: 'Whether translation providers are available',
      }),
      'has-translation-task-providers': t.Boolean({
        description: 'Whether translation task providers are available',
      }),
      'typing-privacy': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
      }),
      'summary-threshold': t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Minimum number of chat messages before a summary can be generated',
      }),
      style: t.UnionEnum(['split', 'unified'], {
        description:
          'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
        default: undefined,
      }),
      'matterbridge-enabled': t.Boolean({ description: 'Whether Matterbridge is enabled' }),
      'mobile-preload-chat': t.Boolean({
        description: 'Whether mobile clients should preload the chat messages of conversations',
      }),
    }),
    conversations: t.Object({
      'can-create': t.Boolean({ description: 'Whether the user can create conversations' }),
      'force-passwords': t.Boolean({
        description: 'Whether passwords are enforced for public conversations',
      }),
      'list-style': t.UnionEnum(['two-lines', 'compact'], {
        description:
          'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
        default: undefined,
      }),
      'description-length': t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum length of a conversation description',
      }),
      'retention-event': t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Retention period for event conversations in seconds, `0` means no retention',
      }),
      'retention-phone': t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Retention period for phone conversations in seconds, `0` means no retention',
      }),
      'retention-instant-meetings': t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Retention period for instant meetings in seconds, `0` means no retention',
      }),
      'retention-classified': t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Retention period for classified conversations after a call in seconds, `0` means no retention',
      }),
      'sort-order': t.UnionEnum(['activity', 'alphabetical'], {
        description:
          'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
        default: undefined,
      }),
      'group-mode': t.UnionEnum(['none', 'group-first', 'private-first'], {
        description:
          'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
        default: undefined,
      }),
      unarchive: t.UnionEnum(['never', 'mention', 'always'], {
        description:
          'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
        default: undefined,
      }),
      'tags-show-unread': t.UnionEnum(['never', 'mention', 'always'], {
        description:
          'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
        default: undefined,
      }),
    }),
    federation: t.Object({
      enabled: t.Boolean({ description: 'Whether federation is enabled' }),
      'incoming-enabled': t.Boolean({ description: 'Whether incoming federation is enabled' }),
      'outgoing-enabled': t.Boolean({ description: 'Whether outgoing federation is enabled' }),
      'only-trusted-servers': t.Boolean({
        description: 'Whether only trusted servers are allowed for federation',
      }),
    }),
    matrix: t.Object({
      enabled: t.Boolean({ description: 'Whether Matrix accounts can be linked' }),
    }),
    previews: t.Object({
      'max-gif-size': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum GIF file size in bytes for previews',
      }),
    }),
    signaling: t.Object({
      'session-ping-limit': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of sessions that can be pinged in a single request',
      }),
      mode: t.UnionEnum(['internal', 'external'], {
        description:
          'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
        default: undefined,
      }),
      'hello-v2-token-key': t.Optional(
        t.String({ description: 'Public key for hello v2 authentication' }),
      ),
    }),
    experiments: t.Object({
      enabled: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Bit-flag of enabled experiments',
      }),
    }),
    'feature-hints': t.Object({
      current: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
      hidden: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    }),
    permissions: t.Object({
      'max-default': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
      'max-custom': t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
      default: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      }),
    }),
  }),
  'config-local': t.Record(t.String(), t.Array(t.String()), {
    description:
      'Map of config keys that are only available locally (not for federated conversations)',
  }),
  version: t.String({ description: 'Version of the Talk app' }),
})

export const ChatMentionSuggestionSchema = t.Object({
  id: t.String({ description: 'The actor id of the suggestion' }),
  label: t.String({ description: 'The display name of the suggestion' }),
  source: t.String({
    description: 'The source of the suggestion (e.g. `users`, `groups`, `calls`)',
  }),
  mentionId: t.String({ description: 'The mention id to use for the mention' }),
  details: t.Optional(
    t.String({ description: 'Additional details of the suggestion (e.g. group description)' }),
  ),
  status: t.Optional(t.String({ description: 'User status of the suggestion' })),
  statusClearAt: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'UNIX timestamp when the user status will be cleared',
      }),
      t.Null(),
    ]),
  ),
  statusIcon: t.Optional(t.Union([t.String({ description: 'User status icon' }), t.Null()])),
  statusMessage: t.Optional(t.Union([t.String({ description: 'User status message' }), t.Null()])),
})

export const ChatMessageMetaDataSchema = t.Object({
  pinnedActorType: t.Optional(
    t.String({
      description:
        'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedActorId: t.Optional(
    t.String({
      description:
        'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedActorDisplayName: t.Optional(
    t.String({
      description:
        'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
    }),
  ),
  pinnedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp when the message was pinned - Required capability: `pinned-messages`',
    }),
  ),
  pinnedUntil: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
    }),
  ),
  threadId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
    }),
  ),
  threadTitle: t.Optional(
    t.String({
      description:
        'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
    }),
  ),
  actorRole: t.Optional(
    t.UnionEnum(['owner', 'moderator'], {
      description:
        'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
      default: undefined,
    }),
  ),
  replyToMessageId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
    }),
  ),
  replyToConversationToken: t.Optional(
    t.String({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
    }),
  ),
  replyToConversationName: t.Optional(
    t.String({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
    }),
  ),
  replyToActorDisplayName: t.Optional(
    t.String({
      description:
        "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
    }),
  ),
})

export const ChatMessageSchema = t.Intersect([
  BaseMessageSchema,
  t.Object({
    deleted: t.Optional(
      t.Literal(true, { description: 'Set to `true` when the message was deleted' }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID of the comment' }),
    isReplyable: t.Boolean({
      description:
        'True if the user can post a reply to this message (only available with `chat-replies` capability)',
    }),
    markdown: t.Boolean({
      description: 'Whether the message should be rendered as markdown or shown as plain text',
    }),
    reactions: t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'An array map with relation between reaction emoji and total count of reactions with this emoji',
    }),
    reactionsSelf: t.Optional(
      t.Array(t.String(), {
        description: 'When the user reacted this is the list of emojis the user reacted with',
      }),
    ),
    referenceId: t.String({
      description:
        'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp in seconds and UTC time zone',
    }),
    token: t.String({ description: 'Conversation token' }),
    lastEditActorDisplayName: t.Optional(
      t.String({
        description:
          'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditActorId: t.Optional(
      t.String({
        description:
          'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditActorType: t.Optional(
      t.String({
        description:
          'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    lastEditTimestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
      }),
    ),
    silent: t.Optional(
      t.Boolean({
        description:
          'Whether the message was sent silently (only available with `silent-send-state` capability)',
      }),
    ),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Thread ID if this message is part of a thread',
      }),
    ),
    isThread: t.Optional(
      t.Boolean({ description: 'Whether this message is the root of a thread' }),
    ),
    threadTitle: t.Optional(
      t.String({ description: 'Title of the thread if this message is the root of a thread' }),
    ),
    threadReplies: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of replies in the thread if this message is the root of a thread',
      }),
    ),
    metaData: t.Optional(ChatMessageMetaDataSchema),
  }),
])

export const DeletedChatMessageSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'ID of the parent comment',
  }),
  deleted: t.Literal(true, { description: '`true` when the parent is deleted' }),
})

export const ChatMessageWithParentSchema = t.Intersect([
  ChatMessageSchema,
  t.Object({ parent: t.Optional(t.Union([ChatMessageSchema, DeletedChatMessageSchema])) }),
])

export const ChatProxyMessageSchema = BaseMessageSchema

export const ChatReminderSchema = t.Object({
  messageId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'ID of the message the reminder is for',
  }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp when the reminder should trigger',
  }),
  token: t.String({ description: 'Conversation token' }),
  userId: t.String({ description: 'User id of the user that set the reminder' }),
})

export const ChatReminderUpcomingSchema = t.Object({
  actorDisplayName: t.String({ description: 'Display name of the message author' }),
  actorId: t.String({ description: 'Actor id of the message author' }),
  actorType: t.String({ description: 'Actor type of the message author' }),
  message: t.String({ description: 'Message string with placeholders' }),
  messageId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'ID of the message the reminder is for',
  }),
  messageParameters: t.Record(t.String(), RichObjectParameterSchema, {
    description:
      'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
  }),
  reminderTimestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp when the reminder should trigger',
  }),
  roomToken: t.String({ description: 'Conversation token' }),
})

export const ConversationPresetSchema = t.Object({
  identifier: t.String({
    description:
      'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
  }),
  name: t.String({ description: "Translated name of the preset in user's language" }),
  description: t.String({ description: "Translated description of the preset in user's language" }),
  parameters: t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
    description: 'List of parameters that should be set',
  }),
})

export const ConversationTagSchema = t.Object({
  id: t.String({ description: 'SnowflakeID' }),
  name: t.String({ description: 'Display name' }),
  sortOrder: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Sort order from 0 (top) to higher (bottom)',
  }),
  collapsed: t.Boolean({ description: 'Whether the tag list should be open or collapsed' }),
  type: t.UnionEnum(['custom', 'favorites', 'other'], {
    description: 'favorites and other are special tags and have a fixed sorting position',
    default: undefined,
  }),
})

export const DashboardEventCalendarSchema = t.Object({
  principalUri: t.String({ description: 'Principal URI of the calendar owner' }),
  calendarName: t.String({ description: 'Name of the calendar' }),
  calendarColor: t.Union([t.String({ description: 'Color of the calendar' }), t.Null()]),
})

export const DashboardEventAttachmentSchema = t.Object({
  calendars: t.Array(t.String(), {
    minItems: 1,
    description: 'List of calendar principal URIs this attachment belongs to',
  }),
  fmttype: t.String({ description: 'MIME type of the attachment' }),
  filename: t.String({ description: 'File name of the attachment' }),
  fileid: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'File id of the attachment',
  }),
  preview: t.Boolean({ description: 'Whether a preview is available for the attachment' }),
  previewLink: t.Union([
    t.String({ description: 'Link to the preview of the attachment' }),
    t.Null(),
  ]),
})

export const DashboardEventSchema = t.Object({
  calendars: t.Array(DashboardEventCalendarSchema, {
    minItems: 1,
    description: 'List of calendars this event belongs to',
  }),
  eventName: t.String({ description: 'Name of the event' }),
  eventDescription: t.Union([t.String({ description: 'Description of the event' }), t.Null()]),
  eventAttachments: t.Record(t.String(), DashboardEventAttachmentSchema, {
    description: 'Attachments of the event',
  }),
  eventLink: t.String({ description: 'Link to the event' }),
  start: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp of the event start',
  }),
  end: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp of the event end',
  }),
  roomToken: t.String({ description: 'Conversation token' }),
  roomAvatarVersion: t.String({ description: 'Version of conversation avatar for caching' }),
  roomName: t.String({ description: 'Name of the conversation' }),
  roomDisplayName: t.String({ description: 'Display name of the conversation' }),
  roomType: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
  }),
  roomActiveSince: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'UNIX timestamp since when a call is active, or null if no call',
    }),
    t.Null(),
  ]),
  invited: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of invited attendees',
    }),
    t.Null(),
  ]),
  accepted: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of accepted attendees',
    }),
    t.Null(),
  ]),
  tentative: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of tentative attendees',
    }),
    t.Null(),
  ]),
  declined: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of declined attendees',
    }),
    t.Null(),
  ]),
})

export const FederationInviteSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Identifier of the invitation',
  }),
  state: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'State of the invitation',
  }),
  localCloudId: t.String({ description: 'Cloud ID of the local user' }),
  localToken: t.String({ description: 'Token of the local conversation' }),
  remoteAttendeeId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Attendee ID on the remote server',
  }),
  remoteServerUrl: t.String({ description: 'URL of the remote server' }),
  remoteToken: t.String({ description: 'Token on the remote server' }),
  roomName: t.String({ description: 'Name of the conversation on the remote server' }),
  userId: t.String({ description: 'User id of the invited user' }),
  inviterCloudId: t.String({ description: 'Cloud ID of the inviter' }),
  inviterDisplayName: t.String({ description: 'Display name of the inviter' }),
})

export const InvitationListSchema = t.Object({
  users: t.Optional(
    t.Array(t.String(), { description: 'List of user ids that could not be invited' }),
  ),
  federated_users: t.Optional(
    t.Array(t.String(), { description: 'List of federated user ids that could not be invited' }),
  ),
  groups: t.Optional(
    t.Array(t.String(), { description: 'List of group ids that could not be invited' }),
  ),
  emails: t.Optional(
    t.Array(t.String(), { description: 'List of email addresses that could not be invited' }),
  ),
  phones: t.Optional(
    t.Array(t.String(), { description: 'List of phone numbers that could not be invited' }),
  ),
  teams: t.Optional(
    t.Array(t.String(), { description: 'List of team ids that could not be invited' }),
  ),
})

export const LiveTranscriptionLanguageSchema = t.Object({
  name: t.String({ description: 'Name of the language' }),
  metadata: t.Object(
    {
      separator: t.String({ description: 'Word separator character' }),
      rtl: t.Boolean({ description: 'Whether the language is right-to-left' }),
    },
    { description: 'Metadata of the language' },
  ),
})

export const MatrixAccountSchema = t.Object({
  id: t.String({ description: 'SnowflakeID' }),
  homeserverId: t.String({ description: 'SnowflakeID of the homeserver' }),
  mxid: t.String({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  deviceId: t.String({ description: 'Matrix device id of Talk' }),
  status: t.UnionEnum([0, 1], {
    description:
      '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
    default: undefined,
  }),
  lastError: t.Union([
    t.String({
      description:
        'Error reported by the homeserver when it rejected the access token or the last sync failed',
    }),
    t.Null(),
  ]),
  lastSync: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix timestamp of the last sync, `0` if it never synced',
  }),
  verified: t.Union([
    t.Boolean({
      description:
        'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
    }),
    t.Null(),
  ]),
})

export const MatrixDirectoryRoomSchema = t.Object({
  roomId: t.String({ description: 'Matrix room id, e.g. `!abc:example.org`' }),
  alias: t.String({
    description: 'Canonical alias, e.g. `#room:example.org`, empty when the room has none',
  }),
  name: t.String({ description: 'Empty when the room has no name' }),
  topic: t.String(),
  members: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of joined members',
  }),
  joinRule: t.String({
    description:
      'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
  }),
  token: t.Union([
    t.String({
      description:
        'Token of the conversation when the room is already mirrored for the user, null otherwise',
    }),
    t.Null(),
  ]),
})

export const MatrixDirectoryUserSchema = t.Object({
  mxid: t.String({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
  displayName: t.String({ description: 'Empty when the user has no display name' }),
})

export const MatrixHomeserverSchema = t.Object({
  id: t.String({ description: 'SnowflakeID' }),
  name: t.String(),
  serverName: t.String(),
  baseUrl: t.String(),
  enabled: t.Boolean(),
  specVersions: t.Array(t.String()),
})

export const MatrixIdentityProviderSchema = t.Object({
  id: t.String({
    description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`',
  }),
  name: t.String({ description: 'Name shown to users' }),
})

export const MatrixLinkHomeserverSchema = t.Intersect([
  MatrixHomeserverSchema,
  t.Object({
    passwordLogin: t.Boolean({ description: 'Whether the homeserver offers a password login' }),
    ssoLogin: t.Boolean({ description: 'Whether the homeserver offers single sign-on' }),
    ssoProviders: t.Array(MatrixIdentityProviderSchema, {
      description:
        'Identity providers of the single sign-on, empty when the homeserver does not list them',
    }),
  }),
])

export const MatrixVerificationSchema = t.Object({
  state: t.String({
    description:
      'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
  }),
  emoji: t.Array(t.Object({ emoji: t.String(), name: t.String() }), {
    description: 'Emoji to compare with the other device, once the keys were exchanged',
  }),
  reason: t.Union([t.String({ description: 'Why the verification was cancelled' }), t.Null()]),
})

export const MatterbridgeConfigFieldsSchema = t.Array(t.Record(t.String(), t.Object({})))

export const MatterbridgeSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the bridge is enabled' }),
  parts: MatterbridgeConfigFieldsSchema,
  pid: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Process ID of the Matterbridge process',
  }),
})

export const MatterbridgeProcessStateSchema = t.Object({
  log: t.String({ description: 'Log output of the Matterbridge process' }),
  running: t.Boolean({ description: 'Whether the Matterbridge process is running' }),
})

export const MatterbridgeWithProcessStateSchema = t.Intersect([
  MatterbridgeSchema,
  MatterbridgeProcessStateSchema,
])

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const ParticipantSchema = t.Object({
  actorId: t.String({ description: 'The unique identifier for the given actor type' }),
  invitedActorId: t.Optional(t.String({ description: 'The cloud id of the invited user' })),
  actorType: t.String({
    description:
      'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  attendeeId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unique attendee id',
  }),
  attendeePermissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  attendeePin: t.String({
    description:
      'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
  }),
  displayName: t.String({ description: 'Can be empty for guests' }),
  inCall: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
  }),
  lastPing: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Timestamp of the last ping of the user (should be used for sorting)',
  }),
  participantType: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
  }),
  permissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  roomToken: t.String({ description: 'Only available with `breakout-rooms-v1` capability' }),
  sessionIds: t.Array(t.String(), {
    description:
      'Array of session ids, each are up to 512 character long strings, or empty if no session',
  }),
  actorAvatarVersion: t.Optional(
    t.String({
      description:
        "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
    }),
  ),
  statusClearAt: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      }),
      t.Null(),
    ]),
  ),
  statusIcon: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      }),
      t.Null(),
    ]),
  ),
  statusMessage: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      }),
      t.Null(),
    ]),
  ),
  phoneNumber: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
      }),
      t.Null(),
    ]),
  ),
  callId: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
      }),
      t.Null(),
    ]),
  ),
})

export const PollDraftSchema = t.Object({
  actorDisplayName: t.String({ description: 'Display name of the poll author' }),
  actorId: t.String({ minLength: 1, description: 'Actor ID identifying the poll author' }),
  actorType: ActorTypesSchema,
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    description: 'ID of the poll',
  }),
  maxVotes: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Maximum amount of options a user can vote for, `0` means unlimited',
  }),
  options: t.Array(t.String(), { description: 'The options participants can vote for' }),
  question: t.String({ minLength: 1, description: 'The question of the poll' }),
  resultMode: t.UnionEnum([0, 1], {
    description:
      'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
    default: undefined,
  }),
  status: t.UnionEnum([0, 1, 2], {
    description:
      'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
    default: undefined,
  }),
})

export const PollVoteSchema = t.Object({
  actorDisplayName: t.String({ description: 'The display name of the participant that voted' }),
  actorId: t.String({ description: 'The actor id of the participant that voted' }),
  actorType: t.String({
    description:
      'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  optionId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The option that was voted for',
  }),
})

export const PollSchema = t.Intersect([
  PollDraftSchema,
  t.Object({
    details: t.Optional(
      t.Array(PollVoteSchema, {
        description:
          'Detailed list who voted for which option (only available for public closed polls)',
      }),
    ),
    numVoters: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
      }),
    ),
    votedSelf: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'Array of option ids the participant voted for',
      }),
    ),
    votes: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
      }),
    ),
  }),
])

export const PublicCapabilitiesSchema = t.Object({ spreed: t.Optional(CapabilitiesSchema) })

export const ReactionSchema = t.Object({
  actorDisplayName: t.String({ description: 'Display name of the reaction author' }),
  actorId: t.String({ description: 'Actor id of the reacting participant' }),
  actorType: t.String({ description: '`guests` or `users`' }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Timestamp in seconds and UTC time zone',
  }),
})

export const RoomLastMessageSchema = t.Union([ChatMessageSchema, BaseMessageSchema])

export const RoomSchema = t.Object({
  actorId: t.String({ description: 'The unique identifier for the given actor type' }),
  invitedActorId: t.Optional(t.String({ description: 'The cloud id of the invited user' })),
  actorType: t.String({
    description:
      'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  attendeeId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unique attendee id',
  }),
  attendeePermissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  attendeePin: t.Union([
    t.String({
      description:
        'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
    }),
    t.Null(),
  ]),
  avatarVersion: t.String({
    description:
      'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
  }),
  breakoutRoomMode: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
  }),
  breakoutRoomStatus: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
  }),
  callFlag: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
  }),
  callPermissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  callRecording: t.UnionEnum([0, 1, 2, 3, 4, 5], {
    description:
      'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
    default: undefined,
  }),
  callStartTime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Timestamp when the call was started (only available with `recording-v1` capability)',
  }),
  canDeleteConversation: t.Boolean({
    description:
      'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
  }),
  canEnableSIP: t.Boolean({
    description:
      'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
  }),
  canLeaveConversation: t.Boolean({
    description:
      'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
  }),
  canStartCall: t.Boolean({
    description:
      'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
  }),
  defaultPermissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  description: t.String({
    description:
      'Description of the conversation (can also be empty) (only available with `room-description` capability)',
  }),
  displayName: t.String({
    description: '`name` if non-empty, otherwise it falls back to a list of participants',
  }),
  hasCall: t.Boolean({ description: 'Flag if the conversation has an active call' }),
  hasPassword: t.Boolean({ description: 'Flag if the conversation has a password' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Identifier of the conversation',
  }),
  isCustomAvatar: t.Boolean({
    description:
      'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
  }),
  isFavorite: t.Boolean({ description: 'Flag if the conversation is favorited by the user' }),
  lastActivity: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Timestamp of the last activity in the conversation, in seconds and UTC time zone',
  }),
  lastCommonReadMessage: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
  }),
  lastMessage: t.Optional(RoomLastMessageSchema),
  lastPing: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: "Timestamp of the user's session making the request",
  }),
  lastReadMessage: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'ID of the last read message in a room (only available with `chat-read-marker` capability)',
  }),
  listable: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
  }),
  liveTranscriptionLanguageId: t.String({
    description: 'ID of the language to use for live transcriptions in the room,',
  }),
  lobbyState: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
  }),
  lobbyTimer: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
  }),
  mentionPermissions: t.UnionEnum([0, 1], {
    description:
      'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
    default: undefined,
  }),
  messageExpiration: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
  }),
  name: t.String({ description: 'Name of the conversation (can also be empty)' }),
  notificationCalls: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
  }),
  notificationLevel: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
  }),
  objectId: t.String({
    description:
      'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
  }),
  objectType: t.String({
    description:
      'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
  }),
  participantFlags: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
  }),
  participantType: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
  }),
  permissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  readOnly: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
  }),
  recordingConsent: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
  }),
  remoteServer: t.Optional(t.String()),
  remoteToken: t.Optional(t.String()),
  sessionId: t.String({
    description:
      "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
  }),
  sipEnabled: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
  }),
  status: t.Optional(
    t.String({
      description:
        'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
    }),
  ),
  statusClearAt: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      }),
      t.Null(),
    ]),
  ),
  statusIcon: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      }),
      t.Null(),
    ]),
  ),
  statusMessage: t.Optional(
    t.Union([
      t.String({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
      }),
      t.Null(),
    ]),
  ),
  token: t.String({
    description: 'Token identifier of the conversation which is used for further interaction',
  }),
  type: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
  }),
  unreadMention: t.Boolean({
    description: 'Flag if the user was mentioned since their last visit',
  }),
  unreadMentionDirect: t.Boolean({
    description:
      'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
  }),
  unreadMessages: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
  }),
  isArchived: t.Boolean({
    description:
      'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
  }),
  isImportant: t.Boolean({ description: 'Required capability: `important-conversations`' }),
  isSensitive: t.Boolean({ description: 'Required capability: `sensitive-conversations`' }),
  tagIds: t.Array(t.String(), {
    description:
      'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
  }),
  lastPinnedId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Required capability: `pinned-messages`',
  }),
  hiddenPinnedId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Required capability: `pinned-messages`',
  }),
  hasScheduledMessages: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Required capability: `scheduled-messages` (local)',
  }),
  attributes: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
  }),
  muteUntil: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
  }),
})

export const RoomWithInvalidInvitationsSchema = t.Intersect([
  RoomSchema,
  t.Object({ invalidParticipants: InvitationListSchema }),
])

export const ScheduledMessageSchema = t.Object({
  id: t.String({ description: 'SnowflakeID' }),
  actorId: t.String({ description: 'Actor id of the message author' }),
  actorType: t.String({ description: 'Actor type of the message author' }),
  threadId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Thread ID if the scheduled message is for a thread',
  }),
  threadTitle: t.Optional(
    t.String({ description: 'Title of the thread if the scheduled message is for a thread' }),
  ),
  parent: t.Optional(ChatMessageSchema),
  message: t.String({ description: 'Message string with placeholders' }),
  messageType: t.String({
    description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
  }),
  createdAt: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp when the scheduled message was created',
  }),
  sendAt: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'UNIX timestamp when the message should be sent',
  }),
  silent: t.Boolean({
    description: 'Whether the message should be sent silently without creating chat notifications',
  }),
  originalSendAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Set only if sending failed to persist the original timestamp and expose it',
    }),
  ),
})

export const SignalingFederationSettingsSchema = t.Object({
  server: t.String({ description: 'URL of the signaling server for federation' }),
  nextcloudServer: t.String({ description: 'URL of the Nextcloud server for federation' }),
  joinAuthParams: t.Optional(
    t.Object(
      { token: t.String() },
      { description: 'Authentication parameters for the federation join request' },
    ),
  ),
  helloAuthParams: t.Object(
    { token: t.String() },
    { description: 'Authentication parameters for the hello request' },
  ),
  roomId: t.String({ description: 'Room id on the federated server' }),
})

export const SignalingSessionSchema = t.Object({
  actorId: t.String({ description: 'The unique identifier for the given actor type' }),
  actorType: t.String({
    description:
      'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
  }),
  inCall: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
  }),
  lastPing: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Timestamp of the last ping of the user',
  }),
  participantPermissions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
  }),
  roomId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Identifier of the conversation',
  }),
  sessionId: t.String({ description: 'up to 512 character long string' }),
  userId: t.String({ description: 'User id of the participant (empty for guests)' }),
})

export const SignalingSettingsSchema = t.Object({
  federation: t.Union([SignalingFederationSettingsSchema, t.Null()]),
  helloAuthParams: t.Optional(
    t.Object(
      {
        '1.0': t.Object({ userid: t.Union([t.String(), t.Null()]), ticket: t.String() }),
        '2.0': t.Object({ token: t.String() }),
      },
      { description: 'Authentication parameters for the hello request' },
    ),
  ),
  hideWarning: t.Boolean({
    description: 'Whether the warning about the signaling server should be hidden',
  }),
  server: t.String({ description: 'URL of the signaling server' }),
  signalingMode: t.String({
    description:
      'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
  }),
  sipDialinInfo: t.String({ description: 'SIP dial-in information' }),
  stunservers: t.Array(t.Object({ urls: t.Array(t.String()) }), { description: 'STUN servers' }),
  ticket: t.Optional(t.String({ description: 'Authentication ticket for the signaling server' })),
  turnservers: t.Array(
    t.Object({ urls: t.Array(t.String()), username: t.String(), credential: t.String() }),
    { description: 'TURN servers' },
  ),
  userId: t.Union([t.String({ description: 'User id of the current user' }), t.Null()]),
})

export const ThreadSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Identifier of the thread',
  }),
  roomToken: t.String({ description: 'Conversation token' }),
  title: t.String({ description: 'Title of the thread' }),
  lastMessageId: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'ID of the last message in the thread',
  }),
  lastActivity: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'UNIX timestamp of the last activity in the thread',
  }),
  numReplies: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of replies in the thread',
  }),
})

export const ThreadAttendeeSchema = t.Object({
  notificationLevel: t.UnionEnum([0, 1, 2, 3], {
    description:
      'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    default: undefined,
  }),
})

export const ThreadInfoSchema = t.Object({
  thread: ThreadSchema,
  attendee: ThreadAttendeeSchema,
  first: t.Union([ChatMessageSchema, t.Null()]),
  last: t.Union([ChatMessageSchema, t.Null()]),
})
