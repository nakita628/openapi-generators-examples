import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActorTypesSchema = v.picklist([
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

export type ActorTypes = v.InferOutput<typeof ActorTypesSchema>

export const BanSchema = v.object({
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
})

export type Ban = v.InferOutput<typeof BanSchema>

export const RichObjectParameterSchema = v.object({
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
    v.pipe(v.picklist(['yes', 'no']), v.description('Whether a preview is available for the file')),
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
  visibility: v.optional(v.pipe(v.picklist(['0', '1']), v.description('Visibility of the object'))),
  assignable: v.optional(
    v.pipe(v.picklist(['0', '1']), v.description('Whether the object is assignable')),
  ),
  conversation: v.optional(v.pipe(v.string(), v.description('Conversation token'))),
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the object for caching'))),
  permissions: v.optional(v.pipe(v.string(), v.description('Permissions for the file'))),
  width: v.optional(v.pipe(v.string(), v.description('Width of the object (e.g. image, video)'))),
  height: v.optional(v.pipe(v.string(), v.description('Height of the object (e.g. image, video)'))),
  blurhash: v.optional(v.pipe(v.string(), v.description('Blurhash of the image'))),
})

export type RichObjectParameter = v.InferOutput<typeof RichObjectParameterSchema>

export const BaseMessageSchema = v.object({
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
    v.description('Currently known types are `comment`, `comment_deleted`, `system` and `command`'),
  ),
  systemMessage: v.pipe(
    v.string(),
    v.description('Empty for normal chat message or the type of the system message (untranslated)'),
  ),
})

export type BaseMessage = v.InferOutput<typeof BaseMessageSchema>

export const BotSchema = v.object({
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
})

export type Bot = v.InferOutput<typeof BotSchema>

export const BotFeaturesSchema = v.object({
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
})

export type BotFeatures = v.InferOutput<typeof BotFeaturesSchema>

export const BotWithDetailsSchema = v.intersect([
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
])

export type BotWithDetails = v.InferOutput<typeof BotWithDetailsSchema>

export const CallPeerSchema = v.object({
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
})

export type CallPeer = v.InferOutput<typeof CallPeerSchema>

export const CapabilitiesSchema = v.object({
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
      'matterbridge-enabled': v.pipe(v.boolean(), v.description('Whether Matterbridge is enabled')),
      'mobile-preload-chat': v.pipe(
        v.boolean(),
        v.description('Whether mobile clients should preload the chat messages of conversations'),
      ),
    }),
    conversations: v.object({
      'can-create': v.pipe(v.boolean(), v.description('Whether the user can create conversations')),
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
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ChatMentionSuggestionSchema = v.object({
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
})

export type ChatMentionSuggestion = v.InferOutput<typeof ChatMentionSuggestionSchema>

export const ChatMessageMetaDataSchema = v.partial(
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
)

export type ChatMessageMetaData = v.InferOutput<typeof ChatMessageMetaDataSchema>

export const ChatMessageSchema = v.intersect([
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
])

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const DeletedChatMessageSchema = v.object({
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
})

export type DeletedChatMessage = v.InferOutput<typeof DeletedChatMessageSchema>

export const ChatMessageWithParentSchema = v.intersect([
  ChatMessageSchema,
  v.partial(v.object({ parent: v.union([ChatMessageSchema, DeletedChatMessageSchema]) })),
])

export type ChatMessageWithParent = v.InferOutput<typeof ChatMessageWithParentSchema>

export const ChatProxyMessageSchema = BaseMessageSchema

export type ChatProxyMessage = v.InferOutput<typeof ChatProxyMessageSchema>

export const ChatReminderSchema = v.object({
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
})

export type ChatReminder = v.InferOutput<typeof ChatReminderSchema>

export const ChatReminderUpcomingSchema = v.object({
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
})

export type ChatReminderUpcoming = v.InferOutput<typeof ChatReminderUpcomingSchema>

export const ConversationPresetSchema = v.object({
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
})

export type ConversationPreset = v.InferOutput<typeof ConversationPresetSchema>

export const ConversationTagSchema = v.object({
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
  collapsed: v.pipe(v.boolean(), v.description('Whether the tag list should be open or collapsed')),
  type: v.pipe(
    v.picklist(['custom', 'favorites', 'other']),
    v.description('favorites and other are special tags and have a fixed sorting position'),
  ),
})

export type ConversationTag = v.InferOutput<typeof ConversationTagSchema>

export const DashboardEventCalendarSchema = v.object({
  principalUri: v.pipe(v.string(), v.description('Principal URI of the calendar owner')),
  calendarName: v.pipe(v.string(), v.description('Name of the calendar')),
  calendarColor: v.pipe(v.nullable(v.string()), v.description('Color of the calendar')),
})

export type DashboardEventCalendar = v.InferOutput<typeof DashboardEventCalendarSchema>

export const DashboardEventAttachmentSchema = v.object({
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
  preview: v.pipe(v.boolean(), v.description('Whether a preview is available for the attachment')),
  previewLink: v.pipe(
    v.nullable(v.string()),
    v.description('Link to the preview of the attachment'),
  ),
})

export type DashboardEventAttachment = v.InferOutput<typeof DashboardEventAttachmentSchema>

export const DashboardEventSchema = v.object({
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
})

export type DashboardEvent = v.InferOutput<typeof DashboardEventSchema>

export const FederationInviteSchema = v.object({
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
})

export type FederationInvite = v.InferOutput<typeof FederationInviteSchema>

export const InvitationListSchema = v.partial(
  v.object({
    users: v.pipe(v.array(v.string()), v.description('List of user ids that could not be invited')),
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
    teams: v.pipe(v.array(v.string()), v.description('List of team ids that could not be invited')),
  }),
)

export type InvitationList = v.InferOutput<typeof InvitationListSchema>

export const LiveTranscriptionLanguageSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the language')),
  metadata: v.pipe(
    v.object({
      separator: v.pipe(v.string(), v.description('Word separator character')),
      rtl: v.pipe(v.boolean(), v.description('Whether the language is right-to-left')),
    }),
    v.description('Metadata of the language'),
  ),
})

export type LiveTranscriptionLanguage = v.InferOutput<typeof LiveTranscriptionLanguageSchema>

export const MatrixAccountSchema = v.object({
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
})

export type MatrixAccount = v.InferOutput<typeof MatrixAccountSchema>

export const MatrixDirectoryRoomSchema = v.object({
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
})

export type MatrixDirectoryRoom = v.InferOutput<typeof MatrixDirectoryRoomSchema>

export const MatrixDirectoryUserSchema = v.object({
  mxid: v.pipe(v.string(), v.description('Full Matrix user id, e.g. `@alice:example.org`')),
  displayName: v.pipe(v.string(), v.description('Empty when the user has no display name')),
})

export type MatrixDirectoryUser = v.InferOutput<typeof MatrixDirectoryUserSchema>

export const MatrixHomeserverSchema = v.object({
  id: v.pipe(v.string(), v.description('SnowflakeID')),
  name: v.string(),
  serverName: v.string(),
  baseUrl: v.string(),
  enabled: v.boolean(),
  specVersions: v.array(v.string()),
})

export type MatrixHomeserver = v.InferOutput<typeof MatrixHomeserverSchema>

export const MatrixIdentityProviderSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Id of the identity provider on the homeserver, e.g. `oidc-github`'),
  ),
  name: v.pipe(v.string(), v.description('Name shown to users')),
})

export type MatrixIdentityProvider = v.InferOutput<typeof MatrixIdentityProviderSchema>

export const MatrixLinkHomeserverSchema = v.intersect([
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
])

export type MatrixLinkHomeserver = v.InferOutput<typeof MatrixLinkHomeserverSchema>

export const MatrixVerificationSchema = v.object({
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
})

export type MatrixVerification = v.InferOutput<typeof MatrixVerificationSchema>

export const MatterbridgeConfigFieldsSchema = v.array(v.record(v.string(), v.object({})))

export type MatterbridgeConfigFields = v.InferOutput<typeof MatterbridgeConfigFieldsSchema>

export const MatterbridgeSchema = v.object({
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
})

export type Matterbridge = v.InferOutput<typeof MatterbridgeSchema>

export const MatterbridgeProcessStateSchema = v.object({
  log: v.pipe(v.string(), v.description('Log output of the Matterbridge process')),
  running: v.pipe(v.boolean(), v.description('Whether the Matterbridge process is running')),
})

export type MatterbridgeProcessState = v.InferOutput<typeof MatterbridgeProcessStateSchema>

export const MatterbridgeWithProcessStateSchema = v.intersect([
  MatterbridgeSchema,
  MatterbridgeProcessStateSchema,
])

export type MatterbridgeWithProcessState = v.InferOutput<typeof MatterbridgeWithProcessStateSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const ParticipantSchema = v.object({
  actorId: v.pipe(v.string(), v.description('The unique identifier for the given actor type')),
  invitedActorId: v.optional(v.pipe(v.string(), v.description('The cloud id of the invited user'))),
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
})

export type Participant = v.InferOutput<typeof ParticipantSchema>

export const PollDraftSchema = v.object({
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
})

export type PollDraft = v.InferOutput<typeof PollDraftSchema>

export const PollVoteSchema = v.object({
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
})

export type PollVote = v.InferOutput<typeof PollVoteSchema>

export const PollSchema = v.intersect([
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
])

export type Poll = v.InferOutput<typeof PollSchema>

export const PublicCapabilitiesSchema = v.partial(v.object({ spreed: CapabilitiesSchema }))

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ReactionSchema = v.object({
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
})

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const RoomLastMessageSchema = v.union([ChatMessageSchema, BaseMessageSchema])

export type RoomLastMessage = v.InferOutput<typeof RoomLastMessageSchema>

export const RoomSchema = v.object({
  actorId: v.pipe(v.string(), v.description('The unique identifier for the given actor type')),
  invitedActorId: v.optional(v.pipe(v.string(), v.description('The cloud id of the invited user'))),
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
  isImportant: v.pipe(v.boolean(), v.description('Required capability: `important-conversations`')),
  isSensitive: v.pipe(v.boolean(), v.description('Required capability: `sensitive-conversations`')),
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
})

export type Room = v.InferOutput<typeof RoomSchema>

export const RoomWithInvalidInvitationsSchema = v.intersect([
  RoomSchema,
  v.object({
    invalidParticipants: v.pipe(
      InvitationListSchema,
      v.description('List of participants that could not be invited grouped by source type'),
    ),
  }),
])

export type RoomWithInvalidInvitations = v.InferOutput<typeof RoomWithInvalidInvitationsSchema>

export const ScheduledMessageSchema = v.object({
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
    v.pipe(ChatMessageSchema, v.description('Parent message if the scheduled message is a reply')),
  ),
  message: v.pipe(v.string(), v.description('Message string with placeholders')),
  messageType: v.pipe(
    v.string(),
    v.description('Currently known types are `comment`, `comment_deleted`, `system` and `command`'),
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
})

export type ScheduledMessage = v.InferOutput<typeof ScheduledMessageSchema>

export const SignalingFederationSettingsSchema = v.object({
  server: v.pipe(v.string(), v.description('URL of the signaling server for federation')),
  nextcloudServer: v.pipe(v.string(), v.description('URL of the Nextcloud server for federation')),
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
})

export type SignalingFederationSettings = v.InferOutput<typeof SignalingFederationSettingsSchema>

export const SignalingSessionSchema = v.object({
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
})

export type SignalingSession = v.InferOutput<typeof SignalingSessionSchema>

export const SignalingSettingsSchema = v.object({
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
    v.array(v.object({ urls: v.array(v.string()), username: v.string(), credential: v.string() })),
    v.description('TURN servers'),
  ),
  userId: v.pipe(v.nullable(v.string()), v.description('User id of the current user')),
})

export type SignalingSettings = v.InferOutput<typeof SignalingSettingsSchema>

export const ThreadSchema = v.object({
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
})

export type Thread = v.InferOutput<typeof ThreadSchema>

export const ThreadAttendeeSchema = v.object({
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
})

export type ThreadAttendee = v.InferOutput<typeof ThreadAttendeeSchema>

export const ThreadInfoSchema = v.object({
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
})

export type ThreadInfo = v.InferOutput<typeof ThreadInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    darkTheme: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    emoji: v.pipe(v.string(), v.description('Emoji')),
    color: v.optional(v.pipe(v.nullable(v.string()), v.description('Color of the emoji'))),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    mxid: v.string(),
    darkTheme: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BanSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    actorType: v.pipe(
      v.picklist(['users', 'guests', 'emails', 'ip']),
      v.description('Type of actor to ban, or `ip` when banning a clients remote address'),
    ),
    actorId: v.pipe(
      v.string(),
      v.description('Actor ID or the IP address or range in case of type `ip`'),
    ),
    internalNote: v.pipe(
      v.optional(v.string(), ''),
      v.description('Optional internal note (max. 4000 characters)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BanSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    banId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    botId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    botId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    mode: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n)]),
      ),
      v.description('Mode of the breakout rooms'),
    ),
    amount: v.pipe(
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
        v.maxValue(20n),
      ),
      v.description(
        'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
      ),
    ),
    attendeeMap: v.pipe(
      v.optional(v.string(), '[]'),
      v.description('Mapping of the attendees to breakout rooms'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ message: v.pipe(v.string(), v.description('Message to broadcast')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    attendeeMap: v.pipe(
      v.string(),
      v.description('JSON encoded mapping of the attendees to breakout rooms `array<int, int>`'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ target: v.pipe(v.string(), v.description('Target breakout room')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CallPeerSchema) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    flags: v.pipe(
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
        v.maxValue(15n),
      ),
      v.description('New flags'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    flags: v.pipe(
      v.optional(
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
            v.minValue(0n),
            v.maxValue(15n),
          ),
        ),
        null,
      ),
      v.description('In-Call flags'),
    ),
    silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
    recordingConsent: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
      ),
    ),
    silentFor: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('Send no call notification for previous participants'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({ format: v.optional(v.literal('csv'), 'csv') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    sessionId: v.pipe(v.string(), v.description('Federated session id to update the flags with')),
    flags: v.pipe(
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
        v.maxValue(15n),
      ),
      v.description('New flags'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    sessionId: v.pipe(v.string(), v.description('Federated session id to join with')),
    flags: v.pipe(
      v.optional(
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
            v.minValue(0n),
            v.maxValue(15n),
          ),
        ),
        null,
      ),
      v.description('In-Call flags'),
    ),
    silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
    recordingConsent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Agreement to be recorded'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({ sessionId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    attendeeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    attendeeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    lookIntoFuture: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n)]),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(200n),
      ),
      '100',
    ),
    lastKnownMessageId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    lastCommonReadId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(30n),
      ),
      '30',
    ),
    setReadMarker: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      '1',
    ),
    includeLastKnown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      '0',
    ),
    noStatusUpdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      '0',
    ),
    markNotificationsAsRead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      '1',
    ),
    threadId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMessageWithParentSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    message: v.pipe(v.string(), v.description('the message to send')),
    actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('for guests')),
    referenceId: v.pipe(
      v.optional(v.string(), ''),
      v.description('for the message to be able to later identify it again'),
    ),
    replyTo: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Parent id which this message is a reply to'),
    ),
    replyToToken: v.pipe(
      v.optional(v.string(), ''),
      v.description('Parent token to which reply is initiated'),
    ),
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If sent silent the chat message will not create any notifications'),
    ),
    threadTitle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
    ),
    threadId: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ScheduledMessageSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    message: v.pipe(v.string(), v.description('The message to send')),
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
      v.description('When to send the scheduled message'),
    ),
    replyTo: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Parent id which this scheduled message is a reply to'),
    ),
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If sent silent the scheduled message will not create any notifications when sent',
      ),
    ),
    threadTitle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
    ),
    threadId: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Thread id without quoting a specific message (requires `threads` capability)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    message: v.pipe(v.string(), v.description('The scheduled message to send')),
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
      v.description('When to send the scheduled message'),
    ),
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If sent silent the scheduled message will not create any notifications'),
    ),
    threadTitle: v.pipe(
      v.optional(v.string(), ''),
      v.description('The thread title if scheduled message is creating a thread'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler = defineHandler(
  {
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    objectType: v.string(),
    lastKnownMessageId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(200n),
      ),
      '100',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), ChatMessageSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    objectType: v.pipe(v.string(), v.description('Type of the object')),
    objectId: v.pipe(v.string(), v.description('ID of the object')),
    metaData: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
      ),
    ),
    actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('Guest name')),
    referenceId: v.pipe(v.optional(v.string(), ''), v.description('Reference ID')),
    threadId: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    fromMessageId: v.pipe(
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
      v.description('Offset from where on the summary should be generated'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        taskId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        nextOffset: v.optional(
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
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    threadId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMessageWithParentSchema) }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ message: v.pipe(v.string(), v.description('the message to send')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
        v.minValue(0n),
      ),
      v.description('Timestamp of the reminder'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler = defineHandler(
  {
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      messageId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    }),
    header: v.object({
      'x-nextcloud-federation': v.optional(v.string()),
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.partial(v.object({ error: v.string() })) }),
    }),
  },
)

export const getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatReminderUpcomingSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    lastReadMessage: v.pipe(
      v.optional(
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
            v.minValue(-2n),
          ),
        ),
        null,
      ),
      v.description('ID if the last read message (Optional only with `chat-read-last` capability)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(20n),
      ),
      '7',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ChatMessageSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    pinUntil: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Unix timestamp when to unpin the message'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    search: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '20',
    ),
    includeStatus: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMentionSuggestionSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    fileNames: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('Desired filenames to probe'),
    ),
    allowUpdate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow recipients to modify shared files'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ folder: v.string(), renames: v.array(v.record(v.string(), v.string())) }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    filePath: v.pipe(
      v.string(),
      v.description(
        'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
      ),
    ),
    referenceId: v.pipe(v.string(), v.description('Client-generated reference ID for the message')),
    talkMetaData: v.pipe(
      v.optional(v.string(), ''),
      v.description('JSON-encoded metadata (caption, messageType, silent, …)'),
    ),
    fileName: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
      ),
    ),
    allowUpdate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow recipients to modify shared files'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ renames: v.array(v.record(v.string(), v.string())) }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionTagsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ name: v.pipe(v.string(), v.description('Name of the tag')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ name: v.pipe(v.string(), v.description('New name for the tag')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    orderedIds: v.pipe(v.array(v.string()), v.description('Ordered list of tag IDs')),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    collapsed: v.pipe(v.boolean(), v.description('Whether the tag should be collapsed')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    fileId: v.pipe(v.string(), v.regex(/^.+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    shareToken: v.pipe(v.string(), v.regex(/^.+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ token: v.string(), userId: v.string(), userDisplayName: v.string() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ displayName: v.pipe(v.string(), v.description('New display name')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.record(v.string(), LiveTranscriptionLanguageSchema),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler =
  defineHandler({
    param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          originLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
          targetLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
          defaultTargetLanguageId: v.string(),
        }),
      }),
    }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
      languageId: v.pipe(v.string(), v.description('the ID of the language to set')),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
      targetLanguageId: v.pipe(v.string(), v.description('the ID of the language to set')),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        canLink: v.boolean(),
        account: v.nullable(MatrixAccountSchema),
        connected: v.boolean(),
        homeservers: v.array(MatrixLinkHomeserverSchema),
      }),
    }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ password: v.pipe(v.string(), v.description('Matrix password')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    homeserverId: v.pipe(v.string(), v.description('Id of the homeserver')),
    user: v.pipe(v.string(), v.description('Matrix localpart or full user id')),
    password: v.pipe(v.string(), v.description('Matrix password')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ account: MatrixAccountSchema, connected: v.boolean() }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    recoveryKey: v.pipe(v.string(), v.description('Recovery key as shown by Matrix clients')),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        restored: v.pipe(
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
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '20',
    ),
    since: v.optional(v.string(), ''),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        rooms: v.array(MatrixDirectoryRoomSchema),
        nextBatch: v.nullable(v.string()),
        total: v.nullable(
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
        ),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '10',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ users: v.array(MatrixDirectoryUserSchema), limited: v.boolean() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description('Name of the room, ignored for direct chats'),
    ),
    topic: v.pipe(v.optional(v.string(), ''), v.description('Topic of the room')),
    invites: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('Matrix user ids to invite'),
    ),
    direct: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Create a direct chat with the only invited user'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    reference: v.pipe(
      v.string(),
      v.description('Room alias like `#room:example.org`, room id or a matrix.to link'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
  }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    enabled: v.pipe(v.boolean(), v.description('If the bridge should be enabled')),
    parts: v.pipe(v.optional(MatterbridgeConfigFieldsSchema, []), v.description('New parts')),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    question: v.pipe(v.string(), v.description('Question of the poll')),
    options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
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
      v.description('Mode how the results will be shown'),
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
      ),
      v.description('Number of maximum votes per voter'),
    ),
    draft: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
      ),
    ),
    threadId: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Thread id which this poll should be posted into (also requires `threads` capability)',
      ),
    ),
  }),
  response: v.union([
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
  ]),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pollId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    question: v.pipe(v.string(), v.description('Question of the poll')),
    options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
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
      v.description('Mode how the results will be shown'),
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
      ),
      v.description('Number of maximum votes per voter'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PollDraftSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pollId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pollId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    optionIds: v.pipe(
      v.optional(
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
        [],
      ),
      v.description('IDs of the selected options'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pollId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.union([
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  ]),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pollId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    format: v.picklist(['ods', 'csv']),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationPresetSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ shareToken: v.pipe(v.string(), v.description('Token of the file share')) }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ token: v.string(), name: v.string(), displayName: v.string() }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  query: v.partial(v.object({ reaction: v.nullable(v.string()) })),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ reaction: v.pipe(v.string(), v.description('Emoji to add')) }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  query: v.object({ reaction: v.string() }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    status: v.pipe(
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
      v.description('Type of the recording'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler = defineHandler(
  {
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    query: v.object({
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  },
)

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    taskId: v.pipe(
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
      v.description('ID of the failed task'),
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
        v.minValue(0n),
      ),
      v.description('Timestamp of the notification to be dismissed'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    fileId: v.pipe(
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
      v.description('ID of the file'),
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
        v.minValue(0n),
      ),
      v.description('Timestamp of the notification to be dismissed'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  query: v.object({
    noStatusUpdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      '0',
    ),
    includeStatus: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    modifiedSince: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    includeLastMessage: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    roomType: v.optional(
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
        v.description('Type of the room'),
      ),
    ),
    invite: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    roomName: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
      ),
    ),
    source: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
      ),
      v.metadata({ deprecated: true }),
    ),
    objectType: v.pipe(
      v.optional(v.string(), ''),
      v.description('Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})'),
    ),
    objectId: v.pipe(
      v.optional(v.string(), ''),
      v.description('ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})'),
    ),
    password: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
      ),
    ),
    readOnly: v.optional(
      v.pipe(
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
          'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    listable: v.optional(
      v.pipe(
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
          'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    messageExpiration: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
      ),
    ),
    lobbyState: v.optional(
      v.pipe(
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
          'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    lobbyTimer: v.pipe(
      v.optional(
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
            v.minValue(0n),
          ),
        ),
        null,
      ),
      v.description(
        'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
      ),
    ),
    sipEnabled: v.optional(
      v.pipe(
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
          'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    permissions: v.optional(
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
          v.minValue(0n),
          v.maxValue(511n),
        ),
        v.description(
          'Default permissions for participants (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    recordingConsent: v.optional(
      v.pipe(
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
          'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    mentionPermissions: v.optional(
      v.pipe(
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
          'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
        ),
      ),
    ),
    description: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
      ),
    ),
    emoji: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
      v.description(
        'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
      ),
    ),
    avatarColor: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
      v.description(
        'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
      ),
    ),
    participants: v.pipe(
      v.optional(InvitationListSchema, []),
      v.description(
        'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
      ),
    ),
    owner: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
      ),
    ),
    preset: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Identifier of the preset that was used (only available with `conversation-preset` capability)',
      ),
    ),
  }),
  response: v.union([
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
  ]),
})

export const getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  query: v.object({ searchTerm: v.optional(v.string(), '') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    roomName: v.pipe(v.string(), v.description('New name')),
    owner: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    level: v.pipe(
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
      v.description('New level'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    level: v.pipe(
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
      v.description('New level'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    includeStatus: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    owner: v.pipe(
      v.string(),
      v.description('User ID of an owner of the conversation that will be used as actor'),
    ),
    participants: v.pipe(
      v.optional(InvitationListSchema, []),
      v.description('List of participants the conversation should have grouped by type'),
    ),
  }),
  response: v.union([
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }) }),
  ]),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    newParticipant: v.pipe(v.string(), v.description('New participant')),
    source: v.pipe(
      v.optional(
        v.picklist(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams']),
        'users',
      ),
      v.description('Source of the participant'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.partial(
        v.object({
          type: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v4'), 'v4'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    query: v.object({
      includeStatus: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }),
    }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    attendeeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    password: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'New password (only available with `conversation-creation-password` capability)',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description('New read-only state'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    scope: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
      ),
      v.description('Scope where the room is listable'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
      v.description('New mention permissions'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ password: v.pipe(v.string(), v.description('New password')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    tagIds: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('IDs of tags to assign (empty array to unassign all)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    password: v.pipe(v.optional(v.string(), ''), v.description('Password of the room')),
    force: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Create a new session if necessary'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v4'), 'v4'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description('of the room'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
        v.minValue(0n),
      ),
      v.description('ID of the attendee'),
    ),
    participantType: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    attendeeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    participantType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    mode: v.picklist(['call', 'default']),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
        v.minValue(0n),
        v.maxValue(511n),
      ),
      v.description('New permissions'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler = defineHandler(
  {
    param: v.object({
      apiVersion: v.optional(v.literal('v4'), 'v4'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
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
          v.minValue(0n),
        ),
        v.description('ID of the attendee'),
      ),
      method: v.pipe(
        v.picklist(['set', 'remove', 'add']),
        v.description("Method of updating permissions ('set', 'remove', 'add')"),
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
          v.minValue(0n),
          v.maxValue(511n),
        ),
        v.description('New permissions'),
      ),
    }),
    response: v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }),
    }),
  },
)

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v4'), 'v4'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
      method: v.pipe(
        v.picklist(['set', 'remove', 'add']),
        v.description("Method of updating permissions ('set', 'remove', 'add')"),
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
          v.minValue(0n),
          v.maxValue(511n),
        ),
        v.description('New permissions'),
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description('New state'),
    ),
    timer: v.pipe(
      v.optional(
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
            v.minValue(0n),
          ),
        ),
        null,
      ),
      v.description('Timer when the lobby will be removed'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    state: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
      ),
      v.description('New state'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
        'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v4'), 'v4'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.partial(
      v.object({
        attendeeId: v.pipe(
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
              v.minValue(0n),
            ),
          ),
          v.description('ID of the attendee'),
        ),
      }),
    ),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
  })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    seconds: v.pipe(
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
      v.description('New time'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    testRun: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        invites: v.pipe(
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
        duplicates: v.pipe(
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
        invalid: v.optional(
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
        ),
        invalidLines: v.optional(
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
              v.minValue(0n),
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
            v.maxValue(6n),
          ),
        ),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.union([CapabilitiesSchema, v.any()]) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    calendarUri: v.pipe(
      v.string(),
      v.description(
        "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
      ),
    ),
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
      v.description('Unix timestamp when the meeting starts'),
    ),
    attendeeIds: v.pipe(
      v.optional(
        v.nullable(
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
        ),
        null,
      ),
      v.description(
        'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
      ),
    ),
    end: v.pipe(
      v.optional(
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
        null,
      ),
      v.description('Unix timestamp when the meeting ends, falls back to 60 minutes after start'),
    ),
    title: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Title or summary of the event, falling back to the conversation name if none is given',
      ),
    ),
    description: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Description of the event, falling back to the conversation description if none is given',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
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
      v.description('Unix timestamp until notifications are muted'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    key: v.pipe(
      v.picklist(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds']),
      v.description('Key to update'),
    ),
    value: v.optional(
      v.pipe(
        v.nullable(
          v.union([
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
          ]),
        ),
        v.description('New value for the key'),
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v3'), 'v3') }),
  query: v.object({ token: v.optional(v.string(), '') }),
  header: v.object({
    'talk-recording-random': v.optional(v.string()),
    'talk-recording-checksum': v.optional(v.string()),
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v3'), 'v3'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.array(
        v.object({
          type: v.string(),
          data: v.union([v.array(SignalingSessionSchema), v.string()]),
        }),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v3'), 'v3'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ messages: v.pipe(v.string(), v.description('JSON encoded messages')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedTempUserAvatarHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(50n),
      ),
      '50',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      '100',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    threadId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    threadId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    threadTitle: v.pipe(v.string(), v.description('New thread title, must not be empty')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler =
  defineHandler({
    param: v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      messageId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    }),
    header: v.object({
      'x-nextcloud-federation': v.optional(v.string()),
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
      level: v.pipe(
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
        v.description('New level'),
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    cloudId: v.string(),
    darkTheme: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({ cloudId: v.string() }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({
    cloudId: v.string(),
    darkTheme: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(64n), v.literal(512n)]),
    ),
  }),
  query: v.object({ cloudId: v.string() }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(FederationInviteSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.partial(
    v.object({
      sessionId: v.pipe(v.nullable(v.string()), v.description('Federated session id to join with')),
    }),
  ),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({ sessionId: v.string() }),
  header: v.object({
    'x-nextcloud-federation': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'x-nextcloud-talk-bot-random': v.optional(v.string()),
    'x-nextcloud-talk-bot-signature': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    message: v.pipe(v.string(), v.description('The message to send')),
    referenceId: v.pipe(
      v.optional(v.string(), ''),
      v.description('For the message to be able to later identify it again'),
    ),
    replyTo: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Parent id which this message is a reply to'),
    ),
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If sent silent the chat message will not create any notifications'),
    ),
    threadTitle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Only supported when not replying, when given will create a thread (requires `threads` capability)',
      ),
    ),
    threadId: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description(
        'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'x-nextcloud-talk-bot-random': v.optional(v.string()),
    'x-nextcloud-talk-bot-signature': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ reaction: v.pipe(v.string(), v.description('Reaction to add')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ reaction: v.string() }),
  header: v.object({
    'x-nextcloud-talk-bot-random': v.optional(v.string()),
    'x-nextcloud-talk-bot-signature': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'x-nextcloud-talk-bot-random': v.optional(v.string()),
    'x-nextcloud-talk-bot-signature': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ token: v.pipe(v.string(), v.description('Conversation token')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotWithDetailsSchema) }),
  }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  query: v.object({ host: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        expiration_in_days: v.nullable(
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
      }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler =
  defineHandler({
    param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    json: v.object({
      url: v.pipe(v.string(), v.description('Server URL')),
      name: v.pipe(v.string(), v.description('Display name of the user')),
      email: v.pipe(v.string(), v.description('Email of the user')),
      language: v.pipe(v.string(), v.description('Language of the user')),
      country: v.pipe(v.string(), v.description('Country of the user')),
    }),
    response: v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
    }),
  })

export const deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler =
  defineHandler({
    param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(MatrixHomeserverSchema) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    serverName: v.pipe(v.string(), v.description('Matrix server name, e.g. example.org')),
    name: v.pipe(v.optional(v.string(), ''), v.description('Label shown to users')),
    baseUrl: v.pipe(
      v.optional(v.string(), ''),
      v.description('Optional client API base URL override'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
    enabled: v.pipe(
      v.optional(v.nullable(v.boolean()), null),
      v.description('Whether users may link accounts on it'),
    ),
    baseUrl: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New client API base URL'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    id: v.pipe(v.string(), v.regex(/^\d+$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.string() }) }),
  }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    serverId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.number() }) }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    sipGroups: v.pipe(v.optional(v.array(v.string()), []), v.description('New SIP groups')),
    dialInInfo: v.pipe(v.optional(v.string(), ''), v.description('New dial info')),
    sharedSecret: v.pipe(v.optional(v.string(), ''), v.description('New shared secret')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v3'), 'v3'),
    serverId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        version: v.string(),
        warning: v.optional(v.string()),
        features: v.optional(v.pipe(v.array(v.string()), v.minLength(1))),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }),
  header: v.object({
    'talk-recording-random': v.optional(v.string()),
    'talk-recording-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'talk-recording-random': v.optional(v.string()),
    'talk-recording-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    owner: v.pipe(v.string(), v.description('User that will own the recording file.')),
    fileName: v.pipe(
      v.string(),
      v.description(
        'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ token: v.string(), password: v.string(), fileName: v.string() }),
    }),
  }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v1'), 'v1'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'talk-recording-random': v.optional(v.string()),
    'talk-recording-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    owner: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
        ),
      ),
    ),
    fileName: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
    pin: v.pipe(v.string(), v.regex(/^\d{7,32}$/)),
  }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ pin: v.pipe(v.string(), v.description('PIN the participant used to dial-in')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    phoneNumber: v.pipe(v.string(), v.description('Phone number that is called')),
    caller: v.pipe(v.string(), v.description('Phone number of the person calling in')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    number: v.pipe(v.string(), v.description('E164 formatted phone number')),
    options: v.pipe(
      v.optional(
        v.partial(
          v.object({
            actorId: v.string(),
            actorType: v.string(),
            attendeeId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
        {},
      ),
      v.description('Additional details to verify the validity of the request'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
})

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler = defineHandler({
  param: v.object({
    apiVersion: v.optional(v.literal('v4'), 'v4'),
    token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
  }),
  query: v.object({ callId: v.string(), options: v.optional(v.string()) }),
  header: v.object({
    'talk-sipbridge-random': v.optional(v.string()),
    'talk-sipbridge-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
})

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v3'), 'v3') }),
  header: v.object({
    'spreed-signaling-random': v.optional(v.string()),
    'spreed-signaling-checksum': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        type: v.string(),
        error: v.optional(v.object({ code: v.string(), message: v.string() })),
        auth: v.optional(
          v.object({
            version: v.string(),
            userid: v.optional(v.string()),
            user: v.optional(v.record(v.string(), v.object({}))),
          }),
        ),
        room: v.optional(
          v.object({
            version: v.string(),
            roomid: v.optional(v.string()),
            properties: v.optional(v.record(v.string(), v.object({}))),
            permissions: v.optional(v.array(v.string())),
            session: v.optional(v.record(v.string(), v.object({}))),
          }),
        ),
      }),
    }),
  }),
})
