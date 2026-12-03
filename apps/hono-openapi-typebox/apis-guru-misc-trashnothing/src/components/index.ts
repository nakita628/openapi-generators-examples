import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AlertSchema = Type.Object(
  {
    alert_id: Type.Optional(Type.String()),
    last_sent: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time when the alert was last triggered and sent out (may be null).',
      }),
    ),
    search: Type.Optional(
      Type.String({ description: 'The search phrase that the alert triggers on.' }),
    ),
    send_count: Type.Optional(
      Type.Integer({
        description: 'The number of time the alert has triggered and been send out.',
      }),
    ),
    types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the post types that the alert is set to match against.  The available post types are: offer, wanted <br /><br /> NOTE: Additional post types may be added in the future (eg. events) so clients should take care to support arbitrary types being returned.\n',
      }),
    ),
    user_id: Type.Optional(Type.String()),
  },
  {
    ref: 'Alert',
    description:
      'A search alert that the user has created so that they can be notified when new posts match the search query specified by the alert.',
    examples: [
      {
        alert_id: 7584,
        last_sent: '2018-02-16T12:58:51',
        search: 'table',
        send_count: 3,
        types: ['offer'],
        user_id: 9191,
      },
    ],
  },
)

export type Alert = Static<typeof AlertSchema>

export const BoundingBoxSchema = Type.Object(
  {
    northeast: Type.Optional(
      Type.Object(
        { latitude: Type.Optional(Type.Number()), longitude: Type.Optional(Type.Number()) },
        { description: 'The point defining the northeast corner of the bounding box.' },
      ),
    ),
    southwest: Type.Optional(
      Type.Object(
        { latitude: Type.Optional(Type.Number()), longitude: Type.Optional(Type.Number()) },
        { description: 'The point defining the southwest corner of the bounding box.' },
      ),
    ),
  },
  {
    ref: 'BoundingBox',
    description: 'A geographic bounding box defined by its southwest and northeast points.',
    examples: [
      {
        northeast: { latitude: 52.8293255665, longitude: -0.600956182 },
        southwest: { latitude: 51.0025285305, longitude: -3.5323240284 },
      },
    ],
  },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const PhotoSchema = Type.Object(
  {
    blurhash: Type.Optional(
      Type.String({
        description:
          'A blurhash of the photo that can be used as a placeholder while the photo is loading (see: https://github.com/woltapp/blurhash). May be null if no blurhash is available and the length of the blurhash can vary based on the photo.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object({
          height: Type.Optional(Type.Integer()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'All the versions of this photo ordered from smallest to largest.  This list is guaranteed to include the photos specified by the above thumbnail and url properties.',
        },
      ),
    ),
    photo_id: Type.Optional(Type.String()),
    thumbnail: Type.Optional(
      Type.String({
        description:
          'A URL to a thumbnail of this photo.  The size of the thumbnail depends on the device_pixel_ratio parameter and it is not guaranteed to be square.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'A URL to a large version of this photo (but not necessarily the largest size available).',
      }),
    ),
  },
  {
    ref: 'Photo',
    examples: [
      {
        blurhash: 'TkJ7jsoz%f~VoLxu-pWCWB-oj[M|',
        images: [
          {
            height: 120,
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
            width: 90,
          },
          {
            height: 240,
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.180x240.jpg',
            width: 180,
          },
          {
            height: 360,
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.270x360.jpg',
            width: 270,
          },
          {
            height: 500,
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
            width: 375,
          },
        ],
        photo_id: '695624-768616',
        thumbnail:
          'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
        url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
      },
    ],
  },
)

export type Photo = Static<typeof PhotoSchema>

export const PostSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when the post was published.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time when the post will expire.   Currently only offer and wanted posts expire.  For all other posts, expiration is always null.\n',
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description:
          'Some groups add footers to posts that are separate and sometimes unrelated to the post itself - such as reminders about group rules or features (may be null).',
      }),
    ),
    group_id: Type.Optional(
      Type.String({
        description: 'The group ID of the post.  For public posts, this is always null.\n',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({ description: "May be null if a post hasn't been mapped." }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: "May be null if a post hasn't been mapped." }),
    ),
    outcome: Type.Optional(
      Type.String({
        description:
          'For offer and wanted posts, this indicates the outcome of the post which is null if no outcome has been set yet.   <br /><br /> Offer post outcomes will be one of: satisfied, withdrawn, promised, expired <br /><br /> Wanted post outcomes will be one of: satisfied, withdrawn, expired <br /><br /> For all other posts, outcome is always null.\n',
      }),
    ),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description:
          'Details about the photos associated with this post (may be null if there are no photos).',
      }),
    ),
    post_id: Type.Optional(Type.String()),
    repost_count: Type.Optional(
      Type.Integer({
        description:
          'The count of how many times this post has been reposted in the last 90 days. A value of zero is used to indicate that the post is not a repost. The count is specific to the source of the post (eg. the specific group the post is on). If a post is crossposted to multiple groups, the repost_count of the post on each group may be different for each group depending on how many times the post has been posted on that group in the last 90 days.\n',
      }),
    ),
    reselling: Type.Optional(
      Type.Boolean({
        description:
          "For wanted posts, whether the item is being requested in order to resell it or not. Will be null for all posts that are not wanted posts and for wanted posts where the poster hasn't indicated whether or not they intend to resell the item they are requesting.\n",
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The source of the post.  One of: groups, trashnothing, open_archive_groups.  A value of groups or open_archive_groups indicates the post is from a group and the group_id field will contain the ID of the group. A value of trashnothing indicates the post is a public post not associated with any group.\n',
      }),
    ),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.String({
        description: 'The type of post.  One of: offer, taken, wanted, received, admin\n',
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The link to use to view the post on the trash nothing site.' }),
    ),
    user_id: Type.Optional(Type.String()),
  },
  {
    ref: 'Post',
    description: 'An offer, wanted, admin, taken or received post.',
    examples: [
      {
        content:
          'This ultrasonic diffuser creates an aroma in your home. It comes with two essential oils - mint and lavender.',
        date: '2018-02-05T15:10:21',
        expiration: '2018-03-05T15:10:21',
        footer: null,
        group_id: 6,
        latitude: 43.653226,
        longitude: -79.383184,
        outcome: 'satisfied',
        photos: [
          {
            images: [
              {
                height: 120,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
                width: 90,
              },
              {
                height: 240,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.180x240.jpg',
                width: 180,
              },
              {
                height: 360,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.270x360.jpg',
                width: 270,
              },
              {
                height: 500,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
                width: 375,
              },
            ],
            photo_id: '695624-768616',
            thumbnail:
              'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
          },
        ],
        post_id: 3171898,
        repost_count: 1,
        reselling: false,
        title: 'Ultrasonic diffuser (Downtown Toronto)',
        type: 'offer',
        url: 'https://trashnothing.com/post/3171898/ultrasonic-diffuser-downtown-torronto',
        user_id: 2933,
      },
    ],
  },
)

export type Post = Static<typeof PostSchema>

export const MessageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The content of the message.' })),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when the message was sent.',
      }),
    ),
    email_attachments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Every message a user receives is made available via the API and is sent to the user by email.  Some messages may contain unsupported attachments that are not available by the API but are emailed to the user (eg. documents, videos, zip files). The email_attachments field provides the names of all the unsupported attachments that were emailed to the user (will be null if there are no unsupported attachments).\n',
      }),
    ),
    from_user_id: Type.Optional(
      Type.String({ description: 'The ID of the user that sent the message (the sender).' }),
    ),
    message_id: Type.Optional(Type.String()),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description:
          'Details about the photos associated with this message (may be null if there are no photos).',
      }),
    ),
    post: Type.Optional(PostSchema),
    subject: Type.Optional(
      Type.String({
        description:
          'Because many messages are received by email, all messages have a subject. The subject is often useful to allow the recipient to determine which post a message may be referring to.  In rare cases, some senders send emails with a subject and but no email body which causes the message content to be an empty string.\n',
      }),
    ),
    to_user_id: Type.Optional(
      Type.String({ description: 'The ID of the user that received the message (the recipient).' }),
    ),
  },
  {
    ref: 'Message',
    description: 'A message between two users.',
    examples: [
      {
        content: 'Here are some photos and the directions for pick up.',
        date: '2019-07-24T22:29:10',
        email_attachments: ['Directions and map.pdf'],
        from_user_id: 2946512,
        message_id: 10199633,
        photos: [
          {
            images: [
              {
                height: 120,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
                width: 90,
              },
              {
                height: 240,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.180x240.jpg',
                width: 180,
              },
              {
                height: 360,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.270x360.jpg',
                width: 270,
              },
              {
                height: 500,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
                width: 375,
              },
            ],
            photo_id: '695624-768616',
            thumbnail:
              'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
          },
        ],
        post: null,
        subject: 'Dining Table and 4 Chairs',
        to_user_id: 119458,
      },
    ],
  },
)

export type Message = Static<typeof MessageSchema>

export const UserSchema = Type.Object(
  {
    about_me: Type.Optional(
      Type.String({
        description:
          'A short bio a user has written about themselves to help other members get to know them better. May be null if the user has not written anything about themselves.\n',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'A 2 letter country code for the country that has been automatically detected for the user (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ). May be null if no country has been set.\n',
      }),
    ),
    feedback: Type.Optional(
      Type.Object({
        percent_positive: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 100,
            description:
              'The percent of feedback that this user has received in the last year that was positive. May be null if a user has not received enough feedback to calculate a percentage.\n',
          }),
        ),
        restriction: Type.Optional(
          Type.String({
            description:
              "If the current user can leave positive or negative feedback on this user then restriction is null. <br /><br /> Otherwise, restriction is set to a string that explains why feedback is currently restricted and what type of feedback is restricted. The string will be one of the following:  no-recent-messages, negative-score, moderator, [days]-day-wait-for-negative <br /><br /> - **no-recent-messages**: The current user has not received any messages from this user in the last 30 days. <br /> - **negative-score**: The current user has a negative feedback and will not be able to leave feedback until their score is >= 0. <br /> - **moderator**: The user is a moderator and leaving feedback on moderators is not currently supported. <br /> - **[days]-day-wait-for-negative**: Positive feedback is not restricted but the current user must wait\n  some number of days before they will be able to leave negative feedback on this user.  This string can \n  change depending on the number of days.  For example, when the current user must wait one day, the\n  string will be '1-day-wait-for-negative'.  A wait is necessary because a lot of negative feedback results\n  from communication issues that are resolved with more time.\n",
          }),
        ),
        score: Type.Optional(
          Type.Integer({
            description:
              'The feedback score of this user.  Higher scores are better.   Scores are calculated by substracting the total number of negative feedback from the total number of positive feedback that a user has received.  May be null if a user has not received enough feedback to calculate a score.\n',
          }),
        ),
      }),
    ),
    firstname: Type.Optional(
      Type.String({ description: 'The first name of the user (may be null).' }),
    ),
    lastname: Type.Optional(
      Type.String({ description: 'The last name of the user (may be null).' }),
    ),
    member_since: Type.Optional(
      Type.String({
        description:
          'The date and time when the user first became publicly active on a group (the date may be older than when the user signed up).',
      }),
    ),
    profile_image: Type.Optional(
      Type.String({
        description:
          "A URL to a profile image for the user.  Profile images sizes vary based on the source (Google, Facebook, Gravatar, etc) and some can be as small as 64px by 64px.  Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
      }),
    ),
    reply_time: Type.Optional(
      Type.Integer({
        description:
          'An estimate of how many seconds it takes this user to reply to messages. May be null when there is not enough data to calculate an estimate.\n',
      }),
    ),
    user_id: Type.Optional(Type.String()),
    username: Type.Optional(
      Type.String({
        description:
          "A username that can be displayed for the user (the username is NOT guaranteed to be unique). Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
      }),
    ),
  },
  {
    ref: 'User',
    examples: [
      {
        about_me: 'Just an old fisherman looking to reuse more.',
        country: 'GB',
        feedback: { percent_positive: 87.5, restriction: 'no-recent-messages', score: 7 },
        firstname: null,
        lastname: null,
        member_since: '2017-01-27T06:35:55',
        profile_image:
          'https://lh3.googleusercontent.com/-1qVLzuOCyYg/AAAAAAAAAAI/AAAAAAAAAAA/0aGNzRAO61c/s64-c/100783935580725962164.jpg',
        reply_time: 4850,
        user_id: 2946512,
        username: 'fred gibson',
      },
    ],
  },
)

export type User = Static<typeof UserSchema>

export const ConversationSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether or not this conversation is archived.' }),
    ),
    blocked: Type.Optional(
      Type.Boolean({ description: 'Whether or not this conversation is blocked.' }),
    ),
    conversation_id: Type.Optional(Type.String()),
    last_message_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time of the last message in this conversation.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, { description: 'The latest messages in this conversation.' }),
    ),
    num_unread_messages: Type.Optional(
      Type.Integer({ description: 'The count of how many unread messages this conversation has.' }),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'Conversation',
    description: 'A conversation between the current user and another user.',
    examples: [
      {
        archived: false,
        blocked: false,
        conversation_id: 38914,
        last_message_date: '2019-07-24T22:51:09',
        messages: [
          {
            content: 'Here are some photos and the directions for pick up.',
            date: '2019-07-24T22:29:10',
            email_attachments: ['Directions and map.pdf'],
            from_user_id: 2946512,
            message_id: 10199633,
            photos: [
              {
                images: [
                  {
                    height: 120,
                    url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
                    width: 90,
                  },
                  {
                    height: 240,
                    url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.180x240.jpg',
                    width: 180,
                  },
                  {
                    height: 360,
                    url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.270x360.jpg',
                    width: 270,
                  },
                  {
                    height: 500,
                    url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
                    width: 375,
                  },
                ],
                photo_id: '695624-768616',
                thumbnail:
                  'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
              },
            ],
            subject: 'Dining Table and 4 Chairs',
            to_user_id: 119458,
          },
        ],
        num_unread_messages: 1,
        user: {
          about_me: 'Just an old fisherman looking to reuse more.',
          country: 'GB',
          firstname: null,
          lastname: null,
          member_since: '2017-01-27T06:35:55',
          profile_image:
            'https://lh3.googleusercontent.com/-1qVLzuOCyYg/AAAAAAAAAAI/AAAAAAAAAAA/0aGNzRAO61c/s64-c/100783935580725962164.jpg',
          user_id: 2946512,
          username: 'fred gibson',
        },
      },
    ],
  },
)

export type Conversation = Static<typeof ConversationSchema>

export const CurrentUserSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      digest_photos: Type.Optional(
        Type.Boolean({
          description: 'Whether or not photos are included in the digest emails sent to the user.',
        }),
      ),
      email: Type.Optional(
        Type.Object(
          {
            address: Type.Optional(Type.String({ description: 'The email address.' })),
            bouncing: Type.Optional(
              Type.Boolean({
                description:
                  "Whether or not this email address has been bouncing emails that are sent to it.  When bouncing is true, no emails will be sent to the user.  If the user thinks that their email account shouldn't be bouncing emails, use the email not bouncing endpoint to reset bouncing to false.\n",
              }),
            ),
            spam_stop: Type.Optional(
              Type.Boolean({
                description:
                  "Whether or not emails have been stopped because of a spam complaint from the users' email account. When spam_stop is first set to true, it indicates that all emails have been automatically disabled for the users' account (eg. digest and alerts).  The user will need to re-enable digests and re-add any alerts that they had previously set up.\n",
              }),
            ),
          },
          { description: "Data related to the users' email address." },
        ),
      ),
      email_message_delay: Type.Optional(
        Type.String({
          description:
            "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
        }),
      ),
      email_post_reminders: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not post reminder emails are enabled for this user (to remind them to update or repost their posts).',
        }),
      ),
      email_posts_frequency: Type.Optional(
        Type.String({
          description:
            'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> Will be null if new post email notifications are turned off.\n',
        }),
      ),
      email_search_alerts: Type.Optional(
        Type.Boolean({
          description: 'Whether or not search alert emails are enabled for this user.',
        }),
      ),
      has_password: Type.Optional(
        Type.Boolean({
          description:
            "Whether or not the user has a password (accounts created using 3rd party providers like Facebook don't have passwords set). <br /><br /> When has_password is false, the only way to set a password on the users' account is to send the user a password reset email.\n",
        }),
      ),
      last_listings_view: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The UTC date and time when the user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page.\n',
        }),
      ),
      location: Type.Optional(
        Type.Object(
          {
            latitude: Type.Optional(Type.Number()),
            longitude: Type.Optional(Type.Number()),
            name: Type.Optional(
              Type.String({
                description:
                  'A text description of the location specified by latitude and longitude.',
              }),
            ),
            radius: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 257500,
                description:
                  'Defines the radius (in meters) of a circle around the point specified by latitude and longitude.',
              }),
            ),
          },
          {
            description:
              "The users' location.  The location is used to determine which posts are shown to the user (may be null).",
          },
        ),
      ),
      profile_image_source: Type.Optional(
        Type.String({
          description:
            "The source of the users' profile image. One of: gravatar, facebook, google, freegle, custom\n",
        }),
      ),
      public_name: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not the user has chosen to make their first and last name public.',
        }),
      ),
      public_post_sources: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "A list of the public post sources the user is interested in seeing posts from (currently only 'trashnothing' is supported). If the array is empty, no sources are enabled and the user will only see posts from the groups they are a member of. <br /><br /> NOTE: Additional sources may be added in the future so clients should take care to support arbitrary sources being returned.\n",
        }),
      ),
      show_all_group_posts: Type.Optional(
        Type.Boolean({
          description:
            "If true, all group posts from the users' groups are shown to them on the main posts page and in the digests. <br /><br /> If false, only group posts in the area defined by the users' location are shown.\n",
        }),
      ),
      signup: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The UTC date and time when the user signed up.',
        }),
      ),
      special_notices: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email.\n',
        }),
      ),
      uses_fair_offer_policy: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not the user used the Fair Offer Policy (see https://trashnothing.com/fair_offer_policy ) the last time they posted.',
        }),
      ),
      verified: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not the user has verified their account. The user account will be limited (eg. they will not be able to reply to posts) until their account is verified.\n',
        }),
      ),
    }),
  ],
  {
    ref: 'CurrentUser',
    examples: [
      {
        about_me: 'I used to be an accountant but then I decided to become a pirate.',
        country: 'US',
        digest_photos: false,
        email: {
          address: 'johndoe@example.com',
          bouncing: false,
          spam_stop: false,
          verified: true,
        },
        email_message_delay: 'immediate',
        email_post_reminders: true,
        email_posts_frequency: '6_hours',
        email_search_alerts: true,
        firstname: 'Jack',
        has_password: false,
        last_listings_view: '2018-02-15T15:04:47',
        lastname: 'Carter',
        location: {
          latitude: 39.766098,
          longitude: -105.077206,
          name: 'Wheat Ridge, CO, USA',
          "radius'": 32186.88,
        },
        member_since: '2009-09-25T14:20:01',
        profile_image:
          'https://gravatar.com/avatar/88305a95b05b30f6cd306019ea5d88f3?s=90&r=pg&default=identicon',
        profile_image_source: 'gravatar',
        public_name: false,
        public_post_sources: ['trashnothing'],
        show_all_group_posts: true,
        signup: '2017-11-20T04:32:06',
        special_notices: true,
        user_id: 119458,
        username: 'captainjack',
        uses_fair_offer_policy: true,
        verified: true,
      },
    ],
  },
)

export type CurrentUser = Static<typeof CurrentUserSchema>

export const FeedbackSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'A comment written by the reviewer about the user (may be null).',
      }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date when the feedback was submitted.' }),
    ),
    feedback_id: Type.Optional(Type.String()),
    positive: Type.Optional(
      Type.Boolean({
        description: 'Set to true for positive feedback and false for negative feedback.',
      }),
    ),
    reviewer_user_id: Type.Optional(
      Type.String({ description: 'The user ID of the user that submitted the feedback.' }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user ID of the user that the feedback is about.' }),
    ),
  },
  {
    ref: 'Feedback',
    examples: [
      {
        content: 'Fred gave me a great antique table for my new apartment!',
        date: '2020-03-01T12:01:22',
        positive: true,
        reviewer_user_id: 9191,
        user_id: 2946512,
      },
    ],
  },
)

export type Feedback = Static<typeof FeedbackSchema>

export const GeolocateBoundsSchema = Type.Object(
  { default: Type.Optional(BoundingBoxSchema), limit: Type.Optional(BoundingBoxSchema) },
  {
    ref: 'GeolocateBounds',
    description:
      "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
  },
)

export type GeolocateBounds = Static<typeof GeolocateBoundsSchema>

export const GroupSchema = Type.Object(
  {
    country: Type.Optional(
      Type.Object(
        {
          abbreviation: Type.Optional(
            Type.String({
              description:
                'A 2 letter country code for the country (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ).\n',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the country.' })),
        },
        {
          description:
            'Provides information about the country that is associated with a group.  May be null.',
          examples: [{ abbreviation: 'US', name: 'United States' }],
        },
      ),
    ),
    group_id: Type.Optional(Type.String()),
    has_questions: Type.Optional(
      Type.Boolean({
        description:
          'When true, anyone requesting membership to this group will be required to answer a new membership questionnaire.',
      }),
    ),
    homepage: Type.Optional(Type.String({ description: 'A URL to the group homepage.' })),
    identifier: Type.Optional(
      Type.String({ description: 'A unique identifier for the group that is used in URLs.' }),
    ),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    member_count: Type.Optional(
      Type.Integer({ description: 'The number of members who belong to the group.' }),
    ),
    membership: Type.Optional(
      Type.Object(
        {
          date: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The UTC date and time when the membership was last updated.\n',
            }),
          ),
          questionnaire: Type.Optional(
            Type.Object(
              {
                message: Type.Optional(
                  Type.String({
                    description:
                      'A message from the group moderators to be displayed above the questions (may be null).',
                  }),
                ),
                questions: Type.Optional(
                  Type.Array(Type.String(), { description: 'The list of questions.' }),
                ),
              },
              {
                description:
                  'Membership questionnaire data.  Will be null unless the membership status is pending-questions.',
              },
            ),
          ),
          status: Type.Optional(
            Type.String({ description: 'One of: subscribed, pending, pending-questions\n' }),
          ),
        },
        {
          description:
            "Provides information about the current users' active or pending membership to this group (if any).  Will be null if there is no active or pending membership to this group.\n",
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the group (not guaranteed to be unique).' }),
    ),
    open_archives: Type.Optional(
      Type.Boolean({
        description:
          'When true, the group posts are viewable by anyone.  When false, the group posts can only be viewed by members of the group.',
      }),
    ),
    open_membership: Type.Optional(
      Type.Boolean({
        description:
          'When true, the group allows anyone to join.  When false, the group moderators review and approve applicants.',
      }),
    ),
    region: Type.Optional(
      Type.Object(
        {
          abbreviation: Type.Optional(
            Type.String({
              description:
                'A 2 letter abbreviation for the region (is not guaranteed to be globally unique but is unique among all the regions in the country).',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the region.' })),
        },
        {
          description:
            'Provides information about an area within a country that a group is associated with (eg. a state in the US or a province in Canada).  May be null.',
          examples: [{ abbreviation: 'CA', name: 'California' }],
        },
      ),
    ),
    timezone: Type.Optional(
      Type.String({ description: 'The timezone that the group is in (eg. America/New_York).' }),
    ),
  },
  {
    ref: 'Group',
    description:
      'Groups are run by volunteer moderators and provide a way to group activity in a specific location. Because each group is usually run by different people, there can be variations in rules from group to group (eg. who is allowed to join, what is allowed to be posted, how often reposts are allowed).\n',
    examples: [
      {
        country: { abbreviation: 'CA', name: 'Canada' },
        group_id: 46,
        has_questions: true,
        homepage: 'https://trashnothing.com/OttawaReuse',
        identifier: 'OttawaReuse',
        latitude: 45.423494,
        longitude: -75.697933,
        member_count: 4838,
        membership: {
          date: '2015-01-22T17:05:50',
          questionnaire: {
            message: 'This group is only for people who live in Ottawa.',
            questions: ['Where do you live?'],
          },
          status: 'pending-questions',
        },
        name: 'Ottawa Reuse',
        open_archives: false,
        open_membership: false,
        region: { abbreviation: 'ON', name: 'Ontario' },
        timezone: 'America/Toronto',
      },
    ],
  },
)

export type Group = Static<typeof GroupSchema>

export const GroupNoticeSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when this notice was received.',
      }),
    ),
    group_id: Type.Optional(Type.String()),
    notice_id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  {
    ref: 'GroupNotice',
    description:
      'Group notices are created by group moderators in order to provide useful information to the group members (eg. group rules and guidelines).',
    examples: [
      {
        content:
          'Everything must be free, legal and appropriate for all ages.  Repeat offenders will be banned.',
        date: '2018-02-17T13:22:40',
        group_id: 1781,
        notice_id: 81178,
        title: 'Group Rules & Guidelines',
      },
    ],
  },
)

export type GroupNotice = Static<typeof GroupNoticeSchema>

export const PhotoResultSchema = Type.Object(
  {
    photo_id: Type.Optional(Type.String()),
    thumbnail: Type.Optional(
      Type.Object(
        {
          height: Type.Optional(Type.Integer()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        },
        { description: 'Photo thumbnail data.' },
      ),
    ),
  },
  {
    ref: 'PhotoResult',
    description: 'The result of uploading or editing a photo.',
    examples: [
      {
        photo_id: '987-423',
        thumbnail: {
          height: 120,
          url: 'https://trashnothing.com/img/2018-02-02/307731-20180119_155358.90x120.jpg',
          width: 90,
        },
      },
    ],
  },
)

export type PhotoResult = Static<typeof PhotoResultSchema>

export const PostSearchResultSchema = Type.Intersect(
  [
    PostSchema,
    Type.Object({
      search_content: Type.Optional(
        Type.String({
          description:
            'A snippet of the post content as HTML with the parts of the content that matched the search query (if any) wrapped in an HTML span tags with the class \'highlight\' (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the post content matched the search query. <br /><br /> NOTE: This is not the full content of the post  It is just a snippet of around 200 characters that can be used to display the parts of the post content relevant to the search query.\n',
        }),
      ),
      search_title: Type.Optional(
        Type.String({
          description:
            'The post subject as HTML with the parts of the subject that matched the search query (if any) wrapped in HTML span tags with the class \'highlight\'. (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the subject matched the search query.\n',
        }),
      ),
    }),
  ],
  {
    ref: 'PostSearchResult',
    examples: [
      {
        content:
          "Panasonic microwave oven in good working order 800 W power and turntable inside Has all the normal microwave functions plus grill elements for browning Comes with original instructions booklet It's an old microwave and could do with a bit of a clean, but still works very well\n",
        date: '2018-02-18T17:11:38',
        expiration: '2018-04-18T17:11:38',
        footer: null,
        group_id: 81,
        latitude: 42.961404,
        longitude: -88.012586,
        outcome: null,
        photos: null,
        post_id: 25997431,
        repost_count: 0,
        reselling: false,
        search_content:
          'Panasonic <span class="highlight">microwave</span> oven in good working order 800 W power and turntable',
        search_title: '<span class="highlight">Microwave</span> Oven (Greenfield)',
        title: 'Microwave Oven (Greenfield)',
        type: 'offer',
        url: 'https://trashnothing.com/post/25997431/microwave-oven-greenfield',
        user_id: 82928,
      },
    ],
  },
)

export type PostSearchResult = Static<typeof PostSearchResultSchema>

export const StorySchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date and time when the post was published.',
      }),
    ),
    like_count: Type.Optional(
      Type.Integer({ description: 'The number of people who have liked this story.' }),
    ),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description:
          'Details about the photos associated with this story (may be null if there are no photos).',
      }),
    ),
    share_url: Type.Optional(
      Type.String({
        description:
          'A URL that can be used to share the story (may be null if the story is not public).',
      }),
    ),
    story_id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
    user_liked: Type.Optional(
      Type.Boolean({ description: 'Whether or not the current user has liked this story or not.' }),
    ),
  },
  {
    ref: 'Story',
    description: 'A user story',
    examples: [
      {
        content: "People helping people - it doesn't get better than this!",
        date: '2020-04-25T10:26:32',
        like_count: 3,
        photos: [
          {
            images: [
              {
                height: 120,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
                width: 90,
              },
              {
                height: 240,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.180x240.jpg',
                width: 180,
              },
              {
                height: 360,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.270x360.jpg',
                width: 270,
              },
              {
                height: 500,
                url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
                width: 375,
              },
            ],
            photo_id: '695624-768616',
            thumbnail:
              'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
            url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
          },
        ],
        share_url: 'https://trashnothing.com/story/7584',
        story_id: 7584,
        title: 'Sharing is caring',
        user: {
          about_me: 'Just an old fisherman looking to reuse more.',
          country: 'GB',
          firstname: null,
          lastname: null,
          member_since: '2017-01-27T06:35:55',
          profile_image:
            'https://lh3.googleusercontent.com/-1qVLzuOCyYg/AAAAAAAAAAI/AAAAAAAAAAA/0aGNzRAO61c/s64-c/100783935580725962164.jpg',
          user_id: 2946512,
          username: 'fred gibson',
        },
      },
    ],
  },
)

export type Story = Static<typeof StorySchema>

export const ApiKeySecurityScheme = {
  description:
    "Provides access to specific public API endpoints which don't require user authorization. <br /><br /> The API currently allows api key access to list, search and retrieve posts (for public posts and posts on open archive groups) and to list, search and retrieve groups. <br /><br /> NOTE: Some API endpoints behave differently when requests are made using api keys instead of oauth (because api key requests have no user associated with them).  Check the documentation for each endpoint for a description of the differences.\n",
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const Oauth2CodeSecurityScheme = {
  description:
    'This OAuth2 flow is designed for server side apps and is not enabled by default for new apps. If you would like to use this flow for your app, contact us through the [trash nothing Developer page](https://trashnothing.com/developer).\n',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://trashnothing.com/oauth2/authorize',
      scopes: { basic: "Provides full access to a user's account" },
      tokenUrl: 'https://trashnothing.com/oauth2/token',
    },
  },
  type: 'oauth2',
}
export const Oauth2ImplicitSecurityScheme = {
  description: 'This is the default OAuth2 flow for new apps.\n',
  flows: {
    implicit: {
      authorizationUrl: 'https://trashnothing.com/oauth2/authorize',
      scopes: { basic: "Provides full access to a user's account" },
    },
  },
  type: 'oauth2',
}

export const MarkAllConversationsReadRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            message_id: Type.String({
              description:
                'The message_id of the most recent message from the conversations that the client has downloaded.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
