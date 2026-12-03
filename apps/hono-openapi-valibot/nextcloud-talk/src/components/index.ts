import * as v from 'valibot'

export const ActorTypesSchema = v.pipe(
  v.picklist([
    'users',
    'groups',
    'guests',
    'emails',
    'circles',
    'bridged',
    'bots',
    'federated_users',
    'phones',
  ]),
  v.metadata({ ref: 'ActorTypes' }),
)

export type ActorTypes = v.InferOutput<typeof ActorTypesSchema>

export const BanSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the ban'),
    ),
    moderatorActorType: v.pipe(
      v.string(),
      v.description('Actor type of the moderator that banned the participant'),
    ),
    moderatorActorId: v.pipe(
      v.string(),
      v.description('Actor id of the moderator that banned the participant'),
    ),
    moderatorDisplayName: v.pipe(
      v.string(),
      v.description('Display name of the moderator that banned the participant'),
    ),
    bannedActorType: v.pipe(v.string(), v.description('Actor type of the banned participant')),
    bannedActorId: v.pipe(v.string(), v.description('Actor id of the banned participant')),
    bannedDisplayName: v.pipe(v.string(), v.description('Display name of the banned participant')),
    bannedTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp when the participant was banned'),
    ),
    internalNote: v.pipe(
      v.string(),
      v.description('Internal note for the moderator to remember the reason for the ban'),
    ),
  }),
  v.metadata({ ref: 'Ban' }),
)

export type Ban = v.InferOutput<typeof BanSchema>

export const RichObjectParameterSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        'Object type (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      ),
    ),
    id: v.pipe(v.string(), v.description('Object id')),
    name: v.pipe(v.string(), v.description('Visible name')),
    server: v.optional(v.pipe(v.string(), v.description('Server URL for federated users'))),
    link: v.optional(v.pipe(v.string(), v.description('URL of the object'))),
    'call-type': v.optional(
      v.pipe(v.picklist(['one2one', 'group', 'public']), v.description('Type of the call')),
    ),
    'icon-url': v.optional(v.pipe(v.string(), v.description('URL of the icon'))),
    'message-id': v.optional(
      v.pipe(v.string(), v.description('ID of a message that this object refers to')),
    ),
    boardname: v.optional(v.pipe(v.string(), v.description('Name of the Deck board'))),
    stackname: v.optional(v.pipe(v.string(), v.description('Name of the Deck stack'))),
    size: v.optional(v.pipe(v.string(), v.description('File size in bytes'))),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path of the file (for guests: relative to the folder share of the `link` when starting with a slash)',
        ),
      ),
    ),
    mimetype: v.optional(v.pipe(v.string(), v.description('Mimetype of the file'))),
    'preview-available': v.optional(
      v.pipe(
        v.picklist(['yes', 'no']),
        v.description('Whether a preview is available for the file'),
      ),
    ),
    'hide-download': v.optional(
      v.pipe(
        v.picklist(['yes', 'no']),
        v.description('Whether the download should be hidden for the file'),
      ),
    ),
    mtime: v.optional(
      v.pipe(v.string(), v.description('Modification time of the file as UNIX timestamp')),
    ),
    latitude: v.optional(v.pipe(v.string(), v.description('Latitude of a location'))),
    longitude: v.optional(v.pipe(v.string(), v.description('Longitude of a location'))),
    description: v.optional(v.pipe(v.string(), v.description('Description of the object'))),
    thumb: v.optional(v.pipe(v.string(), v.description('URL of a thumbnail'))),
    website: v.optional(v.pipe(v.string(), v.description('Website URL'))),
    visibility: v.optional(
      v.pipe(v.picklist(['0', '1']), v.description('Visibility of the object')),
    ),
    assignable: v.optional(
      v.pipe(v.picklist(['0', '1']), v.description('Whether the object is assignable')),
    ),
    conversation: v.optional(v.pipe(v.string(), v.description('Conversation token'))),
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the object for caching'))),
    permissions: v.optional(v.pipe(v.string(), v.description('Permissions for the file'))),
    width: v.optional(v.pipe(v.string(), v.description('Width of the object (e.g. image, video)'))),
    height: v.optional(
      v.pipe(v.string(), v.description('Height of the object (e.g. image, video)')),
    ),
    blurhash: v.optional(v.pipe(v.string(), v.description('Blurhash of the image'))),
  }),
  v.metadata({ ref: 'RichObjectParameter' }),
)

export type RichObjectParameter = v.InferOutput<typeof RichObjectParameterSchema>

export const BaseMessageSchema = v.pipe(
  v.object({
    actorDisplayName: v.pipe(
      v.string(),
      v.description(
        'Display name of the message author (can be empty for type `deleted_users` and `guests`)',
      ),
    ),
    actorId: v.pipe(v.string(), v.description('Actor id of the message author')),
    actorType: v.pipe(
      v.string(),
      v.description(
        'See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages)',
      ),
    ),
    expirationTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Unix time stamp when the message expires and should be removed from the clients UI without further note or warning (only available with `message-expiration` capability)',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'Message string with placeholders (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      ),
    ),
    messageParameters: v.pipe(
      v.record(v.string(), RichObjectParameterSchema),
      v.description(
        'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      ),
    ),
    messageType: v.pipe(
      v.string(),
      v.description(
        'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
      ),
    ),
    systemMessage: v.pipe(
      v.string(),
      v.description(
        'Empty for normal chat message or the type of the system message (untranslated)',
      ),
    ),
  }),
  v.metadata({ ref: 'BaseMessage' }),
)

export type BaseMessage = v.InferOutput<typeof BaseMessageSchema>

export const BotSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A longer description of the bot helping moderators to decide if they want to enable this bot',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique numeric identifier of the bot on this server'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Display name of the bot shown as author when it posts a message or reaction'),
    ),
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'One of the [Bot states](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-states)',
      ),
    ),
  }),
  v.metadata({ ref: 'Bot' }),
)

export type Bot = v.InferOutput<typeof BotSchema>

export const BotFeaturesSchema = v.pipe(
  v.object({
    features: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Feature flags enabled for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
      ),
    ),
  }),
  v.metadata({ ref: 'BotFeatures' }),
)

export type BotFeatures = v.InferOutput<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = v.pipe(
  v.intersect([
    BotSchema,
    v.object({
      error_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of consecutive errors'),
      ),
      features: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Feature flags for the bot (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#bot-features))',
        ),
      ),
      last_error_date: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('UNIX timestamp of the last error'),
      ),
      last_error_message: v.pipe(
        v.string(),
        v.description(
          'The last exception message or error response information when trying to reach the bot',
        ),
      ),
      url: v.pipe(v.string(), v.description('URL endpoint that is triggered by this bot')),
      url_hash: v.pipe(
        v.string(),
        v.description('Hash of the URL prefixed with `bot-` serves as `actorId`'),
      ),
    }),
  ]),
  v.metadata({ ref: 'BotWithDetails' }),
)

export type BotWithDetails = v.InferOutput<typeof BotWithDetailsSchema>

export const CallPeerSchema = v.pipe(
  v.object({
    actorId: v.pipe(
      v.string(),
      v.description('The user id, guest random id or email address of the attendee'),
    ),
    actorType: v.pipe(
      v.string(),
      v.description(
        'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    displayName: v.pipe(v.string(), v.description('The display name of the attendee')),
    lastPing: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the last ping of the user (should be used for sorting)'),
    ),
    sessionId: v.pipe(v.string(), v.description('up to 512 character long string')),
    token: v.pipe(v.string(), v.description('Conversation token')),
  }),
  v.metadata({ ref: 'CallPeer' }),
)

export type CallPeer = v.InferOutput<typeof CallPeerSchema>

export const CapabilitiesSchema = v.pipe(
  v.object({
    features: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('List of features available on the server'),
    ),
    'features-local': v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('List of features only available locally (not for federated conversations)'),
    ),
    config: v.object({
      attachments: v.object({
        allowed: v.pipe(
          v.boolean(),
          v.description('Whether file sharing is allowed in conversations'),
        ),
        folder: v.optional(
          v.pipe(
            v.string(),
            v.description("User's attachment folder (only available for logged in users)"),
          ),
        ),
        'conversation-subfolders': v.pipe(
          v.boolean(),
          v.description('Whether per-conversation subfolders are used for attachments'),
        ),
        'default-allow-edit': v.pipe(
          v.boolean(),
          v.description('Whether shared files are editable by default'),
        ),
        'default-original-quality': v.pipe(
          v.boolean(),
          v.description('Whether images are uploaded in original quality by default'),
        ),
      }),
      call: v.object({
        enabled: v.pipe(v.boolean(), v.description('Whether calls are enabled')),
        'breakout-rooms': v.pipe(v.boolean(), v.description('Whether breakout rooms are enabled')),
        recording: v.pipe(v.boolean(), v.description('Whether call recording is enabled')),
        'recording-consent': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Whether recording consent is required (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required))',
          ),
        ),
        'supported-reactions': v.pipe(
          v.array(v.string()),
          v.description('List of supported reaction emojis during calls'),
        ),
        'predefined-backgrounds': v.pipe(
          v.array(v.string()),
          v.description(
            'List of file names relative to the spreed/img/backgrounds/ web path, e.g. `2_home.jpg`',
          ),
        ),
        'predefined-backgrounds-v2': v.pipe(
          v.array(v.string()),
          v.description(
            'List of file paths relative to the server web root with leading slash, e.g. `/apps/spreed/img/backgrounds/2_home.jpg`',
          ),
        ),
        'can-upload-background': v.pipe(
          v.boolean(),
          v.description('Whether the user can upload custom virtual backgrounds'),
        ),
        'sip-enabled': v.pipe(v.boolean(), v.description('Whether SIP is enabled on the server')),
        'sip-dialout-enabled': v.pipe(
          v.boolean(),
          v.description('Whether SIP dial-out is enabled on the server'),
        ),
        'default-phone-region': v.pipe(
          v.string(),
          v.description('Default phone region of the server'),
        ),
        'can-enable-sip': v.pipe(
          v.boolean(),
          v.description('Whether the user can enable SIP for conversations'),
        ),
        'start-without-media': v.pipe(
          v.boolean(),
          v.description('Whether calls start without media by default'),
        ),
        'max-duration': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Maximum duration of a call in seconds, `0` means unlimited'),
        ),
        'blur-virtual-background': v.pipe(
          v.boolean(),
          v.description('Whether the blur virtual background is available'),
        ),
        'end-to-end-encryption': v.pipe(
          v.boolean(),
          v.description('Whether end-to-end encryption is available'),
        ),
        'live-transcription': v.pipe(
          v.boolean(),
          v.description('Whether live transcription is available'),
        ),
        'live-translation': v.pipe(
          v.boolean(),
          v.description('Whether live translation is available'),
        ),
        'live-transcription-target-language-id': v.pipe(
          v.string(),
          v.description('The default target language for live transcription'),
        ),
        'play-sounds': v.pipe(v.boolean(), v.description('Whether to play sounds for call events')),
        'grid-limit': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Maximum number of participants shown in the grid view'),
        ),
        'grid-limit-enforced': v.pipe(
          v.boolean(),
          v.description('Whether the grid limit is enforced by the server'),
        ),
        'external-call-service': v.optional(
          v.pipe(v.string(), v.description('URL of an external call service if one is used')),
        ),
      }),
      chat: v.object({
        'max-length': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Maximum length of a chat message'),
        ),
        'read-privacy': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Read privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-read-status-privacy))',
          ),
        ),
        'has-translation-providers': v.pipe(
          v.boolean(),
          v.description('Whether translation providers are available'),
        ),
        'has-translation-task-providers': v.pipe(
          v.boolean(),
          v.description('Whether translation task providers are available'),
        ),
        'typing-privacy': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Typing privacy setting for the user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-typing-privacy))',
          ),
        ),
        'summary-threshold': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Minimum number of chat messages before a summary can be generated'),
        ),
        style: v.pipe(
          v.picklist(['split', 'unified']),
          v.description(
            'Chat message rendering style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#chat-style))',
          ),
        ),
        'matterbridge-enabled': v.pipe(
          v.boolean(),
          v.description('Whether Matterbridge is enabled'),
        ),
        'mobile-preload-chat': v.pipe(
          v.boolean(),
          v.description('Whether mobile clients should preload the chat messages of conversations'),
        ),
      }),
      conversations: v.object({
        'can-create': v.pipe(
          v.boolean(),
          v.description('Whether the user can create conversations'),
        ),
        'force-passwords': v.pipe(
          v.boolean(),
          v.description('Whether passwords are enforced for public conversations'),
        ),
        'list-style': v.pipe(
          v.picklist(['two-lines', 'compact']),
          v.description(
            'Conversation list style (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-list-style))',
          ),
        ),
        'description-length': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Maximum length of a conversation description'),
        ),
        'retention-event': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Retention period for event conversations in seconds, `0` means no retention',
          ),
        ),
        'retention-phone': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Retention period for phone conversations in seconds, `0` means no retention',
          ),
        ),
        'retention-instant-meetings': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Retention period for instant meetings in seconds, `0` means no retention'),
        ),
        'retention-classified': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Retention period for classified conversations after a call in seconds, `0` means no retention',
          ),
        ),
        'sort-order': v.pipe(
          v.picklist(['activity', 'alphabetical']),
          v.description(
            'User selected sort order for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-sort-options))',
          ),
        ),
        'group-mode': v.pipe(
          v.picklist(['none', 'group-first', 'private-first']),
          v.description(
            'User selected grouping mode for conversations (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-group-mode))',
          ),
        ),
        unarchive: v.pipe(
          v.picklist(['never', 'mention', 'always']),
          v.description(
            'User selected mode when archived conversations are unarchived automatically (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversations-unarchive-mode))',
          ),
        ),
        'tags-show-unread': v.pipe(
          v.picklist(['never', 'mention', 'always']),
          v.description(
            'User selected mode when unread conversations are shown in collapsed conversation tags (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-tags-show-unread-mode))',
          ),
        ),
      }),
      federation: v.object({
        enabled: v.pipe(v.boolean(), v.description('Whether federation is enabled')),
        'incoming-enabled': v.pipe(
          v.boolean(),
          v.description('Whether incoming federation is enabled'),
        ),
        'outgoing-enabled': v.pipe(
          v.boolean(),
          v.description('Whether outgoing federation is enabled'),
        ),
        'only-trusted-servers': v.pipe(
          v.boolean(),
          v.description('Whether only trusted servers are allowed for federation'),
        ),
      }),
      matrix: v.object({
        enabled: v.pipe(v.boolean(), v.description('Whether Matrix accounts can be linked')),
      }),
      previews: v.object({
        'max-gif-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Maximum GIF file size in bytes for previews'),
        ),
      }),
      signaling: v.object({
        'session-ping-limit': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Maximum number of sessions that can be pinged in a single request'),
        ),
        mode: v.pipe(
          v.picklist(['internal', 'external']),
          v.description(
            'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
          ),
        ),
        'hello-v2-token-key': v.optional(
          v.pipe(v.string(), v.description('Public key for hello v2 authentication')),
        ),
      }),
      experiments: v.object({
        enabled: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Bit-flag of enabled experiments'),
        ),
      }),
      'feature-hints': v.object({
        current: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        hidden: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
      permissions: v.object({
        'max-default': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Maximum default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          ),
        ),
        'max-custom': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Maximum custom permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          ),
        ),
        default: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Server default permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
          ),
        ),
      }),
    }),
    'config-local': v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'Map of config keys that are only available locally (not for federated conversations)',
      ),
    ),
    version: v.pipe(v.string(), v.description('Version of the Talk app')),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The actor id of the suggestion')),
    label: v.pipe(v.string(), v.description('The display name of the suggestion')),
    source: v.pipe(
      v.string(),
      v.description('The source of the suggestion (e.g. `users`, `groups`, `calls`)'),
    ),
    mentionId: v.pipe(v.string(), v.description('The mention id to use for the mention')),
    details: v.optional(
      v.pipe(
        v.string(),
        v.description('Additional details of the suggestion (e.g. group description)'),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('User status of the suggestion'))),
    statusClearAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('UNIX timestamp when the user status will be cleared'),
      ),
    ),
    statusIcon: v.optional(v.pipe(v.nullable(v.string()), v.description('User status icon'))),
    statusMessage: v.optional(v.pipe(v.nullable(v.string()), v.description('User status message'))),
  }),
  v.metadata({ ref: 'ChatMentionSuggestion' }),
)

export type ChatMentionSuggestion = v.InferOutput<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      pinnedActorType: v.pipe(
        v.string(),
        v.description(
          'Actor type of the attendee that pinned the message - Required capability: `pinned-messages`',
        ),
      ),
      pinnedActorId: v.pipe(
        v.string(),
        v.description(
          'Actor ID of the attendee that pinned the message - Required capability: `pinned-messages`',
        ),
      ),
      pinnedActorDisplayName: v.pipe(
        v.string(),
        v.description(
          'Display name of the attendee that pinned the message - Required capability: `pinned-messages`',
        ),
      ),
      pinnedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp when the message was pinned - Required capability: `pinned-messages`',
        ),
      ),
      pinnedUntil: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp until when the message is pinned. If missing the message is pinned infinitely - Required capability: `pinned-messages`',
        ),
      ),
      threadId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
        ),
      ),
      threadTitle: v.pipe(
        v.string(),
        v.description(
          'Set when a thread is created with this message. If missing, no thread creation is associated with this message',
        ),
      ),
      actorRole: v.pipe(
        v.picklist(['owner', 'moderator']),
        v.description(
          'Role of the author at the time of posting. If missing, the author was a regular participant, the conversation has no ranks or the message predates it',
        ),
      ),
      replyToMessageId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message id',
        ),
      ),
      replyToConversationToken: v.pipe(
        v.string(),
        v.description(
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation token.",
        ),
      ),
      replyToConversationName: v.pipe(
        v.string(),
        v.description(
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's group conversation name",
        ),
      ),
      replyToActorDisplayName: v.pipe(
        v.string(),
        v.description(
          "Set only when a message in a convo is private replied on a 1-1 room. Represents the parent message's actor display name",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatMessageMetaData' }),
)

export type ChatMessageMetaData = v.InferOutput<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = v.pipe(
  v.intersect([
    BaseMessageSchema,
    v.object({
      deleted: v.optional(
        v.pipe(v.literal(true), v.description('Set to `true` when the message was deleted')),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the comment'),
      ),
      isReplyable: v.pipe(
        v.boolean(),
        v.description(
          'True if the user can post a reply to this message (only available with `chat-replies` capability)',
        ),
      ),
      markdown: v.pipe(
        v.boolean(),
        v.description('Whether the message should be rendered as markdown or shown as plain text'),
      ),
      reactions: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'An array map with relation between reaction emoji and total count of reactions with this emoji',
        ),
      ),
      reactionsSelf: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('When the user reacted this is the list of emojis the user reacted with'),
        ),
      ),
      referenceId: v.pipe(
        v.string(),
        v.description(
          'A reference string that was given while posting the message to be able to identify a sent message again (only available with `chat-reference-id` capability). For grouped file uploads support, expected format is `{sha256(uploadId)}-{order}`, matching /^[a-f0-9]{60}-[0-9]{3}$/',
        ),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Timestamp in seconds and UTC time zone'),
      ),
      token: v.pipe(v.string(), v.description('Conversation token')),
      lastEditActorDisplayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Display name of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
          ),
        ),
      ),
      lastEditActorId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Actor id of the last editing author (only available with `edit-messages` capability and when the message was actually edited)',
          ),
        ),
      ),
      lastEditActorType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Actor type of the last editing author - See [Constants - Actor types of chat messages](https://nextcloud-talk.readthedocs.io/en/latest/constants#actor-types-of-chat-messages) (only available with `edit-messages` capability and when the message was actually edited)',
          ),
        ),
      ),
      lastEditTimestamp: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Unix time stamp when the message was last edited (only available with `edit-messages` capability and when the message was actually edited)',
          ),
        ),
      ),
      silent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the message was sent silently (only available with `silent-send-state` capability)',
          ),
        ),
      ),
      threadId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Thread ID if this message is part of a thread'),
        ),
      ),
      isThread: v.optional(
        v.pipe(v.boolean(), v.description('Whether this message is the root of a thread')),
      ),
      threadTitle: v.optional(
        v.pipe(
          v.string(),
          v.description('Title of the thread if this message is the root of a thread'),
        ),
      ),
      threadReplies: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of replies in the thread if this message is the root of a thread'),
        ),
      ),
      metaData: v.optional(
        v.pipe(ChatMessageMetaDataSchema, v.description('Additional metadata of the message')),
      ),
    }),
  ]),
  v.metadata({ ref: 'ChatMessage' }),
)

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the parent comment'),
    ),
    deleted: v.pipe(v.literal(true), v.description('`true` when the parent is deleted')),
  }),
  v.metadata({ ref: 'DeletedChatMessage' }),
)

export type DeletedChatMessage = v.InferOutput<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = v.pipe(
  v.intersect([
    ChatMessageSchema,
    v.partial(v.object({ parent: v.union([ChatMessageSchema, DeletedChatMessageSchema]) })),
  ]),
  v.metadata({ ref: 'ChatMessageWithParent' }),
)

export type ChatMessageWithParent = v.InferOutput<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = v.InferOutput<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = v.pipe(
  v.object({
    messageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the message the reminder is for'),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp when the reminder should trigger'),
    ),
    token: v.pipe(v.string(), v.description('Conversation token')),
    userId: v.pipe(v.string(), v.description('User id of the user that set the reminder')),
  }),
  v.metadata({ ref: 'ChatReminder' }),
)

export type ChatReminder = v.InferOutput<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = v.pipe(
  v.object({
    actorDisplayName: v.pipe(v.string(), v.description('Display name of the message author')),
    actorId: v.pipe(v.string(), v.description('Actor id of the message author')),
    actorType: v.pipe(v.string(), v.description('Actor type of the message author')),
    message: v.pipe(v.string(), v.description('Message string with placeholders')),
    messageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the message the reminder is for'),
    ),
    messageParameters: v.pipe(
      v.record(v.string(), RichObjectParameterSchema),
      v.description(
        'Message parameters for `message` (see [Rich Object String](https://github.com/nextcloud/server/issues/1706))',
      ),
    ),
    reminderTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp when the reminder should trigger'),
    ),
    roomToken: v.pipe(v.string(), v.description('Conversation token')),
  }),
  v.metadata({ ref: 'ChatReminderUpcoming' }),
)

export type ChatReminderUpcoming = v.InferOutput<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = v.pipe(
  v.object({
    identifier: v.pipe(
      v.string(),
      v.description(
        'Identifier of the preset, currently known: default, forced, webinar, presentation, hallway',
      ),
    ),
    name: v.pipe(v.string(), v.description("Translated name of the preset in user's language")),
    description: v.pipe(
      v.string(),
      v.description("Translated description of the preset in user's language"),
    ),
    parameters: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('List of parameters that should be set'),
    ),
  }),
  v.metadata({ ref: 'ConversationPreset' }),
)

export type ConversationPreset = v.InferOutput<typeof ConversationPresetSchema>

export const ConversationTagSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('SnowflakeID')),
    name: v.pipe(v.string(), v.description('Display name')),
    sortOrder: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Sort order from 0 (top) to higher (bottom)'),
    ),
    collapsed: v.pipe(
      v.boolean(),
      v.description('Whether the tag list should be open or collapsed'),
    ),
    type: v.pipe(
      v.picklist(['custom', 'favorites', 'other']),
      v.description('favorites and other are special tags and have a fixed sorting position'),
    ),
  }),
  v.metadata({ ref: 'ConversationTag' }),
)

export type ConversationTag = v.InferOutput<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = v.pipe(
  v.object({
    principalUri: v.pipe(v.string(), v.description('Principal URI of the calendar owner')),
    calendarName: v.pipe(v.string(), v.description('Name of the calendar')),
    calendarColor: v.pipe(v.nullable(v.string()), v.description('Color of the calendar')),
  }),
  v.metadata({ ref: 'DashboardEventCalendar' }),
)

export type DashboardEventCalendar = v.InferOutput<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = v.pipe(
  v.object({
    calendars: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('List of calendar principal URIs this attachment belongs to'),
    ),
    fmttype: v.pipe(v.string(), v.description('MIME type of the attachment')),
    filename: v.pipe(v.string(), v.description('File name of the attachment')),
    fileid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File id of the attachment'),
    ),
    preview: v.pipe(
      v.boolean(),
      v.description('Whether a preview is available for the attachment'),
    ),
    previewLink: v.pipe(
      v.nullable(v.string()),
      v.description('Link to the preview of the attachment'),
    ),
  }),
  v.metadata({ ref: 'DashboardEventAttachment' }),
)

export type DashboardEventAttachment = v.InferOutput<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = v.pipe(
  v.object({
    calendars: v.pipe(
      v.pipe(v.array(DashboardEventCalendarSchema), v.minLength(1)),
      v.description('List of calendars this event belongs to'),
    ),
    eventName: v.pipe(v.string(), v.description('Name of the event')),
    eventDescription: v.pipe(v.nullable(v.string()), v.description('Description of the event')),
    eventAttachments: v.pipe(
      v.record(v.string(), DashboardEventAttachmentSchema),
      v.description('Attachments of the event'),
    ),
    eventLink: v.pipe(v.string(), v.description('Link to the event')),
    start: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp of the event start'),
    ),
    end: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp of the event end'),
    ),
    roomToken: v.pipe(v.string(), v.description('Conversation token')),
    roomAvatarVersion: v.pipe(
      v.string(),
      v.description('Version of conversation avatar for caching'),
    ),
    roomName: v.pipe(v.string(), v.description('Name of the conversation')),
    roomDisplayName: v.pipe(v.string(), v.description('Display name of the conversation')),
    roomType: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Type of the conversation (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#conversation-types))',
      ),
    ),
    roomActiveSince: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('UNIX timestamp since when a call is active, or null if no call'),
    ),
    invited: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Number of invited attendees'),
    ),
    accepted: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Number of accepted attendees'),
    ),
    tentative: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Number of tentative attendees'),
    ),
    declined: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Number of declined attendees'),
    ),
  }),
  v.metadata({ ref: 'DashboardEvent' }),
)

export type DashboardEvent = v.InferOutput<typeof DashboardEventSchema>

export const FederationInviteSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the invitation'),
    ),
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('State of the invitation'),
    ),
    localCloudId: v.pipe(v.string(), v.description('Cloud ID of the local user')),
    localToken: v.pipe(v.string(), v.description('Token of the local conversation')),
    remoteAttendeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Attendee ID on the remote server'),
    ),
    remoteServerUrl: v.pipe(v.string(), v.description('URL of the remote server')),
    remoteToken: v.pipe(v.string(), v.description('Token on the remote server')),
    roomName: v.pipe(v.string(), v.description('Name of the conversation on the remote server')),
    userId: v.pipe(v.string(), v.description('User id of the invited user')),
    inviterCloudId: v.pipe(v.string(), v.description('Cloud ID of the inviter')),
    inviterDisplayName: v.pipe(v.string(), v.description('Display name of the inviter')),
  }),
  v.metadata({ ref: 'FederationInvite' }),
)

export type FederationInvite = v.InferOutput<typeof FederationInviteSchema>

export const InvitationListSchema = v.pipe(
  v.partial(
    v.object({
      users: v.pipe(
        v.array(v.string()),
        v.description('List of user ids that could not be invited'),
      ),
      federated_users: v.pipe(
        v.array(v.string()),
        v.description('List of federated user ids that could not be invited'),
      ),
      groups: v.pipe(
        v.array(v.string()),
        v.description('List of group ids that could not be invited'),
      ),
      emails: v.pipe(
        v.array(v.string()),
        v.description('List of email addresses that could not be invited'),
      ),
      phones: v.pipe(
        v.array(v.string()),
        v.description('List of phone numbers that could not be invited'),
      ),
      teams: v.pipe(
        v.array(v.string()),
        v.description('List of team ids that could not be invited'),
      ),
    }),
  ),
  v.metadata({ ref: 'InvitationList' }),
)

export type InvitationList = v.InferOutput<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the language')),
    metadata: v.pipe(
      v.object({
        separator: v.pipe(v.string(), v.description('Word separator character')),
        rtl: v.pipe(v.boolean(), v.description('Whether the language is right-to-left')),
      }),
      v.description('Metadata of the language'),
    ),
  }),
  v.metadata({ ref: 'LiveTranscriptionLanguage' }),
)

export type LiveTranscriptionLanguage = v.InferOutput<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('SnowflakeID')),
    homeserverId: v.pipe(v.string(), v.description('SnowflakeID of the homeserver')),
    mxid: v.pipe(v.string(), v.description('Full Matrix user id, e.g. `@alice:example.org`')),
    deviceId: v.pipe(v.string(), v.description('Matrix device id of Talk')),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description(
        '0 = active, 1 = the homeserver rejected the access token and the user has to log in again',
      ),
    ),
    lastError: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Error reported by the homeserver when it rejected the access token or the last sync failed',
      ),
    ),
    lastSync: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of the last sync, `0` if it never synced'),
    ),
    verified: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether another device cross-signed the device of the server, null when encryption is not available on the server',
      ),
    ),
  }),
  v.metadata({ ref: 'MatrixAccount' }),
)

export type MatrixAccount = v.InferOutput<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = v.pipe(
  v.object({
    roomId: v.pipe(v.string(), v.description('Matrix room id, e.g. `!abc:example.org`')),
    alias: v.pipe(
      v.string(),
      v.description('Canonical alias, e.g. `#room:example.org`, empty when the room has none'),
    ),
    name: v.pipe(v.string(), v.description('Empty when the room has no name')),
    topic: v.string(),
    members: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Number of joined members'),
    ),
    joinRule: v.pipe(
      v.string(),
      v.description(
        'Join rule of the room, e.g. `public` or `knock`; rooms that are not `public` need an invite',
      ),
    ),
    token: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Token of the conversation when the room is already mirrored for the user, null otherwise',
      ),
    ),
  }),
  v.metadata({ ref: 'MatrixDirectoryRoom' }),
)

export type MatrixDirectoryRoom = v.InferOutput<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = v.pipe(
  v.object({
    mxid: v.pipe(v.string(), v.description('Full Matrix user id, e.g. `@alice:example.org`')),
    displayName: v.pipe(v.string(), v.description('Empty when the user has no display name')),
  }),
  v.metadata({ ref: 'MatrixDirectoryUser' }),
)

export type MatrixDirectoryUser = v.InferOutput<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('SnowflakeID')),
    name: v.string(),
    serverName: v.string(),
    baseUrl: v.string(),
    enabled: v.boolean(),
    specVersions: v.array(v.string()),
  }),
  v.metadata({ ref: 'MatrixHomeserver' }),
)

export type MatrixHomeserver = v.InferOutput<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Id of the identity provider on the homeserver, e.g. `oidc-github`'),
    ),
    name: v.pipe(v.string(), v.description('Name shown to users')),
  }),
  v.metadata({ ref: 'MatrixIdentityProvider' }),
)

export type MatrixIdentityProvider = v.InferOutput<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = v.pipe(
  v.intersect([
    MatrixHomeserverSchema,
    v.object({
      passwordLogin: v.pipe(
        v.boolean(),
        v.description('Whether the homeserver offers a password login'),
      ),
      ssoLogin: v.pipe(v.boolean(), v.description('Whether the homeserver offers single sign-on')),
      ssoProviders: v.pipe(
        v.array(MatrixIdentityProviderSchema),
        v.description(
          'Identity providers of the single sign-on, empty when the homeserver does not list them',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'MatrixLinkHomeserver' }),
)

export type MatrixLinkHomeserver = v.InferOutput<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = v.pipe(
  v.object({
    state: v.pipe(
      v.string(),
      v.description(
        'One of `requested`, `ready`, `started`, `accepted`, `keys_exchanged`, `mac_sent`, `done` and `cancelled`',
      ),
    ),
    emoji: v.pipe(
      v.array(v.object({ emoji: v.string(), name: v.string() })),
      v.description('Emoji to compare with the other device, once the keys were exchanged'),
    ),
    reason: v.pipe(v.nullable(v.string()), v.description('Why the verification was cancelled')),
  }),
  v.metadata({ ref: 'MatrixVerification' }),
)

export type MatrixVerification = v.InferOutput<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = v.pipe(
  v.array(v.record(v.string(), v.object({}))),
  v.metadata({ ref: 'MatterbridgeConfigFields' }),
)

export type MatterbridgeConfigFields = v.InferOutput<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether the bridge is enabled')),
    parts: v.pipe(MatterbridgeConfigFieldsSchema, v.description('Bridge configuration parts')),
    pid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Process ID of the Matterbridge process'),
    ),
  }),
  v.metadata({ ref: 'Matterbridge' }),
)

export type Matterbridge = v.InferOutput<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = v.pipe(
  v.object({
    log: v.pipe(v.string(), v.description('Log output of the Matterbridge process')),
    running: v.pipe(v.boolean(), v.description('Whether the Matterbridge process is running')),
  }),
  v.metadata({ ref: 'MatterbridgeProcessState' }),
)

export type MatterbridgeProcessState = v.InferOutput<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = v.pipe(
  v.intersect([MatterbridgeSchema, MatterbridgeProcessStateSchema]),
  v.metadata({ ref: 'MatterbridgeWithProcessState' }),
)

export type MatterbridgeWithProcessState = v.InferOutput<typeof MatterbridgeWithProcessStateSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const ParticipantSchema = v.pipe(
  v.object({
    actorId: v.pipe(v.string(), v.description('The unique identifier for the given actor type')),
    invitedActorId: v.optional(
      v.pipe(v.string(), v.description('The cloud id of the invited user')),
    ),
    actorType: v.pipe(
      v.string(),
      v.description(
        'Currently known `users|guests|emails|groups|circles` (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    attendeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique attendee id'),
    ),
    attendeePermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    attendeePin: v.pipe(
      v.string(),
      v.description(
        'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
      ),
    ),
    displayName: v.pipe(v.string(), v.description('Can be empty for guests')),
    inCall: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
      ),
    ),
    lastPing: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the last ping of the user (should be used for sorting)'),
    ),
    participantType: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Permissions level of the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
      ),
    ),
    permissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Combined final permissions for the participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    roomToken: v.pipe(
      v.string(),
      v.description('Only available with `breakout-rooms-v1` capability'),
    ),
    sessionIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of session ids, each are up to 512 character long strings, or empty if no session',
      ),
    ),
    actorAvatarVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Version of the actor's avatar, only for users. Passing it to the avatar endpoint allows a much longer cache lifetime",
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        ),
      ),
    ),
    statusClearAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        ),
      ),
    ),
    statusIcon: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        ),
      ),
    ),
    statusMessage: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available with `includeStatus=true`, for users with a set status and when there are less than 100 participants in the conversation',
        ),
      ),
    ),
    phoneNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
        ),
      ),
    ),
    callId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available with `sip-support-dialout` capability and only filled for moderators that are allowed to configure SIP for conversations',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Participant' }),
)

export type Participant = v.InferOutput<typeof ParticipantSchema>

export const PollDraftSchema = v.pipe(
  v.object({
    actorDisplayName: v.pipe(v.string(), v.description('Display name of the poll author')),
    actorId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Actor ID identifying the poll author'),
    ),
    actorType: v.pipe(
      ActorTypesSchema,
      v.description(
        'Actor type of the poll author (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('ID of the poll'),
    ),
    maxVotes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Maximum amount of options a user can vote for, `0` means unlimited'),
    ),
    options: v.pipe(v.array(v.string()), v.description('The options participants can vote for')),
    question: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The question of the poll'),
    ),
    resultMode: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description(
        'Result mode of the poll (see [Constants - Poll mode](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-mode))',
      ),
    ),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
      ),
      v.description(
        'Status of the poll (see [Constants - Poll status](https://nextcloud-talk.readthedocs.io/en/latest/constants#poll-status))',
      ),
    ),
  }),
  v.metadata({ ref: 'PollDraft' }),
)

export type PollDraft = v.InferOutput<typeof PollDraftSchema>

export const PollVoteSchema = v.pipe(
  v.object({
    actorDisplayName: v.pipe(
      v.string(),
      v.description('The display name of the participant that voted'),
    ),
    actorId: v.pipe(v.string(), v.description('The actor id of the participant that voted')),
    actorType: v.pipe(
      v.string(),
      v.description(
        'The actor type of the participant that voted (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    optionId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The option that was voted for'),
    ),
  }),
  v.metadata({ ref: 'PollVote' }),
)

export type PollVote = v.InferOutput<typeof PollVoteSchema>

export const PollSchema = v.pipe(
  v.intersect([
    PollDraftSchema,
    v.partial(
      v.object({
        details: v.pipe(
          v.array(PollVoteSchema),
          v.description(
            'Detailed list who voted for which option (only available for public closed polls)',
          ),
        ),
        numVoters: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'The number of unique voters that voted (only available when the actor voted on public poll or the poll is closed unless for the creator and moderators)',
          ),
        ),
        votedSelf: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Array of option ids the participant voted for'),
        ),
        votes: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            "Map with `'option-' + optionId` => number of votes (only available when the actor voted on public poll or the poll is closed)",
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Poll' }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const PublicCapabilitiesSchema = v.pipe(
  v.partial(v.object({ spreed: CapabilitiesSchema })),
  v.metadata({ ref: 'PublicCapabilities' }),
)

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ReactionSchema = v.pipe(
  v.object({
    actorDisplayName: v.pipe(v.string(), v.description('Display name of the reaction author')),
    actorId: v.pipe(v.string(), v.description('Actor id of the reacting participant')),
    actorType: v.pipe(v.string(), v.description('`guests` or `users`')),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp in seconds and UTC time zone'),
    ),
  }),
  v.metadata({ ref: 'Reaction' }),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const RoomLastMessageSchema = v.pipe(
  v.union([ChatMessageSchema, BaseMessageSchema]),
  v.metadata({ ref: 'RoomLastMessage' }),
)

export type RoomLastMessage = v.InferOutput<typeof RoomLastMessageSchema>

export const RoomSchema = v.pipe(
  v.object({
    actorId: v.pipe(v.string(), v.description('The unique identifier for the given actor type')),
    invitedActorId: v.optional(
      v.pipe(v.string(), v.description('The cloud id of the invited user')),
    ),
    actorType: v.pipe(
      v.string(),
      v.description(
        'Actor type of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    attendeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique attendee id'),
    ),
    attendeePermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Dedicated permissions for the current participant, if not `Custom` this are not the resulting permissions (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    attendeePin: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique dial-in authentication code for this user, when the conversation has SIP enabled (see `sipEnabled` attribute)',
      ),
    ),
    avatarVersion: v.pipe(
      v.string(),
      v.description(
        'Version of conversation avatar used to easier expiration of the avatar in case a moderator updates it, since the avatar endpoint should be cached for 24 hours. (only available with `avatar` capability)',
      ),
    ),
    breakoutRoomMode: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Breakout room configuration mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-modes)) (only available with `breakout-rooms-v1` capability)',
      ),
    ),
    breakoutRoomStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Breakout room status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#breakout-room-status)) (only available with `breakout-rooms-v1` capability)',
      ),
    ),
    callFlag: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Combined flag of all participants in the current call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag), only available with `conversation-call-flags` capability)',
      ),
    ),
    callPermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Call permissions, if not `Custom` this are not the resulting permissions, if set they will reset after the end of the call (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    callRecording: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([
          v.literal(0n),
          v.literal(1n),
          v.literal(2n),
          v.literal(3n),
          v.literal(4n),
          v.literal(5n),
        ]),
      ),
      v.description(
        'Type of call recording (see [Constants - Call recording status](https://nextcloud-talk.readthedocs.io/en/latest/constants#call-recording-status)) (only available with `recording-v1` capability)',
      ),
    ),
    callStartTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Timestamp when the call was started (only available with `recording-v1` capability)',
      ),
    ),
    canDeleteConversation: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the user can delete the conversation for everyone (not possible without moderator permissions or in one-to-one conversations)',
      ),
    ),
    canEnableSIP: v.pipe(
      v.boolean(),
      v.description(
        'Whether the given user can enable SIP for this conversation. Note that when the token is not-numeric only, SIP can not be enabled even if the user is permitted and a moderator of the conversation',
      ),
    ),
    canLeaveConversation: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the user can leave the conversation (not possible for the last user with moderator permissions)',
      ),
    ),
    canStartCall: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the user can start a new call in this conversation (joining is always possible) (only available with `start-call-flag` capability)',
      ),
    ),
    defaultPermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Default permissions for new participants (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Description of the conversation (can also be empty) (only available with `room-description` capability)',
      ),
    ),
    displayName: v.pipe(
      v.string(),
      v.description('`name` if non-empty, otherwise it falls back to a list of participants'),
    ),
    hasCall: v.pipe(v.boolean(), v.description('Flag if the conversation has an active call')),
    hasPassword: v.pipe(v.boolean(), v.description('Flag if the conversation has a password')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the conversation'),
    ),
    isCustomAvatar: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the conversation has a custom avatar (only available with `avatar` capability)',
      ),
    ),
    isFavorite: v.pipe(
      v.boolean(),
      v.description('Flag if the conversation is favorited by the user'),
    ),
    lastActivity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Timestamp of the last activity in the conversation, in seconds and UTC time zone',
      ),
    ),
    lastCommonReadMessage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'ID of the last message read by every user that has read privacy set to public in a room. When the user themself has it set to private the value is `0` (only available with `chat-read-status` capability)',
      ),
    ),
    lastMessage: v.optional(
      v.pipe(
        RoomLastMessageSchema,
        v.description(
          'Last message in a conversation if available, otherwise empty. **Note:** Even when given the message will not contain the `parent` or `reactionsSelf` attribute due to performance reasons',
        ),
      ),
    ),
    lastPing: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("Timestamp of the user's session making the request"),
    ),
    lastReadMessage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'ID of the last read message in a room (only available with `chat-read-marker` capability)',
      ),
    ),
    listable: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Listable scope for the room (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#listable-scope)) (only available with `listable-rooms` capability)',
      ),
    ),
    liveTranscriptionLanguageId: v.pipe(
      v.string(),
      v.description('ID of the language to use for live transcriptions in the room,'),
    ),
    lobbyState: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Webinar lobby restriction (0-1), if the participant is a moderator they can always join the conversation (only available with `webinary-lobby` capability) (See [Webinar lobby states](https://nextcloud-talk.readthedocs.io/en/latest/constants#webinar-lobby-states))',
      ),
    ),
    lobbyTimer: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Timestamp when the lobby will be automatically disabled (only available with `webinary-lobby` capability)',
      ),
    ),
    mentionPermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description(
        'Whether all participants can mention using `@all` or only moderators (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#mention-permissions)) (only available with `mention-permissions` capability)',
      ),
    ),
    messageExpiration: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The message expiration time in seconds in this chat. Zero if disabled. (only available with `message-expiration` capability)',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the conversation (can also be empty)')),
    notificationCalls: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The call notification level for the user (see [Participant call notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-call-notification-levels))',
      ),
    ),
    notificationLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The notification level for the user (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
      ),
    ),
    objectId: v.pipe(
      v.string(),
      v.description(
        'See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types) documentation for explanation',
      ),
    ),
    objectType: v.pipe(
      v.string(),
      v.description(
        'The type of object that the conversation is associated with (See [Object types](https://nextcloud-talk.readthedocs.io/en/latest/constants#object-types))',
      ),
    ),
    participantFlags: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        '"In call" flags of the user\'s session making the request (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag)) (only available with `in-call-flags` capability)',
      ),
    ),
    participantType: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Permissions level of the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-types))',
      ),
    ),
    permissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Combined final permissions for the current participant, permissions are picked in order of attendee then call then default and the first which is `Custom` will apply (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    readOnly: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Read-only state for the current user (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#read-only-states)) (only available with `read-only-rooms` capability)',
      ),
    ),
    recordingConsent: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Whether recording consent is required before joining a call (Only 0 and 1 will be returned, see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#recording-consent-required)) (only available with `recording-consent` capability)',
      ),
    ),
    remoteServer: v.optional(v.string()),
    remoteToken: v.optional(v.string()),
    sessionId: v.pipe(
      v.string(),
      v.description(
        "`'0'` if not connected, otherwise an up to 512 character long string that is the identifier of the user's session making the request. Should only be used to pre-check if the user joined already with this session, but this might be outdated by the time of usage, so better check via [Get list of participants in a conversation](https://nextcloud-talk.readthedocs.io/en/latest/participant/#get-list-of-participants-in-a-conversation)",
      ),
    ),
    sipEnabled: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'SIP enable status (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#sip-states))',
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status',
        ),
      ),
    ),
    statusClearAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        ),
      ),
    ),
    statusIcon: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        ),
      ),
    ),
    statusMessage: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Only available for one-to-one conversations, when `includeStatus=true` is set and the user has a status, can still be null even with a status',
        ),
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Token identifier of the conversation which is used for further interaction'),
    ),
    type: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'See list of conversation types in the [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-types)',
      ),
    ),
    unreadMention: v.pipe(
      v.boolean(),
      v.description('Flag if the user was mentioned since their last visit'),
    ),
    unreadMentionDirect: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the user was mentioned directly (ignoring `@all` mentions) since their last visit (only available with `direct-mention-flag` capability)',
      ),
    ),
    unreadMessages: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Number of unread chat messages in the conversation (only available with `chat-v2` capability)',
      ),
    ),
    isArchived: v.pipe(
      v.boolean(),
      v.description(
        'Flag if the conversation is archived by the user (only available with `archived-conversations-v2` capability)',
      ),
    ),
    isImportant: v.pipe(
      v.boolean(),
      v.description('Required capability: `important-conversations`'),
    ),
    isSensitive: v.pipe(
      v.boolean(),
      v.description('Required capability: `sensitive-conversations`'),
    ),
    tagIds: v.pipe(
      v.array(v.string()),
      v.description(
        'IDs of the custom tags this conversation is marked with (only available with `conversation-tags` capability)',
      ),
    ),
    lastPinnedId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Required capability: `pinned-messages`'),
    ),
    hiddenPinnedId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Required capability: `pinned-messages`'),
    ),
    hasScheduledMessages: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Required capability: `scheduled-messages` (local)'),
    ),
    attributes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Bit-flag of enabled attributes of this conversation (only available with capability: `conversation-attributes`). See [attributes list](https://nextcloud-talk.readthedocs.io/en/latest/constants/#conversation-attributes) for details',
      ),
    ),
    muteUntil: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Required capability: `mute-conversations`. Timestamp until the conversation is muted, i.e. not receiving chat notifications',
      ),
    ),
  }),
  v.metadata({ ref: 'Room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = v.pipe(
  v.intersect([
    RoomSchema,
    v.object({
      invalidParticipants: v.pipe(
        InvitationListSchema,
        v.description('List of participants that could not be invited grouped by source type'),
      ),
    }),
  ]),
  v.metadata({ ref: 'RoomWithInvalidInvitations' }),
)

export type RoomWithInvalidInvitations = v.InferOutput<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('SnowflakeID')),
    actorId: v.pipe(v.string(), v.description('Actor id of the message author')),
    actorType: v.pipe(v.string(), v.description('Actor type of the message author')),
    threadId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Thread ID if the scheduled message is for a thread'),
    ),
    threadTitle: v.optional(
      v.pipe(
        v.string(),
        v.description('Title of the thread if the scheduled message is for a thread'),
      ),
    ),
    parent: v.optional(
      v.pipe(
        ChatMessageSchema,
        v.description('Parent message if the scheduled message is a reply'),
      ),
    ),
    message: v.pipe(v.string(), v.description('Message string with placeholders')),
    messageType: v.pipe(
      v.string(),
      v.description(
        'Currently known types are `comment`, `comment_deleted`, `system` and `command`',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp when the scheduled message was created'),
    ),
    sendAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('UNIX timestamp when the message should be sent'),
    ),
    silent: v.pipe(
      v.boolean(),
      v.description(
        'Whether the message should be sent silently without creating chat notifications',
      ),
    ),
    originalSendAt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Set only if sending failed to persist the original timestamp and expose it'),
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduledMessage' }),
)

export type ScheduledMessage = v.InferOutput<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = v.pipe(
  v.object({
    server: v.pipe(v.string(), v.description('URL of the signaling server for federation')),
    nextcloudServer: v.pipe(
      v.string(),
      v.description('URL of the Nextcloud server for federation'),
    ),
    joinAuthParams: v.optional(
      v.pipe(
        v.object({ token: v.string() }),
        v.description('Authentication parameters for the federation join request'),
      ),
    ),
    helloAuthParams: v.pipe(
      v.object({ token: v.string() }),
      v.description('Authentication parameters for the hello request'),
    ),
    roomId: v.pipe(v.string(), v.description('Room id on the federated server')),
  }),
  v.metadata({ ref: 'SignalingFederationSettings' }),
)

export type SignalingFederationSettings = v.InferOutput<typeof SignalingFederationSettingsSchema>

export const SignalingSessionSchema = v.pipe(
  v.object({
    actorId: v.pipe(v.string(), v.description('The unique identifier for the given actor type')),
    actorType: v.pipe(
      v.string(),
      v.description(
        'Actor type of the attendee (see [Constants - Attendee types](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-types))',
      ),
    ),
    inCall: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Call flags the user joined with (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-in-call-flag))',
      ),
    ),
    lastPing: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the last ping of the user'),
    ),
    participantPermissions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Combined final permissions for the participant (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#attendee-permissions))',
      ),
    ),
    roomId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the conversation'),
    ),
    sessionId: v.pipe(v.string(), v.description('up to 512 character long string')),
    userId: v.pipe(v.string(), v.description('User id of the participant (empty for guests)')),
  }),
  v.metadata({ ref: 'SignalingSession' }),
)

export type SignalingSession = v.InferOutput<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = v.pipe(
  v.object({
    federation: v.pipe(
      v.nullable(SignalingFederationSettingsSchema),
      v.description('Federation signaling settings, or null if not federated'),
    ),
    helloAuthParams: v.optional(
      v.pipe(
        v.object({
          '1.0': v.object({ userid: v.nullable(v.string()), ticket: v.string() }),
          '2.0': v.object({ token: v.string() }),
        }),
        v.description('Authentication parameters for the hello request'),
      ),
    ),
    hideWarning: v.pipe(
      v.boolean(),
      v.description('Whether the warning about the signaling server should be hidden'),
    ),
    server: v.pipe(v.string(), v.description('URL of the signaling server')),
    signalingMode: v.pipe(
      v.string(),
      v.description(
        'Signaling mode (see [constants list](https://nextcloud-talk.readthedocs.io/en/latest/constants#signaling-modes))',
      ),
    ),
    sipDialinInfo: v.pipe(v.string(), v.description('SIP dial-in information')),
    stunservers: v.pipe(
      v.array(v.object({ urls: v.array(v.string()) })),
      v.description('STUN servers'),
    ),
    ticket: v.optional(
      v.pipe(v.string(), v.description('Authentication ticket for the signaling server')),
    ),
    turnservers: v.pipe(
      v.array(
        v.object({ urls: v.array(v.string()), username: v.string(), credential: v.string() }),
      ),
      v.description('TURN servers'),
    ),
    userId: v.pipe(v.nullable(v.string()), v.description('User id of the current user')),
  }),
  v.metadata({ ref: 'SignalingSettings' }),
)

export type SignalingSettings = v.InferOutput<typeof SignalingSettingsSchema>

export const ThreadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('Identifier of the thread'),
    ),
    roomToken: v.pipe(v.string(), v.description('Conversation token')),
    title: v.pipe(v.string(), v.description('Title of the thread')),
    lastMessageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('ID of the last message in the thread'),
    ),
    lastActivity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('UNIX timestamp of the last activity in the thread'),
    ),
    numReplies: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Number of replies in the thread'),
    ),
  }),
  v.metadata({ ref: 'Thread' }),
)

export type Thread = v.InferOutput<typeof ThreadSchema>

export const ThreadAttendeeSchema = v.pipe(
  v.object({
    notificationLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n)]),
      ),
      v.description(
        'The notification level for the user in this thread (See [Participant notification levels](https://nextcloud-talk.readthedocs.io/en/latest/constants#participant-notification-levels))',
      ),
    ),
  }),
  v.metadata({ ref: 'ThreadAttendee' }),
)

export type ThreadAttendee = v.InferOutput<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = v.pipe(
  v.object({
    thread: v.pipe(ThreadSchema, v.description('Thread details')),
    attendee: v.pipe(
      ThreadAttendeeSchema,
      v.description('Attendee details for the current user in this thread'),
    ),
    first: v.pipe(
      v.nullable(ChatMessageSchema),
      v.description('First message in the thread (root message)'),
    ),
    last: v.pipe(v.nullable(ChatMessageSchema), v.description('Last message in the thread')),
  }),
  v.metadata({ ref: 'ThreadInfo' }),
)

export type ThreadInfo = v.InferOutput<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
