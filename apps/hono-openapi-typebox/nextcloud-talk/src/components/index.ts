import { Type, type Static } from 'typebox'

export const ActorTypesSchema = Type.Union(
  [
    Type.Literal('users'),
    Type.Literal('groups'),
    Type.Literal('guests'),
    Type.Literal('emails'),
    Type.Literal('circles'),
    Type.Literal('bridged'),
    Type.Literal('bots'),
    Type.Literal('federated_users'),
    Type.Literal('phones'),
  ],
  { ref: 'ActorTypes' },
)

export type ActorTypes = Static<typeof ActorTypesSchema>

export const BanSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Identifier of the ban' }),
    moderatorActorType: Type.String({
      description: 'Actor type of the moderator that banned the participant',
    }),
    moderatorActorId: Type.String({
      description: 'Actor id of the moderator that banned the participant',
    }),
    moderatorDisplayName: Type.String({
      description: 'Display name of the moderator that banned the participant',
    }),
    bannedActorType: Type.String({ description: 'Actor type of the banned participant' }),
    bannedActorId: Type.String({ description: 'Actor id of the banned participant' }),
    bannedDisplayName: Type.String({ description: 'Display name of the banned participant' }),
    bannedTime: Type.Integer({ description: 'UNIX timestamp when the participant was banned' }),
    internalNote: Type.String({
      description: 'Internal note for the moderator to remember the reason for the ban',
    }),
  },
  { ref: 'Ban' },
)

export type Ban = Static<typeof BanSchema>

export const RichObjectParameterSchema = Type.Object(
  {
    type: Type.String({
      description:
        'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
    }),
    id: Type.String({ description: 'Object id' }),
    name: Type.String({ description: 'Visible name' }),
    server: Type.Optional(Type.String({ description: 'Server URL for federated users' })),
    link: Type.Optional(Type.String({ description: 'URL of the object' })),
    'call-type': Type.Optional(
      Type.Union([Type.Literal('one2one'), Type.Literal('group'), Type.Literal('public')], {
        description: 'Type of the call',
      }),
    ),
    'icon-url': Type.Optional(Type.String({ description: 'URL of the icon' })),
    'message-id': Type.Optional(
      Type.String({ description: 'ID of a message that this object refers to' }),
    ),
    boardname: Type.Optional(Type.String({ description: 'Name of the Deck board' })),
    stackname: Type.Optional(Type.String({ description: 'Name of the Deck stack' })),
    size: Type.Optional(Type.String({ description: 'File size in bytes' })),
    path: Type.Optional(
      Type.String({
        description:
          'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
      }),
    ),
    mimetype: Type.Optional(Type.String({ description: 'Mimetype of the file' })),
    'preview-available': Type.Optional(
      Type.Union([Type.Literal('yes'), Type.Literal('no')], {
        description: 'Whether a preview is available for the file',
      }),
    ),
    'hide-download': Type.Optional(
      Type.Union([Type.Literal('yes'), Type.Literal('no')], {
        description: 'Whether the download should be hidden for the file',
      }),
    ),
    mtime: Type.Optional(
      Type.String({ description: 'Modification time of the file as UNIX timestamp' }),
    ),
    latitude: Type.Optional(Type.String({ description: 'Latitude of a location' })),
    longitude: Type.Optional(Type.String({ description: 'Longitude of a location' })),
    description: Type.Optional(Type.String({ description: 'Description of the object' })),
    thumb: Type.Optional(Type.String({ description: 'URL of a thumbnail' })),
    website: Type.Optional(Type.String({ description: 'Website URL' })),
    visibility: Type.Optional(
      Type.Union([Type.Literal('0'), Type.Literal('1')], {
        description: 'Visibility of the object',
      }),
    ),
    assignable: Type.Optional(
      Type.Union([Type.Literal('0'), Type.Literal('1')], {
        description: 'Whether the object is assignable',
      }),
    ),
    conversation: Type.Optional(Type.String({ description: 'Conversation token' })),
    etag: Type.Optional(Type.String({ description: 'ETag of the object for caching' })),
    permissions: Type.Optional(Type.String({ description: 'Permissions for the file' })),
    width: Type.Optional(Type.String({ description: 'Width of the object (e.g. image, video)' })),
    height: Type.Optional(Type.String({ description: 'Height of the object (e.g. image, video)' })),
    blurhash: Type.Optional(Type.String({ description: 'Blurhash of the image' })),
  },
  { ref: 'RichObjectParameter' },
)

export type RichObjectParameter = Static<typeof RichObjectParameterSchema>

export const BaseMessageSchema = Type.Object(
  {
    actorDisplayName: Type.String({
      description:
        'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
    }),
    actorId: Type.String({ description: 'Actor id of the message author' }),
    actorType: Type.String({
      description:
        'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
    }),
    expirationTimestamp: Type.Integer({
      description:
        'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
    }),
    message: Type.String({
      description:
        'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
    }),
    messageParameters: Type.Record(Type.String(), RichObjectParameterSchema, {
      description:
        'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
    }),
    messageType: Type.String({
      description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
    }),
    systemMessage: Type.String({
      description: 'Empty for normal chat message or the type of the system message (untranslated)',
    }),
  },
  { ref: 'BaseMessage' },
)

export type BaseMessage = Static<typeof BaseMessageSchema>

export const BotSchema = Type.Object(
  {
    description: Type.Union([
      Type.String({
        description:
          'A longer description of the bot helping moderators to decide if they want to enable this bot',
      }),
      Type.Null(),
    ]),
    id: Type.Integer({ description: 'Unique numeric identifier of the bot on this server' }),
    name: Type.String({
      description: 'Display name of the bot shown as author when it posts a message or reaction',
    }),
    state: Type.Integer({
      description:
        'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
    }),
  },
  { ref: 'Bot' },
)

export type Bot = Static<typeof BotSchema>

export const BotFeaturesSchema = Type.Object(
  {
    features: Type.Integer({
      description:
        'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
    }),
  },
  { ref: 'BotFeatures' },
)

export type BotFeatures = Static<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = Type.Intersect(
  [
    BotSchema,
    Type.Object({
      error_count: Type.Integer({ description: 'Number of consecutive errors' }),
      features: Type.Integer({
        description:
          'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
      }),
      last_error_date: Type.Integer({ description: 'UNIX timestamp of the last error' }),
      last_error_message: Type.String({
        description:
          'The last exception message or error response information when trying to reach the bot',
      }),
      url: Type.String({ description: 'URL endpoint that is triggered by this bot' }),
      url_hash: Type.String({
        description: 'Hash of the URL prefixed with `bot-` serves as `actorId`',
      }),
    }),
  ],
  { ref: 'BotWithDetails' },
)

export type BotWithDetails = Static<typeof BotWithDetailsSchema>

export const CallPeerSchema = Type.Object(
  {
    actorId: Type.String({
      description: 'The user id, guest random id or email address of the attendee',
    }),
    actorType: Type.String({
      description:
        'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    displayName: Type.String({ description: 'The display name of the attendee' }),
    lastPing: Type.Integer({
      description: 'Timestamp of the last ping of the user (should be used for sorting)',
    }),
    sessionId: Type.String({ description: 'up to 512 character long string' }),
    token: Type.String({ description: 'Conversation token' }),
  },
  { ref: 'CallPeer' },
)

export type CallPeer = Static<typeof CallPeerSchema>

export const CapabilitiesSchema = Type.Object(
  {
    features: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of features available on the server',
    }),
    'features-local': Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of features only available locally (not for federated conversations)',
    }),
    config: Type.Object({
      attachments: Type.Object({
        allowed: Type.Boolean({ description: 'Whether file sharing is allowed in conversations' }),
        folder: Type.Optional(
          Type.String({
            description: "User's attachment folder (only available for logged in users)",
          }),
        ),
        'conversation-subfolders': Type.Boolean({
          description: 'Whether per-conversation subfolders are used for attachments',
        }),
        'default-allow-edit': Type.Boolean({
          description: 'Whether shared files are editable by default',
        }),
        'default-original-quality': Type.Boolean({
          description: 'Whether images are uploaded in original quality by default',
        }),
      }),
      call: Type.Object({
        enabled: Type.Boolean({ description: 'Whether calls are enabled' }),
        'breakout-rooms': Type.Boolean({ description: 'Whether breakout rooms are enabled' }),
        recording: Type.Boolean({ description: 'Whether call recording is enabled' }),
        'recording-consent': Type.Integer({
          description:
            'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
        }),
        'supported-reactions': Type.Array(Type.String(), {
          description: 'List of supported reaction emojis during calls',
        }),
        'predefined-backgrounds': Type.Array(Type.String(), {
          description:
            'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
        }),
        'predefined-backgrounds-v2': Type.Array(Type.String(), {
          description:
            'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
        }),
        'can-upload-background': Type.Boolean({
          description: 'Whether the user can upload custom virtual backgrounds',
        }),
        'sip-enabled': Type.Boolean({ description: 'Whether SIP is enabled on the server' }),
        'sip-dialout-enabled': Type.Boolean({
          description: 'Whether SIP dial-out is enabled on the server',
        }),
        'default-phone-region': Type.String({ description: 'Default phone region of the server' }),
        'can-enable-sip': Type.Boolean({
          description: 'Whether the user can enable SIP for conversations',
        }),
        'start-without-media': Type.Boolean({
          description: 'Whether calls start without media by default',
        }),
        'max-duration': Type.Integer({
          description: 'Maximum duration of a call in seconds, `0` means unlimited',
        }),
        'blur-virtual-background': Type.Boolean({
          description: 'Whether the blur virtual background is available',
        }),
        'end-to-end-encryption': Type.Boolean({
          description: 'Whether end-to-end encryption is available',
        }),
        'live-transcription': Type.Boolean({
          description: 'Whether live transcription is available',
        }),
        'live-translation': Type.Boolean({ description: 'Whether live translation is available' }),
        'live-transcription-target-language-id': Type.String({
          description: 'The default target language for live transcription',
        }),
        'play-sounds': Type.Boolean({ description: 'Whether to play sounds for call events' }),
        'grid-limit': Type.Integer({
          description: 'Maximum number of participants shown in the grid view',
        }),
        'grid-limit-enforced': Type.Boolean({
          description: 'Whether the grid limit is enforced by the server',
        }),
        'external-call-service': Type.Optional(
          Type.String({ description: 'URL of an external call service if one is used' }),
        ),
      }),
      chat: Type.Object({
        'max-length': Type.Integer({ description: 'Maximum length of a chat message' }),
        'read-privacy': Type.Integer({
          description:
            'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
        }),
        'has-translation-providers': Type.Boolean({
          description: 'Whether translation providers are available',
        }),
        'has-translation-task-providers': Type.Boolean({
          description: 'Whether translation task providers are available',
        }),
        'typing-privacy': Type.Integer({
          description:
            'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
        }),
        'summary-threshold': Type.Integer({
          minimum: 1,
          description: 'Minimum number of chat messages before a summary can be generated',
        }),
        style: Type.Union([Type.Literal('split'), Type.Literal('unified')], {
          description:
            'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
        }),
        'matterbridge-enabled': Type.Boolean({ description: 'Whether Matterbridge is enabled' }),
        'mobile-preload-chat': Type.Boolean({
          description: 'Whether mobile clients should preload the chat messages of conversations',
        }),
      }),
      conversations: Type.Object({
        'can-create': Type.Boolean({ description: 'Whether the user can create conversations' }),
        'force-passwords': Type.Boolean({
          description: 'Whether passwords are enforced for public conversations',
        }),
        'list-style': Type.Union([Type.Literal('two-lines'), Type.Literal('compact')], {
          description:
            'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
        }),
        'description-length': Type.Integer({
          minimum: 1,
          description: 'Maximum length of a conversation description',
        }),
        'retention-event': Type.Integer({
          minimum: 0,
          description:
            'Retention period for event conversations in seconds, `0` means no retention',
        }),
        'retention-phone': Type.Integer({
          minimum: 0,
          description:
            'Retention period for phone conversations in seconds, `0` means no retention',
        }),
        'retention-instant-meetings': Type.Integer({
          minimum: 0,
          description: 'Retention period for instant meetings in seconds, `0` means no retention',
        }),
        'retention-classified': Type.Integer({
          minimum: 0,
          description:
            'Retention period for classified conversations after a call in seconds, `0` means no retention',
        }),
        'sort-order': Type.Union([Type.Literal('activity'), Type.Literal('alphabetical')], {
          description:
            'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
        }),
        'group-mode': Type.Union(
          [Type.Literal('none'), Type.Literal('group-first'), Type.Literal('private-first')],
          {
            description:
              'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
          },
        ),
        unarchive: Type.Union(
          [Type.Literal('never'), Type.Literal('mention'), Type.Literal('always')],
          {
            description:
              'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
          },
        ),
        'tags-show-unread': Type.Union(
          [Type.Literal('never'), Type.Literal('mention'), Type.Literal('always')],
          {
            description:
              'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
          },
        ),
      }),
      federation: Type.Object({
        enabled: Type.Boolean({ description: 'Whether federation is enabled' }),
        'incoming-enabled': Type.Boolean({ description: 'Whether incoming federation is enabled' }),
        'outgoing-enabled': Type.Boolean({ description: 'Whether outgoing federation is enabled' }),
        'only-trusted-servers': Type.Boolean({
          description: 'Whether only trusted servers are allowed for federation',
        }),
      }),
      matrix: Type.Object({
        enabled: Type.Boolean({ description: 'Whether Matrix accounts can be linked' }),
      }),
      previews: Type.Object({
        'max-gif-size': Type.Integer({
          description: 'Maximum GIF file size in bytes for previews',
        }),
      }),
      signaling: Type.Object({
        'session-ping-limit': Type.Integer({
          description: 'Maximum number of sessions that can be pinged in a single request',
        }),
        mode: Type.Union([Type.Literal('internal'), Type.Literal('external')], {
          description:
            'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
        }),
        'hello-v2-token-key': Type.Optional(
          Type.String({ description: 'Public key for hello v2 authentication' }),
        ),
      }),
      experiments: Type.Object({
        enabled: Type.Integer({ minimum: 0, description: 'Bit-flag of enabled experiments' }),
      }),
      'feature-hints': Type.Object({
        current: Type.Integer({ minimum: 1 }),
        hidden: Type.Integer({ minimum: 0 }),
      }),
      permissions: Type.Object({
        'max-default': Type.Integer({
          description:
            'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
        'max-custom': Type.Integer({
          description:
            'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
        default: Type.Integer({
          description:
            'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
        }),
      }),
    }),
    'config-local': Type.Record(Type.String(), Type.Array(Type.String()), {
      description:
        'Map of config keys that are only available locally (not for federated conversations)',
    }),
    version: Type.String({ description: 'Version of the Talk app' }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = Type.Object(
  {
    id: Type.String({ description: 'The actor id of the suggestion' }),
    label: Type.String({ description: 'The display name of the suggestion' }),
    source: Type.String({
      description: 'The source of the suggestion (e.g. `users`, `groups`, `calls`)',
    }),
    mentionId: Type.String({ description: 'The mention id to use for the mention' }),
    details: Type.Optional(
      Type.String({ description: 'Additional details of the suggestion (e.g. group description)' }),
    ),
    status: Type.Optional(Type.String({ description: 'User status of the suggestion' })),
    statusClearAt: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'UNIX timestamp when the user status will be cleared' }),
        Type.Null(),
      ]),
    ),
    statusIcon: Type.Optional(
      Type.Union([Type.String({ description: 'User status icon' }), Type.Null()]),
    ),
    statusMessage: Type.Optional(
      Type.Union([Type.String({ description: 'User status message' }), Type.Null()]),
    ),
  },
  { ref: 'ChatMentionSuggestion' },
)

export type ChatMentionSuggestion = Static<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = Type.Object(
  {
    pinnedActorType: Type.Optional(
      Type.String({
        description:
          'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
      }),
    ),
    pinnedActorId: Type.Optional(
      Type.String({
        description:
          'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
      }),
    ),
    pinnedActorDisplayName: Type.Optional(
      Type.String({
        description:
          'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
      }),
    ),
    pinnedAt: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the message was pinned - Required capability: `pinned-messages`',
      }),
    ),
    pinnedUntil: Type.Optional(
      Type.Integer({
        description:
          'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
      }),
    ),
    threadId: Type.Optional(
      Type.Integer({
        description:
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
      }),
    ),
    threadTitle: Type.Optional(
      Type.String({
        description:
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
      }),
    ),
    actorRole: Type.Optional(
      Type.Union([Type.Literal('owner'), Type.Literal('moderator')], {
        description:
          'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
      }),
    ),
    replyToMessageId: Type.Optional(
      Type.Integer({
        description:
          'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
      }),
    ),
    replyToConversationToken: Type.Optional(
      Type.String({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
      }),
    ),
    replyToConversationName: Type.Optional(
      Type.String({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
      }),
    ),
    replyToActorDisplayName: Type.Optional(
      Type.String({
        description:
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
      }),
    ),
  },
  { ref: 'ChatMessageMetaData' },
)

export type ChatMessageMetaData = Static<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = Type.Intersect(
  [
    BaseMessageSchema,
    Type.Object({
      deleted: Type.Optional(
        Type.Literal(true, { description: 'Set to `true` when the message was deleted' }),
      ),
      id: Type.Integer({ description: 'ID of the comment' }),
      isReplyable: Type.Boolean({
        description:
          'True if the user can post a reply to this message (only available with `chat-replies` capability)',
      }),
      markdown: Type.Boolean({
        description: 'Whether the message should be rendered as markdown or shown as plain text',
      }),
      reactions: Type.Record(Type.String(), Type.Integer(), {
        description:
          'An array map with relation between reaction emoji and total count of reactions with this emoji',
      }),
      reactionsSelf: Type.Optional(
        Type.Array(Type.String(), {
          description: 'When the user reacted this is the list of emojis the user reacted with',
        }),
      ),
      referenceId: Type.String({
        description:
          'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
      }),
      timestamp: Type.Integer({ description: 'Timestamp in seconds and UTC time zone' }),
      token: Type.String({ description: 'Conversation token' }),
      lastEditActorDisplayName: Type.Optional(
        Type.String({
          description:
            'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
        }),
      ),
      lastEditActorId: Type.Optional(
        Type.String({
          description:
            'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
        }),
      ),
      lastEditActorType: Type.Optional(
        Type.String({
          description:
            'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
        }),
      ),
      lastEditTimestamp: Type.Optional(
        Type.Integer({
          description:
            'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
        }),
      ),
      silent: Type.Optional(
        Type.Boolean({
          description:
            'Whether the message was sent silently (only available with `silent-send-state` capability)',
        }),
      ),
      threadId: Type.Optional(
        Type.Integer({ description: 'Thread ID if this message is part of a thread' }),
      ),
      isThread: Type.Optional(
        Type.Boolean({ description: 'Whether this message is the root of a thread' }),
      ),
      threadTitle: Type.Optional(
        Type.String({ description: 'Title of the thread if this message is the root of a thread' }),
      ),
      threadReplies: Type.Optional(
        Type.Integer({
          description: 'Number of replies in the thread if this message is the root of a thread',
        }),
      ),
      metaData: Type.Optional(ChatMessageMetaDataSchema),
    }),
  ],
  { ref: 'ChatMessage' },
)

export type ChatMessage = Static<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the parent comment' }),
    deleted: Type.Literal(true, { description: '`true` when the parent is deleted' }),
  },
  { ref: 'DeletedChatMessage' },
)

export type DeletedChatMessage = Static<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = Type.Intersect(
  [
    ChatMessageSchema,
    Type.Object({
      parent: Type.Optional(Type.Union([ChatMessageSchema, DeletedChatMessageSchema])),
    }),
  ],
  { ref: 'ChatMessageWithParent' },
)

export type ChatMessageWithParent = Static<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = Static<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = Type.Object(
  {
    messageId: Type.Integer({ description: 'ID of the message the reminder is for' }),
    timestamp: Type.Integer({ description: 'UNIX timestamp when the reminder should trigger' }),
    token: Type.String({ description: 'Conversation token' }),
    userId: Type.String({ description: 'User id of the user that set the reminder' }),
  },
  { ref: 'ChatReminder' },
)

export type ChatReminder = Static<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = Type.Object(
  {
    actorDisplayName: Type.String({ description: 'Display name of the message author' }),
    actorId: Type.String({ description: 'Actor id of the message author' }),
    actorType: Type.String({ description: 'Actor type of the message author' }),
    message: Type.String({ description: 'Message string with placeholders' }),
    messageId: Type.Integer({ description: 'ID of the message the reminder is for' }),
    messageParameters: Type.Record(Type.String(), RichObjectParameterSchema, {
      description:
        'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
    }),
    reminderTimestamp: Type.Integer({
      description: 'UNIX timestamp when the reminder should trigger',
    }),
    roomToken: Type.String({ description: 'Conversation token' }),
  },
  { ref: 'ChatReminderUpcoming' },
)

export type ChatReminderUpcoming = Static<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = Type.Object(
  {
    identifier: Type.String({
      description:
        'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
    }),
    name: Type.String({ description: "Translated name of the preset in user's language" }),
    description: Type.String({
      description: "Translated description of the preset in user's language",
    }),
    parameters: Type.Record(Type.String(), Type.Integer(), {
      description: 'List of parameters that should be set',
    }),
  },
  { ref: 'ConversationPreset' },
)

export type ConversationPreset = Static<typeof ConversationPresetSchema>

export const ConversationTagSchema = Type.Object(
  {
    id: Type.String({ description: 'SnowflakeID' }),
    name: Type.String({ description: 'Display name' }),
    sortOrder: Type.Integer({ description: 'Sort order from 0 (top) to higher (bottom)' }),
    collapsed: Type.Boolean({ description: 'Whether the tag list should be open or collapsed' }),
    type: Type.Union([Type.Literal('custom'), Type.Literal('favorites'), Type.Literal('other')], {
      description: 'favorites and other are special tags and have a fixed sorting position',
    }),
  },
  { ref: 'ConversationTag' },
)

export type ConversationTag = Static<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = Type.Object(
  {
    principalUri: Type.String({ description: 'Principal URI of the calendar owner' }),
    calendarName: Type.String({ description: 'Name of the calendar' }),
    calendarColor: Type.Union([Type.String({ description: 'Color of the calendar' }), Type.Null()]),
  },
  { ref: 'DashboardEventCalendar' },
)

export type DashboardEventCalendar = Static<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = Type.Object(
  {
    calendars: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of calendar principal URIs this attachment belongs to',
    }),
    fmttype: Type.String({ description: 'MIME type of the attachment' }),
    filename: Type.String({ description: 'File name of the attachment' }),
    fileid: Type.Integer({ description: 'File id of the attachment' }),
    preview: Type.Boolean({ description: 'Whether a preview is available for the attachment' }),
    previewLink: Type.Union([
      Type.String({ description: 'Link to the preview of the attachment' }),
      Type.Null(),
    ]),
  },
  { ref: 'DashboardEventAttachment' },
)

export type DashboardEventAttachment = Static<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = Type.Object(
  {
    calendars: Type.Array(DashboardEventCalendarSchema, {
      minItems: 1,
      description: 'List of calendars this event belongs to',
    }),
    eventName: Type.String({ description: 'Name of the event' }),
    eventDescription: Type.Union([
      Type.String({ description: 'Description of the event' }),
      Type.Null(),
    ]),
    eventAttachments: Type.Record(Type.String(), DashboardEventAttachmentSchema, {
      description: 'Attachments of the event',
    }),
    eventLink: Type.String({ description: 'Link to the event' }),
    start: Type.Integer({ description: 'UNIX timestamp of the event start' }),
    end: Type.Integer({ description: 'UNIX timestamp of the event end' }),
    roomToken: Type.String({ description: 'Conversation token' }),
    roomAvatarVersion: Type.String({ description: 'Version of conversation avatar for caching' }),
    roomName: Type.String({ description: 'Name of the conversation' }),
    roomDisplayName: Type.String({ description: 'Display name of the conversation' }),
    roomType: Type.Integer({
      description:
        'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
    }),
    roomActiveSince: Type.Union([
      Type.Integer({
        description: 'UNIX timestamp since when a call is active, or null if no call',
      }),
      Type.Null(),
    ]),
    invited: Type.Union([
      Type.Integer({ description: 'Number of invited attendees' }),
      Type.Null(),
    ]),
    accepted: Type.Union([
      Type.Integer({ description: 'Number of accepted attendees' }),
      Type.Null(),
    ]),
    tentative: Type.Union([
      Type.Integer({ description: 'Number of tentative attendees' }),
      Type.Null(),
    ]),
    declined: Type.Union([
      Type.Integer({ description: 'Number of declined attendees' }),
      Type.Null(),
    ]),
  },
  { ref: 'DashboardEvent' },
)

export type DashboardEvent = Static<typeof DashboardEventSchema>

export const FederationInviteSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Identifier of the invitation' }),
    state: Type.Integer({ description: 'State of the invitation' }),
    localCloudId: Type.String({ description: 'Cloud ID of the local user' }),
    localToken: Type.String({ description: 'Token of the local conversation' }),
    remoteAttendeeId: Type.Integer({ description: 'Attendee ID on the remote server' }),
    remoteServerUrl: Type.String({ description: 'URL of the remote server' }),
    remoteToken: Type.String({ description: 'Token on the remote server' }),
    roomName: Type.String({ description: 'Name of the conversation on the remote server' }),
    userId: Type.String({ description: 'User id of the invited user' }),
    inviterCloudId: Type.String({ description: 'Cloud ID of the inviter' }),
    inviterDisplayName: Type.String({ description: 'Display name of the inviter' }),
  },
  { ref: 'FederationInvite' },
)

export type FederationInvite = Static<typeof FederationInviteSchema>

export const InvitationListSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Array(Type.String(), { description: 'List of user ids that could not be invited' }),
    ),
    federated_users: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of federated user ids that could not be invited',
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), { description: 'List of group ids that could not be invited' }),
    ),
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of email addresses that could not be invited',
      }),
    ),
    phones: Type.Optional(
      Type.Array(Type.String(), { description: 'List of phone numbers that could not be invited' }),
    ),
    teams: Type.Optional(
      Type.Array(Type.String(), { description: 'List of team ids that could not be invited' }),
    ),
  },
  { ref: 'InvitationList' },
)

export type InvitationList = Static<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the language' }),
    metadata: Type.Object(
      {
        separator: Type.String({ description: 'Word separator character' }),
        rtl: Type.Boolean({ description: 'Whether the language is right-to-left' }),
      },
      { description: 'Metadata of the language' },
    ),
  },
  { ref: 'LiveTranscriptionLanguage' },
)

export type LiveTranscriptionLanguage = Static<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = Type.Object(
  {
    id: Type.String({ description: 'SnowflakeID' }),
    homeserverId: Type.String({ description: 'SnowflakeID of the homeserver' }),
    mxid: Type.String({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
    deviceId: Type.String({ description: 'Matrix device id of Talk' }),
    status: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
    }),
    lastError: Type.Union([
      Type.String({
        description:
          'Error reported by the homeserver when it rejected the access token or the last sync failed',
      }),
      Type.Null(),
    ]),
    lastSync: Type.Integer({
      description: 'Unix timestamp of the last sync, `0` if it never synced',
    }),
    verified: Type.Union([
      Type.Boolean({
        description:
          'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'MatrixAccount' },
)

export type MatrixAccount = Static<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = Type.Object(
  {
    roomId: Type.String({ description: 'Matrix room id, e.g. `!abc:example.org`' }),
    alias: Type.String({
      description: 'Canonical alias, e.g. `#room:example.org`, empty when the room has none',
    }),
    name: Type.String({ description: 'Empty when the room has no name' }),
    topic: Type.String(),
    members: Type.Integer({ minimum: 0, description: 'Number of joined members' }),
    joinRule: Type.String({
      description:
        'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
    }),
    token: Type.Union([
      Type.String({
        description:
          'Token of the conversation when the room is already mirrored for the user, null otherwise',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'MatrixDirectoryRoom' },
)

export type MatrixDirectoryRoom = Static<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = Type.Object(
  {
    mxid: Type.String({ description: 'Full Matrix user id, e.g. `@alice:example.org`' }),
    displayName: Type.String({ description: 'Empty when the user has no display name' }),
  },
  { ref: 'MatrixDirectoryUser' },
)

export type MatrixDirectoryUser = Static<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = Type.Object(
  {
    id: Type.String({ description: 'SnowflakeID' }),
    name: Type.String(),
    serverName: Type.String(),
    baseUrl: Type.String(),
    enabled: Type.Boolean(),
    specVersions: Type.Array(Type.String()),
  },
  { ref: 'MatrixHomeserver' },
)

export type MatrixHomeserver = Static<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = Type.Object(
  {
    id: Type.String({
      description: 'Id of the identity provider on the homeserver, e.g. `oidc-github`',
    }),
    name: Type.String({ description: 'Name shown to users' }),
  },
  { ref: 'MatrixIdentityProvider' },
)

export type MatrixIdentityProvider = Static<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = Type.Intersect(
  [
    MatrixHomeserverSchema,
    Type.Object({
      passwordLogin: Type.Boolean({
        description: 'Whether the homeserver offers a password login',
      }),
      ssoLogin: Type.Boolean({ description: 'Whether the homeserver offers single sign-on' }),
      ssoProviders: Type.Array(MatrixIdentityProviderSchema, {
        description:
          'Identity providers of the single sign-on, empty when the homeserver does not list them',
      }),
    }),
  ],
  { ref: 'MatrixLinkHomeserver' },
)

export type MatrixLinkHomeserver = Static<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = Type.Object(
  {
    state: Type.String({
      description:
        'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
    }),
    emoji: Type.Array(Type.Object({ emoji: Type.String(), name: Type.String() }), {
      description: 'Emoji to compare with the other device, once the keys were exchanged',
    }),
    reason: Type.Union([
      Type.String({ description: 'Why the verification was cancelled' }),
      Type.Null(),
    ]),
  },
  { ref: 'MatrixVerification' },
)

export type MatrixVerification = Static<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = Type.Array(
  Type.Record(Type.String(), Type.Object({})),
  { ref: 'MatterbridgeConfigFields' },
)

export type MatterbridgeConfigFields = Static<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the bridge is enabled' }),
    parts: MatterbridgeConfigFieldsSchema,
    pid: Type.Integer({ description: 'Process ID of the Matterbridge process' }),
  },
  { ref: 'Matterbridge' },
)

export type Matterbridge = Static<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = Type.Object(
  {
    log: Type.String({ description: 'Log output of the Matterbridge process' }),
    running: Type.Boolean({ description: 'Whether the Matterbridge process is running' }),
  },
  { ref: 'MatterbridgeProcessState' },
)

export type MatterbridgeProcessState = Static<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = Type.Intersect(
  [MatterbridgeSchema, MatterbridgeProcessStateSchema],
  { ref: 'MatterbridgeWithProcessState' },
)

export type MatterbridgeWithProcessState = Static<typeof MatterbridgeWithProcessStateSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const ParticipantSchema = Type.Object(
  {
    actorId: Type.String({ description: 'The unique identifier for the given actor type' }),
    invitedActorId: Type.Optional(Type.String({ description: 'The cloud id of the invited user' })),
    actorType: Type.String({
      description:
        'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    attendeeId: Type.Integer({ description: 'Unique attendee id' }),
    attendeePermissions: Type.Integer({
      description:
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    attendeePin: Type.String({
      description:
        'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
    }),
    displayName: Type.String({ description: 'Can be empty for guests' }),
    inCall: Type.Integer({
      description:
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    }),
    lastPing: Type.Integer({
      description: 'Timestamp of the last ping of the user (should be used for sorting)',
    }),
    participantType: Type.Integer({
      description:
        'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    }),
    permissions: Type.Integer({
      description:
        'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    roomToken: Type.String({ description: 'Only available with `breakout-rooms-v1` capability' }),
    sessionIds: Type.Array(Type.String(), {
      description:
        'Array of session ids, each are up to 512 character long strings, or empty if no session',
    }),
    actorAvatarVersion: Type.Optional(
      Type.String({
        description:
          "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
      }),
    ),
    statusClearAt: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        }),
        Type.Null(),
      ]),
    ),
    statusIcon: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        }),
        Type.Null(),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        }),
        Type.Null(),
      ]),
    ),
    phoneNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
        }),
        Type.Null(),
      ]),
    ),
    callId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Participant' },
)

export type Participant = Static<typeof ParticipantSchema>

export const PollDraftSchema = Type.Object(
  {
    actorDisplayName: Type.String({ description: 'Display name of the poll author' }),
    actorId: Type.String({ minLength: 1, description: 'Actor ID identifying the poll author' }),
    actorType: ActorTypesSchema,
    id: Type.Integer({ minimum: 1, description: 'ID of the poll' }),
    maxVotes: Type.Integer({
      minimum: 0,
      description: 'Maximum amount of options a user can vote for, `0` means unlimited',
    }),
    options: Type.Array(Type.String(), { description: 'The options participants can vote for' }),
    question: Type.String({ minLength: 1, description: 'The question of the poll' }),
    resultMode: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
    }),
    status: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
      description:
        'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
    }),
  },
  { ref: 'PollDraft' },
)

export type PollDraft = Static<typeof PollDraftSchema>

export const PollVoteSchema = Type.Object(
  {
    actorDisplayName: Type.String({
      description: 'The display name of the participant that voted',
    }),
    actorId: Type.String({ description: 'The actor id of the participant that voted' }),
    actorType: Type.String({
      description:
        'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    optionId: Type.Integer({ description: 'The option that was voted for' }),
  },
  { ref: 'PollVote' },
)

export type PollVote = Static<typeof PollVoteSchema>

export const PollSchema = Type.Intersect(
  [
    PollDraftSchema,
    Type.Object({
      details: Type.Optional(
        Type.Array(PollVoteSchema, {
          description:
            'Detailed list who voted for which option (only available for public closed polls)',
        }),
      ),
      numVoters: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
        }),
      ),
      votedSelf: Type.Optional(
        Type.Array(Type.Integer(), {
          description: 'Array of option ids the participant voted for',
        }),
      ),
      votes: Type.Optional(
        Type.Record(Type.String(), Type.Integer(), {
          description:
            "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
        }),
      ),
    }),
  ],
  { ref: 'Poll' },
)

export type Poll = Static<typeof PollSchema>

export const PublicCapabilitiesSchema = Type.Object(
  { spreed: Type.Optional(CapabilitiesSchema) },
  { ref: 'PublicCapabilities' },
)

export type PublicCapabilities = Static<typeof PublicCapabilitiesSchema>

export const ReactionSchema = Type.Object(
  {
    actorDisplayName: Type.String({ description: 'Display name of the reaction author' }),
    actorId: Type.String({ description: 'Actor id of the reacting participant' }),
    actorType: Type.String({ description: '`guests` or `users`' }),
    timestamp: Type.Integer({ description: 'Timestamp in seconds and UTC time zone' }),
  },
  { ref: 'Reaction' },
)

export type Reaction = Static<typeof ReactionSchema>

export const RoomLastMessageSchema = Type.Union([ChatMessageSchema, BaseMessageSchema], {
  ref: 'RoomLastMessage',
})

export type RoomLastMessage = Static<typeof RoomLastMessageSchema>

export const RoomSchema = Type.Object(
  {
    actorId: Type.String({ description: 'The unique identifier for the given actor type' }),
    invitedActorId: Type.Optional(Type.String({ description: 'The cloud id of the invited user' })),
    actorType: Type.String({
      description:
        'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    attendeeId: Type.Integer({ description: 'Unique attendee id' }),
    attendeePermissions: Type.Integer({
      description:
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    attendeePin: Type.Union([
      Type.String({
        description:
          'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
      }),
      Type.Null(),
    ]),
    avatarVersion: Type.String({
      description:
        'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
    }),
    breakoutRoomMode: Type.Integer({
      description:
        'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
    }),
    breakoutRoomStatus: Type.Integer({
      description:
        'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
    }),
    callFlag: Type.Integer({
      description:
        'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
    }),
    callPermissions: Type.Integer({
      description:
        'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    callRecording: Type.Union(
      [
        Type.Literal(0),
        Type.Literal(1),
        Type.Literal(2),
        Type.Literal(3),
        Type.Literal(4),
        Type.Literal(5),
      ],
      {
        description:
          'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
      },
    ),
    callStartTime: Type.Integer({
      description:
        'Timestamp when the call was started (only available with `recording-v1` capability)',
    }),
    canDeleteConversation: Type.Boolean({
      description:
        'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
    }),
    canEnableSIP: Type.Boolean({
      description:
        'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
    }),
    canLeaveConversation: Type.Boolean({
      description:
        'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
    }),
    canStartCall: Type.Boolean({
      description:
        'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
    }),
    defaultPermissions: Type.Integer({
      description:
        'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    description: Type.String({
      description:
        'Description of the conversation (can also be empty) (only available with `room-description` capability)',
    }),
    displayName: Type.String({
      description: '`name` if non-empty, otherwise it falls back to a list of participants',
    }),
    hasCall: Type.Boolean({ description: 'Flag if the conversation has an active call' }),
    hasPassword: Type.Boolean({ description: 'Flag if the conversation has a password' }),
    id: Type.Integer({ description: 'Identifier of the conversation' }),
    isCustomAvatar: Type.Boolean({
      description:
        'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
    }),
    isFavorite: Type.Boolean({ description: 'Flag if the conversation is favorited by the user' }),
    lastActivity: Type.Integer({
      description:
        'Timestamp of the last activity in the conversation, in seconds and UTC time zone',
    }),
    lastCommonReadMessage: Type.Integer({
      description:
        'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
    }),
    lastMessage: Type.Optional(RoomLastMessageSchema),
    lastPing: Type.Integer({ description: "Timestamp of the user's session making the request" }),
    lastReadMessage: Type.Integer({
      description:
        'ID of the last read message in a room (only available with `chat-read-marker` capability)',
    }),
    listable: Type.Integer({
      description:
        'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
    }),
    liveTranscriptionLanguageId: Type.String({
      description: 'ID of the language to use for live transcriptions in the room,',
    }),
    lobbyState: Type.Integer({
      description:
        'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
    }),
    lobbyTimer: Type.Integer({
      description:
        'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
    }),
    mentionPermissions: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
    }),
    messageExpiration: Type.Integer({
      description:
        'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
    }),
    name: Type.String({ description: 'Name of the conversation (can also be empty)' }),
    notificationCalls: Type.Integer({
      description:
        'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
    }),
    notificationLevel: Type.Integer({
      description:
        'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
    }),
    objectId: Type.String({
      description:
        'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
    }),
    objectType: Type.String({
      description:
        'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
    }),
    participantFlags: Type.Integer({
      description:
        '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
    }),
    participantType: Type.Integer({
      description:
        'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
    }),
    permissions: Type.Integer({
      description:
        'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    readOnly: Type.Integer({
      description:
        'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
    }),
    recordingConsent: Type.Integer({
      description:
        'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
    }),
    remoteServer: Type.Optional(Type.String()),
    remoteToken: Type.Optional(Type.String()),
    sessionId: Type.String({
      description:
        "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
    }),
    sipEnabled: Type.Integer({
      description:
        'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
    }),
    status: Type.Optional(
      Type.String({
        description:
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
      }),
    ),
    statusClearAt: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        }),
        Type.Null(),
      ]),
    ),
    statusIcon: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        }),
        Type.Null(),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        }),
        Type.Null(),
      ]),
    ),
    token: Type.String({
      description: 'Token identifier of the conversation which is used for further interaction',
    }),
    type: Type.Integer({
      description:
        'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
    }),
    unreadMention: Type.Boolean({
      description: 'Flag if the user was mentioned since their last visit',
    }),
    unreadMentionDirect: Type.Boolean({
      description:
        'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
    }),
    unreadMessages: Type.Integer({
      description:
        'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
    }),
    isArchived: Type.Boolean({
      description:
        'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
    }),
    isImportant: Type.Boolean({ description: 'Required capability: `important-conversations`' }),
    isSensitive: Type.Boolean({ description: 'Required capability: `sensitive-conversations`' }),
    tagIds: Type.Array(Type.String(), {
      description:
        'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
    }),
    lastPinnedId: Type.Integer({ description: 'Required capability: `pinned-messages`' }),
    hiddenPinnedId: Type.Integer({ description: 'Required capability: `pinned-messages`' }),
    hasScheduledMessages: Type.Integer({
      description: 'Required capability: `scheduled-messages` (local)',
    }),
    attributes: Type.Integer({
      description:
        'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
    }),
    muteUntil: Type.Integer({
      description:
        'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
    }),
  },
  { ref: 'Room' },
)

export type Room = Static<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = Type.Intersect(
  [RoomSchema, Type.Object({ invalidParticipants: InvitationListSchema })],
  { ref: 'RoomWithInvalidInvitations' },
)

export type RoomWithInvalidInvitations = Static<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = Type.Object(
  {
    id: Type.String({ description: 'SnowflakeID' }),
    actorId: Type.String({ description: 'Actor id of the message author' }),
    actorType: Type.String({ description: 'Actor type of the message author' }),
    threadId: Type.Integer({ description: 'Thread ID if the scheduled message is for a thread' }),
    threadTitle: Type.Optional(
      Type.String({ description: 'Title of the thread if the scheduled message is for a thread' }),
    ),
    parent: Type.Optional(ChatMessageSchema),
    message: Type.String({ description: 'Message string with placeholders' }),
    messageType: Type.String({
      description: 'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
    }),
    createdAt: Type.Integer({
      description: 'UNIX timestamp when the scheduled message was created',
    }),
    sendAt: Type.Integer({ description: 'UNIX timestamp when the message should be sent' }),
    silent: Type.Boolean({
      description:
        'Whether the message should be sent silently without creating chat notifications',
    }),
    originalSendAt: Type.Optional(
      Type.Integer({
        description: 'Set only if sending failed to persist the original timestamp and expose it',
      }),
    ),
  },
  { ref: 'ScheduledMessage' },
)

export type ScheduledMessage = Static<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = Type.Object(
  {
    server: Type.String({ description: 'URL of the signaling server for federation' }),
    nextcloudServer: Type.String({ description: 'URL of the Nextcloud server for federation' }),
    joinAuthParams: Type.Optional(
      Type.Object(
        { token: Type.String() },
        { description: 'Authentication parameters for the federation join request' },
      ),
    ),
    helloAuthParams: Type.Object(
      { token: Type.String() },
      { description: 'Authentication parameters for the hello request' },
    ),
    roomId: Type.String({ description: 'Room id on the federated server' }),
  },
  { ref: 'SignalingFederationSettings' },
)

export type SignalingFederationSettings = Static<typeof SignalingFederationSettingsSchema>

export const SignalingSessionSchema = Type.Object(
  {
    actorId: Type.String({ description: 'The unique identifier for the given actor type' }),
    actorType: Type.String({
      description:
        'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
    }),
    inCall: Type.Integer({
      description:
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
    }),
    lastPing: Type.Integer({ description: 'Timestamp of the last ping of the user' }),
    participantPermissions: Type.Integer({
      description:
        'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
    }),
    roomId: Type.Integer({ description: 'Identifier of the conversation' }),
    sessionId: Type.String({ description: 'up to 512 character long string' }),
    userId: Type.String({ description: 'User id of the participant (empty for guests)' }),
  },
  { ref: 'SignalingSession' },
)

export type SignalingSession = Static<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = Type.Object(
  {
    federation: Type.Union([SignalingFederationSettingsSchema, Type.Null()]),
    helloAuthParams: Type.Optional(
      Type.Object(
        {
          '1.0': Type.Object({
            userid: Type.Union([Type.String(), Type.Null()]),
            ticket: Type.String(),
          }),
          '2.0': Type.Object({ token: Type.String() }),
        },
        { description: 'Authentication parameters for the hello request' },
      ),
    ),
    hideWarning: Type.Boolean({
      description: 'Whether the warning about the signaling server should be hidden',
    }),
    server: Type.String({ description: 'URL of the signaling server' }),
    signalingMode: Type.String({
      description:
        'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
    }),
    sipDialinInfo: Type.String({ description: 'SIP dial-in information' }),
    stunservers: Type.Array(Type.Object({ urls: Type.Array(Type.String()) }), {
      description: 'STUN servers',
    }),
    ticket: Type.Optional(
      Type.String({ description: 'Authentication ticket for the signaling server' }),
    ),
    turnservers: Type.Array(
      Type.Object({
        urls: Type.Array(Type.String()),
        username: Type.String(),
        credential: Type.String(),
      }),
      { description: 'TURN servers' },
    ),
    userId: Type.Union([Type.String({ description: 'User id of the current user' }), Type.Null()]),
  },
  { ref: 'SignalingSettings' },
)

export type SignalingSettings = Static<typeof SignalingSettingsSchema>

export const ThreadSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: 'Identifier of the thread' }),
    roomToken: Type.String({ description: 'Conversation token' }),
    title: Type.String({ description: 'Title of the thread' }),
    lastMessageId: Type.Integer({
      minimum: 0,
      description: 'ID of the last message in the thread',
    }),
    lastActivity: Type.Integer({
      minimum: 0,
      description: 'UNIX timestamp of the last activity in the thread',
    }),
    numReplies: Type.Integer({ minimum: 0, description: 'Number of replies in the thread' }),
  },
  { ref: 'Thread' },
)

export type Thread = Static<typeof ThreadSchema>

export const ThreadAttendeeSchema = Type.Object(
  {
    notificationLevel: Type.Union(
      [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
      {
        description:
          'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
      },
    ),
  },
  { ref: 'ThreadAttendee' },
)

export type ThreadAttendee = Static<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = Type.Object(
  {
    thread: ThreadSchema,
    attendee: ThreadAttendeeSchema,
    first: Type.Union([ChatMessageSchema, Type.Null()]),
    last: Type.Union([ChatMessageSchema, Type.Null()]),
  },
  { ref: 'ThreadInfo' },
)

export type ThreadInfo = Static<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
