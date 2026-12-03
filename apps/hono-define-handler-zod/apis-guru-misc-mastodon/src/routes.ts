import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmojiSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'Used for sorting custom emoji in the picker.' })
      .exactOptional(),
    shortcode: z.string().meta({ description: 'The name of the custom emoji.' }),
    static_url: z
      .string()
      .meta({ description: 'A link to a static copy of the custom emoji. The format is URL.' }),
    url: z.string().meta({ description: 'A link to the custom emoji. The format is URL.' }),
    visible_in_picker: z
      .boolean()
      .meta({ description: 'Whether this Emoji should be visible in the picker or unlisted.' }),
  })
  .meta({
    description: 'Represents a custom emoji.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/emoji/' },
  })

export type Emoji = z.infer<typeof EmojiSchema>

export const FieldSchema = z
  .object({
    name: z
      .string()
      .meta({ description: "The key of a given field's key-value pair." })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value associated with the `name` key.' })
      .exactOptional(),
    verified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp of when the server verified a URL value for a rel="me” link. If `value` is a verified URL. Otherwise, null',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a profile field as a name-value pair with optional verification.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/field/' },
  })

export type Field = z.infer<typeof FieldSchema>

export const SourceSchema = z
  .object({
    fields: z
      .array(FieldSchema)
      .meta({ description: 'Metadata about the account.' })
      .exactOptional(),
    follow_requests_count: z
      .int()
      .meta({ description: 'The number of pending follow requests' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The default posting language for new statuses, ISO 639-1 language two-letter code.',
      })
      .exactOptional(),
    note: z.string().meta({ description: 'Profile bio' }).exactOptional(),
    privacy: z
      .enum(['public', 'unlisted', 'private', 'direct'])
      .meta({ description: 'The default post privacy to be used for new statuses.' })
      .exactOptional(),
    sensitive: z
      .boolean()
      .meta({ description: 'Whether new statuses should be marked sensitive by default.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents display or publishing preferences of user's own account. Returned as an additional entity when verifying and updated credentials, as an attribute of Account.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/source/' },
  })

export type Source = z.infer<typeof SourceSchema>

type AccountType = {
  acct?: string
  avatar?: string
  avatar_static?: string
  bot?: boolean
  created_at?: string
  discoverable?: boolean
  display_name?: string
  emojis?: z.infer<typeof EmojiSchema>[]
  fields?: z.infer<typeof FieldSchema>[]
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
  source?: z.infer<typeof SourceSchema>
  statuses_count?: number
  suspended?: boolean
  url?: string
  username?: string
}

export const AccountSchema: z.ZodType<AccountType> = z
  .object({
    acct: z
      .string()
      .meta({
        description:
          'The Webfinger account URI. Equal to `username` for local users, or `username@domain` for',
      })
      .exactOptional(),
    avatar: z
      .string()
      .meta({
        description:
          'An image icon that is shown next to statuses and in the profile. The format is URL.',
      })
      .exactOptional(),
    avatar_static: z
      .string()
      .meta({
        description:
          'A static version of the avatar. Equal to `avatar` if its value is a static image; different if `avatar` is an animated GIF. The format is URL.',
      })
      .exactOptional(),
    bot: z
      .boolean()
      .meta({
        description:
          'A presentational flag. Indicates that the account may perform automated actions, may not be monitored, or identifies as a robot.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the account was created.' })
      .exactOptional(),
    discoverable: z
      .boolean()
      .meta({
        description:
          'Whether the account has opted into discovery features such as the profile directory.',
      })
      .exactOptional(),
    display_name: z.string().meta({ description: "The profile's display name." }).exactOptional(),
    emojis: z
      .array(EmojiSchema)
      .meta({
        description:
          'Custom emoji entities to be used when rendering the profile. If none, an empty array will be returned.',
      })
      .exactOptional(),
    fields: z
      .array(FieldSchema)
      .meta({ description: 'Additional metadata attached to a profile as name-value pairs.' })
      .exactOptional(),
    followers_count: z
      .int()
      .meta({ description: 'The reported followers of this profile.' })
      .exactOptional(),
    following_count: z
      .int()
      .meta({ description: 'The reported follows of this profile.' })
      .exactOptional(),
    header: z
      .string()
      .meta({
        description:
          'An image banner that is shown above the profile and in profile cards. The format is URL.',
      })
      .exactOptional(),
    header_static: z
      .string()
      .meta({
        description:
          'A static version of the header. Equal to `header` if its value is a static image; different if `header` is an animated GIF. The format is URL.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The account id `header`.' }).exactOptional(),
    last_status_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the most recent status was posted.' })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'Whether the account manually approves follow requests.' })
      .exactOptional(),
    moved: z.lazy(() => AccountSchema).exactOptional(),
    mute_expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When a timed mute will expire, if applicable. ISO 8601 Datetime.' })
      .exactOptional(),
    note: z.string().meta({ description: "The profile's bio / description." }).exactOptional(),
    source: SourceSchema.exactOptional(),
    statuses_count: z
      .int()
      .meta({ description: 'How many statuses are attached to this account.' })
      .exactOptional(),
    suspended: z
      .boolean()
      .meta({ description: 'An extra entity returned when an account is suspended.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: "The location of the user's profile page. (HTTPS URL)" })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username of the account, not including domain.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a user of Mastodon and their associated profile.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/account/' },
  })

export type Account = z.infer<typeof AccountSchema>

export const ActivitySchema = z
  .object({
    logins: z
      .string()
      .meta({ description: 'User logins since the week began, String (cast from an integer).' })
      .exactOptional(),
    registrations: z
      .string()
      .meta({
        description: 'User registrations since the week began, String (cast from an integer).',
      })
      .exactOptional(),
    statuses: z
      .string()
      .meta({
        description: 'Statuses created since the week began, String (cast from an integer).',
      })
      .exactOptional(),
    week: z
      .string()
      .meta({ description: 'Midnight at the first day of the week.  (UNIX Timestamp).' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a weekly bucket of instance activity.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/activity/' },
  })

export type Activity = z.infer<typeof ActivitySchema>

export const AdminAccountSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    approved: z
      .boolean()
      .meta({ description: 'Whether the account is currently approved.' })
      .exactOptional(),
    confirmed: z
      .boolean()
      .meta({ description: 'Whether the account has confirmed their email address.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the account was first discovered.' })
      .exactOptional(),
    created_by_application_id: z
      .string()
      .meta({
        description:
          'The ID of the application that created this account. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether the account is currently disabled.' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address associated with the account.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the account in the database. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    invite_request: z.string().meta({ description: 'Invite request text ???' }).exactOptional(),
    invited_by_account_id: z
      .string()
      .meta({
        description:
          'The ID of the account that invited this user. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({ description: 'The IP address last used to login to this account.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the account. ISO 639 Part 1 two-letter language code.' })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: 'The current role of the account. Enumerable oneOf.' })
      .exactOptional(),
    silenced: z
      .boolean()
      .meta({ description: 'Whether the account is currently silenced.' })
      .exactOptional(),
    suspended: z
      .boolean()
      .meta({ description: 'Whether the account is currently suspended.' })
      .exactOptional(),
    username: z.string().meta({ description: 'The username of the account.' }).exactOptional(),
  })
  .meta({
    description: 'Admin-level information about a given account.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-account/' },
  })

export type AdminAccount = z.infer<typeof AdminAccountSchema>

export const ApplicationSchema = z
  .object({
    client_id: z
      .string()
      .meta({ description: 'Client ID key, to be used for obtaining OAuth tokens' })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({ description: 'Client secret key, to be used for obtaining OAuth tokens' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of your application.' }),
    vapid_key: z
      .string()
      .meta({
        description:
          'Used for Push Streaming API. Returned with [POST /api/v1/apps](https://docs.joinmastodon.org/methods/apps/#create-an-application). Equivalent to [PushSubscription#server_key](https://docs.joinmastodon.org/entities/pushsubscription/#server_key)',
      })
      .exactOptional(),
    website: z
      .string()
      .meta({ description: 'The website associated with your application. Must be URL.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an application that interfaces with the REST API to access accounts or post statuses.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/application/' },
  })

export type Application = z.infer<typeof ApplicationSchema>

export const CardSchema = z
  .object({
    author_name: z
      .string()
      .meta({ description: 'The author of the original resource.' })
      .exactOptional(),
    author_url: z
      .string()
      .meta({ description: 'A link to the author of the original resource.' })
      .exactOptional(),
    blurhash: z
      .string()
      .meta({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of preview.' }),
    height: z.int().meta({ description: 'Height of preview, in pixels.' }).exactOptional(),
    html: z
      .string()
      .meta({ description: 'HTML to be used for generating the preview card.' })
      .exactOptional(),
    image: z.string().meta({ description: 'Preview thumbnail (URL).' }).exactOptional(),
    provider_name: z
      .string()
      .meta({ description: 'The provider of the original resource.' })
      .exactOptional(),
    provider_url: z
      .string()
      .meta({ description: 'A link to the provider of the original resource.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of linked resource.' }),
    type: z
      .enum(['link', 'photo', 'video', 'rich'])
      .meta({ description: 'The type of the preview card. String (Enumerable, oneOf).' }),
    url: z.string().meta({ description: 'Location of linked resource.' }),
    width: z.int().meta({ description: 'Width of preview, in pixels.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a rich preview card that is generated using OpenGraph tags from a URL.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/card/' },
  })

export type Card = z.infer<typeof CardSchema>

export const AttachmentSchema = z
  .object({
    blurhash: z
      .string()
      .meta({
        description:
          'A hash computed by the [BlurHash algorithm](https://github.com/woltapp/blurhash), for generating colorful preview thumbnails when media has not been downloaded yet.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Alternate text that describes what is in the media attachment, to be used for the visually impaired or when media attachments do not load.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the attachment in the database. Cast from an integer but not guaranteed to be a number',
      }),
    meta: z.object({}).meta({ description: 'Metadata returned by Paperclip.' }).exactOptional(),
    preview_url: z
      .string()
      .meta({ description: 'The location of a scaled-down preview of the attachment.' }),
    remote_url: z
      .string()
      .meta({
        description:
          'The location of the full-size original attachment on the remote website. String or null if the attachment is local.',
      })
      .exactOptional(),
    text_url: z
      .string()
      .meta({ description: 'A shorter URL for the attachment.', deprecated: true })
      .exactOptional(),
    type: z
      .enum(['unknown', 'image', 'gifv', 'video', 'audio'])
      .meta({ description: 'The type of the attachment.' }),
    url: z.string().meta({ description: 'The location of the original full-size attachment.' }),
  })
  .meta({
    description: 'Represents a file or media attachment that can be added to a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/attachment/' },
  })

export type Attachment = z.infer<typeof AttachmentSchema>

export const MentionSchema = z
  .object({
    acct: z
      .string()
      .meta({
        description:
          'The webfinger acct URI of the mentioned user. Equivalent to `username` for local users, or `username@domain` for remote users.',
      }),
    id: z
      .string()
      .meta({
        description:
          'The account id of the mentioned user. Cast from an integer, but not guaranteed to be a number',
      }),
    url: z.string().meta({ description: "The location of the mentioned user's profile." }),
    username: z.string().meta({ description: 'The username of the mentioned user.' }),
  })
  .meta({
    description: 'Represents a mention of a user within the content of a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/mention/' },
  })

export type Mention = z.infer<typeof MentionSchema>

export const PollSchema = z
  .object({
    emojis: z
      .array(EmojiSchema)
      .meta({ description: 'Custom emoji to be used for rendering poll options.' })
      .exactOptional(),
    expired: z.boolean().meta({ description: 'Is the poll currently expired?' }).exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the poll ends. ISO 8601 Datetime, or null if the poll does not end.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the poll in the database. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    multiple: z
      .boolean()
      .meta({ description: 'Does the poll allow multiple-choice answers?' })
      .exactOptional(),
    options: z
      .array(z.any())
      .meta({ description: 'Possible answers for the poll.' })
      .exactOptional(),
    own_votes: z
      .array(z.int())
      .meta({
        description:
          'When called with a user token, which options has the authorized user chosen? Contains an array of index values for `options`. Array of Number, or null if no current user',
      })
      .exactOptional(),
    voted: z
      .boolean()
      .meta({
        description:
          'When called with a user token, has the authorized user voted? Boolean, or null if no current user',
      })
      .exactOptional(),
    voters_count: z
      .int()
      .meta({
        description:
          'How many unique accounts have voted on a multiple-choice poll. Number, or null if `multiple` is false.',
      })
      .exactOptional(),
    votes_count: z
      .int()
      .meta({ description: 'How many votes have been received.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a poll attached to a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/poll/' },
  })

export type Poll = z.infer<typeof PollSchema>

export const HistorySchema = z
  .object({
    accounts: z
      .string()
      .meta({
        description: 'the total of accounts using the tag within that day. Cast from an integer.',
      }),
    day: z.string().meta({ description: 'UNIX timestamp on midnight of the given day.' }),
    uses: z
      .string()
      .meta({ description: 'the counted usage of the tag within that day. Cast from an integer.' }),
  })
  .meta({
    description: 'Represents daily usage history of a hashtag.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/history/' },
  })

export type History = z.infer<typeof HistorySchema>

export const TagSchema = z
  .object({
    history: z
      .array(HistorySchema)
      .meta({ description: 'Usage statistics for given days.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The value of the hashtag after the `#` sign.' }),
    url: z.string().meta({ description: 'A link to the hashtag on the instance.' }),
  })
  .meta({
    description: 'Represents a hashtag used within the content of a status.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/tag/' },
  })

export type Tag = z.infer<typeof TagSchema>

type StatusType = {
  account?: z.infer<typeof AccountSchema>
  application?: z.infer<typeof ApplicationSchema>
  bookmarked?: boolean
  card?: z.infer<typeof CardSchema>
  content?: string
  created_at?: string
  emojis?: z.infer<typeof EmojiSchema>[]
  favourited?: boolean
  favourites_count?: number
  id?: string
  in_reply_to_account_id?: string
  in_reply_to_id?: string
  language?: string
  media_attachments?: z.infer<typeof AttachmentSchema>[]
  mentions?: z.infer<typeof MentionSchema>[]
  muted?: boolean
  pinned?: boolean
  poll?: z.infer<typeof PollSchema>
  reblog?: StatusType
  reblogged?: boolean
  reblogs_count?: number
  replies_count?: number
  sensitive?: boolean
  spoiler_text?: string
  tags?: z.infer<typeof TagSchema>[]
  text?: string
  uri?: string
  url?: string
  visibility?: 'public' | 'unlisted' | 'private' | 'direct'
}

export const StatusSchema: z.ZodType<StatusType> = z
  .object({
    account: AccountSchema.exactOptional(),
    application: ApplicationSchema.exactOptional(),
    bookmarked: z
      .boolean()
      .meta({ description: 'Have you bookmarked this status?' })
      .exactOptional(),
    card: CardSchema.exactOptional(),
    content: z.string().meta({ description: 'HTML-encoded status content.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when this status was created.' })
      .exactOptional(),
    emojis: z
      .array(EmojiSchema)
      .meta({ description: 'Custom emoji to be used when rendering status content.' })
      .exactOptional(),
    favourited: z
      .boolean()
      .meta({ description: 'Have you favourited this status?' })
      .exactOptional(),
    favourites_count: z
      .int()
      .meta({ description: 'How many favourites this status has received.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the status in the database. Cast from an integer but not guaranteed to be a number.',
      })
      .exactOptional(),
    in_reply_to_account_id: z
      .string()
      .meta({ description: 'ID of the account being replied to.' })
      .exactOptional(),
    in_reply_to_id: z
      .string()
      .meta({
        description:
          'ID of the status being replied. Cast from an integer but not guaranteed to be a number.',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: 'Primary language of this status. ISO 639 Part 1 two-letter language code.',
      })
      .exactOptional(),
    media_attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Media that is attached to this status.' })
      .exactOptional(),
    mentions: z
      .array(MentionSchema)
      .meta({ description: 'Mentions of users within the status content.' })
      .exactOptional(),
    muted: z
      .boolean()
      .meta({ description: "Have you muted notifications for this status's conversation?" })
      .exactOptional(),
    pinned: z
      .boolean()
      .meta({ description: 'Have you pinned this status? Only appears if the status is pinnable.' })
      .exactOptional(),
    poll: PollSchema.exactOptional(),
    reblog: z.lazy(() => StatusSchema).exactOptional(),
    reblogged: z.boolean().meta({ description: 'Have you boosted this status?' }).exactOptional(),
    reblogs_count: z
      .int()
      .meta({ description: 'How many boosts this status has received.' })
      .exactOptional(),
    replies_count: z
      .int()
      .meta({ description: 'How many replies this status has received.' })
      .exactOptional(),
    sensitive: z
      .boolean()
      .meta({ description: 'Is this status marked as sensitive content?' })
      .exactOptional(),
    spoiler_text: z
      .string()
      .meta({
        description:
          'Subject or summary line, below which status content is collapsed until expanded.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Hashtags used within the status content.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Plain-text source of a status. Returned instead of `content` when status is deleted, so the user may redraft from the source text without the client having to reverse-engineer the original text from the HTML content.',
      })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI of the status used for federation.' }).exactOptional(),
    url: z
      .string()
      .meta({ description: "A link to the status's HTML representation." })
      .exactOptional(),
    visibility: z
      .enum(['public', 'unlisted', 'private', 'direct'])
      .meta({ description: 'Visibility of this status.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a status posted by an account.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/status/' },
  })

export type Status = z.infer<typeof StatusSchema>

export const AdminReportSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    action_taken: z
      .string()
      .meta({ description: 'The action taken to resolve this report. Enumerable oneOf.' })
      .exactOptional(),
    assigned_account: AccountSchema.exactOptional(),
    comment: z.string().meta({ description: 'An optional reason for reporting.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the report was filed.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the report in the database. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    statuses: z
      .array(StatusSchema)
      .meta({ description: 'Statuses attached to the report, for context.' })
      .exactOptional(),
    target_account: AccountSchema.exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time of last action on this report.' })
      .exactOptional(),
  })
  .meta({
    description: 'Admin-level information about a filed report.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/admin-report/' },
  })

export type AdminReport = z.infer<typeof AdminReportSchema>

export const AnnouncementSchema = z
  .object({
    all_day: z.boolean().meta({ description: 'Whether the announcement has a start/end time.' }),
    created_at: z.string().meta({ description: 'When the announcement was created.' }),
    ends_at: z
      .string()
      .meta({ description: 'When the future announcement will end. ISO 8601 Datetime.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The announcement id. Cast from an integer, but not guaranteed to be a number.',
      }),
    published: z.boolean().meta({ description: 'Whether the announcement is currently active.' }),
    read: z.boolean().meta({ description: 'Whether the announcement has been read by the user.' }),
    scheduled_at: z
      .string()
      .meta({ description: 'When the future announcement was scheduled. ISO 8601 Datetime.' })
      .exactOptional(),
    starts_at: z
      .string()
      .meta({ description: 'When the future announcement will start. ISO 8601 Datetime.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The content of the announcement.' }),
    updated_at: z
      .string()
      .meta({ description: 'When the announcement was last updated. ISO 8601 Datetime.' }),
  })
  .meta({
    description: 'Represents an announcement set by an administrator.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcement/' },
  })

export type Announcement = z.infer<typeof AnnouncementSchema>

export const AnnouncementReactionSchema = z
  .object({
    count: z
      .int()
      .meta({ description: 'The total number of users who have added this reaction.' })
      .exactOptional(),
    me: z
      .boolean()
      .meta({
        description: 'Whether the authorized user has added this reaction to the announcement.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The emoji used for the reaction. Either a unicode emoji, or a custom emoji's shortcode.",
      })
      .exactOptional(),
    static_url: z
      .string()
      .meta({ description: 'A link to a non-animated version of the custom emoji (URL).' })
      .exactOptional(),
    url: z.string().meta({ description: 'A link to the custom emoji (URL).' }).exactOptional(),
  })
  .meta({
    description: 'Represents an emoji reaction to an Announcement.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/announcementreaction/' },
  })

export type AnnouncementReaction = z.infer<typeof AnnouncementReactionSchema>

export const ContextSchema = z
  .object({
    ancestors: z.array(StatusSchema).meta({ description: 'Parents in the thread.' }),
    descendants: z.array(StatusSchema).meta({ description: 'Children in the thread.' }),
  })
  .meta({
    description:
      'Represents the tree around a given status. Used for reconstructing threads of statuses.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/context/' },
  })

export type Context = z.infer<typeof ContextSchema>

export const ConversationSchema = z
  .object({
    accounts: z.array(AccountSchema).meta({ description: 'Participants in the conversation.' }),
    id: z
      .string()
      .meta({
        description:
          'Local database ID of the conversation. Cast from an integer, but not guaranteed to be a number',
      }),
    last_status: StatusSchema.exactOptional(),
    unread: z.boolean().meta({ description: 'Is the conversation currently marked as unread?' }),
  })
  .meta({
    description: 'Represents a conversation with "direct message" visibility.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/conversation/' },
  })

export type Conversation = z.infer<typeof ConversationSchema>

export const ErrorSchema = z
  .object({ error: z.string(), error_description: z.string().exactOptional() })
  .meta({
    description: 'Represents an error message.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/error/' },
  })

export type Error = z.infer<typeof ErrorSchema>

export const FeaturedTagSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The internal ID of the featured tag in the database. Cast from integer but not guaranteed to be a number',
      })
      .exactOptional(),
    last_status_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp of the last authored status containing this hashtag. ISO 8601 Datetime.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the hashtag being featured.' })
      .exactOptional(),
    statuses_count: z
      .int()
      .meta({ description: 'The number of authored statuses containing this hashtag.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'A link to all statuses by a user that contain this hashtag.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a hashtag that is featured on a profile.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/featuredtag/' },
  })

export type FeaturedTag = z.infer<typeof FeaturedTagSchema>

export const FilterSchema = z
  .object({
    context: z
      .array(z.enum(['home', 'notifications', 'public', 'thread']))
      .meta({ description: 'The contexts in which the filter should be applied.' })
      .exactOptional(),
    expires_at: z
      .string()
      .meta({
        description:
          'When the filter should no longer be applied. ISO 8601 Datetime, or null if the filter does not expire',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the filter in the database. Cast from an integer, but not guaranteed to be a number.',
      })
      .exactOptional(),
    irreversible: z
      .boolean()
      .meta({
        description: 'Should matching entities in home and notifications be dropped by the server?',
      })
      .exactOptional(),
    phrase: z.string().meta({ description: 'The text to be filtered.' }).exactOptional(),
    whole_word: z
      .boolean()
      .meta({ description: 'Should the filter consider word boundaries?' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a user-defined filter for determining which statuses should not be shown to the user.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/filter/' },
  })

export type Filter = z.infer<typeof FilterSchema>

export const IdentityProofSchema = z
  .object({
    profile_url: z
      .string()
      .meta({ description: "The account owner's profile URL on the identity provider." })
      .exactOptional(),
    proof_url: z
      .string()
      .meta({
        description: 'A link to a statement of identity proof, hosted by the identity provider.',
      })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The name of the identity provider.' })
      .exactOptional(),
    provider_username: z
      .string()
      .meta({ description: "The account owner's username on the identity provider's service." })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'When the identity proof was last updated. ISO 8601 Datetime.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a proof from an external identity provider.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/identityproof/' },
  })

export type IdentityProof = z.infer<typeof IdentityProofSchema>

export const InstanceSchema = z
  .looseObject({
    approval_required: z
      .boolean()
      .meta({ description: 'Whether registrations require moderator approval.' }),
    contact_account: AccountSchema.exactOptional(),
    description: z
      .string()
      .meta({ description: 'Admin-defined description of the Mastodon site.' }),
    email: z.string().meta({ description: 'An email that may be contacted for any inquiries.' }),
    invites_enabled: z.boolean().meta({ description: 'Whether invites are enabled.' }),
    languages: z
      .array(z.string())
      .meta({
        description:
          'Primary languages of the website and its staff. ISO 639 Part 1-5 language codes.',
      }),
    registrations: z.boolean().meta({ description: 'Whether registrations are enabled.' }),
    short_description: z
      .string()
      .meta({ description: 'A shorter description defined by the admin.' }),
    stats: z
      .object({})
      .meta({ description: 'Statistics about how much information the instance contains.' }),
    thumbnail: z
      .string()
      .nullable()
      .meta({ description: 'Banner image for the website.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the website.' }),
    uri: z.string().meta({ description: 'The domain name of the instance.' }),
    urls: z.object({}).meta({ description: 'URLs of interest for clients apps.' }),
    version: z.string().meta({ description: 'The version of Mastodon installed on the instance.' }),
  })
  .refine((val) => ['user_count', 'status_count', 'domain_count'].every((key) => key in val))
  .meta({
    description: 'Represents the software instance of Mastodon running on this domain.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/instance/' },
  })

export type Instance = z.infer<typeof InstanceSchema>

export const ListSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The internal database ID of the list. Cast from an integer, but not guaranteed to be a number.',
      }),
    replies_policy: z
      .enum(['followed', 'list', 'none'])
      .meta({ description: 'The user-defined title of the list.' }),
    title: z.string().meta({ description: 'The user-defined title of the list.' }),
  })
  .meta({
    description: 'Represents a list of some users that the authenticated user follows.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/list/' },
  })

export type List = z.infer<typeof ListSchema>

export const MarkerSchema = z
  .object({
    home: z
      .object({})
      .meta({ description: "Information about the user's position in the home timeline." })
      .exactOptional(),
    last_read_id: z
      .string()
      .meta({
        description:
          'The ID of the most recently viewed entity. Cast from integer but not guaranteed to be a number',
      })
      .exactOptional(),
    notifications: z
      .object({})
      .meta({ description: "Information about the user's position in their notifications." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the marker was set. ISO 8601 Datetime.' })
      .exactOptional(),
    version: z
      .int()
      .meta({ description: 'Used for locking to prevent write conflicts.' })
      .exactOptional(),
  })
  .meta({
    description: "Represents the last read position within a user's timelines.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/marker/' },
  })

export type Marker = z.infer<typeof MarkerSchema>

export const NotificationSchema = z
  .object({
    account: AccountSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the notification. ISO 8601 Datetime.' }),
    id: z
      .string()
      .meta({
        description:
          'The id of the notification in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    status: StatusSchema.exactOptional(),
    type: z
      .enum(['follow', 'follow_request', 'mention', 'reblog', 'favourite', 'poll', 'status'])
      .meta({ description: 'The type of event that resulted in the notification.' }),
  })
  .meta({
    description: 'Represents a notification of an event relevant to the user.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/notification/' },
  })

export type Notification = z.infer<typeof NotificationSchema>

export const PreferencesSchema = z
  .object({
    'posting:default:language': z
      .string()
      .meta({
        description:
          'Default language for new posts. Equivalent to [Source#language](https://docs.joinmastodon.org/entities/source/#language). ISO 639-1 language two-letter code, or null',
      })
      .exactOptional(),
    'posting:default:sensitive': z
      .boolean()
      .meta({
        description:
          'Default sensitivity flag for new posts. Equivalent to [Source#sensitive](https://docs.joinmastodon.org/entities/source/#sensitive).',
      })
      .exactOptional(),
    'posting:default:visibility': z
      .enum(['public', 'unlisted', 'private', 'direct'])
      .meta({
        description:
          'Default visibility for new posts. Equivalent to [Source#privacy](https://docs.joinmastodon.org/entities/source/#privacy).',
      })
      .exactOptional(),
    'reading:expand:media': z
      .enum(['default', 'show_all', 'hide_all'])
      .meta({
        description:
          'Whether media attachments should be automatically displayed or blurred/hidden.',
      })
      .exactOptional(),
    'reading:expand:spoilers': z
      .boolean()
      .meta({ description: 'Whether CWs should be expanded by default.' })
      .exactOptional(),
  })
  .meta({
    description: "Represents a user's preferences.",
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/preferences/' },
  })

export type Preferences = z.infer<typeof PreferencesSchema>

export const PushSubscriptionSchema = z
  .object({
    alerts: z
      .object({})
      .meta({ description: 'Which alerts should be delivered to the `endpoint`.' }),
    endpoint: z.string().meta({ description: 'Where push alerts will be sent to.' }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the push subscription in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    server_key: z.string().meta({ description: "The streaming server's VAPID key." }),
  })
  .meta({
    description: 'Represents a subscription to the push streaming server.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/pushsubscription/' },
  })

export type PushSubscription = z.infer<typeof PushSubscriptionSchema>

export const RelationshipSchema = z
  .object({
    blocked_by: z.boolean().meta({ description: 'Is this user blocking you?' }),
    blocking: z.boolean().meta({ description: 'Are you blocking this user?' }),
    domain_blocking: z.boolean().meta({ description: "Are you blocking this user's domain?" }),
    endorsed: z.boolean().meta({ description: 'Are you featuring this user on your profile?' }),
    followed_by: z.boolean().meta({ description: 'Are you followed by this user?' }),
    following: z.boolean().meta({ description: 'Are you following this user?' }),
    id: z
      .string()
      .meta({
        description: 'The account id. Cast from an integer, but not guaranteed to be a number.',
      }),
    muting: z.boolean().meta({ description: 'Are you muting this user?' }),
    muting_notifications: z
      .boolean()
      .meta({ description: 'Are you muting notifications from this user?' }),
    note: z.string().meta({ description: "This user's profile bio" }),
    notifying: z.boolean().meta({ description: 'Have you enabled notifications for this user?' }),
    requested: z
      .boolean()
      .meta({ description: 'Do you have a pending follow request for this user?' }),
    showing_reblogs: z
      .boolean()
      .meta({ description: "Are you receiving this user's boosts in your home timeline?" }),
  })
  .meta({
    description:
      'Represents the relationship between accounts, such as following / blocking / muting / etc.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/relationship/' },
  })

export type Relationship = z.infer<typeof RelationshipSchema>

export const ReportSchema = z
  .object({
    action_taken: z.boolean().exactOptional(),
    action_taken_at: z.iso.datetime({ offset: true }).exactOptional(),
    category: z.enum(['other', 'spam', 'violation']).exactOptional(),
    comment: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    forwarded: z.boolean().exactOptional(),
    id: z.string().exactOptional(),
    rule_ids: z.array(z.int()).exactOptional(),
    status_ids: z.array(z.int()).exactOptional(),
    target_account: AccountSchema.exactOptional(),
  })
  .meta({
    description:
      'Reports filed against users and/or statuses, to be taken action on by moderators.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/report/' },
  })

export type Report = z.infer<typeof ReportSchema>

export const ResultsSchema = z
  .object({
    accounts: z.array(AccountSchema).meta({ description: 'Accounts which match the given query.' }),
    hashtags: z.array(TagSchema).meta({ description: 'Hashtags which match the given query.' }),
    statuses: z.array(StatusSchema).meta({ description: 'Statuses which match the given query.' }),
  })
  .meta({
    description: 'Represents the results of a search.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/results/' },
  })

export type Results = z.infer<typeof ResultsSchema>

export const StatusParamsSchema = z.object({
  application_id: z.string().meta({ description: 'application_id' }).exactOptional(),
  in_reply_to_id: z.string().meta({ description: 'in_reply_to_id' }).exactOptional(),
  media_ids: z.array(z.string()).meta({ description: 'media_ids' }).exactOptional(),
  scheduled_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'scheduled_at' })
    .exactOptional(),
  sensitive: z.boolean().meta({ description: 'sensitive' }).exactOptional(),
  spoiler_text: z.string().meta({ description: 'spoiler_text' }).exactOptional(),
  text: z.string().meta({ description: 'text' }).exactOptional(),
  visibility: z.string().meta({ description: 'visibility' }).exactOptional(),
})

export type StatusParams = z.infer<typeof StatusParamsSchema>

export const ScheduledStatusSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'ID of the scheduled status in the database. Cast from an integer, but not guaranteed to be a number.',
      }),
    media_attachments: z.array(AttachmentSchema).meta({ description: 'Array of attachements' }),
    params: StatusParamsSchema,
    scheduled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ID of the status in the database. ISO 8601 Datetime.' }),
  })
  .meta({
    description: 'Represents a status that will be published at a future scheduled date.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/scheduledstatus/' },
  })

export type ScheduledStatus = z.infer<typeof ScheduledStatusSchema>

export const TokenSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'An OAuth token to be used for authorization.' })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'When the token was generated. UNIX Timestamp.' })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'The OAuth scopes granted by this token, space-separated.' })
      .exactOptional(),
    token_type: z
      .string()
      .meta({ description: 'The OAuth token type. Mastodon uses `Bearer` tokens.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an OAuth token used for authenticating with the API and performing actions.',
    externalDocs: { url: 'https://docs.joinmastodon.org/entities/token/' },
  })

export type Token = z.infer<typeof TokenSchema>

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
  query: z.object({
    url: z.string().exactOptional(),
    maxwidth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(400)
      .exactOptional(),
    maxheight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CardSchema,
})

export const getApiProofsHandler = defineHandler({
  query: z.object({ provider: z.string().exactOptional(), username: z.string().exactOptional() }),
  response: IdentityProofSchema,
})

export const postApiV1AccountsHandler = defineHandler({})

export const getApiV1AccountsRelationshipsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(RelationshipSchema),
})

export const getApiV1AccountsSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
    resolve: z.string().exactOptional(),
    following: z.stringbool().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const patchApiV1AccountsUpdateCredentialsHandler = defineHandler({ response: AccountSchema })

export const getApiV1AccountsVerifyCredentialsHandler = defineHandler({ response: AccountSchema })

export const getApiV1AccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AccountSchema,
})

export const postApiV1AccountsIdBlockHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdFeaturedTagsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(FeaturedTagSchema),
})

export const postApiV1AccountsIdFollowHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdFollowersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1AccountsIdFollowingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1AccountsIdIdentityProofsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(IdentityProofSchema),
})

export const getApiV1AccountsIdListsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ListSchema),
})

export const postApiV1AccountsIdMuteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdNoteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdPinHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const getApiV1AccountsIdStatusesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(StatusSchema),
})

export const postApiV1AccountsIdUnblockHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnfollowHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnmuteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1AccountsIdUnpinHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const getApiV1AdminAccountsHandler = defineHandler({
  query: z.object({
    local: z.stringbool().exactOptional(),
    remote: z.stringbool().exactOptional(),
    by_domain: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    pending: z.stringbool().exactOptional(),
    disabled: z.stringbool().exactOptional(),
    silenced: z.stringbool().exactOptional(),
    suspended: z.stringbool().exactOptional(),
    staff: z.stringbool().exactOptional(),
    username: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    ip: z.string().exactOptional(),
  }),
  response: z.array(AdminAccountSchema),
})

export const getApiV1AdminAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminAccountSchema,
})

export const postApiV1AdminAccountsIdActionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    report_id: z
      .string()
      .meta({ description: 'ID of an associated report that caused this action to be taken' })
      .exactOptional(),
    send_email_notification: z
      .boolean()
      .meta({
        description: 'Whether an email should be sent to the user with the above information.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Additional text for clarification of why this action was taken' })
      .exactOptional(),
    type: z
      .enum(['none', 'disable', 'silence', 'suspend'])
      .meta({
        description: 'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
      })
      .exactOptional(),
    warning_preset_id: z.string().meta({ description: 'ID of a preset warning' }).exactOptional(),
  }),
})

export const postApiV1AdminAccountsIdApproveHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1AdminAccountsIdEnableHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1AdminAccountsIdRejectHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1AdminAccountsIdUnsilenceHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1AdminAccountsIdUnsuspendHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiV1AdminReportsHandler = defineHandler({
  query: z.object({
    resolved: z.stringbool().exactOptional(),
    account_id: z.string().exactOptional(),
    target_account_id: z.string().exactOptional(),
  }),
  response: z.array(AdminReportSchema),
})

export const getApiV1AdminReportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdAssignToSelfHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdReopenHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdResolveHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminReportSchema,
})

export const postApiV1AdminReportsIdUnassignHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdminReportSchema,
})

export const getApiV1AnnouncementsHandler = defineHandler({
  query: z.object({ with_dismissed: z.stringbool().exactOptional() }),
  response: z.array(AnnouncementSchema),
})

export const postApiV1AnnouncementsIdDismissHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const putApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: z.object({ id: z.string(), name: z.string() }),
  response: z.object({}),
})

export const deleteApiV1AnnouncementsIdReactionsNameHandler = defineHandler({
  param: z.object({ id: z.string(), name: z.string() }),
  response: z.object({}),
})

export const postApiV1AppsHandler = defineHandler({
  response: z.object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    vapid_key: z.string().exactOptional(),
    website: z.string().exactOptional(),
  }),
})

export const getApiV1AppsVerifyCredentialsHandler = defineHandler({ response: ApplicationSchema })

export const getApiV1BlocksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1BookmarksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1ConversationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(ConversationSchema),
})

export const deleteApiV1ConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const postApiV1ConversationsIdReadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ConversationSchema,
})

export const getApiV1CustomEmojisHandler = defineHandler({ response: z.array(EmojiSchema) })

export const getApiV1DirectoryHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    order: z.enum(['active', 'new']).default('active').exactOptional(),
    local: z.stringbool().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1DomainBlocksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postApiV1DomainBlocksHandler = defineHandler({ response: z.object({}) })

export const deleteApiV1DomainBlocksHandler = defineHandler({
  query: z.object({ domain: z.string() }),
  response: z.object({}),
})

export const getApiV1EndorsementsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1FavouritesHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    max_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1FeaturedTagsHandler = defineHandler({ response: z.array(FeaturedTagSchema) })

export const postApiV1FeaturedTagsHandler = defineHandler({
  json: z.object({ name: z.string().exactOptional() }),
  response: FeaturedTagSchema,
})

export const getApiV1FeaturedTagsSuggestionsHandler = defineHandler({
  response: z.array(FeaturedTagSchema),
})

export const deleteApiV1FeaturedTagsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const getApiV1FiltersHandler = defineHandler({ response: z.array(FilterSchema) })

export const postApiV1FiltersHandler = defineHandler({ response: FilterSchema })

export const getApiV1FiltersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FilterSchema,
})

export const putApiV1FiltersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FilterSchema,
})

export const deleteApiV1FiltersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiV1FollowRequestsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const postApiV1FollowRequestsIdAuthorizeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const postApiV1FollowRequestsIdRejectHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RelationshipSchema,
})

export const getApiV1InstanceHandler = defineHandler({ response: InstanceSchema })

export const getApiV1InstanceActivityHandler = defineHandler({ response: z.array(ActivitySchema) })

export const getApiV1InstancePeersHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1ListsHandler = defineHandler({ response: z.array(ListSchema) })

export const putApiV1ListsHandler = defineHandler({
  json: z.object({
    replies_policy: z
      .enum(['followed', 'list', 'none'])
      .default('list')
      .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the list to be created.' }).exactOptional(),
  }),
  response: ListSchema,
})

export const postApiV1ListsHandler = defineHandler({
  json: z.object({
    replies_policy: z
      .enum(['followed', 'list', 'none'])
      .default('list')
      .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the list to be created.' }),
  }),
  response: ListSchema,
})

export const deleteApiV1ListsHandler = defineHandler({ response: z.object({}) })

export const getApiV1ListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ListSchema,
})

export const getApiV1ListsIdAccountsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const postApiV1ListsIdAccountsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    account_ids: z
      .array(z.string())
      .meta({ description: 'Array of account IDs to add to the list.' }),
  }),
  response: z.object({}),
})

export const deleteApiV1ListsIdAccountsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    account_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.object({}),
})

export const getApiV1MarkersHandler = defineHandler({
  query: z.object({
    timeline: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
  }),
  response: z.object({}),
})

export const postApiV1MarkersHandler = defineHandler({ json: z.object({}), response: z.object({}) })

export const postApiV1MediaHandler = defineHandler({ response: AttachmentSchema })

export const getApiV1MediaIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AttachmentSchema,
})

export const postApiV1MediaIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AttachmentSchema,
})

export const getApiV1MutesHandler = defineHandler({
  query: z.object({
    limit: z.string().exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const getApiV1NotificationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
    exclude_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    account_id: z.string().exactOptional(),
  }),
  response: z.array(NotificationSchema),
})

export const postApiV1NotificationsClearHandler = defineHandler({ response: z.object({}) })

export const getApiV1NotificationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NotificationSchema,
})

export const postApiV1NotificationsIdDismissHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NotificationSchema,
})

export const getApiV1PollsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PollSchema,
})

export const postApiV1PollsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ choices: z.array(z.string()) }),
  response: PollSchema,
})

export const getApiV1PreferencesHandler = defineHandler({ response: PreferencesSchema })

export const getApiV1PushSubscriptionHandler = defineHandler({ response: PushSubscriptionSchema })

export const putApiV1PushSubscriptionHandler = defineHandler({
  json: z.object({ data: z.string() }),
  response: PushSubscriptionSchema,
})

export const postApiV1PushSubscriptionHandler = defineHandler({
  json: z.object({ data: z.string(), subscription: z.string() }),
  response: PushSubscriptionSchema,
})

export const deleteApiV1PushSubscriptionHandler = defineHandler({ response: z.object({}) })

export const postApiV1ReportsHandler = defineHandler({
  json: z.object({
    account_id: z.string().meta({ description: 'ID of the account to report' }),
    comment: z
      .string()
      .meta({ description: 'Reason for the report (default max 1000 characters)' })
      .exactOptional(),
    forward: z
      .boolean()
      .meta({
        description:
          'If the account is remote, should the report be forwarded to the remote admin?',
      })
      .exactOptional(),
    status_ids: z
      .array(z.string())
      .meta({ description: 'Array of Statuses to attach to the report, for context' })
      .exactOptional(),
  }),
  response: ReportSchema,
})

export const getApiV1ScheduledStatusesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(ScheduledStatusSchema),
})

export const getApiV1ScheduledStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ScheduledStatusSchema,
})

export const putApiV1ScheduledStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    scheduled_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
      })
      .exactOptional(),
  }),
  response: ScheduledStatusSchema,
})

export const deleteApiV1ScheduledStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const postApiV1StatusesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: z.array(
    z.object({
      in_reply_to_id: z
        .string()
        .meta({ description: 'ID of the status being replied to, if status is a reply' })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: 'ISO 639 language code for this status.' })
        .exactOptional(),
      media_ids: z
        .array(z.string())
        .meta({
          description:
            'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
        })
        .exactOptional(),
      poll: z.array(z.object({})).exactOptional(),
      scheduled_at: z
        .string()
        .meta({
          description:
            'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
        })
        .exactOptional(),
      sensitive: z
        .boolean()
        .meta({ description: 'Mark status and attached media as sensitive?' })
        .exactOptional(),
      spoiler_text: z
        .string()
        .meta({
          description:
            'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
        })
        .exactOptional(),
      visibility: z
        .enum(['public', 'unlisted', 'private', 'direct'])
        .meta({
          description:
            'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
        })
        .exactOptional(),
    }),
  ),
  response: z.xor([StatusSchema, ScheduledStatusSchema]),
})

export const getApiV1StatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const deleteApiV1StatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdBookmarkHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const getApiV1StatusesIdContextHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContextSchema,
})

export const postApiV1StatusesIdFavouriteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const getApiV1StatusesIdFavouritedByHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AccountSchema,
})

export const postApiV1StatusesIdMuteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdPinHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdReblogHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    visibility: z
      .string()
      .meta({
        description:
          'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
      })
      .exactOptional(),
  }),
  response: StatusSchema,
})

export const getApiV1StatusesIdRebloggedByHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AccountSchema,
})

export const postApiV1StatusesIdUnbookmarkHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnfavouriteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnmuteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnpinHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const postApiV1StatusesIdUnreblogHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatusSchema,
})

export const getApiV1SuggestionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(40)
      .exactOptional(),
  }),
  response: AccountSchema,
})

export const deleteApiV1SuggestionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const getApiV1TimelinesHomeHandler = defineHandler({
  query: z.object({
    local: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1TimelinesListListIdHandler = defineHandler({
  param: z.object({ list_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1TimelinesPublicHandler = defineHandler({
  query: z.object({
    local: z.stringbool().default(false).exactOptional(),
    remote: z.stringbool().default(false).exactOptional(),
    only_media: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1TimelinesTagHashtagHandler = defineHandler({
  param: z.object({ hashtag: z.string() }),
  query: z.object({
    local: z.stringbool().default(false).exactOptional(),
    remote: z.stringbool().default(false).exactOptional(),
    only_media: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    max_id: z.string().exactOptional(),
    since_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
  }),
  response: z.array(StatusSchema),
})

export const getApiV1TrendsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(TagSchema),
})

export const getApiV2SearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    resolve: z.string().exactOptional(),
    following: z.stringbool().exactOptional(),
    account_id: z.string().exactOptional(),
    max_id: z.string().exactOptional(),
    min_id: z.string().exactOptional(),
    type: z.enum(['accounts', 'hashtags', 'statuses']).exactOptional(),
    exclude_unreviewed: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    accounts: z.array(AccountSchema).exactOptional(),
    hashtags: z.array(StatusSchema).exactOptional(),
    statuses: z.array(TagSchema).exactOptional(),
  }),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: z.object({
    response_type: z.string(),
    client_id: z.string(),
    redirect_uri: z.string(),
    scope: z.string().exactOptional(),
    force_login: z.stringbool().exactOptional(),
  }),
})

export const postOauthRevokeHandler = defineHandler({})

export const postOauthTokenHandler = defineHandler({
  response: z.object({
    access_token: z
      .string()
      .meta({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'UNIX timestamp', examples: [1573979017] })
      .exactOptional(),
    scope: z
      .string()
      .meta({ examples: ['read write follow push'] })
      .exactOptional(),
    token_type: z
      .string()
      .meta({ examples: ['Bearer'] })
      .exactOptional(),
  }),
})
