import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EmojiSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used for sorting custom emoji in the picker.' }),
  ),
  shortcode: Schema.String.annotate({ description: 'The name of the custom emoji.' }),
  static_url: Schema.String.annotate({
    description: 'A link to a static copy of the custom emoji. The format is URL.',
  }),
  url: Schema.String.annotate({ description: 'A link to the custom emoji. The format is URL.' }),
  visible_in_picker: Schema.Boolean.annotate({
    description: 'Whether this Emoji should be visible in the picker or unlisted.',
  }),
}).annotate({
  description: 'Represents a custom emoji.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/emoji/' },
})

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const FieldSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The key of a given field's key-value pair." }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value associated with the `name` key.' }),
  ),
  verified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
    }),
  ),
}).annotate({
  description: 'Represents a profile field as a name-value pair with optional verification.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/field/' },
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const SourceSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({ description: 'Metadata about the account.' }),
  ),
  follow_requests_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pending follow requests',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default posting language for new statuses, ISO 639-1 language two-letter code.',
    }),
  ),
  note: Schema.optionalKey(Schema.String.annotate({ description: 'Profile bio' })),
  privacy: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private', 'direct']).annotate({
      description: 'The default post privacy to be used for new statuses.',
    }),
  ),
  sensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether new statuses should be marked sensitive by default.',
    }),
  ),
}).annotate({
  description:
    "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/source/' },
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

type AccountType = {
  acct?: string
  avatar?: string
  avatar_static?: string
  bot?: boolean
  created_at?: string
  discoverable?: boolean
  display_name?: string
  emojis?: readonly Schema.Schema.Type<typeof EmojiSchema>[]
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[]
  followers_count?: number
  following_count?: number
  header?: string
  header_static?: string
  id?: string
  last_status_at?: string
  locked?: boolean
  moved?: AccountType
  mute_expires_at?: string
  note?: string
  source?: Schema.Schema.Type<typeof SourceSchema>
  statuses_count?: number
  suspended?: boolean
  url?: string
  username?: string
}

export const AccountSchema: Schema.Codec<AccountType, unknown> = Schema.Struct({
  acct: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An image icon that is shown next to statuses and in the profile. The format is URL.',
    }),
  ),
  avatar_static: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
    }),
  ),
  bot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the account was created.' }),
  ),
  discoverable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account has opted into discovery features such as the profile directory.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The profile's display name." }),
  ),
  emojis: Schema.optionalKey(
    Schema.Array(EmojiSchema).annotate({
      description:
        'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({
      description: 'Additional metadata attached to a profile as name-value pairs.',
    }),
  ),
  followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The reported followers of this profile.',
    }),
  ),
  following_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The reported follows of this profile.',
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An image banner that is shown above the profile and in profile cards. The format is URL.',
    }),
  ),
  header_static: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The account id `header`.' })),
  last_status_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the most recent status was posted.' }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the account manually approves follow requests.',
    }),
  ),
  moved: Schema.optionalKey(Schema.suspend(() => AccountSchema)),
  mute_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When a timed mute will expire, if applicable. ISO 8601 Datetime.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: "The profile's bio / description." }),
  ),
  source: Schema.optionalKey(SourceSchema),
  statuses_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many statuses are attached to this account.',
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An extra entity returned when an account is suspended.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "The location of the user's profile page. (HTTPS URL)" }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the account, not including domain.' }),
  ),
}).annotate({
  description: 'Represents a user of Mastodon and their associated profile.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/account/' },
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ActivitySchema = Schema.Struct({
  logins: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User logins since the week began, String (cast from an integer).',
    }),
  ),
  registrations: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User registrations since the week began, String (cast from an integer).',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Statuses created since the week began, String (cast from an integer).',
    }),
  ),
  week: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Midnight at the first day of the week.  (UNIX Timestamp).',
    }),
  ),
}).annotate({
  description: 'Represents a weekly bucket of instance activity.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/activity/' },
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const AdminAccountSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the account is currently approved.' }),
  ),
  confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the account has confirmed their email address.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the account was first discovered.' }),
  ),
  created_by_application_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the account is currently disabled.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address associated with the account.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  invite_request: Schema.optionalKey(
    Schema.String.annotate({ description: 'Invite request text ???' }),
  ),
  invited_by_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP address last used to login to this account.' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the account. ISO 639 Part 1 two-letter language code.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current role of the account. Enumerable oneOf.' }),
  ),
  silenced: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the account is currently silenced.' }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the account is currently suspended.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the account.' }),
  ),
}).annotate({
  description: 'Admin-level information about a given account.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' },
})

export type AdminAccount = Schema.Schema.Type<typeof AdminAccountSchema>

export const ApplicationSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID key, to be used for obtaining OAuth tokens' }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client secret key, to be used for obtaining OAuth tokens',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of your application.' }),
  vapid_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website associated with your application. Must be URL.',
    }),
  ),
}).annotate({
  description:
    'Represents an application that interfaces with the REST API to access accounts or post statuses.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/application/' },
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const CardSchema = Schema.Struct({
  author_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The author of the original resource.' }),
  ),
  author_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the author of the original resource.' }),
  ),
  blurhash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
    }),
  ),
  description: Schema.String.annotate({ description: 'Description of preview.' }),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height of preview, in pixels.' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTML to be used for generating the preview card.' }),
  ),
  image: Schema.optionalKey(Schema.String.annotate({ description: 'Preview thumbnail (URL).' })),
  provider_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The provider of the original resource.' }),
  ),
  provider_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the provider of the original resource.' }),
  ),
  title: Schema.String.annotate({ description: 'Title of linked resource.' }),
  type: Schema.Literals(['link', 'photo', 'video', 'rich']).annotate({
    description: 'The type of the preview card. String (Enumerable, oneOf).',
  }),
  url: Schema.String.annotate({ description: 'Location of linked resource.' }),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Width of preview, in pixels.' }),
  ),
}).annotate({
  description: 'Represents a rich preview card that is generated using OpenGraph tags from a URL.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/card/' },
})

export type Card = Schema.Schema.Type<typeof CardSchema>

export const AttachmentSchema = Schema.Struct({
  blurhash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
  }),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Metadata returned by Paperclip.' }),
  ),
  preview_url: Schema.String.annotate({
    description: 'The location of a scaled-down preview of the attachment.',
  }),
  remote_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
    }),
  ),
  text_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A shorter URL for the attachment.',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.Literals(['unknown', 'image', 'gifv', 'video', 'audio']).annotate({
    description: 'The type of the attachment.',
  }),
  url: Schema.String.annotate({
    description: 'The location of the original full-size attachment.',
  }),
}).annotate({
  description: 'Represents a file or media attachment that can be added to a status.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/attachment/' },
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const MentionSchema = Schema.Struct({
  acct: Schema.String.annotate({
    description:
      'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
  }),
  id: Schema.String.annotate({
    description:
      'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
  }),
  url: Schema.String.annotate({ description: "The location of the mentioned user's profile." }),
  username: Schema.String.annotate({ description: 'The username of the mentioned user.' }),
}).annotate({
  description: 'Represents a mention of a user within the content of a status.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/mention/' },
})

export type Mention = Schema.Schema.Type<typeof MentionSchema>

export const PollSchema = Schema.Struct({
  emojis: Schema.optionalKey(
    Schema.Array(EmojiSchema).annotate({
      description: 'Custom emoji to be used for rendering poll options.',
    }),
  ),
  expired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the poll currently expired?' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the poll ends. ISO 8601 Datetime, or null if the poll does not end.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  multiple: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Does the poll allow multiple-choice answers?' }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Possible answers for the poll.' }),
  ),
  own_votes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
    }),
  ),
  voted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
    }),
  ),
  voters_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
    }),
  ),
  votes_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many votes have been received.',
    }),
  ),
}).annotate({
  description: 'Represents a poll attached to a status.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/poll/' },
})

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const HistorySchema = Schema.Struct({
  accounts: Schema.String.annotate({
    description: 'the total of accounts using the tag within that day. Cast from an integer.',
  }),
  day: Schema.String.annotate({ description: 'UNIX timestamp on midnight of the given day.' }),
  uses: Schema.String.annotate({
    description: 'the counted usage of the tag within that day. Cast from an integer.',
  }),
}).annotate({
  description: 'Represents daily usage history of a hashtag.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/history/' },
})

export type History = Schema.Schema.Type<typeof HistorySchema>

export const TagSchema = Schema.Struct({
  history: Schema.optionalKey(
    Schema.Array(HistorySchema).annotate({ description: 'Usage statistics for given days.' }),
  ),
  name: Schema.String.annotate({ description: 'The value of the hashtag after the `#` sign.' }),
  url: Schema.String.annotate({ description: 'A link to the hashtag on the instance.' }),
}).annotate({
  description: 'Represents a hashtag used within the content of a status.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' },
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

type StatusType = {
  account?: Schema.Schema.Type<typeof AccountSchema>
  application?: Schema.Schema.Type<typeof ApplicationSchema>
  bookmarked?: boolean
  card?: Schema.Schema.Type<typeof CardSchema>
  content?: string
  created_at?: string
  emojis?: readonly Schema.Schema.Type<typeof EmojiSchema>[]
  favourited?: boolean
  favourites_count?: number
  id?: string
  in_reply_to_account_id?: string
  in_reply_to_id?: string
  language?: string
  media_attachments?: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
  mentions?: readonly Schema.Schema.Type<typeof MentionSchema>[]
  muted?: boolean
  pinned?: boolean
  poll?: Schema.Schema.Type<typeof PollSchema>
  reblog?: StatusType
  reblogged?: boolean
  reblogs_count?: number
  replies_count?: number
  sensitive?: boolean
  spoiler_text?: string
  tags?: readonly Schema.Schema.Type<typeof TagSchema>[]
  text?: string
  uri?: string
  url?: string
  visibility?: 'public' | 'unlisted' | 'private' | 'direct'
}

export const StatusSchema: Schema.Codec<StatusType, unknown> = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  application: Schema.optionalKey(ApplicationSchema),
  bookmarked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Have you bookmarked this status?' }),
  ),
  card: Schema.optionalKey(CardSchema),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTML-encoded status content.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when this status was created.' }),
  ),
  emojis: Schema.optionalKey(
    Schema.Array(EmojiSchema).annotate({
      description: 'Custom emoji to be used when rendering status content.',
    }),
  ),
  favourited: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Have you favourited this status?' }),
  ),
  favourites_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many favourites this status has received.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
    }),
  ),
  in_reply_to_account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the account being replied to.' }),
  ),
  in_reply_to_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary language of this status. ISO 639 Part 1 two-letter language code.',
    }),
  ),
  media_attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Media that is attached to this status.',
    }),
  ),
  mentions: Schema.optionalKey(
    Schema.Array(MentionSchema).annotate({
      description: 'Mentions of users within the status content.',
    }),
  ),
  muted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Have you muted notifications for this status's conversation?",
    }),
  ),
  pinned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Have you pinned this status? Only appears if the status is pinnable.',
    }),
  ),
  poll: Schema.optionalKey(PollSchema),
  reblog: Schema.optionalKey(Schema.suspend(() => StatusSchema)),
  reblogged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Have you boosted this status?' }),
  ),
  reblogs_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many boosts this status has received.',
    }),
  ),
  replies_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many replies this status has received.',
    }),
  ),
  sensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this status marked as sensitive content?' }),
  ),
  spoiler_text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject or summary line, below which status content is collapsed until expanded.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({ description: 'Hashtags used within the status content.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the status used for federation.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "A link to the status's HTML representation." }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private', 'direct']).annotate({
      description: 'Visibility of this status.',
    }),
  ),
}).annotate({
  description: 'Represents a status posted by an account.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/status/' },
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AdminReportSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  action_taken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The action taken to resolve this report. Enumerable oneOf.',
    }),
  ),
  assigned_account: Schema.optionalKey(AccountSchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional reason for reporting.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the report was filed.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description: 'Statuses attached to the report, for context.',
    }),
  ),
  target_account: Schema.optionalKey(AccountSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of last action on this report.' }),
  ),
}).annotate({
  description: 'Admin-level information about a filed report.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-report/' },
})

export type AdminReport = Schema.Schema.Type<typeof AdminReportSchema>

export const AnnouncementSchema = Schema.Struct({
  all_day: Schema.Boolean.annotate({
    description: 'Whether the announcement has a start/end time.',
  }),
  created_at: Schema.String.annotate({ description: 'When the announcement was created.' }),
  ends_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the future announcement will end. ISO 8601 Datetime.',
    }),
  ),
  id: Schema.String.annotate({
    description: 'The announcement id. Cast from an integer, but not guaranteed to be a number.',
  }),
  published: Schema.Boolean.annotate({
    description: 'Whether the announcement is currently active.',
  }),
  read: Schema.Boolean.annotate({
    description: 'Whether the announcement has been read by the user.',
  }),
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the future announcement was scheduled. ISO 8601 Datetime.',
    }),
  ),
  starts_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the future announcement will start. ISO 8601 Datetime.',
    }),
  ),
  text: Schema.String.annotate({ description: 'The content of the announcement.' }),
  updated_at: Schema.String.annotate({
    description: 'When the announcement was last updated. ISO 8601 Datetime.',
  }),
}).annotate({
  description: 'Represents an announcement set by an administrator.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/announcement/' },
})

export type Announcement = Schema.Schema.Type<typeof AnnouncementSchema>

export const AnnouncementReactionSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of users who have added this reaction.',
    }),
  ),
  me: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the authorized user has added this reaction to the announcement.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
    }),
  ),
  static_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to a non-animated version of the custom emoji (URL).',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the custom emoji (URL).' }),
  ),
}).annotate({
  description: 'Represents an emoji reaction to an Announcement.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/announcementreaction/' },
})

export type AnnouncementReaction = Schema.Schema.Type<typeof AnnouncementReactionSchema>

export const ContextSchema = Schema.Struct({
  ancestors: Schema.Array(StatusSchema).annotate({ description: 'Parents in the thread.' }),
  descendants: Schema.Array(StatusSchema).annotate({ description: 'Children in the thread.' }),
}).annotate({
  description:
    'Represents the tree around a given status. Used for reconstructing threads of statuses.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' },
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ConversationSchema = Schema.Struct({
  accounts: Schema.Array(AccountSchema).annotate({
    description: 'Participants in the conversation.',
  }),
  id: Schema.String.annotate({
    description:
      'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
  }),
  last_status: Schema.optionalKey(StatusSchema),
  unread: Schema.Boolean.annotate({
    description: 'Is the conversation currently marked as unread?',
  }),
}).annotate({
  description: 'Represents a conversation with "direct message" visibility.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/conversation/' },
})

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.String,
  error_description: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Represents an error message.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' },
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FeaturedTagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
    }),
  ),
  last_status_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the hashtag being featured.' }),
  ),
  statuses_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of authored statuses containing this hashtag.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to all statuses by a user that contain this hashtag.',
    }),
  ),
}).annotate({
  description: 'Represents a hashtag that is featured on a profile.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/featuredtag/' },
})

export type FeaturedTag = Schema.Schema.Type<typeof FeaturedTagSchema>

export const FilterSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Array(Schema.Literals(['home', 'notifications', 'public', 'thread'])).annotate({
      description: 'The contexts in which the filter should be applied.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
  ),
  irreversible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should matching entities in home and notifications be dropped by the server?',
    }),
  ),
  phrase: Schema.optionalKey(Schema.String.annotate({ description: 'The text to be filtered.' })),
  whole_word: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should the filter consider word boundaries?' }),
  ),
}).annotate({
  description:
    'Represents a user-defined filter for determining which statuses should not be shown to the user.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' },
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const IdentityProofSchema = Schema.Struct({
  profile_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account owner's profile URL on the identity provider.",
    }),
  ),
  proof_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to a statement of identity proof, hosted by the identity provider.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the identity provider.' }),
  ),
  provider_username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account owner's username on the identity provider's service.",
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the identity proof was last updated. ISO 8601 Datetime.',
    }),
  ),
}).annotate({
  description: 'Represents a proof from an external identity provider.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/identityproof/' },
})

export type IdentityProof = Schema.Schema.Type<typeof IdentityProofSchema>

export const InstanceSchema = Schema.StructWithRest(
  Schema.Struct({
    approval_required: Schema.Boolean.annotate({
      description: 'Whether registrations require moderator approval.',
    }),
    contact_account: Schema.optionalKey(AccountSchema),
    description: Schema.String.annotate({
      description: 'Admin-defined description of the Mastodon site.',
    }),
    email: Schema.String.annotate({
      description: 'An email that may be contacted for any inquiries.',
    }),
    invites_enabled: Schema.Boolean.annotate({ description: 'Whether invites are enabled.' }),
    languages: Schema.Array(Schema.String).annotate({
      description:
        'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
    }),
    registrations: Schema.Boolean.annotate({ description: 'Whether registrations are enabled.' }),
    short_description: Schema.String.annotate({
      description: 'A shorter description defined by the admin.',
    }),
    stats: Schema.Struct({}).annotate({
      description: 'Statistics about how much information the instance contains.',
    }),
    thumbnail: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Banner image for the website.' }),
    ),
    title: Schema.String.annotate({ description: 'The title of the website.' }),
    uri: Schema.String.annotate({ description: 'The domain name of the instance.' }),
    urls: Schema.Struct({}).annotate({ description: 'URLs of interest for clients apps.' }),
    version: Schema.String.annotate({
      description: 'The version of Mastodon installed on the instance.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      ['user_count', 'status_count', 'domain_count'].every((key) => key in input),
    ),
  )
  .annotate({
    description: 'Represents the software instance of Mastodon running on this domain.',
    jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' },
  })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const ListSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
  }),
  replies_policy: Schema.Literals(['followed', 'list', 'none']).annotate({
    description: 'The user-defined title of the list.',
  }),
  title: Schema.String.annotate({ description: 'The user-defined title of the list.' }),
}).annotate({
  description: 'Represents a list of some users that the authenticated user follows.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/list/' },
})

export type List = Schema.Schema.Type<typeof ListSchema>

export const MarkerSchema = Schema.Struct({
  home: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Information about the user's position in the home timeline.",
    }),
  ),
  last_read_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Information about the user's position in their notifications.",
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the marker was set. ISO 8601 Datetime.' }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used for locking to prevent write conflicts.',
    }),
  ),
}).annotate({
  description: "Represents the last read position within a user's timelines.",
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/marker/' },
})

export type Marker = Schema.Schema.Type<typeof MarkerSchema>

export const NotificationSchema = Schema.Struct({
  account: AccountSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp of the notification. ISO 8601 Datetime.' }),
  id: Schema.String.annotate({
    description:
      'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
  }),
  status: Schema.optionalKey(StatusSchema),
  type: Schema.Literals([
    'follow',
    'follow_request',
    'mention',
    'reblog',
    'favourite',
    'poll',
    'status',
  ]).annotate({ description: 'The type of event that resulted in the notification.' }),
}).annotate({
  description: 'Represents a notification of an event relevant to the user.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' },
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const PreferencesSchema = Schema.Struct({
  'posting:default:language': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
    }),
  ),
  'posting:default:sensitive': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
    }),
  ),
  'posting:default:visibility': Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private', 'direct']).annotate({
      description:
        'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
    }),
  ),
  'reading:expand:media': Schema.optionalKey(
    Schema.Literals(['default', 'show_all', 'hide_all']).annotate({
      description: 'Whether media attachments should be automatically displayed or blurred/hidden.',
    }),
  ),
  'reading:expand:spoilers': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether CWs should be expanded by default.' }),
  ),
}).annotate({
  description: "Represents a user's preferences.",
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/preferences/' },
})

export type Preferences = Schema.Schema.Type<typeof PreferencesSchema>

export const PushSubscriptionSchema = Schema.Struct({
  alerts: Schema.Struct({}).annotate({
    description: 'Which alerts should be delivered to the `endpoint`.',
  }),
  endpoint: Schema.String.annotate({ description: 'Where push alerts will be sent to.' }),
  id: Schema.String.annotate({
    description:
      'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
  }),
  server_key: Schema.String.annotate({ description: "The streaming server's VAPID key." }),
}).annotate({
  description: 'Represents a subscription to the push streaming server.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' },
})

export type PushSubscription = Schema.Schema.Type<typeof PushSubscriptionSchema>

export const RelationshipSchema = Schema.Struct({
  blocked_by: Schema.Boolean.annotate({ description: 'Is this user blocking you?' }),
  blocking: Schema.Boolean.annotate({ description: 'Are you blocking this user?' }),
  domain_blocking: Schema.Boolean.annotate({ description: "Are you blocking this user's domain?" }),
  endorsed: Schema.Boolean.annotate({
    description: 'Are you featuring this user on your profile?',
  }),
  followed_by: Schema.Boolean.annotate({ description: 'Are you followed by this user?' }),
  following: Schema.Boolean.annotate({ description: 'Are you following this user?' }),
  id: Schema.String.annotate({
    description: 'The account id. Cast from an integer, but not guaranteed to be a number.',
  }),
  muting: Schema.Boolean.annotate({ description: 'Are you muting this user?' }),
  muting_notifications: Schema.Boolean.annotate({
    description: 'Are you muting notifications from this user?',
  }),
  note: Schema.String.annotate({ description: "This user's profile bio" }),
  notifying: Schema.Boolean.annotate({
    description: 'Have you enabled notifications for this user?',
  }),
  requested: Schema.Boolean.annotate({
    description: 'Do you have a pending follow request for this user?',
  }),
  showing_reblogs: Schema.Boolean.annotate({
    description: "Are you receiving this user's boosts in your home timeline?",
  }),
}).annotate({
  description:
    'Represents the relationship between accounts, such as following / blocking / muting / etc.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/relationship/' },
})

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const ReportSchema = Schema.Struct({
  action_taken: Schema.optionalKey(Schema.Boolean),
  action_taken_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  category: Schema.optionalKey(Schema.Literals(['other', 'spam', 'violation'])),
  comment: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  forwarded: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  rule_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  status_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  target_account: Schema.optionalKey(AccountSchema),
}).annotate({
  description: 'Reports filed against users and/or statuses, to be taken action on by moderators.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/report/' },
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ResultsSchema = Schema.Struct({
  accounts: Schema.Array(AccountSchema).annotate({
    description: 'Accounts which match the given query.',
  }),
  hashtags: Schema.Array(TagSchema).annotate({
    description: 'Hashtags which match the given query.',
  }),
  statuses: Schema.Array(StatusSchema).annotate({
    description: 'Statuses which match the given query.',
  }),
}).annotate({
  description: 'Represents the results of a search.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' },
})

export type Results = Schema.Schema.Type<typeof ResultsSchema>

export const StatusParamsSchema = Schema.Struct({
  application_id: Schema.optionalKey(Schema.String.annotate({ description: 'application_id' })),
  in_reply_to_id: Schema.optionalKey(Schema.String.annotate({ description: 'in_reply_to_id' })),
  media_ids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'media_ids' })),
  scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'scheduled_at' }),
  ),
  sensitive: Schema.optionalKey(Schema.Boolean.annotate({ description: 'sensitive' })),
  spoiler_text: Schema.optionalKey(Schema.String.annotate({ description: 'spoiler_text' })),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'text' })),
  visibility: Schema.optionalKey(Schema.String.annotate({ description: 'visibility' })),
})

export type StatusParams = Schema.Schema.Type<typeof StatusParamsSchema>

export const ScheduledStatusSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
  }),
  media_attachments: Schema.Array(AttachmentSchema).annotate({
    description: 'Array of attachements',
  }),
  params: StatusParamsSchema,
  scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'ID of the status in the database. ISO 8601 Datetime.' }),
}).annotate({
  description: 'Represents a status that will be published at a future scheduled date.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' },
})

export type ScheduledStatus = Schema.Schema.Type<typeof ScheduledStatusSchema>

export const TokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'An OAuth token to be used for authorization.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the token was generated. UNIX Timestamp.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OAuth scopes granted by this token, space-separated.',
    }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The OAuth token type. Mastodon uses `Bearer` tokens.' }),
  ),
}).annotate({
  description:
    'Represents an OAuth token used for authenticating with the API and performing actions.',
  jsonSchemaExternalDocs: { url: 'https://docs.joinmastodon.org/entities/token/' },
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      maxwidth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(400))),
      maxheight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getApiProofsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentityProofSchema),
})

export const postApiV1AccountsHandler = defineHandler({})

export const getApiV1AccountsRelationshipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RelationshipSchema)),
})

export const getApiV1AccountsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      resolve: Schema.optionalKey(Schema.String),
      following: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const patchApiV1AccountsUpdateCredentialsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getApiV1AccountsVerifyCredentialsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getApiV1AccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postApiV1AccountsIdBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const getApiV1AccountsIdFeaturedTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FeaturedTagSchema)),
})

export const postApiV1AccountsIdFollowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const getApiV1AccountsIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1AccountsIdFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1AccountsIdIdentityProofsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentityProofSchema)),
})

export const getApiV1AccountsIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListSchema)),
})

export const postApiV1AccountsIdMuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1AccountsIdNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1AccountsIdPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const getApiV1AccountsIdStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const postApiV1AccountsIdUnblockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1AccountsIdUnfollowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1AccountsIdUnmuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1AccountsIdUnpinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const getApiV1AdminAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      local: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      remote: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      by_domain: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pending: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      silenced: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      suspended: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      staff: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
      display_name: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AdminAccountSchema)),
})

export const getApiV1AdminAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminAccountSchema),
})

export const postApiV1AdminAccountsIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      report_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of an associated report that caused this action to be taken',
        }),
      ),
      send_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether an email should be sent to the user with the above information.',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Additional text for clarification of why this action was taken',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['none', 'disable', 'silence', 'suspend']).annotate({
          description: 'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
        }),
      ),
      warning_preset_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of a preset warning' }),
      ),
    }),
  ),
})

export const postApiV1AdminAccountsIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1AdminAccountsIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1AdminAccountsIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1AdminAccountsIdUnsilenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1AdminAccountsIdUnsuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1AdminReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resolved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      account_id: Schema.optionalKey(Schema.String),
      target_account_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AdminReportSchema)),
})

export const getApiV1AdminReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminReportSchema),
})

export const postApiV1AdminReportsIdAssignToSelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminReportSchema),
})

export const postApiV1AdminReportsIdReopenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminReportSchema),
})

export const postApiV1AdminReportsIdResolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminReportSchema),
})

export const postApiV1AdminReportsIdUnassignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminReportSchema),
})

export const getApiV1AnnouncementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with_dismissed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AnnouncementSchema)),
})

export const postApiV1AnnouncementsIdDismissHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1AppsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      vapid_key: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1AppsVerifyCredentialsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const getApiV1BlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1BookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1ConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConversationSchema)),
})

export const deleteApiV1ConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1ConversationsIdReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const getApiV1CustomEmojisHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EmojiSchema)),
})

export const getApiV1DirectoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order: Schema.Literals(['active', 'new']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('active')),
      ),
      local: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1DomainBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiV1DomainBlocksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteApiV1DomainBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1EndorsementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1FavouritesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      max_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1FeaturedTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FeaturedTagSchema)),
})

export const postApiV1FeaturedTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(FeaturedTagSchema),
})

export const getApiV1FeaturedTagsSuggestionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FeaturedTagSchema)),
})

export const deleteApiV1FeaturedTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1FiltersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FilterSchema)),
})

export const postApiV1FiltersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const getApiV1FiltersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const putApiV1FiltersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const deleteApiV1FiltersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1FollowRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const postApiV1FollowRequestsIdAuthorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const postApiV1FollowRequestsIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const getApiV1InstanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstanceSchema),
})

export const getApiV1InstanceActivityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getApiV1InstancePeersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1ListsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ListSchema)),
})

export const putApiV1ListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      replies_policy: Schema.Literals(['followed', 'list', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('list')))
        .annotate({ description: 'Enumerable oneOf followed list none. Defaults to list.' }),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'The title of the list to be created.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const postApiV1ListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      replies_policy: Schema.Literals(['followed', 'list', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('list')))
        .annotate({ description: 'Enumerable oneOf followed list none. Defaults to list.' }),
      title: Schema.String.annotate({ description: 'The title of the list to be created.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const deleteApiV1ListsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1ListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const getApiV1ListsIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const postApiV1ListsIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_ids: Schema.Array(Schema.String).annotate({
        description: 'Array of account IDs to add to the list.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteApiV1ListsIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1MarkersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeline: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1MarkersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1MediaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getApiV1MediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const postApiV1MediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getApiV1MutesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const getApiV1NotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
      exclude_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      account_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const postApiV1NotificationsClearHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1NotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const postApiV1NotificationsIdDismissHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const getApiV1PollsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PollSchema),
})

export const postApiV1PollsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ choices: Schema.Array(Schema.String) })),
  response: Schema.toStandardSchemaV1(PollSchema),
})

export const getApiV1PreferencesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const getApiV1PushSubscriptionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PushSubscriptionSchema),
})

export const putApiV1PushSubscriptionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.String })),
  response: Schema.toStandardSchemaV1(PushSubscriptionSchema),
})

export const postApiV1PushSubscriptionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.String, subscription: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PushSubscriptionSchema),
})

export const deleteApiV1PushSubscriptionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1ReportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.annotate({ description: 'ID of the account to report' }),
      comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Reason for the report (default max 1000 characters)',
        }),
      ),
      forward: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the account is remote, should the report be forwarded to the remote admin?',
        }),
      ),
      status_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of Statuses to attach to the report, for context',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getApiV1ScheduledStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduledStatusSchema)),
})

export const getApiV1ScheduledStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ScheduledStatusSchema),
})

export const putApiV1ScheduledStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      scheduled_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScheduledStatusSchema),
})

export const deleteApiV1ScheduledStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1StatusesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        in_reply_to_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID of the status being replied to, if status is a reply',
          }),
        ),
        language: Schema.optionalKey(
          Schema.String.annotate({ description: 'ISO 639 language code for this status.' }),
        ),
        media_ids: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
          }),
        ),
        poll: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        scheduled_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
          }),
        ),
        sensitive: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Mark status and attached media as sensitive?' }),
        ),
        spoiler_text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
          }),
        ),
        visibility: Schema.optionalKey(
          Schema.Literals(['public', 'unlisted', 'private', 'direct']).annotate({
            description:
              'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([StatusSchema, ScheduledStatusSchema])),
})

export const getApiV1StatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const deleteApiV1StatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdBookmarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const getApiV1StatusesIdContextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContextSchema),
})

export const postApiV1StatusesIdFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const getApiV1StatusesIdFavouritedByHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postApiV1StatusesIdMuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdReblogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      visibility: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const getApiV1StatusesIdRebloggedByHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postApiV1StatusesIdUnbookmarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdUnfavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdUnmuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdUnpinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postApiV1StatusesIdUnreblogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const getApiV1SuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const deleteApiV1SuggestionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1TimelinesHomeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      local: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1TimelinesListListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1TimelinesPublicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      local: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      remote: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      only_media: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1TimelinesTagHashtagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hashtag: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      local: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      remote: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      only_media: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_id: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StatusSchema)),
})

export const getApiV1TrendsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getApiV2SearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      resolve: Schema.optionalKey(Schema.String),
      following: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      account_id: Schema.optionalKey(Schema.String),
      max_id: Schema.optionalKey(Schema.String),
      min_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['accounts', 'hashtags', 'statuses'])),
      exclude_unreviewed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
      hashtags: Schema.optionalKey(Schema.Array(StatusSchema)),
      statuses: Schema.optionalKey(Schema.Array(TagSchema)),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_type: Schema.String,
      client_id: Schema.String,
      redirect_uri: Schema.String,
      scope: Schema.optionalKey(Schema.String),
      force_login: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postOauthRevokeHandler = defineHandler({})

export const postOauthTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'],
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'UNIX timestamp',
          jsonSchemaExamples: [1573979017],
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['read write follow push'] }),
      ),
      token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] })),
    }),
  ),
})
