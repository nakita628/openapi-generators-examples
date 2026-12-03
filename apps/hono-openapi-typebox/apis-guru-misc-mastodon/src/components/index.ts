import { Type, type Static } from 'typebox'

export const EmojiSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'Used for sorting custom emoji in the picker.' }),
    ),
    shortcode: Type.String({ description: 'The name of the custom emoji.' }),
    static_url: Type.String({
      description: 'A link to a static copy of the custom emoji. The format is URL.',
    }),
    url: Type.String({ description: 'A link to the custom emoji. The format is URL.' }),
    visible_in_picker: Type.Boolean({
      description: 'Whether this Emoji should be visible in the picker or unlisted.',
    }),
  },
  {
    ref: 'Emoji',
    description: 'Represents a custom emoji.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/emoji/' },
  },
)

export type Emoji = Static<typeof EmojiSchema>

export const FieldSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The key of a given field's key-value pair." })),
    value: Type.Optional(Type.String({ description: 'The value associated with the `name` key.' })),
    verified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
      }),
    ),
  },
  {
    ref: 'Field',
    description: 'Represents a profile field as a name-value pair with optional verification.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/field/' },
  },
)

export type Field = Static<typeof FieldSchema>

export const SourceSchema = Type.Object(
  {
    fields: Type.Optional(Type.Array(FieldSchema, { description: 'Metadata about the account.' })),
    follow_requests_count: Type.Optional(
      Type.Integer({ description: 'The number of pending follow requests' }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The default posting language for new statuses, ISO 639-1 language two-letter code.',
      }),
    ),
    note: Type.Optional(Type.String({ description: 'Profile bio' })),
    privacy: Type.Optional(
      Type.Union(
        [
          Type.Literal('public'),
          Type.Literal('unlisted'),
          Type.Literal('private'),
          Type.Literal('direct'),
        ],
        { description: 'The default post privacy to be used for new statuses.' },
      ),
    ),
    sensitive: Type.Optional(
      Type.Boolean({ description: 'Whether new statuses should be marked sensitive by default.' }),
    ),
  },
  {
    ref: 'Source',
    description:
      "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/source/' },
  },
)

export type Source = Static<typeof SourceSchema>

export const AccountSchema = Type.Cyclic(
  {
    AccountSchema: Type.Object(
      {
        acct: Type.Optional(
          Type.String({
            description:
              'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
          }),
        ),
        avatar: Type.Optional(
          Type.String({
            description:
              'An image icon that is shown next to statuses and in the profile. The format is URL.',
          }),
        ),
        avatar_static: Type.Optional(
          Type.String({
            description:
              'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
          }),
        ),
        bot: Type.Optional(
          Type.Boolean({
            description:
              'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
          }),
        ),
        created_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'When the account was created.' }),
        ),
        discoverable: Type.Optional(
          Type.Boolean({
            description:
              'Whether the account has opted into discovery features such as the profile directory.',
          }),
        ),
        display_name: Type.Optional(Type.String({ description: "The profile's display name." })),
        emojis: Type.Optional(
          Type.Array(EmojiSchema, {
            description:
              'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
          }),
        ),
        fields: Type.Optional(
          Type.Array(FieldSchema, {
            description: 'Additional metadata attached to a profile as name-value pairs.',
          }),
        ),
        followers_count: Type.Optional(
          Type.Integer({ description: 'The reported followers of this profile.' }),
        ),
        following_count: Type.Optional(
          Type.Integer({ description: 'The reported follows of this profile.' }),
        ),
        header: Type.Optional(
          Type.String({
            description:
              'An image banner that is shown above the profile and in profile cards. The format is URL.',
          }),
        ),
        header_static: Type.Optional(
          Type.String({
            description:
              'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
          }),
        ),
        id: Type.Optional(Type.String({ description: 'The account id `header`.' })),
        last_status_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When the most recent status was posted.',
          }),
        ),
        locked: Type.Optional(
          Type.Boolean({ description: 'Whether the account manually approves follow requests.' }),
        ),
        moved: Type.Optional(Type.Ref('AccountSchema')),
        mute_expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When a timed mute will expire, if applicable. ISO 8601 Datetime.',
          }),
        ),
        note: Type.Optional(Type.String({ description: "The profile's bio / description." })),
        source: Type.Optional(SourceSchema),
        statuses_count: Type.Optional(
          Type.Integer({ description: 'How many statuses are attached to this account.' }),
        ),
        suspended: Type.Optional(
          Type.Boolean({ description: 'An extra entity returned when an account is suspended.' }),
        ),
        url: Type.Optional(
          Type.String({ description: "The location of the user's profile page. (HTTPS URL)" }),
        ),
        username: Type.Optional(
          Type.String({ description: 'The username of the account, not including domain.' }),
        ),
      },
      {
        description: 'Represents a user of Mastodon and their associated profile.',
        externalDocs: { url: 'https://docs.joinmastodon.org/entities/account/' },
      },
    ),
  },
  'AccountSchema',
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const ActivitySchema = Type.Object(
  {
    logins: Type.Optional(
      Type.String({
        description: 'User logins since the week began, String (cast from an integer).',
      }),
    ),
    registrations: Type.Optional(
      Type.String({
        description: 'User registrations since the week began, String (cast from an integer).',
      }),
    ),
    statuses: Type.Optional(
      Type.String({
        description: 'Statuses created since the week began, String (cast from an integer).',
      }),
    ),
    week: Type.Optional(
      Type.String({ description: 'Midnight at the first day of the week.  (UNIX Timestamp).' }),
    ),
  },
  {
    ref: 'Activity',
    description: 'Represents a weekly bucket of instance activity.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/activity/' },
  },
)

export type Activity = Static<typeof ActivitySchema>

export const AdminAccountSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    approved: Type.Optional(
      Type.Boolean({ description: 'Whether the account is currently approved.' }),
    ),
    confirmed: Type.Optional(
      Type.Boolean({ description: 'Whether the account has confirmed their email address.' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the account was first discovered.' }),
    ),
    created_by_application_id: Type.Optional(
      Type.String({
        description:
          'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the account is currently disabled.' }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address associated with the account.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    invite_request: Type.Optional(Type.String({ description: 'Invite request text ???' })),
    invited_by_account_id: Type.Optional(
      Type.String({
        description:
          'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'The IP address last used to login to this account.' }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'The locale of the account. ISO 639 Part 1 two-letter language code.',
      }),
    ),
    role: Type.Optional(
      Type.String({ description: 'The current role of the account. Enumerable oneOf.' }),
    ),
    silenced: Type.Optional(
      Type.Boolean({ description: 'Whether the account is currently silenced.' }),
    ),
    suspended: Type.Optional(
      Type.Boolean({ description: 'Whether the account is currently suspended.' }),
    ),
    username: Type.Optional(Type.String({ description: 'The username of the account.' })),
  },
  {
    ref: 'AdminAccount',
    description: 'Admin-level information about a given account.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' },
  },
)

export type AdminAccount = Static<typeof AdminAccountSchema>

export const ApplicationSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({ description: 'Client ID key, to be used for obtaining OAuth tokens' }),
    ),
    client_secret: Type.Optional(
      Type.String({ description: 'Client secret key, to be used for obtaining OAuth tokens' }),
    ),
    name: Type.String({ description: 'The name of your application.' }),
    vapid_key: Type.Optional(
      Type.String({
        description:
          'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
      }),
    ),
    website: Type.Optional(
      Type.String({ description: 'The website associated with your application. Must be URL.' }),
    ),
  },
  {
    ref: 'Application',
    description:
      'Represents an application that interfaces with the REST API to access accounts or post statuses.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/application/' },
  },
)

export type Application = Static<typeof ApplicationSchema>

export const CardSchema = Type.Object(
  {
    author_name: Type.Optional(
      Type.String({ description: 'The author of the original resource.' }),
    ),
    author_url: Type.Optional(
      Type.String({ description: 'A link to the author of the original resource.' }),
    ),
    blurhash: Type.Optional(
      Type.String({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      }),
    ),
    description: Type.String({ description: 'Description of preview.' }),
    height: Type.Optional(Type.Integer({ description: 'Height of preview, in pixels.' })),
    html: Type.Optional(
      Type.String({ description: 'HTML to be used for generating the preview card.' }),
    ),
    image: Type.Optional(Type.String({ description: 'Preview thumbnail (URL).' })),
    provider_name: Type.Optional(
      Type.String({ description: 'The provider of the original resource.' }),
    ),
    provider_url: Type.Optional(
      Type.String({ description: 'A link to the provider of the original resource.' }),
    ),
    title: Type.String({ description: 'Title of linked resource.' }),
    type: Type.Union(
      [Type.Literal('link'), Type.Literal('photo'), Type.Literal('video'), Type.Literal('rich')],
      { description: 'The type of the preview card. String (Enumerable, oneOf).' },
    ),
    url: Type.String({ description: 'Location of linked resource.' }),
    width: Type.Optional(Type.Integer({ description: 'Width of preview, in pixels.' })),
  },
  {
    ref: 'Card',
    description:
      'Represents a rich preview card that is generated using OpenGraph tags from a URL.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/card/' },
  },
)

export type Card = Static<typeof CardSchema>

export const AttachmentSchema = Type.Object(
  {
    blurhash: Type.Optional(
      Type.String({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
      }),
    ),
    id: Type.String({
      description:
        'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
    }),
    meta: Type.Optional(Type.Object({}, { description: 'Metadata returned by Paperclip.' })),
    preview_url: Type.String({
      description: 'The location of a scaled-down preview of the attachment.',
    }),
    remote_url: Type.Optional(
      Type.String({
        description:
          'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
      }),
    ),
    text_url: Type.Optional(
      Type.String({ description: 'A shorter URL for the attachment.', deprecated: true }),
    ),
    type: Type.Union(
      [
        Type.Literal('unknown'),
        Type.Literal('image'),
        Type.Literal('gifv'),
        Type.Literal('video'),
        Type.Literal('audio'),
      ],
      { description: 'The type of the attachment.' },
    ),
    url: Type.String({ description: 'The location of the original full-size attachment.' }),
  },
  {
    ref: 'Attachment',
    description: 'Represents a file or media attachment that can be added to a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/attachment/' },
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const MentionSchema = Type.Object(
  {
    acct: Type.String({
      description:
        'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
    }),
    id: Type.String({
      description:
        'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
    }),
    url: Type.String({ description: "The location of the mentioned user's profile." }),
    username: Type.String({ description: 'The username of the mentioned user.' }),
  },
  {
    ref: 'Mention',
    description: 'Represents a mention of a user within the content of a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/mention/' },
  },
)

export type Mention = Static<typeof MentionSchema>

export const PollSchema = Type.Object(
  {
    emojis: Type.Optional(
      Type.Array(EmojiSchema, {
        description: 'Custom emoji to be used for rendering poll options.',
      }),
    ),
    expired: Type.Optional(Type.Boolean({ description: 'Is the poll currently expired?' })),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the poll ends. ISO 8601 Datetime, or null if the poll does not end.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    multiple: Type.Optional(
      Type.Boolean({ description: 'Does the poll allow multiple-choice answers?' }),
    ),
    options: Type.Optional(
      Type.Array(Type.Any(), { description: 'Possible answers for the poll.' }),
    ),
    own_votes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
      }),
    ),
    voted: Type.Optional(
      Type.Boolean({
        description:
          'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
      }),
    ),
    voters_count: Type.Optional(
      Type.Integer({
        description:
          'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
      }),
    ),
    votes_count: Type.Optional(Type.Integer({ description: 'How many votes have been received.' })),
  },
  {
    ref: 'Poll',
    description: 'Represents a poll attached to a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/poll/' },
  },
)

export type Poll = Static<typeof PollSchema>

export const HistorySchema = Type.Object(
  {
    accounts: Type.String({
      description: 'the total of accounts using the tag within that day. Cast from an integer.',
    }),
    day: Type.String({ description: 'UNIX timestamp on midnight of the given day.' }),
    uses: Type.String({
      description: 'the counted usage of the tag within that day. Cast from an integer.',
    }),
  },
  {
    ref: 'History',
    description: 'Represents daily usage history of a hashtag.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/history/' },
  },
)

export type History = Static<typeof HistorySchema>

export const TagSchema = Type.Object(
  {
    history: Type.Optional(
      Type.Array(HistorySchema, { description: 'Usage statistics for given days.' }),
    ),
    name: Type.String({ description: 'The value of the hashtag after the `#` sign.' }),
    url: Type.String({ description: 'A link to the hashtag on the instance.' }),
  },
  {
    ref: 'Tag',
    description: 'Represents a hashtag used within the content of a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' },
  },
)

export type Tag = Static<typeof TagSchema>

export const StatusSchema = Type.Cyclic(
  {
    StatusSchema: Type.Object(
      {
        account: Type.Optional(AccountSchema),
        application: Type.Optional(ApplicationSchema),
        bookmarked: Type.Optional(
          Type.Boolean({ description: 'Have you bookmarked this status?' }),
        ),
        card: Type.Optional(CardSchema),
        content: Type.Optional(Type.String({ description: 'HTML-encoded status content.' })),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date when this status was created.',
          }),
        ),
        emojis: Type.Optional(
          Type.Array(EmojiSchema, {
            description: 'Custom emoji to be used when rendering status content.',
          }),
        ),
        favourited: Type.Optional(
          Type.Boolean({ description: 'Have you favourited this status?' }),
        ),
        favourites_count: Type.Optional(
          Type.Integer({ description: 'How many favourites this status has received.' }),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
          }),
        ),
        in_reply_to_account_id: Type.Optional(
          Type.String({ description: 'ID of the account being replied to.' }),
        ),
        in_reply_to_id: Type.Optional(
          Type.String({
            description:
              'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
          }),
        ),
        language: Type.Optional(
          Type.String({
            description:
              'Primary language of this status. ISO 639 Part 1 two-letter language code.',
          }),
        ),
        media_attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'Media that is attached to this status.' }),
        ),
        mentions: Type.Optional(
          Type.Array(MentionSchema, {
            description: 'Mentions of users within the status content.',
          }),
        ),
        muted: Type.Optional(
          Type.Boolean({
            description: "Have you muted notifications for this status's conversation?",
          }),
        ),
        pinned: Type.Optional(
          Type.Boolean({
            description: 'Have you pinned this status? Only appears if the status is pinnable.',
          }),
        ),
        poll: Type.Optional(PollSchema),
        reblog: Type.Optional(Type.Ref('StatusSchema')),
        reblogged: Type.Optional(Type.Boolean({ description: 'Have you boosted this status?' })),
        reblogs_count: Type.Optional(
          Type.Integer({ description: 'How many boosts this status has received.' }),
        ),
        replies_count: Type.Optional(
          Type.Integer({ description: 'How many replies this status has received.' }),
        ),
        sensitive: Type.Optional(
          Type.Boolean({ description: 'Is this status marked as sensitive content?' }),
        ),
        spoiler_text: Type.Optional(
          Type.String({
            description:
              'Subject or summary line, below which status content is collapsed until expanded.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, { description: 'Hashtags used within the status content.' }),
        ),
        text: Type.Optional(
          Type.String({
            description:
              'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
          }),
        ),
        uri: Type.Optional(Type.String({ description: 'URI of the status used for federation.' })),
        url: Type.Optional(
          Type.String({ description: "A link to the status's HTML representation." }),
        ),
        visibility: Type.Optional(
          Type.Union(
            [
              Type.Literal('public'),
              Type.Literal('unlisted'),
              Type.Literal('private'),
              Type.Literal('direct'),
            ],
            { description: 'Visibility of this status.' },
          ),
        ),
      },
      {
        description: 'Represents a status posted by an account.',
        externalDocs: { url: 'https://docs.joinmastodon.org/entities/status/' },
      },
    ),
  },
  'StatusSchema',
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AdminReportSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    action_taken: Type.Optional(
      Type.String({ description: 'The action taken to resolve this report. Enumerable oneOf.' }),
    ),
    assigned_account: Type.Optional(AccountSchema),
    comment: Type.Optional(Type.String({ description: 'An optional reason for reporting.' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time the report was filed.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(StatusSchema, { description: 'Statuses attached to the report, for context.' }),
    ),
    target_account: Type.Optional(AccountSchema),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time of last action on this report.' }),
    ),
  },
  {
    ref: 'AdminReport',
    description: 'Admin-level information about a filed report.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-report/' },
  },
)

export type AdminReport = Static<typeof AdminReportSchema>

export const AnnouncementSchema = Type.Object(
  {
    all_day: Type.Boolean({ description: 'Whether the announcement has a start/end time.' }),
    created_at: Type.String({ description: 'When the announcement was created.' }),
    ends_at: Type.Optional(
      Type.String({ description: 'When the future announcement will end. ISO 8601 Datetime.' }),
    ),
    id: Type.String({
      description: 'The announcement id. Cast from an integer, but not guaranteed to be a number.',
    }),
    published: Type.Boolean({ description: 'Whether the announcement is currently active.' }),
    read: Type.Boolean({ description: 'Whether the announcement has been read by the user.' }),
    scheduled_at: Type.Optional(
      Type.String({
        description: 'When the future announcement was scheduled. ISO 8601 Datetime.',
      }),
    ),
    starts_at: Type.Optional(
      Type.String({ description: 'When the future announcement will start. ISO 8601 Datetime.' }),
    ),
    text: Type.String({ description: 'The content of the announcement.' }),
    updated_at: Type.String({
      description: 'When the announcement was last updated. ISO 8601 Datetime.',
    }),
  },
  {
    ref: 'Announcement',
    description: 'Represents an announcement set by an administrator.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcement/' },
  },
)

export type Announcement = Static<typeof AnnouncementSchema>

export const AnnouncementReactionSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The total number of users who have added this reaction.' }),
    ),
    me: Type.Optional(
      Type.Boolean({
        description: 'Whether the authorized user has added this reaction to the announcement.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
      }),
    ),
    static_url: Type.Optional(
      Type.String({ description: 'A link to a non-animated version of the custom emoji (URL).' }),
    ),
    url: Type.Optional(Type.String({ description: 'A link to the custom emoji (URL).' })),
  },
  {
    ref: 'AnnouncementReaction',
    description: 'Represents an emoji reaction to an Announcement.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcementreaction/' },
  },
)

export type AnnouncementReaction = Static<typeof AnnouncementReactionSchema>

export const ContextSchema = Type.Object(
  {
    ancestors: Type.Array(StatusSchema, { description: 'Parents in the thread.' }),
    descendants: Type.Array(StatusSchema, { description: 'Children in the thread.' }),
  },
  {
    ref: 'Context',
    description:
      'Represents the tree around a given status. Used for reconstructing threads of statuses.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' },
  },
)

export type Context = Static<typeof ContextSchema>

export const ConversationSchema = Type.Object(
  {
    accounts: Type.Array(AccountSchema, { description: 'Participants in the conversation.' }),
    id: Type.String({
      description:
        'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
    }),
    last_status: Type.Optional(StatusSchema),
    unread: Type.Boolean({ description: 'Is the conversation currently marked as unread?' }),
  },
  {
    ref: 'Conversation',
    description: 'Represents a conversation with "direct message" visibility.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/conversation/' },
  },
)

export type Conversation = Static<typeof ConversationSchema>

export const ErrorSchema = Type.Object(
  { error: Type.String(), error_description: Type.Optional(Type.String()) },
  {
    ref: 'Error',
    description: 'Represents an error message.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' },
  },
)

export type Error = Static<typeof ErrorSchema>

export const FeaturedTagSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
      }),
    ),
    last_status_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the hashtag being featured.' })),
    statuses_count: Type.Optional(
      Type.Integer({ description: 'The number of authored statuses containing this hashtag.' }),
    ),
    url: Type.Optional(
      Type.String({ description: 'A link to all statuses by a user that contain this hashtag.' }),
    ),
  },
  {
    ref: 'FeaturedTag',
    description: 'Represents a hashtag that is featured on a profile.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/featuredtag/' },
  },
)

export type FeaturedTag = Static<typeof FeaturedTagSchema>

export const FilterSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('home'),
          Type.Literal('notifications'),
          Type.Literal('public'),
          Type.Literal('thread'),
        ]),
        { description: 'The contexts in which the filter should be applied.' },
      ),
    ),
    expires_at: Type.Optional(
      Type.String({
        description:
          'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    ),
    irreversible: Type.Optional(
      Type.Boolean({
        description: 'Should matching entities in home and notifications be dropped by the server?',
      }),
    ),
    phrase: Type.Optional(Type.String({ description: 'The text to be filtered.' })),
    whole_word: Type.Optional(
      Type.Boolean({ description: 'Should the filter consider word boundaries?' }),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Represents a user-defined filter for determining which statuses should not be shown to the user.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' },
  },
)

export type Filter = Static<typeof FilterSchema>

export const IdentityProofSchema = Type.Object(
  {
    profile_url: Type.Optional(
      Type.String({ description: "The account owner's profile URL on the identity provider." }),
    ),
    proof_url: Type.Optional(
      Type.String({
        description: 'A link to a statement of identity proof, hosted by the identity provider.',
      }),
    ),
    provider: Type.Optional(Type.String({ description: 'The name of the identity provider.' })),
    provider_username: Type.Optional(
      Type.String({
        description: "The account owner's username on the identity provider's service.",
      }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'When the identity proof was last updated. ISO 8601 Datetime.' }),
    ),
  },
  {
    ref: 'IdentityProof',
    description: 'Represents a proof from an external identity provider.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/identityproof/' },
  },
)

export type IdentityProof = Static<typeof IdentityProofSchema>

export const InstanceSchema = Type.Object(
  {
    approval_required: Type.Boolean({
      description: 'Whether registrations require moderator approval.',
    }),
    contact_account: Type.Optional(AccountSchema),
    description: Type.String({ description: 'Admin-defined description of the Mastodon site.' }),
    email: Type.String({ description: 'An email that may be contacted for any inquiries.' }),
    invites_enabled: Type.Boolean({ description: 'Whether invites are enabled.' }),
    languages: Type.Array(Type.String(), {
      description:
        'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
    }),
    registrations: Type.Boolean({ description: 'Whether registrations are enabled.' }),
    short_description: Type.String({ description: 'A shorter description defined by the admin.' }),
    stats: Type.Object(
      {},
      { description: 'Statistics about how much information the instance contains.' },
    ),
    thumbnail: Type.Optional(
      Type.Union([Type.String({ description: 'Banner image for the website.' }), Type.Null()]),
    ),
    title: Type.String({ description: 'The title of the website.' }),
    uri: Type.String({ description: 'The domain name of the instance.' }),
    urls: Type.Object({}, { description: 'URLs of interest for clients apps.' }),
    version: Type.String({ description: 'The version of Mastodon installed on the instance.' }),
    user_count: Type.Unknown(),
    status_count: Type.Unknown(),
    domain_count: Type.Unknown(),
  },
  {
    ref: 'Instance',
    description: 'Represents the software instance of Mastodon running on this domain.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' },
  },
)

export type Instance = Static<typeof InstanceSchema>

export const ListSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
    }),
    replies_policy: Type.Union(
      [Type.Literal('followed'), Type.Literal('list'), Type.Literal('none')],
      { description: 'The user-defined title of the list.' },
    ),
    title: Type.String({ description: 'The user-defined title of the list.' }),
  },
  {
    ref: 'List',
    description: 'Represents a list of some users that the authenticated user follows.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/list/' },
  },
)

export type List = Static<typeof ListSchema>

export const MarkerSchema = Type.Object(
  {
    home: Type.Optional(
      Type.Object(
        {},
        { description: "Information about the user's position in the home timeline." },
      ),
    ),
    last_read_id: Type.Optional(
      Type.String({
        description:
          'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
      }),
    ),
    notifications: Type.Optional(
      Type.Object(
        {},
        { description: "Information about the user's position in their notifications." },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when the marker was set. ISO 8601 Datetime.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'Used for locking to prevent write conflicts.' }),
    ),
  },
  {
    ref: 'Marker',
    description: "Represents the last read position within a user's timelines.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/marker/' },
  },
)

export type Marker = Static<typeof MarkerSchema>

export const NotificationSchema = Type.Object(
  {
    account: AccountSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp of the notification. ISO 8601 Datetime.',
    }),
    id: Type.String({
      description:
        'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    status: Type.Optional(StatusSchema),
    type: Type.Union(
      [
        Type.Literal('follow'),
        Type.Literal('follow_request'),
        Type.Literal('mention'),
        Type.Literal('reblog'),
        Type.Literal('favourite'),
        Type.Literal('poll'),
        Type.Literal('status'),
      ],
      { description: 'The type of event that resulted in the notification.' },
    ),
  },
  {
    ref: 'Notification',
    description: 'Represents a notification of an event relevant to the user.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' },
  },
)

export type Notification = Static<typeof NotificationSchema>

export const PreferencesSchema = Type.Object(
  {
    'posting:default:language': Type.Optional(
      Type.String({
        description:
          'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
      }),
    ),
    'posting:default:sensitive': Type.Optional(
      Type.Boolean({
        description:
          'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
      }),
    ),
    'posting:default:visibility': Type.Optional(
      Type.Union(
        [
          Type.Literal('public'),
          Type.Literal('unlisted'),
          Type.Literal('private'),
          Type.Literal('direct'),
        ],
        {
          description:
            'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
        },
      ),
    ),
    'reading:expand:media': Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('show_all'), Type.Literal('hide_all')], {
        description:
          'Whether media attachments should be automatically displayed or blurred/hidden.',
      }),
    ),
    'reading:expand:spoilers': Type.Optional(
      Type.Boolean({ description: 'Whether CWs should be expanded by default.' }),
    ),
  },
  {
    ref: 'Preferences',
    description: "Represents a user's preferences.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/preferences/' },
  },
)

export type Preferences = Static<typeof PreferencesSchema>

export const PushSubscriptionSchema = Type.Object(
  {
    alerts: Type.Object({}, { description: 'Which alerts should be delivered to the `endpoint`.' }),
    endpoint: Type.String({ description: 'Where push alerts will be sent to.' }),
    id: Type.String({
      description:
        'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    server_key: Type.String({ description: "The streaming server's VAPID key." }),
  },
  {
    ref: 'PushSubscription',
    description: 'Represents a subscription to the push streaming server.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' },
  },
)

export type PushSubscription = Static<typeof PushSubscriptionSchema>

export const RelationshipSchema = Type.Object(
  {
    blocked_by: Type.Boolean({ description: 'Is this user blocking you?' }),
    blocking: Type.Boolean({ description: 'Are you blocking this user?' }),
    domain_blocking: Type.Boolean({ description: "Are you blocking this user's domain?" }),
    endorsed: Type.Boolean({ description: 'Are you featuring this user on your profile?' }),
    followed_by: Type.Boolean({ description: 'Are you followed by this user?' }),
    following: Type.Boolean({ description: 'Are you following this user?' }),
    id: Type.String({
      description: 'The account id. Cast from an integer, but not guaranteed to be a number.',
    }),
    muting: Type.Boolean({ description: 'Are you muting this user?' }),
    muting_notifications: Type.Boolean({
      description: 'Are you muting notifications from this user?',
    }),
    note: Type.String({ description: "This user's profile bio" }),
    notifying: Type.Boolean({ description: 'Have you enabled notifications for this user?' }),
    requested: Type.Boolean({ description: 'Do you have a pending follow request for this user?' }),
    showing_reblogs: Type.Boolean({
      description: "Are you receiving this user's boosts in your home timeline?",
    }),
  },
  {
    ref: 'Relationship',
    description:
      'Represents the relationship between accounts, such as following / blocking / muting / etc.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/relationship/' },
  },
)

export type Relationship = Static<typeof RelationshipSchema>

export const ReportSchema = Type.Object(
  {
    action_taken: Type.Optional(Type.Boolean()),
    action_taken_at: Type.Optional(Type.String({ format: 'date-time' })),
    category: Type.Optional(
      Type.Union([Type.Literal('other'), Type.Literal('spam'), Type.Literal('violation')]),
    ),
    comment: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    forwarded: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    rule_ids: Type.Optional(Type.Array(Type.Integer())),
    status_ids: Type.Optional(Type.Array(Type.Integer())),
    target_account: Type.Optional(AccountSchema),
  },
  {
    ref: 'Report',
    description:
      'Reports filed against users and/or statuses, to be taken action on by moderators.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/report/' },
  },
)

export type Report = Static<typeof ReportSchema>

export const ResultsSchema = Type.Object(
  {
    accounts: Type.Array(AccountSchema, { description: 'Accounts which match the given query.' }),
    hashtags: Type.Array(TagSchema, { description: 'Hashtags which match the given query.' }),
    statuses: Type.Array(StatusSchema, { description: 'Statuses which match the given query.' }),
  },
  {
    ref: 'Results',
    description: 'Represents the results of a search.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' },
  },
)

export type Results = Static<typeof ResultsSchema>

export const StatusParamsSchema = Type.Object(
  {
    application_id: Type.Optional(Type.String({ description: 'application_id' })),
    in_reply_to_id: Type.Optional(Type.String({ description: 'in_reply_to_id' })),
    media_ids: Type.Optional(Type.Array(Type.String(), { description: 'media_ids' })),
    scheduled_at: Type.Optional(Type.String({ format: 'date-time', description: 'scheduled_at' })),
    sensitive: Type.Optional(Type.Boolean({ description: 'sensitive' })),
    spoiler_text: Type.Optional(Type.String({ description: 'spoiler_text' })),
    text: Type.Optional(Type.String({ description: 'text' })),
    visibility: Type.Optional(Type.String({ description: 'visibility' })),
  },
  { ref: 'StatusParams' },
)

export type StatusParams = Static<typeof StatusParamsSchema>

export const ScheduledStatusSchema = Type.Object(
  {
    id: Type.String({
      description:
        'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
    }),
    media_attachments: Type.Array(AttachmentSchema, { description: 'Array of attachements' }),
    params: StatusParamsSchema,
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'ID of the status in the database. ISO 8601 Datetime.',
    }),
  },
  {
    ref: 'ScheduledStatus',
    description: 'Represents a status that will be published at a future scheduled date.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' },
  },
)

export type ScheduledStatus = Static<typeof ScheduledStatusSchema>

export const TokenSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({ description: 'An OAuth token to be used for authorization.' }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the token was generated. UNIX Timestamp.' }),
    ),
    scope: Type.Optional(
      Type.String({ description: 'The OAuth scopes granted by this token, space-separated.' }),
    ),
    token_type: Type.Optional(
      Type.String({ description: 'The OAuth token type. Mastodon uses `Bearer` tokens.' }),
    ),
  },
  {
    ref: 'Token',
    description:
      'Represents an OAuth token used for authenticating with the API and performing actions.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/token/' },
  },
)

export type Token = Static<typeof TokenSchema>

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
