import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
})
  .annotate({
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
  .annotate({ identifier: 'Alert' })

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
})
  .annotate({
    description: 'A geographic bounding box defined by its southwest and northeast points.',
    jsonSchemaExamples: [
      {
        northeast: { latitude: 52.8293255665, longitude: -0.600956182 },
        southwest: { latitude: 51.0025285305, longitude: -3.5323240284 },
      },
    ],
  })
  .annotate({ identifier: 'BoundingBox' })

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
})
  .annotate({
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
        thumbnail:
          'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.90x120.jpg',
        url: 'https://trashnothing.com/img/2018-02-05/cfsbfm-39051735845_379baab73f.375x500.jpg',
      },
    ],
  })
  .annotate({ identifier: 'Photo' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Post' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Message' })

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
})
  .annotate({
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
  .annotate({ identifier: 'User' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Conversation' })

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
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'CurrentUser' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Feedback' })

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const GeolocateBoundsSchema = Schema.Struct({
  default: Schema.optionalKey(BoundingBoxSchema),
  limit: Schema.optionalKey(BoundingBoxSchema),
})
  .annotate({
    description:
      "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
  })
  .annotate({ identifier: 'GeolocateBounds' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Group' })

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
})
  .annotate({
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
  .annotate({ identifier: 'GroupNotice' })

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
})
  .annotate({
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
  .annotate({ identifier: 'PhotoResult' })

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
})()
  .annotate({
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
  .annotate({ identifier: 'PostSearchResult' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Story' })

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
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            message_id: Schema.String.annotate({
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
