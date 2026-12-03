import { t } from 'elysia'

export const EmojiSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'Used for sorting custom emoji in the picker.' })),
    shortcode: t.String({ description: 'The name of the custom emoji.' }),
    static_url: t.String({
      description: 'A link to a static copy of the custom emoji. The format is URL.',
    }),
    url: t.String({ description: 'A link to the custom emoji. The format is URL.' }),
    visible_in_picker: t.Boolean({
      description: 'Whether this Emoji should be visible in the picker or unlisted.',
    }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/emoji/' },
    description: 'Represents a custom emoji.',
  },
)

export const FieldSchema = t.Object(
  {
    name: t.Optional(t.String({ description: "The key of a given field's key-value pair." })),
    value: t.Optional(t.String({ description: 'The value associated with the `name` key.' })),
    verified_at: t.Optional(
      t.Date({
        description:
          'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/field/' },
    description: 'Represents a profile field as a name-value pair with optional verification.',
  },
)

export const SourceSchema = t.Object(
  {
    fields: t.Optional(t.Array(FieldSchema, { description: 'Metadata about the account.' })),
    follow_requests_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pending follow requests',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The default posting language for new statuses, ISO 639-1 language two-letter code.',
      }),
    ),
    note: t.Optional(t.String({ description: 'Profile bio' })),
    privacy: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private', 'direct'], {
        description: 'The default post privacy to be used for new statuses.',
        default: undefined,
      }),
    ),
    sensitive: t.Optional(
      t.Boolean({ description: 'Whether new statuses should be marked sensitive by default.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/source/' },
    description:
      "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
  },
)

export const AccountSchema = t.Recursive((Self) =>
  t.Object(
    {
      acct: t.Optional(
        t.String({
          description:
            'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
        }),
      ),
      avatar: t.Optional(
        t.String({
          description:
            'An image icon that is shown next to statuses and in the profile. The format is URL.',
        }),
      ),
      avatar_static: t.Optional(
        t.String({
          description:
            'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
        }),
      ),
      bot: t.Optional(
        t.Boolean({
          description:
            'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
        }),
      ),
      created_at: t.Optional(t.Date({ description: 'When the account was created.' })),
      discoverable: t.Optional(
        t.Boolean({
          description:
            'Whether the account has opted into discovery features such as the profile directory.',
        }),
      ),
      display_name: t.Optional(t.String({ description: "The profile's display name." })),
      emojis: t.Optional(
        t.Array(EmojiSchema, {
          description:
            'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
        }),
      ),
      fields: t.Optional(
        t.Array(FieldSchema, {
          description: 'Additional metadata attached to a profile as name-value pairs.',
        }),
      ),
      followers_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The reported followers of this profile.',
        }),
      ),
      following_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The reported follows of this profile.',
        }),
      ),
      header: t.Optional(
        t.String({
          description:
            'An image banner that is shown above the profile and in profile cards. The format is URL.',
        }),
      ),
      header_static: t.Optional(
        t.String({
          description:
            'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
        }),
      ),
      id: t.Optional(t.String({ description: 'The account id `header`.' })),
      last_status_at: t.Optional(
        t.Date({ description: 'When the most recent status was posted.' }),
      ),
      locked: t.Optional(
        t.Boolean({ description: 'Whether the account manually approves follow requests.' }),
      ),
      moved: t.Optional(Self),
      mute_expires_at: t.Optional(
        t.Date({ description: 'When a timed mute will expire, if applicable. ISO 8601 Datetime.' }),
      ),
      note: t.Optional(t.String({ description: "The profile's bio / description." })),
      source: t.Optional(SourceSchema),
      statuses_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many statuses are attached to this account.',
        }),
      ),
      suspended: t.Optional(
        t.Boolean({ description: 'An extra entity returned when an account is suspended.' }),
      ),
      url: t.Optional(
        t.String({ description: "The location of the user's profile page. (HTTPS URL)" }),
      ),
      username: t.Optional(
        t.String({ description: 'The username of the account, not including domain.' }),
      ),
    },
    {
      externalDocs: { url: 'https://docs.joinmastodon.org/entities/account/' },
      description: 'Represents a user of Mastodon and their associated profile.',
    },
  ),
)

export const ActivitySchema = t.Object(
  {
    logins: t.Optional(
      t.String({ description: 'User logins since the week began, String (cast from an integer).' }),
    ),
    registrations: t.Optional(
      t.String({
        description: 'User registrations since the week began, String (cast from an integer).',
      }),
    ),
    statuses: t.Optional(
      t.String({
        description: 'Statuses created since the week began, String (cast from an integer).',
      }),
    ),
    week: t.Optional(
      t.String({ description: 'Midnight at the first day of the week.  (UNIX Timestamp).' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/activity/' },
    description: 'Represents a weekly bucket of instance activity.',
  },
)

export const AdminAccountSchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    approved: t.Optional(t.Boolean({ description: 'Whether the account is currently approved.' })),
    confirmed: t.Optional(
      t.Boolean({ description: 'Whether the account has confirmed their email address.' }),
    ),
    created_at: t.Optional(t.Date({ description: 'When the account was first discovered.' })),
    created_by_application_id: t.Optional(
      t.String({
        description:
          'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    disabled: t.Optional(t.Boolean({ description: 'Whether the account is currently disabled.' })),
    email: t.Optional(t.String({ description: 'The email address associated with the account.' })),
    id: t.Optional(
      t.String({
        description:
          'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    invite_request: t.Optional(t.String({ description: 'Invite request text ???' })),
    invited_by_account_id: t.Optional(
      t.String({
        description:
          'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    ip: t.Optional(t.String({ description: 'The IP address last used to login to this account.' })),
    locale: t.Optional(
      t.String({
        description: 'The locale of the account. ISO 639 Part 1 two-letter language code.',
      }),
    ),
    role: t.Optional(
      t.String({ description: 'The current role of the account. Enumerable oneOf.' }),
    ),
    silenced: t.Optional(t.Boolean({ description: 'Whether the account is currently silenced.' })),
    suspended: t.Optional(
      t.Boolean({ description: 'Whether the account is currently suspended.' }),
    ),
    username: t.Optional(t.String({ description: 'The username of the account.' })),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' },
    description: 'Admin-level information about a given account.',
  },
)

export const ApplicationSchema = t.Object(
  {
    client_id: t.Optional(
      t.String({ description: 'Client ID key, to be used for obtaining OAuth tokens' }),
    ),
    client_secret: t.Optional(
      t.String({ description: 'Client secret key, to be used for obtaining OAuth tokens' }),
    ),
    name: t.String({ description: 'The name of your application.' }),
    vapid_key: t.Optional(
      t.String({
        description:
          'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
      }),
    ),
    website: t.Optional(
      t.String({ description: 'The website associated with your application. Must be URL.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/application/' },
    description:
      'Represents an application that interfaces with the REST API to access accounts or post statuses.',
  },
)

export const CardSchema = t.Object(
  {
    author_name: t.Optional(t.String({ description: 'The author of the original resource.' })),
    author_url: t.Optional(
      t.String({ description: 'A link to the author of the original resource.' }),
    ),
    blurhash: t.Optional(
      t.String({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      }),
    ),
    description: t.String({ description: 'Description of preview.' }),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Height of preview, in pixels.' }),
    ),
    html: t.Optional(t.String({ description: 'HTML to be used for generating the preview card.' })),
    image: t.Optional(t.String({ description: 'Preview thumbnail (URL).' })),
    provider_name: t.Optional(t.String({ description: 'The provider of the original resource.' })),
    provider_url: t.Optional(
      t.String({ description: 'A link to the provider of the original resource.' }),
    ),
    title: t.String({ description: 'Title of linked resource.' }),
    type: t.UnionEnum(['link', 'photo', 'video', 'rich'], {
      description: 'The type of the preview card. String (Enumerable, oneOf).',
      default: undefined,
    }),
    url: t.String({ description: 'Location of linked resource.' }),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Width of preview, in pixels.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/card/' },
    description:
      'Represents a rich preview card that is generated using OpenGraph tags from a URL.',
  },
)

export const AttachmentSchema = t.Object(
  {
    blurhash: t.Optional(
      t.String({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
      }),
    ),
    id: t.String({
      description:
        'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
    }),
    meta: t.Optional(t.Object({}, { description: 'Metadata returned by Paperclip.' })),
    preview_url: t.String({
      description: 'The location of a scaled-down preview of the attachment.',
    }),
    remote_url: t.Optional(
      t.String({
        description:
          'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
      }),
    ),
    text_url: t.Optional(
      t.String({ description: 'A shorter URL for the attachment.', deprecated: true }),
    ),
    type: t.UnionEnum(['unknown', 'image', 'gifv', 'video', 'audio'], {
      description: 'The type of the attachment.',
      default: undefined,
    }),
    url: t.String({ description: 'The location of the original full-size attachment.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/attachment/' },
    description: 'Represents a file or media attachment that can be added to a status.',
  },
)

export const MentionSchema = t.Object(
  {
    acct: t.String({
      description:
        'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
    }),
    id: t.String({
      description:
        'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
    }),
    url: t.String({ description: "The location of the mentioned user's profile." }),
    username: t.String({ description: 'The username of the mentioned user.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/mention/' },
    description: 'Represents a mention of a user within the content of a status.',
  },
)

export const PollSchema = t.Object(
  {
    emojis: t.Optional(
      t.Array(EmojiSchema, { description: 'Custom emoji to be used for rendering poll options.' }),
    ),
    expired: t.Optional(t.Boolean({ description: 'Is the poll currently expired?' })),
    expires_at: t.Optional(
      t.Date({
        description: 'When the poll ends. ISO 8601 Datetime, or null if the poll does not end.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    multiple: t.Optional(
      t.Boolean({ description: 'Does the poll allow multiple-choice answers?' }),
    ),
    options: t.Optional(t.Array(t.Unknown(), { description: 'Possible answers for the poll.' })),
    own_votes: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
      }),
    ),
    voted: t.Optional(
      t.Boolean({
        description:
          'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
      }),
    ),
    voters_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
      }),
    ),
    votes_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'How many votes have been received.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/poll/' },
    description: 'Represents a poll attached to a status.',
  },
)

export const HistorySchema = t.Object(
  {
    accounts: t.String({
      description: 'the total of accounts using the tag within that day. Cast from an integer.',
    }),
    day: t.String({ description: 'UNIX timestamp on midnight of the given day.' }),
    uses: t.String({
      description: 'the counted usage of the tag within that day. Cast from an integer.',
    }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/history/' },
    description: 'Represents daily usage history of a hashtag.',
  },
)

export const TagSchema = t.Object(
  {
    history: t.Optional(
      t.Array(HistorySchema, { description: 'Usage statistics for given days.' }),
    ),
    name: t.String({ description: 'The value of the hashtag after the `#` sign.' }),
    url: t.String({ description: 'A link to the hashtag on the instance.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' },
    description: 'Represents a hashtag used within the content of a status.',
  },
)

export const StatusSchema = t.Recursive((Self) =>
  t.Object(
    {
      account: t.Optional(AccountSchema),
      application: t.Optional(ApplicationSchema),
      bookmarked: t.Optional(t.Boolean({ description: 'Have you bookmarked this status?' })),
      card: t.Optional(CardSchema),
      content: t.Optional(t.String({ description: 'HTML-encoded status content.' })),
      created_at: t.Optional(t.Date({ description: 'The date when this status was created.' })),
      emojis: t.Optional(
        t.Array(EmojiSchema, {
          description: 'Custom emoji to be used when rendering status content.',
        }),
      ),
      favourited: t.Optional(t.Boolean({ description: 'Have you favourited this status?' })),
      favourites_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many favourites this status has received.',
        }),
      ),
      id: t.Optional(
        t.String({
          description:
            'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
        }),
      ),
      in_reply_to_account_id: t.Optional(
        t.String({ description: 'ID of the account being replied to.' }),
      ),
      in_reply_to_id: t.Optional(
        t.String({
          description:
            'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
        }),
      ),
      language: t.Optional(
        t.String({
          description: 'Primary language of this status. ISO 639 Part 1 two-letter language code.',
        }),
      ),
      media_attachments: t.Optional(
        t.Array(AttachmentSchema, { description: 'Media that is attached to this status.' }),
      ),
      mentions: t.Optional(
        t.Array(MentionSchema, { description: 'Mentions of users within the status content.' }),
      ),
      muted: t.Optional(
        t.Boolean({ description: "Have you muted notifications for this status's conversation?" }),
      ),
      pinned: t.Optional(
        t.Boolean({
          description: 'Have you pinned this status? Only appears if the status is pinnable.',
        }),
      ),
      poll: t.Optional(PollSchema),
      reblog: t.Optional(Self),
      reblogged: t.Optional(t.Boolean({ description: 'Have you boosted this status?' })),
      reblogs_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many boosts this status has received.',
        }),
      ),
      replies_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'How many replies this status has received.',
        }),
      ),
      sensitive: t.Optional(
        t.Boolean({ description: 'Is this status marked as sensitive content?' }),
      ),
      spoiler_text: t.Optional(
        t.String({
          description:
            'Subject or summary line, below which status content is collapsed until expanded.',
        }),
      ),
      tags: t.Optional(
        t.Array(TagSchema, { description: 'Hashtags used within the status content.' }),
      ),
      text: t.Optional(
        t.String({
          description:
            'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
        }),
      ),
      uri: t.Optional(t.String({ description: 'URI of the status used for federation.' })),
      url: t.Optional(t.String({ description: "A link to the status's HTML representation." })),
      visibility: t.Optional(
        t.UnionEnum(['public', 'unlisted', 'private', 'direct'], {
          description: 'Visibility of this status.',
          default: undefined,
        }),
      ),
    },
    {
      externalDocs: { url: 'https://docs.joinmastodon.org/entities/status/' },
      description: 'Represents a status posted by an account.',
    },
  ),
)

export const AdminReportSchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    action_taken: t.Optional(
      t.String({ description: 'The action taken to resolve this report. Enumerable oneOf.' }),
    ),
    assigned_account: t.Optional(AccountSchema),
    comment: t.Optional(t.String({ description: 'An optional reason for reporting.' })),
    created_at: t.Optional(t.Date({ description: 'The time the report was filed.' })),
    id: t.Optional(
      t.String({
        description:
          'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    statuses: t.Optional(
      t.Array(StatusSchema, { description: 'Statuses attached to the report, for context.' }),
    ),
    target_account: t.Optional(AccountSchema),
    updated_at: t.Optional(t.Date({ description: 'The time of last action on this report.' })),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-report/' },
    description: 'Admin-level information about a filed report.',
  },
)

export const AnnouncementSchema = t.Object(
  {
    all_day: t.Boolean({ description: 'Whether the announcement has a start/end time.' }),
    created_at: t.String({ description: 'When the announcement was created.' }),
    ends_at: t.Optional(
      t.String({ description: 'When the future announcement will end. ISO 8601 Datetime.' }),
    ),
    id: t.String({
      description: 'The announcement id. Cast from an integer, but not guaranteed to be a number.',
    }),
    published: t.Boolean({ description: 'Whether the announcement is currently active.' }),
    read: t.Boolean({ description: 'Whether the announcement has been read by the user.' }),
    scheduled_at: t.Optional(
      t.String({ description: 'When the future announcement was scheduled. ISO 8601 Datetime.' }),
    ),
    starts_at: t.Optional(
      t.String({ description: 'When the future announcement will start. ISO 8601 Datetime.' }),
    ),
    text: t.String({ description: 'The content of the announcement.' }),
    updated_at: t.String({
      description: 'When the announcement was last updated. ISO 8601 Datetime.',
    }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcement/' },
    description: 'Represents an announcement set by an administrator.',
  },
)

export const AnnouncementReactionSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of users who have added this reaction.',
      }),
    ),
    me: t.Optional(
      t.Boolean({
        description: 'Whether the authorized user has added this reaction to the announcement.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
      }),
    ),
    static_url: t.Optional(
      t.String({ description: 'A link to a non-animated version of the custom emoji (URL).' }),
    ),
    url: t.Optional(t.String({ description: 'A link to the custom emoji (URL).' })),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcementreaction/' },
    description: 'Represents an emoji reaction to an Announcement.',
  },
)

export const ContextSchema = t.Object(
  {
    ancestors: t.Array(StatusSchema, { description: 'Parents in the thread.' }),
    descendants: t.Array(StatusSchema, { description: 'Children in the thread.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' },
    description:
      'Represents the tree around a given status. Used for reconstructing threads of statuses.',
  },
)

export const ConversationSchema = t.Object(
  {
    accounts: t.Array(AccountSchema, { description: 'Participants in the conversation.' }),
    id: t.String({
      description:
        'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
    }),
    last_status: t.Optional(StatusSchema),
    unread: t.Boolean({ description: 'Is the conversation currently marked as unread?' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/conversation/' },
    description: 'Represents a conversation with "direct message" visibility.',
  },
)

export const ErrorSchema = t.Object(
  { error: t.String(), error_description: t.Optional(t.String()) },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' },
    description: 'Represents an error message.',
  },
)

export const FeaturedTagSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
      }),
    ),
    last_status_at: t.Optional(
      t.Date({
        description:
          'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the hashtag being featured.' })),
    statuses_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of authored statuses containing this hashtag.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'A link to all statuses by a user that contain this hashtag.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/featuredtag/' },
    description: 'Represents a hashtag that is featured on a profile.',
  },
)

export const FilterSchema = t.Object(
  {
    context: t.Optional(
      t.Array(t.UnionEnum(['home', 'notifications', 'public', 'thread'], { default: undefined }), {
        description: 'The contexts in which the filter should be applied.',
      }),
    ),
    expires_at: t.Optional(
      t.String({
        description:
          'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    irreversible: t.Optional(
      t.Boolean({
        description: 'Should matching entities in home and notifications be dropped by the server?',
      }),
    ),
    phrase: t.Optional(t.String({ description: 'The text to be filtered.' })),
    whole_word: t.Optional(
      t.Boolean({ description: 'Should the filter consider word boundaries?' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' },
    description:
      'Represents a user-defined filter for determining which statuses should not be shown to the user.',
  },
)

export const IdentityProofSchema = t.Object(
  {
    profile_url: t.Optional(
      t.String({ description: "The account owner's profile URL on the identity provider." }),
    ),
    proof_url: t.Optional(
      t.String({
        description: 'A link to a statement of identity proof, hosted by the identity provider.',
      }),
    ),
    provider: t.Optional(t.String({ description: 'The name of the identity provider.' })),
    provider_username: t.Optional(
      t.String({ description: "The account owner's username on the identity provider's service." }),
    ),
    updated_at: t.Optional(
      t.String({ description: 'When the identity proof was last updated. ISO 8601 Datetime.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/identityproof/' },
    description: 'Represents a proof from an external identity provider.',
  },
)

export const InstanceSchema = t.Object(
  {
    approval_required: t.Boolean({
      description: 'Whether registrations require moderator approval.',
    }),
    contact_account: t.Optional(AccountSchema),
    description: t.String({ description: 'Admin-defined description of the Mastodon site.' }),
    email: t.String({ description: 'An email that may be contacted for any inquiries.' }),
    invites_enabled: t.Boolean({ description: 'Whether invites are enabled.' }),
    languages: t.Array(t.String(), {
      description:
        'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
    }),
    registrations: t.Boolean({ description: 'Whether registrations are enabled.' }),
    short_description: t.String({ description: 'A shorter description defined by the admin.' }),
    stats: t.Object(
      {},
      { description: 'Statistics about how much information the instance contains.' },
    ),
    thumbnail: t.Optional(
      t.Union([t.String({ description: 'Banner image for the website.' }), t.Null()]),
    ),
    title: t.String({ description: 'The title of the website.' }),
    uri: t.String({ description: 'The domain name of the instance.' }),
    urls: t.Object({}, { description: 'URLs of interest for clients apps.' }),
    version: t.String({ description: 'The version of Mastodon installed on the instance.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' },
    description: 'Represents the software instance of Mastodon running on this domain.',
  },
)

export const ListSchema = t.Object(
  {
    id: t.String({
      description:
        'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
    }),
    replies_policy: t.UnionEnum(['followed', 'list', 'none'], {
      description: 'The user-defined title of the list.',
      default: undefined,
    }),
    title: t.String({ description: 'The user-defined title of the list.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/list/' },
    description: 'Represents a list of some users that the authenticated user follows.',
  },
)

export const MarkerSchema = t.Object(
  {
    home: t.Optional(
      t.Object({}, { description: "Information about the user's position in the home timeline." }),
    ),
    last_read_id: t.Optional(
      t.String({
        description:
          'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
      }),
    ),
    notifications: t.Optional(
      t.Object(
        {},
        { description: "Information about the user's position in their notifications." },
      ),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'The timestamp of when the marker was set. ISO 8601 Datetime.' }),
    ),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Used for locking to prevent write conflicts.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/marker/' },
    description: "Represents the last read position within a user's timelines.",
  },
)

export const NotificationSchema = t.Object(
  {
    account: AccountSchema,
    created_at: t.Date({ description: 'The timestamp of the notification. ISO 8601 Datetime.' }),
    id: t.String({
      description:
        'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    status: t.Optional(StatusSchema),
    type: t.UnionEnum(
      ['follow', 'follow_request', 'mention', 'reblog', 'favourite', 'poll', 'status'],
      { description: 'The type of event that resulted in the notification.', default: undefined },
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' },
    description: 'Represents a notification of an event relevant to the user.',
  },
)

export const PreferencesSchema = t.Object(
  {
    'posting:default:language': t.Optional(
      t.String({
        description:
          'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
      }),
    ),
    'posting:default:sensitive': t.Optional(
      t.Boolean({
        description:
          'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
      }),
    ),
    'posting:default:visibility': t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private', 'direct'], {
        description:
          'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
        default: undefined,
      }),
    ),
    'reading:expand:media': t.Optional(
      t.UnionEnum(['default', 'show_all', 'hide_all'], {
        description:
          'Whether media attachments should be automatically displayed or blurred/hidden.',
        default: undefined,
      }),
    ),
    'reading:expand:spoilers': t.Optional(
      t.Boolean({ description: 'Whether CWs should be expanded by default.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/preferences/' },
    description: "Represents a user's preferences.",
  },
)

export const PushSubscriptionSchema = t.Object(
  {
    alerts: t.Object({}, { description: 'Which alerts should be delivered to the `endpoint`.' }),
    endpoint: t.String({ description: 'Where push alerts will be sent to.' }),
    id: t.String({
      description:
        'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    server_key: t.String({ description: "The streaming server's VAPID key." }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' },
    description: 'Represents a subscription to the push streaming server.',
  },
)

export const RelationshipSchema = t.Object(
  {
    blocked_by: t.Boolean({ description: 'Is this user blocking you?' }),
    blocking: t.Boolean({ description: 'Are you blocking this user?' }),
    domain_blocking: t.Boolean({ description: "Are you blocking this user's domain?" }),
    endorsed: t.Boolean({ description: 'Are you featuring this user on your profile?' }),
    followed_by: t.Boolean({ description: 'Are you followed by this user?' }),
    following: t.Boolean({ description: 'Are you following this user?' }),
    id: t.String({
      description: 'The account id. Cast from an integer, but not guaranteed to be a number.',
    }),
    muting: t.Boolean({ description: 'Are you muting this user?' }),
    muting_notifications: t.Boolean({
      description: 'Are you muting notifications from this user?',
    }),
    note: t.String({ description: "This user's profile bio" }),
    notifying: t.Boolean({ description: 'Have you enabled notifications for this user?' }),
    requested: t.Boolean({ description: 'Do you have a pending follow request for this user?' }),
    showing_reblogs: t.Boolean({
      description: "Are you receiving this user's boosts in your home timeline?",
    }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/relationship/' },
    description:
      'Represents the relationship between accounts, such as following / blocking / muting / etc.',
  },
)

export const ReportSchema = t.Object(
  {
    action_taken: t.Optional(t.Boolean()),
    action_taken_at: t.Optional(t.Date()),
    category: t.Optional(t.UnionEnum(['other', 'spam', 'violation'], { default: undefined })),
    comment: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    forwarded: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    rule_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    status_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    target_account: t.Optional(AccountSchema),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/report/' },
    description:
      'Reports filed against users and/or statuses, to be taken action on by moderators.',
  },
)

export const ResultsSchema = t.Object(
  {
    accounts: t.Array(AccountSchema, { description: 'Accounts which match the given query.' }),
    hashtags: t.Array(TagSchema, { description: 'Hashtags which match the given query.' }),
    statuses: t.Array(StatusSchema, { description: 'Statuses which match the given query.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' },
    description: 'Represents the results of a search.',
  },
)

export const StatusParamsSchema = t.Object({
  application_id: t.Optional(t.String({ description: 'application_id' })),
  in_reply_to_id: t.Optional(t.String({ description: 'in_reply_to_id' })),
  media_ids: t.Optional(t.Array(t.String(), { description: 'media_ids' })),
  scheduled_at: t.Optional(t.Date({ description: 'scheduled_at' })),
  sensitive: t.Optional(t.Boolean({ description: 'sensitive' })),
  spoiler_text: t.Optional(t.String({ description: 'spoiler_text' })),
  text: t.Optional(t.String({ description: 'text' })),
  visibility: t.Optional(t.String({ description: 'visibility' })),
})

export const ScheduledStatusSchema = t.Object(
  {
    id: t.String({
      description:
        'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    media_attachments: t.Array(AttachmentSchema, { description: 'Array of attachements' }),
    params: StatusParamsSchema,
    scheduled_at: t.Date({ description: 'ID of the status in the database. ISO 8601 Datetime.' }),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' },
    description: 'Represents a status that will be published at a future scheduled date.',
  },
)

export const TokenSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({ description: 'An OAuth token to be used for authorization.' }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When the token was generated. UNIX Timestamp.',
      }),
    ),
    scope: t.Optional(
      t.String({ description: 'The OAuth scopes granted by this token, space-separated.' }),
    ),
    token_type: t.Optional(
      t.String({ description: 'The OAuth token type. Mastodon uses `Bearer` tokens.' }),
    ),
  },
  {
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/token/' },
    description:
      'Represents an OAuth token used for authenticating with the API and performing actions.',
  },
)
