import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
})
  .describe('Represents a custom emoji.')
  .configure({ ref: 'Emoji' })

export type Emoji = typeof EmojiSchema.infer

export const FieldSchema = type({
  'name?': type('string').describe("The key of a given field's key-value pair."),
  'value?': type('string').describe('The value associated with the `name` key.'),
  'verified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
  ),
})
  .describe('Represents a profile field as a name-value pair with optional verification.')
  .configure({ ref: 'Field' })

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
})
  .describe(
    "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
  )
  .configure({ ref: 'Source' })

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
})
  .export()
  .AccountSchema.configure({ ref: 'Account' })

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
})
  .describe('Represents a weekly bucket of instance activity.')
  .configure({ ref: 'Activity' })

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
})
  .describe('Admin-level information about a given account.')
  .configure({ ref: 'AdminAccount' })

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
})
  .describe(
    'Represents an application that interfaces with the REST API to access accounts or post statuses.',
  )
  .configure({ ref: 'Application' })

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
})
  .describe('Represents a rich preview card that is generated using OpenGraph tags from a URL.')
  .configure({ ref: 'Card' })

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
})
  .describe('Represents a file or media attachment that can be added to a status.')
  .configure({ ref: 'Attachment' })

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
})
  .describe('Represents a mention of a user within the content of a status.')
  .configure({ ref: 'Mention' })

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
})
  .describe('Represents a poll attached to a status.')
  .configure({ ref: 'Poll' })

export type Poll = typeof PollSchema.infer

export const HistorySchema = type({
  accounts: type('string').describe(
    'the total of accounts using the tag within that day. Cast from an integer.',
  ),
  day: type('string').describe('UNIX timestamp on midnight of the given day.'),
  uses: type('string').describe(
    'the counted usage of the tag within that day. Cast from an integer.',
  ),
})
  .describe('Represents daily usage history of a hashtag.')
  .configure({ ref: 'History' })

export type History = typeof HistorySchema.infer

export const TagSchema = type({
  'history?': type(HistorySchema).array().describe('Usage statistics for given days.'),
  name: type('string').describe('The value of the hashtag after the `#` sign.'),
  url: type('string').describe('A link to the hashtag on the instance.'),
})
  .describe('Represents a hashtag used within the content of a status.')
  .configure({ ref: 'Tag' })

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
})
  .export()
  .StatusSchema.configure({ ref: 'Status' })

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
})
  .describe('Admin-level information about a filed report.')
  .configure({ ref: 'AdminReport' })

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
})
  .describe('Represents an announcement set by an administrator.')
  .configure({ ref: 'Announcement' })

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
})
  .describe('Represents an emoji reaction to an Announcement.')
  .configure({ ref: 'AnnouncementReaction' })

export type AnnouncementReaction = typeof AnnouncementReactionSchema.infer

export const ContextSchema = type({
  ancestors: type(StatusSchema).array().describe('Parents in the thread.'),
  descendants: type(StatusSchema).array().describe('Children in the thread.'),
})
  .describe(
    'Represents the tree around a given status. Used for reconstructing threads of statuses.',
  )
  .configure({ ref: 'Context' })

export type Context = typeof ContextSchema.infer

export const ConversationSchema = type({
  accounts: type(AccountSchema).array().describe('Participants in the conversation.'),
  id: type('string').describe(
    'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
  ),
  'last_status?': StatusSchema,
  unread: type('boolean').describe('Is the conversation currently marked as unread?'),
})
  .describe('Represents a conversation with "direct message" visibility.')
  .configure({ ref: 'Conversation' })

export type Conversation = typeof ConversationSchema.infer

export const ErrorSchema = type({ error: 'string', 'error_description?': 'string' })
  .describe('Represents an error message.')
  .configure({ ref: 'Error' })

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
})
  .describe('Represents a hashtag that is featured on a profile.')
  .configure({ ref: 'FeaturedTag' })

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
})
  .describe(
    'Represents a user-defined filter for determining which statuses should not be shown to the user.',
  )
  .configure({ ref: 'Filter' })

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
})
  .describe('Represents a proof from an external identity provider.')
  .configure({ ref: 'IdentityProof' })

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
})
  .describe('Represents the software instance of Mastodon running on this domain.')
  .configure({ ref: 'Instance' })

export type Instance = typeof InstanceSchema.infer

export const ListSchema = type({
  id: type('string').describe(
    'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
  ),
  replies_policy: type("'followed' | 'list' | 'none'").describe(
    'The user-defined title of the list.',
  ),
  title: type('string').describe('The user-defined title of the list.'),
})
  .describe('Represents a list of some users that the authenticated user follows.')
  .configure({ ref: 'List' })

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
})
  .describe("Represents the last read position within a user's timelines.")
  .configure({ ref: 'Marker' })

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
})
  .describe('Represents a notification of an event relevant to the user.')
  .configure({ ref: 'Notification' })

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
})
  .describe("Represents a user's preferences.")
  .configure({ ref: 'Preferences' })

export type Preferences = typeof PreferencesSchema.infer

export const PushSubscriptionSchema = type({
  alerts: type({}).describe('Which alerts should be delivered to the `endpoint`.'),
  endpoint: type('string').describe('Where push alerts will be sent to.'),
  id: type('string').describe(
    'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
  ),
  server_key: type('string').describe("The streaming server's VAPID key."),
})
  .describe('Represents a subscription to the push streaming server.')
  .configure({ ref: 'PushSubscription' })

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
})
  .describe(
    'Represents the relationship between accounts, such as following / blocking / muting / etc.',
  )
  .configure({ ref: 'Relationship' })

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
})
  .describe('Reports filed against users and/or statuses, to be taken action on by moderators.')
  .configure({ ref: 'Report' })

export type Report = typeof ReportSchema.infer

export const ResultsSchema = type({
  accounts: type(AccountSchema).array().describe('Accounts which match the given query.'),
  hashtags: type(TagSchema).array().describe('Hashtags which match the given query.'),
  statuses: type(StatusSchema).array().describe('Statuses which match the given query.'),
})
  .describe('Represents the results of a search.')
  .configure({ ref: 'Results' })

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
}).configure({ ref: 'StatusParams' })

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
})
  .describe('Represents a status that will be published at a future scheduled date.')
  .configure({ ref: 'ScheduledStatus' })

export type ScheduledStatus = typeof ScheduledStatusSchema.infer

export const TokenSchema = type({
  'access_token?': type('string').describe('An OAuth token to be used for authorization.'),
  'created_at?': type('number.integer').describe('When the token was generated. UNIX Timestamp.'),
  'scope?': type('string').describe('The OAuth scopes granted by this token, space-separated.'),
  'token_type?': type('string').describe('The OAuth token type. Mastodon uses `Bearer` tokens.'),
})
  .describe(
    'Represents an OAuth token used for authenticating with the API and performing actions.',
  )
  .configure({ ref: 'Token' })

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
