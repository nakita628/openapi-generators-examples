import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const EmojiSchema = type({
  'category?': type('string').describe('Used for sorting custom emoji in the picker.'),
  shortcode: type('string').describe('The name of the custom emoji.'),
  static_url: type('string').describe(
    'A link to a static copy of the custom emoji. The format is URL.',
  ),
  url: type('string').describe('A link to the custom emoji. The format is URL.'),
  visible_in_picker: type('boolean').describe(
    'Whether this Emoji should be visible in the picker or unlisted.',
  ),
}).describe('Represents a custom emoji.')

export type Emoji = typeof EmojiSchema.infer

export const FieldSchema = type({
  'name?': type('string').describe("The key of a given field's key-value pair."),
  'value?': type('string').describe('The value associated with the `name` key.'),
  'verified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
  ),
}).describe('Represents a profile field as a name-value pair with optional verification.')

export type Field = typeof FieldSchema.infer

export const SourceSchema = type({
  'fields?': type(FieldSchema).array().describe('Metadata about the account.'),
  'follow_requests_count?': type('number.integer').describe(
    'The number of pending follow requests',
  ),
  'language?': type('string').describe(
    'The default posting language for new statuses, ISO 639-1 language two-letter code.',
  ),
  'note?': type('string').describe('Profile bio'),
  'privacy?': type("'public' | 'unlisted' | 'private' | 'direct'").describe(
    'The default post privacy to be used for new statuses.',
  ),
  'sensitive?': type('boolean').describe(
    'Whether new statuses should be marked sensitive by default.',
  ),
}).describe(
  "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
)

export type Source = typeof SourceSchema.infer

export const AccountSchema = scope({
  EmojiSchema: EmojiSchema,
  FieldSchema: FieldSchema,
  SourceSchema: SourceSchema,
  AccountSchema: [
    {
      'acct?': [
        'string',
        '@',
        'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
      ],
      'avatar?': [
        'string',
        '@',
        'An image icon that is shown next to statuses and in the profile. The format is URL.',
      ],
      'avatar_static?': [
        'string',
        '@',
        'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
      ],
      'bot?': [
        'boolean',
        '@',
        'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
      ],
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the account was created.'),
      'discoverable?': [
        'boolean',
        '@',
        'Whether the account has opted into discovery features such as the profile directory.',
      ],
      'display_name?': ['string', '@', "The profile's display name."],
      'emojis?': [
        'EmojiSchema[]',
        '@',
        'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
      ],
      'fields?': [
        'FieldSchema[]',
        '@',
        'Additional metadata attached to a profile as name-value pairs.',
      ],
      'followers_count?': ['number.integer', '@', 'The reported followers of this profile.'],
      'following_count?': ['number.integer', '@', 'The reported follows of this profile.'],
      'header?': [
        'string',
        '@',
        'An image banner that is shown above the profile and in profile cards. The format is URL.',
      ],
      'header_static?': [
        'string',
        '@',
        'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
      ],
      'id?': ['string', '@', 'The account id `header`.'],
      'last_status_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the most recent status was posted.'),
      'locked?': ['boolean', '@', 'Whether the account manually approves follow requests.'],
      'moved?': 'AccountSchema',
      'mute_expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When a timed mute will expire, if applicable. ISO 8601 Datetime.'),
      'note?': ['string', '@', "The profile's bio / description."],
      'source?': 'SourceSchema',
      'statuses_count?': ['number.integer', '@', 'How many statuses are attached to this account.'],
      'suspended?': ['boolean', '@', 'An extra entity returned when an account is suspended.'],
      'url?': ['string', '@', "The location of the user's profile page. (HTTPS URL)"],
      'username?': ['string', '@', 'The username of the account, not including domain.'],
    },
    '@',
    'Represents a user of Mastodon and their associated profile.',
  ],
}).export().AccountSchema

export type Account = typeof AccountSchema.infer

export const ActivitySchema = type({
  'logins?': type('string').describe(
    'User logins since the week began, String (cast from an integer).',
  ),
  'registrations?': type('string').describe(
    'User registrations since the week began, String (cast from an integer).',
  ),
  'statuses?': type('string').describe(
    'Statuses created since the week began, String (cast from an integer).',
  ),
  'week?': type('string').describe('Midnight at the first day of the week.  (UNIX Timestamp).'),
}).describe('Represents a weekly bucket of instance activity.')

export type Activity = typeof ActivitySchema.infer

export const AdminAccountSchema = type({
  'account?': AccountSchema,
  'approved?': type('boolean').describe('Whether the account is currently approved.'),
  'confirmed?': type('boolean').describe('Whether the account has confirmed their email address.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the account was first discovered.'),
  'created_by_application_id?': type('string').describe(
    'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
  ),
  'disabled?': type('boolean').describe('Whether the account is currently disabled.'),
  'email?': type('string').describe('The email address associated with the account.'),
  'id?': type('string').describe(
    'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  'invite_request?': type('string').describe('Invite request text ???'),
  'invited_by_account_id?': type('string').describe(
    'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
  ),
  'ip?': type('string').describe('The IP address last used to login to this account.'),
  'locale?': type('string').describe(
    'The locale of the account. ISO 639 Part 1 two-letter language code.',
  ),
  'role?': type('string').describe('The current role of the account. Enumerable oneOf.'),
  'silenced?': type('boolean').describe('Whether the account is currently silenced.'),
  'suspended?': type('boolean').describe('Whether the account is currently suspended.'),
  'username?': type('string').describe('The username of the account.'),
}).describe('Admin-level information about a given account.')

export type AdminAccount = typeof AdminAccountSchema.infer

export const ApplicationSchema = type({
  'client_id?': type('string').describe('Client ID key, to be used for obtaining OAuth tokens'),
  'client_secret?': type('string').describe(
    'Client secret key, to be used for obtaining OAuth tokens',
  ),
  name: type('string').describe('The name of your application.'),
  'vapid_key?': type('string').describe(
    'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
  ),
  'website?': type('string').describe('The website associated with your application. Must be URL.'),
}).describe(
  'Represents an application that interfaces with the REST API to access accounts or post statuses.',
)

export type Application = typeof ApplicationSchema.infer

export const CardSchema = type({
  'author_name?': type('string').describe('The author of the original resource.'),
  'author_url?': type('string').describe('A link to the author of the original resource.'),
  'blurhash?': type('string').describe(
    'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
  ),
  description: type('string').describe('Description of preview.'),
  'height?': type('number.integer').describe('Height of preview, in pixels.'),
  'html?': type('string').describe('HTML to be used for generating the preview card.'),
  'image?': type('string').describe('Preview thumbnail (URL).'),
  'provider_name?': type('string').describe('The provider of the original resource.'),
  'provider_url?': type('string').describe('A link to the provider of the original resource.'),
  title: type('string').describe('Title of linked resource.'),
  type: type("'link' | 'photo' | 'video' | 'rich'").describe(
    'The type of the preview card. String (Enumerable, oneOf).',
  ),
  url: type('string').describe('Location of linked resource.'),
  'width?': type('number.integer').describe('Width of preview, in pixels.'),
}).describe('Represents a rich preview card that is generated using OpenGraph tags from a URL.')

export type Card = typeof CardSchema.infer

export const AttachmentSchema = type({
  'blurhash?': type('string').describe(
    'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
  ),
  'description?': type('string').describe(
    'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
  ),
  id: type('string').describe(
    'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
  ),
  'meta?': type({}).describe('Metadata returned by Paperclip.'),
  preview_url: type('string').describe('The location of a scaled-down preview of the attachment.'),
  'remote_url?': type('string').describe(
    'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
  ),
  'text_url?': type('string').describe('A shorter URL for the attachment.'),
  type: type("'unknown' | 'image' | 'gifv' | 'video' | 'audio'").describe(
    'The type of the attachment.',
  ),
  url: type('string').describe('The location of the original full-size attachment.'),
}).describe('Represents a file or media attachment that can be added to a status.')

export type Attachment = typeof AttachmentSchema.infer

export const MentionSchema = type({
  acct: type('string').describe(
    'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
  ),
  id: type('string').describe(
    'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
  ),
  url: type('string').describe("The location of the mentioned user's profile."),
  username: type('string').describe('The username of the mentioned user.'),
}).describe('Represents a mention of a user within the content of a status.')

export type Mention = typeof MentionSchema.infer

export const PollSchema = type({
  'emojis?': type(EmojiSchema)
    .array()
    .describe('Custom emoji to be used for rendering poll options.'),
  'expired?': type('boolean').describe('Is the poll currently expired?'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the poll ends. ISO 8601 Datetime, or null if the poll does not end.'),
  'id?': type('string').describe(
    'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  'multiple?': type('boolean').describe('Does the poll allow multiple-choice answers?'),
  'options?': type('unknown[]').describe('Possible answers for the poll.'),
  'own_votes?': type('number.integer[]').describe(
    'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
  ),
  'voted?': type('boolean').describe(
    'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
  ),
  'voters_count?': type('number.integer').describe(
    'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
  ),
  'votes_count?': type('number.integer').describe('How many votes have been received.'),
}).describe('Represents a poll attached to a status.')

export type Poll = typeof PollSchema.infer

export const HistorySchema = type({
  accounts: type('string').describe(
    'the total of accounts using the tag within that day. Cast from an integer.',
  ),
  day: type('string').describe('UNIX timestamp on midnight of the given day.'),
  uses: type('string').describe(
    'the counted usage of the tag within that day. Cast from an integer.',
  ),
}).describe('Represents daily usage history of a hashtag.')

export type History = typeof HistorySchema.infer

export const TagSchema = type({
  'history?': type(HistorySchema).array().describe('Usage statistics for given days.'),
  name: type('string').describe('The value of the hashtag after the `#` sign.'),
  url: type('string').describe('A link to the hashtag on the instance.'),
}).describe('Represents a hashtag used within the content of a status.')

export type Tag = typeof TagSchema.infer

export const StatusSchema = scope({
  AccountSchema: AccountSchema,
  ApplicationSchema: ApplicationSchema,
  CardSchema: CardSchema,
  EmojiSchema: EmojiSchema,
  AttachmentSchema: AttachmentSchema,
  MentionSchema: MentionSchema,
  PollSchema: PollSchema,
  TagSchema: TagSchema,
  StatusSchema: [
    {
      'account?': 'AccountSchema',
      'application?': 'ApplicationSchema',
      'bookmarked?': ['boolean', '@', 'Have you bookmarked this status?'],
      'card?': 'CardSchema',
      'content?': ['string', '@', 'HTML-encoded status content.'],
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when this status was created.'),
      'emojis?': ['EmojiSchema[]', '@', 'Custom emoji to be used when rendering status content.'],
      'favourited?': ['boolean', '@', 'Have you favourited this status?'],
      'favourites_count?': ['number.integer', '@', 'How many favourites this status has received.'],
      'id?': [
        'string',
        '@',
        'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
      ],
      'in_reply_to_account_id?': ['string', '@', 'ID of the account being replied to.'],
      'in_reply_to_id?': [
        'string',
        '@',
        'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
      ],
      'language?': [
        'string',
        '@',
        'Primary language of this status. ISO 639 Part 1 two-letter language code.',
      ],
      'media_attachments?': ['AttachmentSchema[]', '@', 'Media that is attached to this status.'],
      'mentions?': ['MentionSchema[]', '@', 'Mentions of users within the status content.'],
      'muted?': ['boolean', '@', "Have you muted notifications for this status's conversation?"],
      'pinned?': [
        'boolean',
        '@',
        'Have you pinned this status? Only appears if the status is pinnable.',
      ],
      'poll?': 'PollSchema',
      'reblog?': 'StatusSchema',
      'reblogged?': ['boolean', '@', 'Have you boosted this status?'],
      'reblogs_count?': ['number.integer', '@', 'How many boosts this status has received.'],
      'replies_count?': ['number.integer', '@', 'How many replies this status has received.'],
      'sensitive?': ['boolean', '@', 'Is this status marked as sensitive content?'],
      'spoiler_text?': [
        'string',
        '@',
        'Subject or summary line, below which status content is collapsed until expanded.',
      ],
      'tags?': ['TagSchema[]', '@', 'Hashtags used within the status content.'],
      'text?': [
        'string',
        '@',
        'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
      ],
      'uri?': ['string', '@', 'URI of the status used for federation.'],
      'url?': ['string', '@', "A link to the status's HTML representation."],
      'visibility?': [
        "'public' | 'unlisted' | 'private' | 'direct'",
        '@',
        'Visibility of this status.',
      ],
    },
    '@',
    'Represents a status posted by an account.',
  ],
}).export().StatusSchema

export type Status = typeof StatusSchema.infer

export const AdminReportSchema = type({
  'account?': AccountSchema,
  'action_taken?': type('string').describe(
    'The action taken to resolve this report. Enumerable oneOf.',
  ),
  'assigned_account?': AccountSchema,
  'comment?': type('string').describe('An optional reason for reporting.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the report was filed.'),
  'id?': type('string').describe(
    'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  'statuses?': type(StatusSchema).array().describe('Statuses attached to the report, for context.'),
  'target_account?': AccountSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of last action on this report.'),
}).describe('Admin-level information about a filed report.')

export type AdminReport = typeof AdminReportSchema.infer

export const AnnouncementSchema = type({
  all_day: type('boolean').describe('Whether the announcement has a start/end time.'),
  created_at: type('string').describe('When the announcement was created.'),
  'ends_at?': type('string').describe('When the future announcement will end. ISO 8601 Datetime.'),
  id: type('string').describe(
    'The announcement id. Cast from an integer, but not guaranteed to be a number.',
  ),
  published: type('boolean').describe('Whether the announcement is currently active.'),
  read: type('boolean').describe('Whether the announcement has been read by the user.'),
  'scheduled_at?': type('string').describe(
    'When the future announcement was scheduled. ISO 8601 Datetime.',
  ),
  'starts_at?': type('string').describe(
    'When the future announcement will start. ISO 8601 Datetime.',
  ),
  text: type('string').describe('The content of the announcement.'),
  updated_at: type('string').describe('When the announcement was last updated. ISO 8601 Datetime.'),
}).describe('Represents an announcement set by an administrator.')

export type Announcement = typeof AnnouncementSchema.infer

export const AnnouncementReactionSchema = type({
  'count?': type('number.integer').describe(
    'The total number of users who have added this reaction.',
  ),
  'me?': type('boolean').describe(
    'Whether the authorized user has added this reaction to the announcement.',
  ),
  'name?': type('string').describe(
    "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
  ),
  'static_url?': type('string').describe(
    'A link to a non-animated version of the custom emoji (URL).',
  ),
  'url?': type('string').describe('A link to the custom emoji (URL).'),
}).describe('Represents an emoji reaction to an Announcement.')

export type AnnouncementReaction = typeof AnnouncementReactionSchema.infer

export const ContextSchema = type({
  ancestors: type(StatusSchema).array().describe('Parents in the thread.'),
  descendants: type(StatusSchema).array().describe('Children in the thread.'),
}).describe(
  'Represents the tree around a given status. Used for reconstructing threads of statuses.',
)

export type Context = typeof ContextSchema.infer

export const ConversationSchema = type({
  accounts: type(AccountSchema).array().describe('Participants in the conversation.'),
  id: type('string').describe(
    'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
  ),
  'last_status?': StatusSchema,
  unread: type('boolean').describe('Is the conversation currently marked as unread?'),
}).describe('Represents a conversation with "direct message" visibility.')

export type Conversation = typeof ConversationSchema.infer

export const ErrorSchema = type({ error: 'string', 'error_description?': 'string' }).describe(
  'Represents an error message.',
)

export type Error = typeof ErrorSchema.infer

export const FeaturedTagSchema = type({
  'id?': type('string').describe(
    'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
  ),
  'last_status_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
  ),
  'name?': type('string').describe('The name of the hashtag being featured.'),
  'statuses_count?': type('number.integer').describe(
    'The number of authored statuses containing this hashtag.',
  ),
  'url?': type('string').describe('A link to all statuses by a user that contain this hashtag.'),
}).describe('Represents a hashtag that is featured on a profile.')

export type FeaturedTag = typeof FeaturedTagSchema.infer

export const FilterSchema = type({
  'context?': type("'home' | 'notifications' | 'public' | 'thread'")
    .array()
    .describe('The contexts in which the filter should be applied.'),
  'expires_at?': type('string').describe(
    'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
  ),
  'id?': type('string').describe(
    'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  'irreversible?': type('boolean').describe(
    'Should matching entities in home and notifications be dropped by the server?',
  ),
  'phrase?': type('string').describe('The text to be filtered.'),
  'whole_word?': type('boolean').describe('Should the filter consider word boundaries?'),
}).describe(
  'Represents a user-defined filter for determining which statuses should not be shown to the user.',
)

export type Filter = typeof FilterSchema.infer

export const IdentityProofSchema = type({
  'profile_url?': type('string').describe(
    "The account owner's profile URL on the identity provider.",
  ),
  'proof_url?': type('string').describe(
    'A link to a statement of identity proof, hosted by the identity provider.',
  ),
  'provider?': type('string').describe('The name of the identity provider.'),
  'provider_username?': type('string').describe(
    "The account owner's username on the identity provider's service.",
  ),
  'updated_at?': type('string').describe(
    'When the identity proof was last updated. ISO 8601 Datetime.',
  ),
}).describe('Represents a proof from an external identity provider.')

export type IdentityProof = typeof IdentityProofSchema.infer

export const InstanceSchema = type({
  approval_required: type('boolean').describe('Whether registrations require moderator approval.'),
  'contact_account?': AccountSchema,
  description: type('string').describe('Admin-defined description of the Mastodon site.'),
  email: type('string').describe('An email that may be contacted for any inquiries.'),
  invites_enabled: type('boolean').describe('Whether invites are enabled.'),
  languages: type('string[]').describe(
    'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
  ),
  registrations: type('boolean').describe('Whether registrations are enabled.'),
  short_description: type('string').describe('A shorter description defined by the admin.'),
  stats: type({}).describe('Statistics about how much information the instance contains.'),
  'thumbnail?': type('string | null').describe('Banner image for the website.'),
  title: type('string').describe('The title of the website.'),
  uri: type('string').describe('The domain name of the instance.'),
  urls: type({}).describe('URLs of interest for clients apps.'),
  version: type('string').describe('The version of Mastodon installed on the instance.'),
  user_count: 'unknown',
  status_count: 'unknown',
  domain_count: 'unknown',
}).describe('Represents the software instance of Mastodon running on this domain.')

export type Instance = typeof InstanceSchema.infer

export const ListSchema = type({
  id: type('string').describe(
    'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
  ),
  replies_policy: type("'followed' | 'list' | 'none'").describe(
    'The user-defined title of the list.',
  ),
  title: type('string').describe('The user-defined title of the list.'),
}).describe('Represents a list of some users that the authenticated user follows.')

export type List = typeof ListSchema.infer

export const MarkerSchema = type({
  'home?': type({}).describe("Information about the user's position in the home timeline."),
  'last_read_id?': type('string').describe(
    'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
  ),
  'notifications?': type({}).describe(
    "Information about the user's position in their notifications.",
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the marker was set. ISO 8601 Datetime.'),
  'version?': type('number.integer').describe('Used for locking to prevent write conflicts.'),
}).describe("Represents the last read position within a user's timelines.")

export type Marker = typeof MarkerSchema.infer

export const NotificationSchema = type({
  account: AccountSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the notification. ISO 8601 Datetime.'),
  id: type('string').describe(
    'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  'status?': StatusSchema,
  type: type(
    "'follow' | 'follow_request' | 'mention' | 'reblog' | 'favourite' | 'poll' | 'status'",
  ).describe('The type of event that resulted in the notification.'),
}).describe('Represents a notification of an event relevant to the user.')

export type Notification = typeof NotificationSchema.infer

export const PreferencesSchema = type({
  'posting:default:language?': type('string').describe(
    'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
  ),
  'posting:default:sensitive?': type('boolean').describe(
    'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
  ),
  'posting:default:visibility?': type("'public' | 'unlisted' | 'private' | 'direct'").describe(
    'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
  ),
  'reading:expand:media?': type("'default' | 'show_all' | 'hide_all'").describe(
    'Whether media attachments should be automatically displayed or blurred/hidden.',
  ),
  'reading:expand:spoilers?': type('boolean').describe(
    'Whether CWs should be expanded by default.',
  ),
}).describe("Represents a user's preferences.")

export type Preferences = typeof PreferencesSchema.infer

export const PushSubscriptionSchema = type({
  alerts: type({}).describe('Which alerts should be delivered to the `endpoint`.'),
  endpoint: type('string').describe('Where push alerts will be sent to.'),
  id: type('string').describe(
    'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  server_key: type('string').describe("The streaming server's VAPID key."),
}).describe('Represents a subscription to the push streaming server.')

export type PushSubscription = typeof PushSubscriptionSchema.infer

export const RelationshipSchema = type({
  blocked_by: type('boolean').describe('Is this user blocking you?'),
  blocking: type('boolean').describe('Are you blocking this user?'),
  domain_blocking: type('boolean').describe("Are you blocking this user's domain?"),
  endorsed: type('boolean').describe('Are you featuring this user on your profile?'),
  followed_by: type('boolean').describe('Are you followed by this user?'),
  following: type('boolean').describe('Are you following this user?'),
  id: type('string').describe(
    'The account id. Cast from an integer, but not guaranteed to be a number.',
  ),
  muting: type('boolean').describe('Are you muting this user?'),
  muting_notifications: type('boolean').describe('Are you muting notifications from this user?'),
  note: type('string').describe("This user's profile bio"),
  notifying: type('boolean').describe('Have you enabled notifications for this user?'),
  requested: type('boolean').describe('Do you have a pending follow request for this user?'),
  showing_reblogs: type('boolean').describe(
    "Are you receiving this user's boosts in your home timeline?",
  ),
}).describe(
  'Represents the relationship between accounts, such as following / blocking / muting / etc.',
)

export type Relationship = typeof RelationshipSchema.infer

export const ReportSchema = type({
  'action_taken?': 'boolean',
  'action_taken_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': "'other' | 'spam' | 'violation'",
  'comment?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'forwarded?': 'boolean',
  'id?': 'string',
  'rule_ids?': 'number.integer[]',
  'status_ids?': 'number.integer[]',
  'target_account?': AccountSchema,
}).describe('Reports filed against users and/or statuses, to be taken action on by moderators.')

export type Report = typeof ReportSchema.infer

export const ResultsSchema = type({
  accounts: type(AccountSchema).array().describe('Accounts which match the given query.'),
  hashtags: type(TagSchema).array().describe('Hashtags which match the given query.'),
  statuses: type(StatusSchema).array().describe('Statuses which match the given query.'),
}).describe('Represents the results of a search.')

export type Results = typeof ResultsSchema.infer

export const StatusParamsSchema = type({
  'application_id?': type('string').describe('application_id'),
  'in_reply_to_id?': type('string').describe('in_reply_to_id'),
  'media_ids?': type('string[]').describe('media_ids'),
  'scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('scheduled_at'),
  'sensitive?': type('boolean').describe('sensitive'),
  'spoiler_text?': type('string').describe('spoiler_text'),
  'text?': type('string').describe('text'),
  'visibility?': type('string').describe('visibility'),
})

export type StatusParams = typeof StatusParamsSchema.infer

export const ScheduledStatusSchema = type({
  id: type('string').describe(
    'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  media_attachments: type(AttachmentSchema).array().describe('Array of attachements'),
  params: StatusParamsSchema,
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ID of the status in the database. ISO 8601 Datetime.'),
}).describe('Represents a status that will be published at a future scheduled date.')

export type ScheduledStatus = typeof ScheduledStatusSchema.infer

export const TokenSchema = type({
  'access_token?': type('string').describe('An OAuth token to be used for authorization.'),
  'created_at?': type('number.integer').describe('When the token was generated. UNIX Timestamp.'),
  'scope?': type('string').describe('The OAuth scopes granted by this token, space-separated.'),
  'token_type?': type('string').describe('The OAuth token type. Mastodon uses `Bearer` tokens.'),
}).describe(
  'Represents an OAuth token used for authenticating with the API and performing actions.',
)

export type Token = typeof TokenSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const OauthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize',
      scopes: {
        'admin:read': 'admin read',
        'admin:read:accounts': 'read accounts',
        'admin:read:reports': 'read reports',
        'admin:write': 'admin write',
        'admin:write:accounts': 'write accounts',
        'admin:write:reports': 'write reports',
        'read:accounts': 'read accounts',
        'read:blocks': 'read blocks',
        'read:bookmarks': 'read bookmarks',
        'read:favourites': 'read favourites',
        'read:filters': 'read filters',
        'read:follows': 'read follows',
        'read:lists': 'read lists',
        'read:mutes': 'read mutes',
        'read:notifications': 'read notifications',
        'read:search': 'read search',
        'read:statuses': 'read statuses',
        'write:accounts': 'write accounts',
        'write:blocks': 'write blocks',
        'write:bookmarks': 'write bookmarks',
        'write:conversations': 'write conversations',
        'write:favourites': 'write favourites',
        'write:filters': 'write filters',
        'write:follows': 'write follows',
        'write:lists': 'write lists',
        'write:media': 'write media',
        'write:mutes': 'write mutes',
        'write:notifications': 'write notifications',
        'write:reports': 'write reports',
        'write:statuses': 'write statuses',
      },
      tokenUrl: '/oauth/token',
    },
  },
  type: 'oauth2',
}

export const getApiOembedHandler = defineHandler({
  query: {
    '~standard': type({
      'url?': 'string',
      'maxwidth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxheight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CardSchema['~standard'] },
})

export const getApiProofsHandler = defineHandler({
  query: { '~standard': type({ 'provider?': 'string', 'username?': 'string' })['~standard'] },
  response: { '~standard': IdentityProofSchema['~standard'] },
})

export const postApiV1AccountsHandler = defineHandler({})

export const getApiV1AccountsRelationshipsHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(RelationshipSchema).array()['~standard'] },
})

export const getApiV1AccountsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resolve?': 'string',
      'following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const patchApiV1AccountsUpdateCredentialsHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getApiV1AccountsVerifyCredentialsHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getApiV1AccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const postApiV1AccountsIdBlockHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const getApiV1AccountsIdFeaturedTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(FeaturedTagSchema).array()['~standard'] },
})

export const postApiV1AccountsIdFollowHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const getApiV1AccountsIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_id?': 'string',
      'since_id?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1AccountsIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_id?': 'string',
      'since_id?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1AccountsIdIdentityProofsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(IdentityProofSchema).array()['~standard'] },
})

export const getApiV1AccountsIdListsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ListSchema).array()['~standard'] },
})

export const postApiV1AccountsIdMuteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1AccountsIdNoteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1AccountsIdPinHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const getApiV1AccountsIdStatusesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const postApiV1AccountsIdUnblockHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1AccountsIdUnfollowHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1AccountsIdUnmuteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1AccountsIdUnpinHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const getApiV1AdminAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'by_domain?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'silenced?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'staff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'username?': 'string',
      'display_name?': 'string',
      'email?': 'string',
      'ip?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AdminAccountSchema).array()['~standard'] },
})

export const getApiV1AdminAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminAccountSchema['~standard'] },
})

export const postApiV1AdminAccountsIdActionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'report_id?': type('string').describe(
        'ID of an associated report that caused this action to be taken',
      ),
      'send_email_notification?': type('boolean').describe(
        'Whether an email should be sent to the user with the above information.',
      ),
      'text?': type('string').describe(
        'Additional text for clarification of why this action was taken',
      ),
      'type?': type("'none' | 'disable' | 'silence' | 'suspend'").describe(
        'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
      ),
      'warning_preset_id?': type('string').describe('ID of a preset warning'),
    })['~standard'],
  },
})

export const postApiV1AdminAccountsIdApproveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1AdminAccountsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1AdminAccountsIdRejectHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1AdminAccountsIdUnsilenceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1AdminAccountsIdUnsuspendHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1AdminReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account_id?': 'string',
      'target_account_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AdminReportSchema).array()['~standard'] },
})

export const getApiV1AdminReportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminReportSchema['~standard'] },
})

export const postApiV1AdminReportsIdAssignToSelfHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminReportSchema['~standard'] },
})

export const postApiV1AdminReportsIdReopenHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminReportSchema['~standard'] },
})

export const postApiV1AdminReportsIdResolveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminReportSchema['~standard'] },
})

export const postApiV1AdminReportsIdUnassignHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AdminReportSchema['~standard'] },
})

export const getApiV1AnnouncementsHandler = defineHandler({
  query: {
    '~standard': type({
      'with_dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AnnouncementSchema).array()['~standard'] },
})

export const postApiV1AnnouncementsIdDismissHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1AppsHandler = defineHandler({
  response: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'id?': 'string',
      'name?': 'string',
      'redirect_uri?': 'string',
      'vapid_key?': 'string',
      'website?': 'string',
    })['~standard'],
  },
})

export const getApiV1AppsVerifyCredentialsHandler = defineHandler({
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const getApiV1BlocksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1BookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1ConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ConversationSchema).array()['~standard'] },
})

export const deleteApiV1ConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1ConversationsIdReadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const getApiV1CustomEmojisHandler = defineHandler({
  response: { '~standard': type(EmojiSchema).array()['~standard'] },
})

export const getApiV1DirectoryHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': "'active' | 'new'",
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1DomainBlocksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postApiV1DomainBlocksHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiV1DomainBlocksHandler = defineHandler({
  query: { '~standard': type({ domain: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1EndorsementsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1FavouritesHandler = defineHandler({
  query: {
    '~standard': type({ 'limit?': 'string', 'max_id?': 'string', 'min_id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1FeaturedTagsHandler = defineHandler({
  response: { '~standard': type(FeaturedTagSchema).array()['~standard'] },
})

export const postApiV1FeaturedTagsHandler = defineHandler({
  json: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': FeaturedTagSchema['~standard'] },
})

export const getApiV1FeaturedTagsSuggestionsHandler = defineHandler({
  response: { '~standard': type(FeaturedTagSchema).array()['~standard'] },
})

export const deleteApiV1FeaturedTagsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1FiltersHandler = defineHandler({
  response: { '~standard': type(FilterSchema).array()['~standard'] },
})

export const postApiV1FiltersHandler = defineHandler({
  response: { '~standard': FilterSchema['~standard'] },
})

export const getApiV1FiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const putApiV1FiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const deleteApiV1FiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1FollowRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const postApiV1FollowRequestsIdAuthorizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const postApiV1FollowRequestsIdRejectHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RelationshipSchema['~standard'] },
})

export const getApiV1InstanceHandler = defineHandler({
  response: { '~standard': InstanceSchema['~standard'] },
})

export const getApiV1InstanceActivityHandler = defineHandler({
  response: { '~standard': type(ActivitySchema).array()['~standard'] },
})

export const getApiV1InstancePeersHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1ListsHandler = defineHandler({
  response: { '~standard': type(ListSchema).array()['~standard'] },
})

export const putApiV1ListsHandler = defineHandler({
  json: {
    '~standard': type({
      'replies_policy?': type("'followed' | 'list' | 'none'").describe(
        'Enumerable oneOf followed list none. Defaults to list.',
      ),
      'title?': type('string').describe('The title of the list to be created.'),
    })['~standard'],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const postApiV1ListsHandler = defineHandler({
  json: {
    '~standard': type({
      'replies_policy?': type("'followed' | 'list' | 'none'").describe(
        'Enumerable oneOf followed list none. Defaults to list.',
      ),
      title: type('string').describe('The title of the list to be created.'),
    })['~standard'],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const deleteApiV1ListsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ListSchema['~standard'] },
})

export const getApiV1ListsIdAccountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const postApiV1ListsIdAccountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      account_ids: type('string[]').describe('Array of account IDs to add to the list.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiV1ListsIdAccountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      account_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1MarkersHandler = defineHandler({
  query: {
    '~standard': type({
      timeline: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1MarkersHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1MediaHandler = defineHandler({
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getApiV1MediaIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const postApiV1MediaIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getApiV1MutesHandler = defineHandler({
  query: {
    '~standard': type({ 'limit?': 'string', 'max_id?': 'string', 'since_id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getApiV1NotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
      'exclude_types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'account_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const postApiV1NotificationsClearHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1NotificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const postApiV1NotificationsIdDismissHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const getApiV1PollsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PollSchema['~standard'] },
})

export const postApiV1PollsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ choices: 'string[]' })['~standard'] },
  response: { '~standard': PollSchema['~standard'] },
})

export const getApiV1PreferencesHandler = defineHandler({
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const getApiV1PushSubscriptionHandler = defineHandler({
  response: { '~standard': PushSubscriptionSchema['~standard'] },
})

export const putApiV1PushSubscriptionHandler = defineHandler({
  json: { '~standard': type({ data: 'string' })['~standard'] },
  response: { '~standard': PushSubscriptionSchema['~standard'] },
})

export const postApiV1PushSubscriptionHandler = defineHandler({
  json: { '~standard': type({ data: 'string', subscription: 'string' })['~standard'] },
  response: { '~standard': PushSubscriptionSchema['~standard'] },
})

export const deleteApiV1PushSubscriptionHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1ReportsHandler = defineHandler({
  json: {
    '~standard': type({
      account_id: type('string').describe('ID of the account to report'),
      'comment?': type('string').describe('Reason for the report (default max 1000 characters)'),
      'forward?': type('boolean').describe(
        'If the account is remote, should the report be forwarded to the remote admin?',
      ),
      'status_ids?': type('string[]').describe(
        'Array of Statuses to attach to the report, for context',
      ),
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getApiV1ScheduledStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScheduledStatusSchema).array()['~standard'] },
})

export const getApiV1ScheduledStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ScheduledStatusSchema['~standard'] },
})

export const putApiV1ScheduledStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'scheduled_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
      ),
    })['~standard'],
  },
  response: { '~standard': ScheduledStatusSchema['~standard'] },
})

export const deleteApiV1ScheduledStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiV1StatusesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'in_reply_to_id?': type('string').describe(
          'ID of the status being replied to, if status is a reply',
        ),
        'language?': type('string').describe('ISO 639 language code for this status.'),
        'media_ids?': type('string[]').describe(
          'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
        ),
        'poll?': type(type({})).array(),
        'scheduled_at?': type('string').describe(
          'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
        ),
        'sensitive?': type('boolean').describe('Mark status and attached media as sensitive?'),
        'spoiler_text?': type('string').describe(
          'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
        ),
        'status?': type('string').describe(
          'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
        ),
        'visibility?': type("'public' | 'unlisted' | 'private' | 'direct'").describe(
          'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
        ),
      }),
    ).array()['~standard'],
  },
  response: { '~standard': type(StatusSchema).or(ScheduledStatusSchema)['~standard'] },
})

export const getApiV1StatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const deleteApiV1StatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdBookmarkHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const getApiV1StatusesIdContextHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContextSchema['~standard'] },
})

export const postApiV1StatusesIdFavouriteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const getApiV1StatusesIdFavouritedByHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const postApiV1StatusesIdMuteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdPinHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdReblogHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'visibility?': type('string').describe(
        'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
      ),
    })['~standard'],
  },
  response: { '~standard': StatusSchema['~standard'] },
})

export const getApiV1StatusesIdRebloggedByHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const postApiV1StatusesIdUnbookmarkHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdUnfavouriteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdUnmuteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdUnpinHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const postApiV1StatusesIdUnreblogHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatusSchema['~standard'] },
})

export const getApiV1SuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteApiV1SuggestionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1TimelinesHomeHandler = defineHandler({
  query: {
    '~standard': type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1TimelinesListListIdHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1TimelinesPublicHandler = defineHandler({
  query: {
    '~standard': type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'only_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1TimelinesTagHashtagHandler = defineHandler({
  param: { '~standard': type({ hashtag: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'remote?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'only_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_id?': 'string',
      'since_id?': 'string',
      'min_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(StatusSchema).array()['~standard'] },
})

export const getApiV1TrendsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const getApiV2SearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resolve?': 'string',
      'following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account_id?': 'string',
      'max_id?': 'string',
      'min_id?': 'string',
      'type?': "'accounts' | 'hashtags' | 'statuses'",
      'exclude_unreviewed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'accounts?': type(AccountSchema).array(),
      'hashtags?': type(StatusSchema).array(),
      'statuses?': type(TagSchema).array(),
    })['~standard'],
  },
})

export const getOauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      response_type: 'string',
      client_id: 'string',
      redirect_uri: 'string',
      'scope?': 'string',
      'force_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOauthRevokeHandler = defineHandler({})

export const postOauthTokenHandler = defineHandler({
  response: {
    '~standard': type({
      'access_token?': 'string',
      'created_at?': type('number.integer').describe('UNIX timestamp'),
      'scope?': 'string',
      'token_type?': 'string',
    })['~standard'],
  },
})
