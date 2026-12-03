import * as v from 'valibot'

export const EmojiSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Emoji' }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const FieldSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const SourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Source' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ActivitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const AdminAccountSchema = v.pipe(
  v.pipe(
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
        role: v.pipe(
          v.string(),
          v.description('The current role of the account. Enumerable oneOf.'),
        ),
        silenced: v.pipe(v.boolean(), v.description('Whether the account is currently silenced.')),
        suspended: v.pipe(
          v.boolean(),
          v.description('Whether the account is currently suspended.'),
        ),
        username: v.pipe(v.string(), v.description('The username of the account.')),
      }),
    ),
    v.description('Admin-level information about a given account.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' } }),
  ),
  v.metadata({ ref: 'AdminAccount' }),
)

export type AdminAccount = v.InferOutput<typeof AdminAccountSchema>

export const ApplicationSchema = v.pipe(
  v.pipe(
    v.object({
      client_id: v.optional(
        v.pipe(v.string(), v.description('Client ID key, to be used for obtaining OAuth tokens')),
      ),
      client_secret: v.optional(
        v.pipe(
          v.string(),
          v.description('Client secret key, to be used for obtaining OAuth tokens'),
        ),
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
  ),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const CardSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const AttachmentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const MentionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Mention' }),
)

export type Mention = v.InferOutput<typeof MentionSchema>

export const PollSchema = v.pipe(
  v.pipe(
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
        multiple: v.pipe(
          v.boolean(),
          v.description('Does the poll allow multiple-choice answers?'),
        ),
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
  ),
  v.metadata({ ref: 'Poll' }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const HistorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'History' }),
)

export type History = v.InferOutput<typeof HistorySchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      history: v.optional(
        v.pipe(v.array(HistorySchema), v.description('Usage statistics for given days.')),
      ),
      name: v.pipe(v.string(), v.description('The value of the hashtag after the `#` sign.')),
      url: v.pipe(v.string(), v.description('A link to the hashtag on the instance.')),
    }),
    v.description('Represents a hashtag used within the content of a status.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' } }),
  ),
  v.metadata({ ref: 'Tag' }),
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
  v.pipe(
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
          v.description(
            'Primary language of this status. ISO 639 Part 1 two-letter language code.',
          ),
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
        sensitive: v.pipe(
          v.boolean(),
          v.description('Is this status marked as sensitive content?'),
        ),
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
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AdminReportSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AdminReport' }),
)

export type AdminReport = v.InferOutput<typeof AdminReportSchema>

export const AnnouncementSchema = v.pipe(
  v.pipe(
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
      published: v.pipe(
        v.boolean(),
        v.description('Whether the announcement is currently active.'),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('Whether the announcement has been read by the user.'),
      ),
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
  ),
  v.metadata({ ref: 'Announcement' }),
)

export type Announcement = v.InferOutput<typeof AnnouncementSchema>

export const AnnouncementReactionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AnnouncementReaction' }),
)

export type AnnouncementReaction = v.InferOutput<typeof AnnouncementReactionSchema>

export const ContextSchema = v.pipe(
  v.pipe(
    v.object({
      ancestors: v.pipe(v.array(StatusSchema), v.description('Parents in the thread.')),
      descendants: v.pipe(v.array(StatusSchema), v.description('Children in the thread.')),
    }),
    v.description(
      'Represents the tree around a given status. Used for reconstructing threads of statuses.',
    ),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' } }),
  ),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ConversationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Conversation' }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({ error: v.string(), error_description: v.optional(v.string()) }),
    v.description('Represents an error message.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' } }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FeaturedTagSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FeaturedTag' }),
)

export type FeaturedTag = v.InferOutput<typeof FeaturedTagSchema>

export const FilterSchema = v.pipe(
  v.pipe(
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
        whole_word: v.pipe(
          v.boolean(),
          v.description('Should the filter consider word boundaries?'),
        ),
      }),
    ),
    v.description(
      'Represents a user-defined filter for determining which statuses should not be shown to the user.',
    ),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' } }),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const IdentityProofSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        profile_url: v.pipe(
          v.string(),
          v.description("The account owner's profile URL on the identity provider."),
        ),
        proof_url: v.pipe(
          v.string(),
          v.description(
            'A link to a statement of identity proof, hosted by the identity provider.',
          ),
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
  ),
  v.metadata({ ref: 'IdentityProof' }),
)

export type IdentityProof = v.InferOutput<typeof IdentityProofSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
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
        email: v.pipe(
          v.string(),
          v.description('An email that may be contacted for any inquiries.'),
        ),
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
      v.check((input) =>
        ['user_count', 'status_count', 'domain_count'].every((key) => key in input),
      ),
    ),
    v.description('Represents the software instance of Mastodon running on this domain.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' } }),
  ),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const ListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'List' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const MarkerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Marker' }),
)

export type Marker = v.InferOutput<typeof MarkerSchema>

export const NotificationSchema = v.pipe(
  v.pipe(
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
        v.picklist([
          'follow',
          'follow_request',
          'mention',
          'reblog',
          'favourite',
          'poll',
          'status',
        ]),
        v.description('The type of event that resulted in the notification.'),
      ),
    }),
    v.description('Represents a notification of an event relevant to the user.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' } }),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const PreferencesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Preferences' }),
)

export type Preferences = v.InferOutput<typeof PreferencesSchema>

export const PushSubscriptionSchema = v.pipe(
  v.pipe(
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
    v.metadata({
      externalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' },
    }),
  ),
  v.metadata({ ref: 'PushSubscription' }),
)

export type PushSubscription = v.InferOutput<typeof PushSubscriptionSchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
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
      notifying: v.pipe(
        v.boolean(),
        v.description('Have you enabled notifications for this user?'),
      ),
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
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const ReportSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ResultsSchema = v.pipe(
  v.pipe(
    v.object({
      accounts: v.pipe(
        v.array(AccountSchema),
        v.description('Accounts which match the given query.'),
      ),
      hashtags: v.pipe(v.array(TagSchema), v.description('Hashtags which match the given query.')),
      statuses: v.pipe(
        v.array(StatusSchema),
        v.description('Statuses which match the given query.'),
      ),
    }),
    v.description('Represents the results of a search.'),
    v.metadata({ externalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' } }),
  ),
  v.metadata({ ref: 'Results' }),
)

export type Results = v.InferOutput<typeof ResultsSchema>

export const StatusParamsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StatusParams' }),
)

export type StatusParams = v.InferOutput<typeof StatusParamsSchema>

export const ScheduledStatusSchema = v.pipe(
  v.pipe(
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
    v.metadata({
      externalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' },
    }),
  ),
  v.metadata({ ref: 'ScheduledStatus' }),
)

export type ScheduledStatus = v.InferOutput<typeof ScheduledStatusSchema>

export const TokenSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Token' }),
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
