import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmojiSchema = v.pipe(
  v.object({
    category: v.optional(
      v.pipe(v.string(), v.description('Used for sorting custom emoji in the picker.')),
    ),
    shortcode: v.pipe(v.string(), v.description('The name of the custom emoji.')),
    static_url: v.pipe(
      v.string(),
      v.description('A link to a static copy of the custom emoji. The format is URL.'),
    ),
    url: v.pipe(v.string(), v.description('A link to the custom emoji. The format is URL.')),
    visible_in_picker: v.pipe(
      v.boolean(),
      v.description('Whether this Emoji should be visible in the picker or unlisted.'),
    ),
  }),
  v.description('Represents a custom emoji.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/emoji/' } }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The key of a given field's key-value pair.")),
      value: v.pipe(v.string(), v.description('The value associated with the `name` key.')),
      verified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
        ),
      ),
    }),
  ),
  v.description('Represents a profile field as a name-value pair with optional verification.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/field/' } }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(v.array(FieldSchema), v.description('Metadata about the account.')),
      follow_requests_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of pending follow requests'),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The default posting language for new statuses, ISO 639-1 language two-letter code.',
        ),
      ),
      note: v.pipe(v.string(), v.description('Profile bio')),
      privacy: v.pipe(
        v.picklist(['public', 'unlisted', 'private', 'direct']),
        v.description('The default post privacy to be used for new statuses.'),
      ),
      sensitive: v.pipe(
        v.boolean(),
        v.description('Whether new statuses should be marked sensitive by default.'),
      ),
    }),
  ),
  v.description(
    "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/source/' } }),
)

export type Source = v.InferOutput<typeof SourceSchema>

type AccountType = {
  acct?: string | undefined
  avatar?: string | undefined
  avatar_static?: string | undefined
  bot?: boolean | undefined
  created_at?: string | undefined
  discoverable?: boolean | undefined
  display_name?: string | undefined
  emojis?: v.InferOutput<typeof EmojiSchema>[] | undefined
  fields?: v.InferOutput<typeof FieldSchema>[] | undefined
  followers_count?: number | undefined
  following_count?: number | undefined
  header?: string | undefined
  header_static?: string | undefined
  id?: string | undefined
  last_status_at?: string | undefined
  locked?: boolean | undefined
  moved?: AccountType | undefined
  mute_expires_at?: string | undefined
  note?: string | undefined
  source?: v.InferOutput<typeof SourceSchema> | undefined
  statuses_count?: number | undefined
  suspended?: boolean | undefined
  url?: string | undefined
  username?: string | undefined
}

export const AccountSchema: v.GenericSchema<AccountType> = v.pipe(
  v.partial(
    v.object({
      acct: v.pipe(
        v.string(),
        v.description(
          'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
        ),
      ),
      avatar: v.pipe(
        v.string(),
        v.description(
          'An image icon that is shown next to statuses and in the profile. The format is URL.',
        ),
      ),
      avatar_static: v.pipe(
        v.string(),
        v.description(
          'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
        ),
      ),
      bot: v.pipe(
        v.boolean(),
        v.description(
          'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the account was created.'),
      ),
      discoverable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the account has opted into discovery features such as the profile directory.',
        ),
      ),
      display_name: v.pipe(v.string(), v.description("The profile's display name.")),
      emojis: v.pipe(
        v.array(EmojiSchema),
        v.description(
          'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
        ),
      ),
      fields: v.pipe(
        v.array(FieldSchema),
        v.description('Additional metadata attached to a profile as name-value pairs.'),
      ),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The reported followers of this profile.'),
      ),
      following_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The reported follows of this profile.'),
      ),
      header: v.pipe(
        v.string(),
        v.description(
          'An image banner that is shown above the profile and in profile cards. The format is URL.',
        ),
      ),
      header_static: v.pipe(
        v.string(),
        v.description(
          'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The account id `header`.')),
      last_status_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the most recent status was posted.'),
      ),
      locked: v.pipe(
        v.boolean(),
        v.description('Whether the account manually approves follow requests.'),
      ),
      moved: v.lazy(() => AccountSchema),
      mute_expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When a timed mute will expire, if applicable. ISO 8601 Datetime.'),
      ),
      note: v.pipe(v.string(), v.description("The profile's bio / description.")),
      source: SourceSchema,
      statuses_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many statuses are attached to this account.'),
      ),
      suspended: v.pipe(
        v.boolean(),
        v.description('An extra entity returned when an account is suspended.'),
      ),
      url: v.pipe(
        v.string(),
        v.description("The location of the user's profile page. (HTTPS URL)"),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username of the account, not including domain.'),
      ),
    }),
  ),
  v.description('Represents a user of Mastodon and their associated profile.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/account/' } }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      logins: v.pipe(
        v.string(),
        v.description('User logins since the week began, String (cast from an integer).'),
      ),
      registrations: v.pipe(
        v.string(),
        v.description('User registrations since the week began, String (cast from an integer).'),
      ),
      statuses: v.pipe(
        v.string(),
        v.description('Statuses created since the week began, String (cast from an integer).'),
      ),
      week: v.pipe(
        v.string(),
        v.description('Midnight at the first day of the week.  (UNIX Timestamp).'),
      ),
    }),
  ),
  v.description('Represents a weekly bucket of instance activity.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/activity/' } }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const AdminAccountSchema = v.pipe(
  v.partial(
    v.object({
      account: AccountSchema,
      approved: v.pipe(v.boolean(), v.description('Whether the account is currently approved.')),
      confirmed: v.pipe(
        v.boolean(),
        v.description('Whether the account has confirmed their email address.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the account was first discovered.'),
      ),
      created_by_application_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      disabled: v.pipe(v.boolean(), v.description('Whether the account is currently disabled.')),
      email: v.pipe(v.string(), v.description('The email address associated with the account.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      invite_request: v.pipe(v.string(), v.description('Invite request text ???')),
      invited_by_account_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      ip: v.pipe(v.string(), v.description('The IP address last used to login to this account.')),
      locale: v.pipe(
        v.string(),
        v.description('The locale of the account. ISO 639 Part 1 two-letter language code.'),
      ),
      role: v.pipe(v.string(), v.description('The current role of the account. Enumerable oneOf.')),
      silenced: v.pipe(v.boolean(), v.description('Whether the account is currently silenced.')),
      suspended: v.pipe(v.boolean(), v.description('Whether the account is currently suspended.')),
      username: v.pipe(v.string(), v.description('The username of the account.')),
    }),
  ),
  v.description('Admin-level information about a given account.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' } }),
)

export type AdminAccount = v.InferOutput<typeof AdminAccountSchema>

export const ApplicationSchema = v.pipe(
  v.object({
    client_id: v.optional(
      v.pipe(v.string(), v.description('Client ID key, to be used for obtaining OAuth tokens')),
    ),
    client_secret: v.optional(
      v.pipe(v.string(), v.description('Client secret key, to be used for obtaining OAuth tokens')),
    ),
    name: v.pipe(v.string(), v.description('The name of your application.')),
    vapid_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
        ),
      ),
    ),
    website: v.optional(
      v.pipe(
        v.string(),
        v.description('The website associated with your application. Must be URL.'),
      ),
    ),
  }),
  v.description(
    'Represents an application that interfaces with the REST API to access accounts or post statuses.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/application/' } }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const CardSchema = v.pipe(
  v.object({
    author_name: v.optional(
      v.pipe(v.string(), v.description('The author of the original resource.')),
    ),
    author_url: v.optional(
      v.pipe(v.string(), v.description('A link to the author of the original resource.')),
    ),
    blurhash: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
        ),
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of preview.')),
    height: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Height of preview, in pixels.')),
    ),
    html: v.optional(
      v.pipe(v.string(), v.description('HTML to be used for generating the preview card.')),
    ),
    image: v.optional(v.pipe(v.string(), v.description('Preview thumbnail (URL).'))),
    provider_name: v.optional(
      v.pipe(v.string(), v.description('The provider of the original resource.')),
    ),
    provider_url: v.optional(
      v.pipe(v.string(), v.description('A link to the provider of the original resource.')),
    ),
    title: v.pipe(v.string(), v.description('Title of linked resource.')),
    type: v.pipe(
      v.picklist(['link', 'photo', 'video', 'rich']),
      v.description('The type of the preview card. String (Enumerable, oneOf).'),
    ),
    url: v.pipe(v.string(), v.description('Location of linked resource.')),
    width: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Width of preview, in pixels.')),
    ),
  }),
  v.description(
    'Represents a rich preview card that is generated using OpenGraph tags from a URL.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/card/' } }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const AttachmentSchema = v.pipe(
  v.object({
    blurhash: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
      ),
    ),
    meta: v.optional(v.pipe(v.object({}), v.description('Metadata returned by Paperclip.'))),
    preview_url: v.pipe(
      v.string(),
      v.description('The location of a scaled-down preview of the attachment.'),
    ),
    remote_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
        ),
      ),
    ),
    text_url: v.optional(
      v.pipe(
        v.string(),
        v.description('A shorter URL for the attachment.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    type: v.pipe(
      v.picklist(['unknown', 'image', 'gifv', 'video', 'audio']),
      v.description('The type of the attachment.'),
    ),
    url: v.pipe(v.string(), v.description('The location of the original full-size attachment.')),
  }),
  v.description('Represents a file or media attachment that can be added to a status.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/attachment/' } }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const MentionSchema = v.pipe(
  v.object({
    acct: v.pipe(
      v.string(),
      v.description(
        'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
      ),
    ),
    url: v.pipe(v.string(), v.description("The location of the mentioned user's profile.")),
    username: v.pipe(v.string(), v.description('The username of the mentioned user.')),
  }),
  v.description('Represents a mention of a user within the content of a status.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/mention/' } }),
)

export type Mention = v.InferOutput<typeof MentionSchema>

export const PollSchema = v.pipe(
  v.partial(
    v.object({
      emojis: v.pipe(
        v.array(EmojiSchema),
        v.description('Custom emoji to be used for rendering poll options.'),
      ),
      expired: v.pipe(v.boolean(), v.description('Is the poll currently expired?')),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the poll ends. ISO 8601 Datetime, or null if the poll does not end.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      multiple: v.pipe(v.boolean(), v.description('Does the poll allow multiple-choice answers?')),
      options: v.pipe(v.array(v.any()), v.description('Possible answers for the poll.')),
      own_votes: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
        ),
      ),
      voted: v.pipe(
        v.boolean(),
        v.description(
          'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
        ),
      ),
      voters_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
        ),
      ),
      votes_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many votes have been received.'),
      ),
    }),
  ),
  v.description('Represents a poll attached to a status.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/poll/' } }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const HistorySchema = v.pipe(
  v.object({
    accounts: v.pipe(
      v.string(),
      v.description('the total of accounts using the tag within that day. Cast from an integer.'),
    ),
    day: v.pipe(v.string(), v.description('UNIX timestamp on midnight of the given day.')),
    uses: v.pipe(
      v.string(),
      v.description('the counted usage of the tag within that day. Cast from an integer.'),
    ),
  }),
  v.description('Represents daily usage history of a hashtag.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/history/' } }),
)

export type History = v.InferOutput<typeof HistorySchema>

export const TagSchema = v.pipe(
  v.object({
    history: v.optional(
      v.pipe(v.array(HistorySchema), v.description('Usage statistics for given days.')),
    ),
    name: v.pipe(v.string(), v.description('The value of the hashtag after the `#` sign.')),
    url: v.pipe(v.string(), v.description('A link to the hashtag on the instance.')),
  }),
  v.description('Represents a hashtag used within the content of a status.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' } }),
)

export type Tag = v.InferOutput<typeof TagSchema>

type StatusType = {
  account?: v.InferOutput<typeof AccountSchema> | undefined
  application?: v.InferOutput<typeof ApplicationSchema> | undefined
  bookmarked?: boolean | undefined
  card?: v.InferOutput<typeof CardSchema> | undefined
  content?: string | undefined
  created_at?: string | undefined
  emojis?: v.InferOutput<typeof EmojiSchema>[] | undefined
  favourited?: boolean | undefined
  favourites_count?: number | undefined
  id?: string | undefined
  in_reply_to_account_id?: string | undefined
  in_reply_to_id?: string | undefined
  language?: string | undefined
  media_attachments?: v.InferOutput<typeof AttachmentSchema>[] | undefined
  mentions?: v.InferOutput<typeof MentionSchema>[] | undefined
  muted?: boolean | undefined
  pinned?: boolean | undefined
  poll?: v.InferOutput<typeof PollSchema> | undefined
  reblog?: StatusType | undefined
  reblogged?: boolean | undefined
  reblogs_count?: number | undefined
  replies_count?: number | undefined
  sensitive?: boolean | undefined
  spoiler_text?: string | undefined
  tags?: v.InferOutput<typeof TagSchema>[] | undefined
  text?: string | undefined
  uri?: string | undefined
  url?: string | undefined
  visibility?: 'public' | 'unlisted' | 'private' | 'direct' | undefined
}

export const StatusSchema: v.GenericSchema<StatusType> = v.pipe(
  v.partial(
    v.object({
      account: AccountSchema,
      application: ApplicationSchema,
      bookmarked: v.pipe(v.boolean(), v.description('Have you bookmarked this status?')),
      card: CardSchema,
      content: v.pipe(v.string(), v.description('HTML-encoded status content.')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when this status was created.'),
      ),
      emojis: v.pipe(
        v.array(EmojiSchema),
        v.description('Custom emoji to be used when rendering status content.'),
      ),
      favourited: v.pipe(v.boolean(), v.description('Have you favourited this status?')),
      favourites_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many favourites this status has received.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
        ),
      ),
      in_reply_to_account_id: v.pipe(
        v.string(),
        v.description('ID of the account being replied to.'),
      ),
      in_reply_to_id: v.pipe(
        v.string(),
        v.description(
          'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Primary language of this status. ISO 639 Part 1 two-letter language code.'),
      ),
      media_attachments: v.pipe(
        v.array(AttachmentSchema),
        v.description('Media that is attached to this status.'),
      ),
      mentions: v.pipe(
        v.array(MentionSchema),
        v.description('Mentions of users within the status content.'),
      ),
      muted: v.pipe(
        v.boolean(),
        v.description("Have you muted notifications for this status's conversation?"),
      ),
      pinned: v.pipe(
        v.boolean(),
        v.description('Have you pinned this status? Only appears if the status is pinnable.'),
      ),
      poll: PollSchema,
      reblog: v.lazy(() => StatusSchema),
      reblogged: v.pipe(v.boolean(), v.description('Have you boosted this status?')),
      reblogs_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many boosts this status has received.'),
      ),
      replies_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many replies this status has received.'),
      ),
      sensitive: v.pipe(v.boolean(), v.description('Is this status marked as sensitive content?')),
      spoiler_text: v.pipe(
        v.string(),
        v.description(
          'Subject or summary line, below which status content is collapsed until expanded.',
        ),
      ),
      tags: v.pipe(v.array(TagSchema), v.description('Hashtags used within the status content.')),
      text: v.pipe(
        v.string(),
        v.description(
          'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
        ),
      ),
      uri: v.pipe(v.string(), v.description('URI of the status used for federation.')),
      url: v.pipe(v.string(), v.description("A link to the status's HTML representation.")),
      visibility: v.pipe(
        v.picklist(['public', 'unlisted', 'private', 'direct']),
        v.description('Visibility of this status.'),
      ),
    }),
  ),
  v.description('Represents a status posted by an account.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/status/' } }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AdminReportSchema = v.pipe(
  v.partial(
    v.object({
      account: AccountSchema,
      action_taken: v.pipe(
        v.string(),
        v.description('The action taken to resolve this report. Enumerable oneOf.'),
      ),
      assigned_account: AccountSchema,
      comment: v.pipe(v.string(), v.description('An optional reason for reporting.')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the report was filed.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      statuses: v.pipe(
        v.array(StatusSchema),
        v.description('Statuses attached to the report, for context.'),
      ),
      target_account: AccountSchema,
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time of last action on this report.'),
      ),
    }),
  ),
  v.description('Admin-level information about a filed report.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-report/' } }),
)

export type AdminReport = v.InferOutput<typeof AdminReportSchema>

export const AnnouncementSchema = v.pipe(
  v.object({
    all_day: v.pipe(v.boolean(), v.description('Whether the announcement has a start/end time.')),
    created_at: v.pipe(v.string(), v.description('When the announcement was created.')),
    ends_at: v.optional(
      v.pipe(
        v.string(),
        v.description('When the future announcement will end. ISO 8601 Datetime.'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The announcement id. Cast from an integer, but not guaranteed to be a number.',
      ),
    ),
    published: v.pipe(v.boolean(), v.description('Whether the announcement is currently active.')),
    read: v.pipe(v.boolean(), v.description('Whether the announcement has been read by the user.')),
    scheduled_at: v.optional(
      v.pipe(
        v.string(),
        v.description('When the future announcement was scheduled. ISO 8601 Datetime.'),
      ),
    ),
    starts_at: v.optional(
      v.pipe(
        v.string(),
        v.description('When the future announcement will start. ISO 8601 Datetime.'),
      ),
    ),
    text: v.pipe(v.string(), v.description('The content of the announcement.')),
    updated_at: v.pipe(
      v.string(),
      v.description('When the announcement was last updated. ISO 8601 Datetime.'),
    ),
  }),
  v.description('Represents an announcement set by an administrator.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcement/' } }),
)

export type Announcement = v.InferOutput<typeof AnnouncementSchema>

export const AnnouncementReactionSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of users who have added this reaction.'),
      ),
      me: v.pipe(
        v.boolean(),
        v.description('Whether the authorized user has added this reaction to the announcement.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
        ),
      ),
      static_url: v.pipe(
        v.string(),
        v.description('A link to a non-animated version of the custom emoji (URL).'),
      ),
      url: v.pipe(v.string(), v.description('A link to the custom emoji (URL).')),
    }),
  ),
  v.description('Represents an emoji reaction to an Announcement.'),
  v.metadata({
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcementreaction/' },
  }),
)

export type AnnouncementReaction = v.InferOutput<typeof AnnouncementReactionSchema>

export const ContextSchema = v.pipe(
  v.object({
    ancestors: v.pipe(v.array(StatusSchema), v.description('Parents in the thread.')),
    descendants: v.pipe(v.array(StatusSchema), v.description('Children in the thread.')),
  }),
  v.description(
    'Represents the tree around a given status. Used for reconstructing threads of statuses.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' } }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ConversationSchema = v.pipe(
  v.object({
    accounts: v.pipe(v.array(AccountSchema), v.description('Participants in the conversation.')),
    id: v.pipe(
      v.string(),
      v.description(
        'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
      ),
    ),
    last_status: v.optional(StatusSchema),
    unread: v.pipe(v.boolean(), v.description('Is the conversation currently marked as unread?')),
  }),
  v.description('Represents a conversation with "direct message" visibility.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/conversation/' } }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const ErrorSchema = v.pipe(
  v.object({ error: v.string(), error_description: v.optional(v.string()) }),
  v.description('Represents an error message.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' } }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FeaturedTagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
        ),
      ),
      last_status_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the hashtag being featured.')),
      statuses_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of authored statuses containing this hashtag.'),
      ),
      url: v.pipe(
        v.string(),
        v.description('A link to all statuses by a user that contain this hashtag.'),
      ),
    }),
  ),
  v.description('Represents a hashtag that is featured on a profile.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/featuredtag/' } }),
)

export type FeaturedTag = v.InferOutput<typeof FeaturedTagSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.array(v.picklist(['home', 'notifications', 'public', 'thread'])),
        v.description('The contexts in which the filter should be applied.'),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description(
          'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
        ),
      ),
      irreversible: v.pipe(
        v.boolean(),
        v.description(
          'Should matching entities in home and notifications be dropped by the server?',
        ),
      ),
      phrase: v.pipe(v.string(), v.description('The text to be filtered.')),
      whole_word: v.pipe(v.boolean(), v.description('Should the filter consider word boundaries?')),
    }),
  ),
  v.description(
    'Represents a user-defined filter for determining which statuses should not be shown to the user.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' } }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const IdentityProofSchema = v.pipe(
  v.partial(
    v.object({
      profile_url: v.pipe(
        v.string(),
        v.description("The account owner's profile URL on the identity provider."),
      ),
      proof_url: v.pipe(
        v.string(),
        v.description('A link to a statement of identity proof, hosted by the identity provider.'),
      ),
      provider: v.pipe(v.string(), v.description('The name of the identity provider.')),
      provider_username: v.pipe(
        v.string(),
        v.description("The account owner's username on the identity provider's service."),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('When the identity proof was last updated. ISO 8601 Datetime.'),
      ),
    }),
  ),
  v.description('Represents a proof from an external identity provider.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/identityproof/' } }),
)

export type IdentityProof = v.InferOutput<typeof IdentityProofSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
    v.looseObject({
      approval_required: v.pipe(
        v.boolean(),
        v.description('Whether registrations require moderator approval.'),
      ),
      contact_account: v.optional(AccountSchema),
      description: v.pipe(
        v.string(),
        v.description('Admin-defined description of the Mastodon site.'),
      ),
      email: v.pipe(v.string(), v.description('An email that may be contacted for any inquiries.')),
      invites_enabled: v.pipe(v.boolean(), v.description('Whether invites are enabled.')),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
        ),
      ),
      registrations: v.pipe(v.boolean(), v.description('Whether registrations are enabled.')),
      short_description: v.pipe(
        v.string(),
        v.description('A shorter description defined by the admin.'),
      ),
      stats: v.pipe(
        v.object({}),
        v.description('Statistics about how much information the instance contains.'),
      ),
      thumbnail: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Banner image for the website.')),
      ),
      title: v.pipe(v.string(), v.description('The title of the website.')),
      uri: v.pipe(v.string(), v.description('The domain name of the instance.')),
      urls: v.pipe(v.object({}), v.description('URLs of interest for clients apps.')),
      version: v.pipe(
        v.string(),
        v.description('The version of Mastodon installed on the instance.'),
      ),
    }),
    v.check((input) => ['user_count', 'status_count', 'domain_count'].every((key) => key in input)),
  ),
  v.description('Represents the software instance of Mastodon running on this domain.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' } }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const ListSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
      ),
    ),
    replies_policy: v.pipe(
      v.picklist(['followed', 'list', 'none']),
      v.description('The user-defined title of the list.'),
    ),
    title: v.pipe(v.string(), v.description('The user-defined title of the list.')),
  }),
  v.description('Represents a list of some users that the authenticated user follows.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/list/' } }),
)

export type List = v.InferOutput<typeof ListSchema>

export const MarkerSchema = v.pipe(
  v.partial(
    v.object({
      home: v.pipe(
        v.object({}),
        v.description("Information about the user's position in the home timeline."),
      ),
      last_read_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
        ),
      ),
      notifications: v.pipe(
        v.object({}),
        v.description("Information about the user's position in their notifications."),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of when the marker was set. ISO 8601 Datetime.'),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Used for locking to prevent write conflicts.'),
      ),
    }),
  ),
  v.description("Represents the last read position within a user's timelines."),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/marker/' } }),
)

export type Marker = v.InferOutput<typeof MarkerSchema>

export const NotificationSchema = v.pipe(
  v.object({
    account: AccountSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of the notification. ISO 8601 Datetime.'),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
      ),
    ),
    status: v.optional(StatusSchema),
    type: v.pipe(
      v.picklist(['follow', 'follow_request', 'mention', 'reblog', 'favourite', 'poll', 'status']),
      v.description('The type of event that resulted in the notification.'),
    ),
  }),
  v.description('Represents a notification of an event relevant to the user.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' } }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const PreferencesSchema = v.pipe(
  v.partial(
    v.object({
      'posting:default:language': v.pipe(
        v.string(),
        v.description(
          'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
        ),
      ),
      'posting:default:sensitive': v.pipe(
        v.boolean(),
        v.description(
          'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
        ),
      ),
      'posting:default:visibility': v.pipe(
        v.picklist(['public', 'unlisted', 'private', 'direct']),
        v.description(
          'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
        ),
      ),
      'reading:expand:media': v.pipe(
        v.picklist(['default', 'show_all', 'hide_all']),
        v.description(
          'Whether media attachments should be automatically displayed or blurred/hidden.',
        ),
      ),
      'reading:expand:spoilers': v.pipe(
        v.boolean(),
        v.description('Whether CWs should be expanded by default.'),
      ),
    }),
  ),
  v.description("Represents a user's preferences."),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/preferences/' } }),
)

export type Preferences = v.InferOutput<typeof PreferencesSchema>

export const PushSubscriptionSchema = v.pipe(
  v.object({
    alerts: v.pipe(
      v.object({}),
      v.description('Which alerts should be delivered to the `endpoint`.'),
    ),
    endpoint: v.pipe(v.string(), v.description('Where push alerts will be sent to.')),
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
      ),
    ),
    server_key: v.pipe(v.string(), v.description("The streaming server's VAPID key.")),
  }),
  v.description('Represents a subscription to the push streaming server.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' } }),
)

export type PushSubscription = v.InferOutput<typeof PushSubscriptionSchema>

export const RelationshipSchema = v.pipe(
  v.object({
    blocked_by: v.pipe(v.boolean(), v.description('Is this user blocking you?')),
    blocking: v.pipe(v.boolean(), v.description('Are you blocking this user?')),
    domain_blocking: v.pipe(v.boolean(), v.description("Are you blocking this user's domain?")),
    endorsed: v.pipe(v.boolean(), v.description('Are you featuring this user on your profile?')),
    followed_by: v.pipe(v.boolean(), v.description('Are you followed by this user?')),
    following: v.pipe(v.boolean(), v.description('Are you following this user?')),
    id: v.pipe(
      v.string(),
      v.description('The account id. Cast from an integer, but not guaranteed to be a number.'),
    ),
    muting: v.pipe(v.boolean(), v.description('Are you muting this user?')),
    muting_notifications: v.pipe(
      v.boolean(),
      v.description('Are you muting notifications from this user?'),
    ),
    note: v.pipe(v.string(), v.description("This user's profile bio")),
    notifying: v.pipe(v.boolean(), v.description('Have you enabled notifications for this user?')),
    requested: v.pipe(
      v.boolean(),
      v.description('Do you have a pending follow request for this user?'),
    ),
    showing_reblogs: v.pipe(
      v.boolean(),
      v.description("Are you receiving this user's boosts in your home timeline?"),
    ),
  }),
  v.description(
    'Represents the relationship between accounts, such as following / blocking / muting / etc.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/relationship/' } }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      action_taken: v.boolean(),
      action_taken_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      category: v.picklist(['other', 'spam', 'violation']),
      comment: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      forwarded: v.boolean(),
      id: v.string(),
      rule_ids: v.array(v.pipe(v.number(), v.integer())),
      status_ids: v.array(v.pipe(v.number(), v.integer())),
      target_account: AccountSchema,
    }),
  ),
  v.description(
    'Reports filed against users and/or statuses, to be taken action on by moderators.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/report/' } }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ResultsSchema = v.pipe(
  v.object({
    accounts: v.pipe(
      v.array(AccountSchema),
      v.description('Accounts which match the given query.'),
    ),
    hashtags: v.pipe(v.array(TagSchema), v.description('Hashtags which match the given query.')),
    statuses: v.pipe(v.array(StatusSchema), v.description('Statuses which match the given query.')),
  }),
  v.description('Represents the results of a search.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' } }),
)

export type Results = v.InferOutput<typeof ResultsSchema>

export const StatusParamsSchema = v.partial(
  v.object({
    application_id: v.pipe(v.string(), v.description('application_id')),
    in_reply_to_id: v.pipe(v.string(), v.description('in_reply_to_id')),
    media_ids: v.pipe(v.array(v.string()), v.description('media_ids')),
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('scheduled_at'),
    ),
    sensitive: v.pipe(v.boolean(), v.description('sensitive')),
    spoiler_text: v.pipe(v.string(), v.description('spoiler_text')),
    text: v.pipe(v.string(), v.description('text')),
    visibility: v.pipe(v.string(), v.description('visibility')),
  }),
)

export type StatusParams = v.InferOutput<typeof StatusParamsSchema>

export const ScheduledStatusSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
      ),
    ),
    media_attachments: v.pipe(v.array(AttachmentSchema), v.description('Array of attachements')),
    params: StatusParamsSchema,
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ID of the status in the database. ISO 8601 Datetime.'),
    ),
  }),
  v.description('Represents a status that will be published at a future scheduled date.'),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' } }),
)

export type ScheduledStatus = v.InferOutput<typeof ScheduledStatusSchema>

export const TokenSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('An OAuth token to be used for authorization.'),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('When the token was generated. UNIX Timestamp.'),
      ),
      scope: v.pipe(
        v.string(),
        v.description('The OAuth scopes granted by this token, space-separated.'),
      ),
      token_type: v.pipe(
        v.string(),
        v.description('The OAuth token type. Mastodon uses `Bearer` tokens.'),
      ),
    }),
  ),
  v.description(
    'Represents an OAuth token used for authenticating with the API and performing actions.',
  ),
  v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/token/' } }),
)

export type Token = v.InferOutput<typeof TokenSchema>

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
  query: v.object({
    url: v.optional(v.string()),
    maxwidth: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '400',
      ),
      v.metadata({ default: 400 }),
    ),
    maxheight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: CardSchema,
})

export const getApiProofsHandler = defineHandler({
  query: v.partial(v.object({ provider: v.string(), username: v.string() })),
  response: IdentityProofSchema,
})

export const postApiV1AccountsHandler = defineHandler({})

export const getApiV1AccountsRelationshipsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(RelationshipSchema),
})

export const getApiV1AccountsSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    resolve: v.optional(v.string()),
    following: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(AccountSchema),
})

export const patchApiV1AccountsUpdateCredentialsHandler = defineHandler({ response: AccountSchema })

export const getApiV1AccountsVerifyCredentialsHandler = defineHandler({ response: AccountSchema })

export const getApiV1AccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AccountSchema,
})

export const postApiV1AccountsIdBlockHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdFeaturedTagsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(FeaturedTagSchema),
})

export const postApiV1AccountsIdFollowHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdFollowersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
  }),
  response: v.array(AccountSchema),
})

export const getApiV1AccountsIdFollowingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
  }),
  response: v.array(AccountSchema),
})

export const getApiV1AccountsIdIdentityProofsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(IdentityProofSchema),
})

export const getApiV1AccountsIdListsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ListSchema),
})

export const postApiV1AccountsIdMuteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdNoteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdPinHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdStatusesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(StatusSchema),
})

export const postApiV1AccountsIdUnblockHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnfollowHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnmuteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnpinHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const getApiV1AdminAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      local: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      remote: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      by_domain: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pending: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      disabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      silenced: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      suspended: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      staff: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      username: v.string(),
      display_name: v.string(),
      email: v.string(),
      ip: v.string(),
    }),
  ),
  response: v.array(AdminAccountSchema),
})

export const getApiV1AdminAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminAccountSchema,
})

export const postApiV1AdminAccountsIdActionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      report_id: v.pipe(
        v.string(),
        v.description('ID of an associated report that caused this action to be taken'),
      ),
      send_email_notification: v.pipe(
        v.boolean(),
        v.description('Whether an email should be sent to the user with the above information.'),
      ),
      text: v.pipe(
        v.string(),
        v.description('Additional text for clarification of why this action was taken'),
      ),
      type: v.pipe(
        v.picklist(['none', 'disable', 'silence', 'suspend']),
        v.description('Type of action to be taken. Enumerable oneOf: none disable silence suspend'),
      ),
      warning_preset_id: v.pipe(v.string(), v.description('ID of a preset warning')),
    }),
  ),
})

export const postApiV1AdminAccountsIdApproveHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1AdminAccountsIdEnableHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1AdminAccountsIdRejectHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1AdminAccountsIdUnsilenceHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1AdminAccountsIdUnsuspendHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV1AdminReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      account_id: v.string(),
      target_account_id: v.string(),
    }),
  ),
  response: v.array(AdminReportSchema),
})

export const getApiV1AdminReportsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdAssignToSelfHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdReopenHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdResolveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdUnassignHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdminReportSchema,
})

export const getApiV1AnnouncementsHandler = defineHandler({
  query: v.partial(
    v.object({
      with_dismissed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(AnnouncementSchema),
})

export const postApiV1AnnouncementsIdDismissHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const putApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.object({}),
})

export const deleteApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.object({}),
})

export const postApiV1AppsHandler = defineHandler({
  response: v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      id: v.string(),
      name: v.string(),
      redirect_uri: v.string(),
      vapid_key: v.string(),
      website: v.string(),
    }),
  ),
})

export const getApiV1AppsVerifyCredentialsHandler = defineHandler({ response: ApplicationSchema })

export const getApiV1BlocksHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_id: v.string(),
      since_id: v.string(),
    }),
  ),
  response: v.array(AccountSchema),
})

export const getApiV1BookmarksHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_id: v.string(),
      since_id: v.string(),
      min_id: v.string(),
    }),
  ),
  response: v.array(StatusSchema),
})

export const getApiV1ConversationsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(ConversationSchema),
})

export const deleteApiV1ConversationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const postApiV1ConversationsIdReadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ConversationSchema,
})

export const getApiV1CustomEmojisHandler = defineHandler({ response: v.array(EmojiSchema) })

export const getApiV1DirectoryHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order: v.optional(v.picklist(['active', 'new']), 'active'),
    local: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(AccountSchema),
})

export const getApiV1DomainBlocksHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_id: v.string(),
      since_id: v.string(),
    }),
  ),
  response: v.array(v.string()),
})

export const postApiV1DomainBlocksHandler = defineHandler({ response: v.object({}) })

export const deleteApiV1DomainBlocksHandler = defineHandler({
  query: v.object({ domain: v.string() }),
  response: v.object({}),
})

export const getApiV1EndorsementsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
  }),
  response: v.array(AccountSchema),
})

export const getApiV1FavouritesHandler = defineHandler({
  query: v.partial(v.object({ limit: v.string(), max_id: v.string(), min_id: v.string() })),
  response: v.array(StatusSchema),
})

export const getApiV1FeaturedTagsHandler = defineHandler({ response: v.array(FeaturedTagSchema) })

export const postApiV1FeaturedTagsHandler = defineHandler({
  json: v.partial(v.object({ name: v.string() })),
  response: FeaturedTagSchema,
})

export const getApiV1FeaturedTagsSuggestionsHandler = defineHandler({
  response: v.array(FeaturedTagSchema),
})

export const deleteApiV1FeaturedTagsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const getApiV1FiltersHandler = defineHandler({ response: v.array(FilterSchema) })

export const postApiV1FiltersHandler = defineHandler({ response: FilterSchema })

export const getApiV1FiltersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FilterSchema,
})

export const putApiV1FiltersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FilterSchema,
})

export const deleteApiV1FiltersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiV1FollowRequestsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
  }),
  response: v.array(AccountSchema),
})

export const postApiV1FollowRequestsIdAuthorizeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const postApiV1FollowRequestsIdRejectHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RelationshipSchema,
})

export const getApiV1InstanceHandler = defineHandler({ response: InstanceSchema })

export const getApiV1InstanceActivityHandler = defineHandler({ response: v.array(ActivitySchema) })

export const getApiV1InstancePeersHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1ListsHandler = defineHandler({ response: v.array(ListSchema) })

export const putApiV1ListsHandler = defineHandler({
  json: v.object({
    replies_policy: v.pipe(
      v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
      v.description('Enumerable oneOf followed list none. Defaults to list.'),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The title of the list to be created.'))),
  }),
  response: ListSchema,
})

export const postApiV1ListsHandler = defineHandler({
  json: v.object({
    replies_policy: v.pipe(
      v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
      v.description('Enumerable oneOf followed list none. Defaults to list.'),
    ),
    title: v.pipe(v.string(), v.description('The title of the list to be created.')),
  }),
  response: ListSchema,
})

export const deleteApiV1ListsHandler = defineHandler({ response: v.object({}) })

export const getApiV1ListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ListSchema,
})

export const getApiV1ListsIdAccountsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
  }),
  response: v.array(AccountSchema),
})

export const postApiV1ListsIdAccountsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    account_ids: v.pipe(
      v.array(v.string()),
      v.description('Array of account IDs to add to the list.'),
    ),
  }),
  response: v.object({}),
})

export const deleteApiV1ListsIdAccountsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    account_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.object({}),
})

export const getApiV1MarkersHandler = defineHandler({
  query: v.object({
    timeline: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.object({})),
    ),
  }),
  response: v.object({}),
})

export const postApiV1MarkersHandler = defineHandler({ json: v.object({}), response: v.object({}) })

export const postApiV1MediaHandler = defineHandler({ response: AttachmentSchema })

export const getApiV1MediaIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AttachmentSchema,
})

export const postApiV1MediaIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AttachmentSchema,
})

export const getApiV1MutesHandler = defineHandler({
  query: v.partial(v.object({ limit: v.string(), max_id: v.string(), since_id: v.string() })),
  response: v.array(AccountSchema),
})

export const getApiV1NotificationsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
    exclude_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    account_id: v.optional(v.string()),
  }),
  response: v.array(NotificationSchema),
})

export const postApiV1NotificationsClearHandler = defineHandler({ response: v.object({}) })

export const getApiV1NotificationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NotificationSchema,
})

export const postApiV1NotificationsIdDismissHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NotificationSchema,
})

export const getApiV1PollsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PollSchema,
})

export const postApiV1PollsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ choices: v.array(v.string()) }),
  response: PollSchema,
})

export const getApiV1PreferencesHandler = defineHandler({ response: PreferencesSchema })

export const getApiV1PushSubscriptionHandler = defineHandler({ response: PushSubscriptionSchema })

export const putApiV1PushSubscriptionHandler = defineHandler({
  json: v.object({ data: v.string() }),
  response: PushSubscriptionSchema,
})

export const postApiV1PushSubscriptionHandler = defineHandler({
  json: v.object({ data: v.string(), subscription: v.string() }),
  response: PushSubscriptionSchema,
})

export const deleteApiV1PushSubscriptionHandler = defineHandler({ response: v.object({}) })

export const postApiV1ReportsHandler = defineHandler({
  json: v.object({
    account_id: v.pipe(v.string(), v.description('ID of the account to report')),
    comment: v.optional(
      v.pipe(v.string(), v.description('Reason for the report (default max 1000 characters)')),
    ),
    forward: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If the account is remote, should the report be forwarded to the remote admin?',
        ),
      ),
    ),
    status_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Array of Statuses to attach to the report, for context'),
      ),
    ),
  }),
  response: ReportSchema,
})

export const getApiV1ScheduledStatusesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(ScheduledStatusSchema),
})

export const getApiV1ScheduledStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ScheduledStatusSchema,
})

export const putApiV1ScheduledStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      scheduled_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
        ),
      ),
    }),
  ),
  response: ScheduledStatusSchema,
})

export const deleteApiV1ScheduledStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const postApiV1StatusesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: v.array(
    v.partial(
      v.object({
        in_reply_to_id: v.pipe(
          v.string(),
          v.description('ID of the status being replied to, if status is a reply'),
        ),
        language: v.pipe(v.string(), v.description('ISO 639 language code for this status.')),
        media_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
          ),
        ),
        poll: v.array(v.object({})),
        scheduled_at: v.pipe(
          v.string(),
          v.description(
            'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
          ),
        ),
        sensitive: v.pipe(
          v.boolean(),
          v.description('Mark status and attached media as sensitive?'),
        ),
        spoiler_text: v.pipe(
          v.string(),
          v.description(
            'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
          ),
        ),
        visibility: v.pipe(
          v.picklist(['public', 'unlisted', 'private', 'direct']),
          v.description(
            'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
          ),
        ),
      }),
    ),
  ),
  response: v.union([StatusSchema, ScheduledStatusSchema]),
})

export const getApiV1StatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const deleteApiV1StatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdBookmarkHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const getApiV1StatusesIdContextHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContextSchema,
})

export const postApiV1StatusesIdFavouriteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const getApiV1StatusesIdFavouritedByHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AccountSchema,
})

export const postApiV1StatusesIdMuteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdPinHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdReblogHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      visibility: v.pipe(
        v.string(),
        v.description(
          'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
        ),
      ),
    }),
  ),
  response: StatusSchema,
})

export const getApiV1StatusesIdRebloggedByHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AccountSchema,
})

export const postApiV1StatusesIdUnbookmarkHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnfavouriteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnmuteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnpinHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnreblogHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatusSchema,
})

export const getApiV1SuggestionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
  }),
  response: AccountSchema,
})

export const deleteApiV1SuggestionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const getApiV1TimelinesHomeHandler = defineHandler({
  query: v.object({
    local: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(StatusSchema),
})

export const getApiV1TimelinesListListIdHandler = defineHandler({
  param: v.object({ list_id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(StatusSchema),
})

export const getApiV1TimelinesPublicHandler = defineHandler({
  query: v.object({
    local: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    remote: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    only_media: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(StatusSchema),
})

export const getApiV1TimelinesTagHashtagHandler = defineHandler({
  param: v.object({ hashtag: v.string() }),
  query: v.object({
    local: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    remote: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    only_media: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_id: v.optional(v.string()),
    since_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
  }),
  response: v.array(StatusSchema),
})

export const getApiV1TrendsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(TagSchema),
})

export const getApiV2SearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    resolve: v.optional(v.string()),
    following: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    account_id: v.optional(v.string()),
    max_id: v.optional(v.string()),
    min_id: v.optional(v.string()),
    type: v.optional(v.picklist(['accounts', 'hashtags', 'statuses'])),
    exclude_unreviewed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      accounts: v.array(AccountSchema),
      hashtags: v.array(StatusSchema),
      statuses: v.array(TagSchema),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: v.object({
    response_type: v.string(),
    client_id: v.string(),
    redirect_uri: v.string(),
    scope: v.optional(v.string()),
    force_login: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postOauthRevokeHandler = defineHandler({})

export const postOauthTokenHandler = defineHandler({
  response: v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.metadata({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('UNIX timestamp'),
        v.metadata({ examples: [1573979017] }),
      ),
      scope: v.pipe(v.string(), v.metadata({ examples: ['read write follow push'] })),
      token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
    }),
  ),
})
