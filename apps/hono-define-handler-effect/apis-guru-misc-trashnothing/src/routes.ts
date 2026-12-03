import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlertSchema = Schema.Struct({
  alert_id: Schema.optionalKey(Schema.String),
  last_sent: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The UTC date and time when the alert was last triggered and sent out (may be null).',
    }),
  ),
  search: Schema.optionalKey(
    Schema.String.annotate({ description: 'The search phrase that the alert triggers on.' }),
  ),
  send_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of time the alert has triggered and been send out.',
    }),
  ),
  types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the post types that the alert is set to match against.  The available post types are: offer, wanted <br /><br /> NOTE: Additional post types may be added in the future (eg. events) so clients should take care to support arbitrary types being returned.\n',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A search alert that the user has created so that they can be notified when new posts match the search query specified by the alert.',
  jsonSchemaExamples: [
    {
      alert_id: 7584,
      last_sent: '2018-02-16T12:58:51',
      search: 'table',
      send_count: 3,
      types: ['offer'],
      user_id: 9191,
    },
  ],
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const BoundingBoxSchema = Schema.Struct({
  northeast: Schema.optionalKey(
    Schema.Struct({
      latitude: Schema.optionalKey(Schema.Number),
      longitude: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'The point defining the northeast corner of the bounding box.' }),
  ),
  southwest: Schema.optionalKey(
    Schema.Struct({
      latitude: Schema.optionalKey(Schema.Number),
      longitude: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'The point defining the southwest corner of the bounding box.' }),
  ),
}).annotate({
  description: 'A geographic bounding box defined by its southwest and northeast points.',
  jsonSchemaExamples: [
    {
      northeast: { latitude: 52.8293255665, longitude: -0.600956182 },
      southwest: { latitude: 51.0025285305, longitude: -3.5323240284 },
    },
  ],
})

export type BoundingBox = Schema.Schema.Type<typeof BoundingBoxSchema>

export const PhotoSchema = Schema.Struct({
  blurhash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A blurhash of the photo that can be used as a placeholder while the photo is loading (see: https://github.com/woltapp/blurhash). May be null if no blurhash is available and the length of the blurhash can vary based on the photo.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.optionalKey(Schema.String),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'All the versions of this photo ordered from smallest to largest.  This list is guaranteed to include the photos specified by the above thumbnail and url properties.',
    }),
  ),
  photo_id: Schema.optionalKey(Schema.String),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to a thumbnail of this photo.  The size of the thumbnail depends on the device_pixel_ratio parameter and it is not guaranteed to be square.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to a large version of this photo (but not necessarily the largest size available).',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
      thumbnail: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
      url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
    },
  ],
})

export type Photo = Schema.Schema.Type<typeof PhotoSchema>

export const PostSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date and time when the post was published.' }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The UTC date and time when the post will expire.   Currently only offer and wanted posts expire.  For all other posts, expiration is always null.\n',
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Some groups add footers to posts that are separate and sometimes unrelated to the post itself - such as reminders about group rules or features (may be null).',
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group ID of the post.  For public posts, this is always null.\n',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: "May be null if a post hasn't been mapped." }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: "May be null if a post hasn't been mapped." }),
  ),
  outcome: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For offer and wanted posts, this indicates the outcome of the post which is null if no outcome has been set yet.   <br /><br /> Offer post outcomes will be one of: satisfied, withdrawn, promised, expired <br /><br /> Wanted post outcomes will be one of: satisfied, withdrawn, expired <br /><br /> For all other posts, outcome is always null.\n',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(PhotoSchema).annotate({
      description:
        'Details about the photos associated with this post (may be null if there are no photos).',
    }),
  ),
  post_id: Schema.optionalKey(Schema.String),
  repost_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The count of how many times this post has been reposted in the last 90 days. A value of zero is used to indicate that the post is not a repost. The count is specific to the source of the post (eg. the specific group the post is on). If a post is crossposted to multiple groups, the repost_count of the post on each group may be different for each group depending on how many times the post has been posted on that group in the last 90 days.\n',
    }),
  ),
  reselling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For wanted posts, whether the item is being requested in order to resell it or not. Will be null for all posts that are not wanted posts and for wanted posts where the poster hasn't indicated whether or not they intend to resell the item they are requesting.\n",
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source of the post.  One of: groups, trashnothing, open_archive_groups.  A value of groups or open_archive_groups indicates the post is from a group and the group_id field will contain the ID of the group. A value of trashnothing indicates the post is a public post not associated with any group.\n',
    }),
  ),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of post.  One of: offer, taken, wanted, received, admin\n',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to use to view the post on the trash nothing site.',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'An offer, wanted, admin, taken or received post.',
  jsonSchemaExamples: [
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
})

export type Post = Schema.Schema.Type<typeof PostSchema>

export const MessageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the message.' }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date and time when the message was sent.' }),
  ),
  email_attachments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Every message a user receives is made available via the API and is sent to the user by email.  Some messages may contain unsupported attachments that are not available by the API but are emailed to the user (eg. documents, videos, zip files). The email_attachments field provides the names of all the unsupported attachments that were emailed to the user (will be null if there are no unsupported attachments).\n',
    }),
  ),
  from_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user that sent the message (the sender).',
    }),
  ),
  message_id: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(
    Schema.Array(PhotoSchema).annotate({
      description:
        'Details about the photos associated with this message (may be null if there are no photos).',
    }),
  ),
  post: Schema.optionalKey(PostSchema),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Because many messages are received by email, all messages have a subject. The subject is often useful to allow the recipient to determine which post a message may be referring to.  In rare cases, some senders send emails with a subject and but no email body which causes the message content to be an empty string.\n',
    }),
  ),
  to_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user that received the message (the recipient).',
    }),
  ),
}).annotate({
  description: 'A message between two users.',
  jsonSchemaExamples: [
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
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const UserSchema = Schema.Struct({
  about_me: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short bio a user has written about themselves to help other members get to know them better. May be null if the user has not written anything about themselves.\n',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A 2 letter country code for the country that has been automatically detected for the user (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ). May be null if no country has been set.\n',
    }),
  ),
  feedback: Schema.optionalKey(
    Schema.Struct({
      percent_positive: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({
          description:
            'The percent of feedback that this user has received in the last year that was positive. May be null if a user has not received enough feedback to calculate a percentage.\n',
        }),
      ),
      restriction: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If the current user can leave positive or negative feedback on this user then restriction is null. <br /><br /> Otherwise, restriction is set to a string that explains why feedback is currently restricted and what type of feedback is restricted. The string will be one of the following:  no-recent-messages, negative-score, moderator, [days]-day-wait-for-negative <br /><br /> - **no-recent-messages**: The current user has not received any messages from this user in the last 30 days. <br /> - **negative-score**: The current user has a negative feedback and will not be able to leave feedback until their score is >= 0. <br /> - **moderator**: The user is a moderator and leaving feedback on moderators is not currently supported. <br /> - **[days]-day-wait-for-negative**: Positive feedback is not restricted but the current user must wait\n  some number of days before they will be able to leave negative feedback on this user.  This string can \n  change depending on the number of days.  For example, when the current user must wait one day, the\n  string will be '1-day-wait-for-negative'.  A wait is necessary because a lot of negative feedback results\n  from communication issues that are resolved with more time.\n",
        }),
      ),
      score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The feedback score of this user.  Higher scores are better.   Scores are calculated by substracting the total number of negative feedback from the total number of positive feedback that a user has received.  May be null if a user has not received enough feedback to calculate a score.\n',
        }),
      ),
    }),
  ),
  firstname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the user (may be null).' }),
  ),
  lastname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the user (may be null).' }),
  ),
  member_since: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time when the user first became publicly active on a group (the date may be older than when the user signed up).',
    }),
  ),
  profile_image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URL to a profile image for the user.  Profile images sizes vary based on the source (Google, Facebook, Gravatar, etc) and some can be as small as 64px by 64px.  Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
    }),
  ),
  reply_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An estimate of how many seconds it takes this user to reply to messages. May be null when there is not enough data to calculate an estimate.\n',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A username that can be displayed for the user (the username is NOT guaranteed to be unique). Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ConversationSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this conversation is archived.' }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this conversation is blocked.' }),
  ),
  conversation_id: Schema.optionalKey(Schema.String),
  last_message_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date and time of the last message in this conversation.' }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description: 'The latest messages in this conversation.',
    }),
  ),
  num_unread_messages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of how many unread messages this conversation has.',
    }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description: 'A conversation between the current user and another user.',
  jsonSchemaExamples: [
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
})

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const CurrentUserSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    digest_photos: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not photos are included in the digest emails sent to the user.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
        bouncing: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Whether or not this email address has been bouncing emails that are sent to it.  When bouncing is true, no emails will be sent to the user.  If the user thinks that their email account shouldn't be bouncing emails, use the email not bouncing endpoint to reset bouncing to false.\n",
          }),
        ),
        spam_stop: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Whether or not emails have been stopped because of a spam complaint from the users' email account. When spam_stop is first set to true, it indicates that all emails have been automatically disabled for the users' account (eg. digest and alerts).  The user will need to re-enable digests and re-add any alerts that they had previously set up.\n",
          }),
        ),
      }).annotate({ description: "Data related to the users' email address." }),
    ),
    email_message_delay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
      }),
    ),
    email_post_reminders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not post reminder emails are enabled for this user (to remind them to update or repost their posts).',
      }),
    ),
    email_posts_frequency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> Will be null if new post email notifications are turned off.\n',
      }),
    ),
    email_search_alerts: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not search alert emails are enabled for this user.',
      }),
    ),
    has_password: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether or not the user has a password (accounts created using 3rd party providers like Facebook don't have passwords set). <br /><br /> When has_password is false, the only way to set a password on the users' account is to send the user a password reset email.\n",
      }),
    ),
    last_listings_view: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time when the user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page.\n',
      }),
    ),
    location: Schema.optionalKey(
      Schema.Struct({
        latitude: Schema.optionalKey(Schema.Number),
        longitude: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A text description of the location specified by latitude and longitude.',
          }),
        ),
        radius: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(257500),
          ).annotate({
            description:
              'Defines the radius (in meters) of a circle around the point specified by latitude and longitude.',
          }),
        ),
      }).annotate({
        description:
          "The users' location.  The location is used to determine which posts are shown to the user (may be null).",
      }),
    ),
    profile_image_source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The source of the users' profile image. One of: gravatar, facebook, google, freegle, custom\n",
      }),
    ),
    public_name: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the user has chosen to make their first and last name public.',
      }),
    ),
    public_post_sources: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "A list of the public post sources the user is interested in seeing posts from (currently only 'trashnothing' is supported). If the array is empty, no sources are enabled and the user will only see posts from the groups they are a member of. <br /><br /> NOTE: Additional sources may be added in the future so clients should take care to support arbitrary sources being returned.\n",
      }),
    ),
    show_all_group_posts: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If true, all group posts from the users' groups are shown to them on the main posts page and in the digests. <br /><br /> If false, only group posts in the area defined by the users' location are shown.\n",
      }),
    ),
    signup: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The UTC date and time when the user signed up.' }),
    ),
    special_notices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email.\n',
      }),
    ),
    uses_fair_offer_policy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not the user used the Fair Offer Policy (see https://trashnothing.com/fair_offer_policy ) the last time they posted.',
      }),
    ),
    verified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not the user has verified their account. The user account will be limited (eg. they will not be able to reply to posts) until their account is verified.\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  jsonSchemaExamples: [
    {
      about_me: 'I used to be an accountant but then I decided to become a pirate.',
      country: 'US',
      digest_photos: false,
      email: { address: 'johndoe@example.com', bouncing: false, spam_stop: false, verified: true },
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
})

export type CurrentUser = Schema.Schema.Type<typeof CurrentUserSchema>

export const FeedbackSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comment written by the reviewer about the user (may be null).',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the feedback was submitted.' }),
  ),
  feedback_id: Schema.optionalKey(Schema.String),
  positive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set to true for positive feedback and false for negative feedback.',
    }),
  ),
  reviewer_user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user ID of the user that submitted the feedback.' }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user ID of the user that the feedback is about.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      content: 'Fred gave me a great antique table for my new apartment!',
      date: '2020-03-01T12:01:22',
      positive: true,
      reviewer_user_id: 9191,
      user_id: 2946512,
    },
  ],
})

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const GeolocateBoundsSchema = Schema.Struct({
  default: Schema.optionalKey(BoundingBoxSchema),
  limit: Schema.optionalKey(BoundingBoxSchema),
}).annotate({
  description:
    "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
})

export type GeolocateBounds = Schema.Schema.Type<typeof GeolocateBoundsSchema>

export const GroupSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.Struct({
      abbreviation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A 2 letter country code for the country (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ).\n',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the country.' })),
    }).annotate({
      description:
        'Provides information about the country that is associated with a group.  May be null.',
      jsonSchemaExamples: [{ abbreviation: 'US', name: 'United States' }],
    }),
  ),
  group_id: Schema.optionalKey(Schema.String),
  has_questions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, anyone requesting membership to this group will be required to answer a new membership questionnaire.',
    }),
  ),
  homepage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to the group homepage.' }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the group that is used in URLs.',
    }),
  ),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of members who belong to the group.',
    }),
  ),
  membership: Schema.optionalKey(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC date and time when the membership was last updated.\n',
        }),
      ),
      questionnaire: Schema.optionalKey(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A message from the group moderators to be displayed above the questions (may be null).',
            }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of questions.' }),
          ),
        }).annotate({
          description:
            'Membership questionnaire data.  Will be null unless the membership status is pending-questions.',
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({ description: 'One of: subscribed, pending, pending-questions\n' }),
      ),
    }).annotate({
      description:
        "Provides information about the current users' active or pending membership to this group (if any).  Will be null if there is no active or pending membership to this group.\n",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the group (not guaranteed to be unique).' }),
  ),
  open_archives: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the group posts are viewable by anyone.  When false, the group posts can only be viewed by members of the group.',
    }),
  ),
  open_membership: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the group allows anyone to join.  When false, the group moderators review and approve applicants.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Struct({
      abbreviation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A 2 letter abbreviation for the region (is not guaranteed to be globally unique but is unique among all the regions in the country).',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the region.' })),
    }).annotate({
      description:
        'Provides information about an area within a country that a group is associated with (eg. a state in the US or a province in Canada).  May be null.',
      jsonSchemaExamples: [{ abbreviation: 'CA', name: 'California' }],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timezone that the group is in (eg. America/New_York).',
    }),
  ),
}).annotate({
  description:
    'Groups are run by volunteer moderators and provide a way to group activity in a specific location. Because each group is usually run by different people, there can be variations in rules from group to group (eg. who is allowed to join, what is allowed to be posted, how often reposts are allowed).\n',
  jsonSchemaExamples: [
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
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupNoticeSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date and time when this notice was received.' }),
  ),
  group_id: Schema.optionalKey(Schema.String),
  notice_id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Group notices are created by group moderators in order to provide useful information to the group members (eg. group rules and guidelines).',
  jsonSchemaExamples: [
    {
      content:
        'Everything must be free, legal and appropriate for all ages.  Repeat offenders will be banned.',
      date: '2018-02-17T13:22:40',
      group_id: 1781,
      notice_id: 81178,
      title: 'Group Rules & Guidelines',
    },
  ],
})

export type GroupNotice = Schema.Schema.Type<typeof GroupNoticeSchema>

export const PhotoResultSchema = Schema.Struct({
  photo_id: Schema.optionalKey(Schema.String),
  thumbnail: Schema.optionalKey(
    Schema.Struct({
      height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      url: Schema.optionalKey(Schema.String),
      width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({ description: 'Photo thumbnail data.' }),
  ),
}).annotate({
  description: 'The result of uploading or editing a photo.',
  jsonSchemaExamples: [
    {
      photo_id: '987-423',
      thumbnail: {
        height: 120,
        url: 'https://trashnothing.com/img/2018-02-02/307731-20180119_155358.90x120.jpg',
        width: 90,
      },
    },
  ],
})

export type PhotoResult = Schema.Schema.Type<typeof PhotoResultSchema>

export const PostSearchResultSchema = (() => {
  const M0 = PostSchema
  const M1 = Schema.Struct({
    search_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A snippet of the post content as HTML with the parts of the content that matched the search query (if any) wrapped in an HTML span tags with the class \'highlight\' (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the post content matched the search query. <br /><br /> NOTE: This is not the full content of the post  It is just a snippet of around 200 characters that can be used to display the parts of the post content relevant to the search query.\n',
      }),
    ),
    search_title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The post subject as HTML with the parts of the subject that matched the search query (if any) wrapped in HTML span tags with the class \'highlight\'. (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the subject matched the search query.\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  jsonSchemaExamples: [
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
})

export type PostSearchResult = Schema.Schema.Type<typeof PostSearchResultSchema>

export const StorySchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date and time when the post was published.' }),
  ),
  like_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of people who have liked this story.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(PhotoSchema).annotate({
      description:
        'Details about the photos associated with this story (may be null if there are no photos).',
    }),
  ),
  share_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that can be used to share the story (may be null if the story is not public).',
    }),
  ),
  story_id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
  user_liked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the current user has liked this story or not.',
    }),
  ),
}).annotate({
  description: 'A user story',
  jsonSchemaExamples: [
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
})

export type Story = Schema.Schema.Type<typeof StorySchema>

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
      schema: Schema.Struct({
        message_id: Schema.String.annotate({
          description:
            'The message_id of the most recent message from the conversations that the client has downloaded.',
        }),
      }),
    },
  },
  required: true,
}

export const getConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('inbox'))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      num_messages: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      include_num_unread: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversations: Schema.optionalKey(Schema.Array(ConversationSchema)),
      num_unread: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
        }),
      ),
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const putConversationsArchiveAllHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.String.annotate({
        description:
          'The message_id of the most recent message from the conversations that the client has downloaded.',
      }),
    }),
  ),
})

export const putConversationsMarkAllReadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.String.annotate({
        description:
          'The message_id of the most recent message from the conversations that the client has downloaded.',
      }),
    }),
  ),
})

export const getConversationsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversations: Schema.optionalKey(Schema.Array(ConversationSchema)),
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const putConversationsConversationIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
})

export const putConversationsConversationIdBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
})

export const putConversationsConversationIdMarkReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.String.annotate({
        description:
          'The ID of the newest message in the conversation that the current user has read.',
      }),
    }),
  ),
})

export const getConversationsConversationIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      include_conversation: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation: Schema.optionalKey(ConversationSchema),
      messages: Schema.optionalKey(Schema.Array(MessageSchema)),
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.String.annotate({ description: 'The content of the reply.' }),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        }),
      photo_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of the IDs of the photos that should be attached to this message.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postConversationsConversationIdReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.String.annotate({
        description: 'A user provided reason why the conversation is being reported.',
      }),
    }),
  ),
})

export const putConversationsConversationIdUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
})

export const putConversationsConversationIdUnblockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
})

export const postFeedbackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The message.' }),
      meta: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
        }),
      ),
      subject: Schema.String.annotate({ description: 'The subject.' }),
    }),
  ),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      distance: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      country: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      postal_code: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last group being returned (an integer between start_index and num_groups).',
        }),
      ),
      groups: Schema.optionalKey(Schema.Array(GroupSchema)),
      num_groups: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of groups available.',
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the groups being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of groups being returned per page.',
        }),
      ),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first group being returned (an integer between 1 and num_groups).',
        }),
      ),
    }),
  ),
})

export const getGroupsMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ group_ids: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const postGroupsSubscribeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_ids: Schema.String.annotate({
        description: 'A comma separated list of the IDs of the groups to join.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      groups: Schema.optionalKey(
        Schema.Array(GroupSchema).annotate({
          description:
            "Updated data about the groups and the current users' membership to each group.",
        }),
      ),
      over_group_limit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
        }),
      ),
    }),
  ),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const postGroupsGroupIdAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const postGroupsGroupIdContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The body of the message.' }),
      subject: Schema.String.annotate({ description: 'The subject of the message.' }),
    }),
  ),
})

export const postGroupsGroupIdUnsubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const postPhotosHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        }),
      photo: Schema.instanceOf(File).annotate({ description: 'Photo to upload.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhotoResultSchema),
})

export const getPhotosMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      photo_ids: Schema.String,
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PhotoResultSchema)),
})

export const deletePhotosPhotoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ photo_id: Schema.String })),
})

export const postPhotosPhotoIdRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ photo_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      degrees: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhotoResultSchema),
})

export const getPostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      last_listings_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const postPostsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'A longer description of the item(s).' }),
      ),
      expires_in: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "When the post should expire.  Defaults to 90 days. Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before it's approved and so it will never be published.\n",
        }),
      ),
      fair_offer: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        }),
      group_ids: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A comma separated list of group IDs to submit the post to (if any).',
        }),
      ),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
          }),
      ),
      location: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ).annotate({ description: 'A short location description.' }),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
          }),
      ),
      photo_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of the IDs of the photos that should be attached to this post.',
        }),
      ),
      preferences: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the post submission process and user input.  Some warnings returned after submitting  a post have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
        }),
      ),
      repost: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If the post is a repost of an existing post, this should be set to the post_id of the post that is being reposted.\n',
        }),
      ),
      reselling: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
        }),
      ),
      session: Schema.String.annotate({
        description:
          "A JSON string representing a temporary object that is used to store data about the submission process for a single post.  The first time a post is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that post is successfully submitted and then it  can be discarded so that the next post will start over with a new empty session object.  Every time a post is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      }),
      title: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({ description: 'A short description of the item(s).' }),
      type: Schema.String.annotate({ description: 'The type of post.  One of: offer, wanted\n' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      identifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Contains text describing the reason a post  was not successful.  Is null on success.\n',
        }),
      ),
      preference_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        }),
      ),
      result: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        }),
      ),
      session: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        }),
      ),
    }),
  ),
})

export const getPostsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.String,
      date_min: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_max: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ posts: Schema.optionalKey(Schema.Array(PostSchema)) }),
  ),
})

export const getPostsAllChangesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_min: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_max: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      changes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The UTC date and time when the post was changed.' }),
            ),
            post_id: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getPostsMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ post_ids: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      forbidden: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The IDs of posts that are forbidden for the current user.',
        }),
      ),
      not_found: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of posts that weren't found (may have been deleted or never existed).",
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSchema)),
    }),
  ),
})

export const getPostsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const getPostsPostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const putPostsPostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'A longer description of the item(s).' }),
      ),
      expires_in: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "When the post should expire.   Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before the update is approved and so it will never be published.\n<br><br> NOTE: The max expiration for a post is 90 days after the post is published.  So updates to posts that try to set an longer expiration will be silently changed to just apply the max expiration.\n",
        }),
      ),
      fair_offer: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        }),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
          }),
      ),
      location: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ).annotate({ description: 'A short location description.' }),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
          }),
      ),
      photo_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of the IDs of the photos that should be attached to this post.',
        }),
      ),
      preferences: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the update submission process and user input.  Some warnings returned after submitting  an update have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
        }),
      ),
      reselling: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
        }),
      ),
      session: Schema.String.annotate({
        description:
          "A JSON string representing a temporary object that is used to store data about the update process for a single post.  The first time a post update is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that update is successfully submitted and then it  can be discarded so that the next update will start over with a new empty session object.  Every time an update is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      }),
      title: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({ description: 'A short description of the item(s).' }),
      type: Schema.String.annotate({ description: 'The type of post.  One of: offer, wanted\n' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      identifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Contains text describing the reason a post update was not successful.  Is null on success.\n',
        }),
      ),
      preference_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        }),
      ),
      result: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        }),
      ),
      session: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        }),
      ),
    }),
  ),
})

export const deletePostsPostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
})

export const putPostsPostIdBookmarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
})

export const deletePostsPostIdBookmarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
})

export const getPostsPostIdDisplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      author: Schema.optionalKey(UserSchema),
      author_offer_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of offer posts made by the post author in the last 90 days.',
        }),
      ),
      author_posts: Schema.optionalKey(
        Schema.Array(PostSchema).annotate({
          description:
            'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
        }),
      ),
      author_wanted_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of wanted posts made by the post author in the last 90 days.',
        }),
      ),
      bookmarked: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
        }),
      ),
      feedback: Schema.optionalKey(
        Schema.Array(FeedbackSchema).annotate({
          description: 'Feedback the current user has left on the post author.',
        }),
      ),
      groups: Schema.optionalKey(
        Schema.Array(GroupSchema).annotate({ description: 'The groups the post is published on.' }),
      ),
      post: Schema.optionalKey(PostSchema),
      replied: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
        }),
      ),
      user_can_reply: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
        }),
      ),
      viewed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
        }),
      ),
    }),
  ),
})

export const putPostsPostIdPromiseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const postPostsPostIdReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'The message to send to the post author.' }),
      photo_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of the IDs of the photos that should be attached to this reply.',
        }),
      ),
    }),
  ),
})

export const postPostsPostIdReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An explanation from the current user for why they are reporting this post.   This is useful for users to provide evidence or explain why there is a problem with the post. <br /><br /> NOTE: If reason is set to 'other', details are required.\n",
        }),
      ),
      reason: Schema.String.annotate({
        description:
          "The reason that this post is being reported.  Must be one of: 'spam', 'not free (for sale/trade/borrow)', 'illegal item', 'not family-friendly', 'other', 'mislabeled: is a Want', 'mislabeled: is an Offer'. <br /><br /> NOTE: If reason is set to 'other', the details parameter is required to be set.\n",
      }),
    }),
  ),
})

export const putPostsPostIdSatisfyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const postPostsPostIdShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
})

export const putPostsPostIdUnpromiseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const putPostsPostIdWithdrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const getStoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ stories: Schema.optionalKey(Schema.Array(StorySchema)) }),
  ),
})

export const postStoriesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.String.annotate({ description: 'The content of the story.' }),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        }),
      photo_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of the IDs of the photos that should be attached to this story.',
        }),
      ),
      sharing: Schema.String.annotate({
        description:
          'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
      }),
      title: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'The title of the story.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const getStoriesStoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const putStoriesStoryIdLikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const putStoriesStoryIdUnlikeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const postStoriesStoryIdViewedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_id: Schema.String })),
})

export const getUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrentUserSchema),
})

export const putUsersMeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      about_me: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ).annotate({
          description:
            'A short bio a user has written about themselves to help other members get to know them better.',
        }),
      ),
      digest_photos: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'Whether or not to include photos in the digest emails. Set to 1 to enable photos and 0 to disable photos.\n',
          }),
      ),
      email_message_delay: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
        }),
      ),
      email_newsletters: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If set to 1, the user will receive occasional email newsletters from trash nothing.  To disable, set to 0.',
        }),
      ),
      email_post_reminders: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'If set to 1, the user will receive emails to remind them to handle their old posts.  To disable, set to 0.',
          }),
      ),
      email_posts_frequency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> To turn off new post email notifications, set this to an empty string.\n',
        }),
      ),
      email_search_alerts: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'If set to 1, the user will receive emails when new posts that match one of their search alerts.  To disable, set to 0.',
          }),
      ),
      firstname: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'The first name of the user.' }),
      ),
      last_listings_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC date and time when the user last viewed the newest posts on the All Posts page.',
        }),
      ),
      lastname: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'The last name of the user.' }),
      ),
      notify_about_reposts: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'If set to 1, the user will be notified about reposts. This affects digests and search alerts. If set to 0, the user will not be notified about reposts. <br /><br /> This does not affect the posts that are returned by the /posts endpoint which has an include_reposts option for this purpose. <br /><br /> See the repost_count field of post objects for details about how reposts are identified.\n',
          }),
      ),
      old_password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The users current password.  This is required when the user is changing their password.',
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A new password for the users' account.  When setting a new password, the old_password parameter must be passed and set to the users' current password. <br /><br /> NOTE: The password and old_password properties can NOT be used when the user property has_password is false.  Instead, use the password reset endpoint to have a new password emailed to the user.\n",
        }),
      ),
      profile_image_source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The source of the users' profile image. The values this can be set to change dynamically based on the users' account. To get the values that can be used, use the source properties returned by the profile images endpoint.\n",
        }),
      ),
      public_name: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              "Whether or not the users' first and last name will be visible to other users. Set to 1 to enable and 0 to disable.\n",
          }),
      ),
      public_post_sources: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A comma separated list of the sources to show public posts from. Currently only 'trashnothing' is supported.\nIf not passed, all sources will be enabled.\nIf set to an empty string, no sources will be enabled which effectively disables public posts for the user so that the user will only see posts from the groups they are a member of.  Setting to an empty string is only allowed if the user is a member of one or more groups.\n",
        }),
      ),
      show_all_group_posts: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              "Set to 1 to show all group posts on the main posts page and in the digests.  Set to 0 to only show group posts in the area defined by the users' location.  Can only be set to 0 if the users' location is already set.\n",
          }),
      ),
      special_notices: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email. Set to 1 to enable and 0 to disable.\n',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurrentUserSchema),
})

export const getUsersMeAlertsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AlertSchema)),
})

export const putUsersMeAlertsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.annotate({
        description:
          'When a post matches this search query, an email alert will be sent.  Must have a length >= 2 and < 255 characters.',
      }),
      types: Schema.String.annotate({
        description:
          'A comma separated list of the post types that the alert should match against. The available post types are: offer, wanted\n',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertSchema),
})

export const deleteUsersMeAlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alert_id: Schema.String })),
})

export const postUsersMeEmailHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ address: Schema.String.annotate({ description: 'The new email address.' }) }),
  ),
})

export const putUsersMeEmailNotBouncingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrentUserSchema),
})

export const getUsersMeGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ membership: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const putUsersMeLocationHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      name: Schema.String.annotate({
        description:
          'A name that describes the location specified by the given latitude and longitude (must be <= 128 characters).',
      }),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500))
        .annotate({
          description:
            'A radius in meters that defines a circle around the point specified by latitude and longitude. Only posts within the area specified by this circle will be shown.\nIf set to 0, effectively disables public posts for the user.\n',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurrentUserSchema),
})

export const getUsersMeNoticesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ group_ids: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupNoticeSchema)),
})

export const getUsersMePostLocationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        latitude: Schema.optionalKey(Schema.Number),
        longitude: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The location name used when submitting new posts.',
          }),
        ),
      }),
    ),
  ),
})

export const putUsersMePostLocationsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      name: Schema.String.annotate({
        description:
          'A name that describes the location specified by the given latitude and longitude (must be >= 2 characters and <= 30 characters).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        latitude: Schema.optionalKey(Schema.Number),
        longitude: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The location name used when submitting new posts.',
          }),
        ),
      }),
    ),
  ),
})

export const getUsersMePostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      last_listings_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const getUsersMePostsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const postUsersMeProfileImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      crop: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If the photo needs to be cropped, a JSON encoded object with the crop arguments can be passed. The supported crop arguments are below.  All arguments except rotate are required. <br /><br /> - **original_width**: Original width of the photo before being cropped or rotated (in pixels).<br /> - **original_height**: Original height of the photo before being cropped or rotated (in pixels).<br /> - **x**: The x-coordinate of the top left corner of the cropped area.<br /> - **y**: The y-coordinate of the top left corner of the cropped area.<br /> - **size**: The size of the square cropped area.<br /> - **rotate**: (optional) The number of degrees to rotate the image before cropping.\n  Currently only 90, 180 and 270 are supported which correspond to rotate left, rotate upside down and rotate right.\n<br />\n',
        }),
      ),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        }),
      photo: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Photo to upload.' }),
      ),
      photo_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Photo to use (if already uploaded).' }),
      ),
      set_default: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            "Whether or not to set the photo as the users' default profile image.  Set to 1 to enable and 0 to disable.\n",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      photo: Schema.optionalKey(PhotoResultSchema),
      user: Schema.optionalKey(CurrentUserSchema),
    }),
  ),
})

export const getUsersMeProfileImagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        image: Schema.optionalKey(Schema.String.annotate({ description: 'An image URL.' })),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
          }),
        ),
      }),
    ),
  ),
})

export const postUsersMeResendVerificationHandler = defineHandler({})

export const postUsersMeResetPasswordHandler = defineHandler({})

export const postUsersReportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the group to report the user to.  This may be disregarded in cases where user_email is set and can be used to automatically identify which group the user should be reported to (because some email addresses are specific to certain groups).\n',
        }),
      ),
      message: Schema.String.annotate({ description: 'The body of the message.' }),
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'The subject of the message.' }),
      ),
      user_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The email of the user to report.  Often users only know to identify other users by their email addresses so allowing users to enter an email address can be easier in certain cases.\n',
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the user to report.  One of user_id or user_email must be passed but only user_id will be used if both are passed.',
        }),
      ),
    }),
  ),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdDisplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      feedback: Schema.optionalKey(
        Schema.Array(FeedbackSchema).annotate({
          description: 'Feedback the current user has left on the user.',
        }),
      ),
      offer_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of offer posts made by the user in the last 90 days.',
        }),
      ),
      posts: Schema.optionalKey(
        Schema.Array(PostSchema).annotate({
          description:
            'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
        }),
      ),
      user: Schema.optionalKey(UserSchema),
      wanted_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of wanted posts made by the user in the last 90 days.',
        }),
      ),
    }),
  ),
})

export const postUsersUserIdFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For positive feedback, category should not be set. <br /><br /> For negative feedback, category should be set to one of: NO_SHOW, UNRESPONSIVE, LATE_OR_TOO_EARLY, ITEM_NOT_AS_DESCRIBED, BROKEN_PROMISE, RUDE, RESELLER, SELLING, UNWANTED_MESSAGES, COMMUNICATION, OTHER <br /><br /> Below are descriptions for each of these categories: <br /><br /> **NO_SHOW** - The user did not show up when they said they would.<br /> **UNRESPONSIVE** - The user failed to respond when a response was expected.<br /> **LATE_OR_TOO_EARLY** - The user showed up later than they said they would (or too early).<br /> **ITEM_NOT_AS_DESCRIBED** - The user gave away an item that had a misleading on incomplete description.<br /> **BROKEN_PROMISE** - The user broke a promise.<br /> **RUDE** - The user was rude or impolite.<br /> **RESELLER** - The user is obtaining free items to sell on other sites without disclosing their intent to resell.<br /> **SELLING** - The user is selling items on trash nothing.<br /> **UNWANTED_MESSAGES** - The user is sending off-topic or unrelated messages.<br />           **COMMUNICATION** - The users' communication is unclear, confusing or bad.<br /> **OTHER** - This category is for anything that does not fit in any of the above categories.\n",
        }),
      ),
      content: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({
          description:
            'A comment written by the current user about the user they are leaving feedback on. This is optional for positive feedback but is required for negative feedback.\n',
        }),
      ),
      positive: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({
          description:
            'If set to 1, the feedback is positive.  If set to 0, the feedback is negative.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      feedback: Schema.optionalKey(FeedbackSchema),
      user: Schema.optionalKey(UserSchema),
    }),
  ),
})

export const deleteUsersUserIdFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.optionalKey(UserSchema) })),
})

export const getUsersUserIdPostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      last_listings_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const getUsersUserIdPostsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      types: Schema.String,
      sources: Schema.String,
      group_ids: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('The group IDs of every group the current user is a member of.'),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      device_pixel_ratio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
      ),
      date_min: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        }),
      ),
      group_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        }),
      ),
      num_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages available.',
        }),
      ),
      num_posts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of posts available.',
        }),
      ),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The page number of the posts being returned.',
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of posts being returned per page.',
        }),
      ),
      posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
      start_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        }),
      ),
    }),
  ),
})

export const getUsersUserIdProfileImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ default: Schema.optionalKey(Schema.String) })),
})
