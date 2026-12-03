import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlertSchema = z
  .object({
    alert_id: z.string().exactOptional(),
    last_sent: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the alert was last triggered and sent out (may be null).',
      })
      .exactOptional(),
    search: z
      .string()
      .meta({ description: 'The search phrase that the alert triggers on.' })
      .exactOptional(),
    send_count: z
      .int()
      .meta({ description: 'The number of time the alert has triggered and been send out.' })
      .exactOptional(),
    types: z
      .array(z.string())
      .meta({
        description:
          'A list of the post types that the alert is set to match against.  The available post types are: offer, wanted <br /><br /> NOTE: Additional post types may be added in the future (eg. events) so clients should take care to support arbitrary types being returned.\n',
      })
      .exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .meta({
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
  })

export type Alert = z.infer<typeof AlertSchema>

export const BoundingBoxSchema = z
  .object({
    northeast: z
      .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
      .meta({ description: 'The point defining the northeast corner of the bounding box.' })
      .exactOptional(),
    southwest: z
      .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
      .meta({ description: 'The point defining the southwest corner of the bounding box.' })
      .exactOptional(),
  })
  .meta({
    description: 'A geographic bounding box defined by its southwest and northeast points.',
    examples: [
      {
        northeast: { latitude: 52.8293255665, longitude: -0.600956182 },
        southwest: { latitude: 51.0025285305, longitude: -3.5323240284 },
      },
    ],
  })

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const PhotoSchema = z
  .object({
    blurhash: z
      .string()
      .meta({
        description:
          'A blurhash of the photo that can be used as a placeholder while the photo is loading (see: https://github.com/woltapp/blurhash). May be null if no blurhash is available and the length of the blurhash can vary based on the photo.\n',
      })
      .exactOptional(),
    images: z
      .array(
        z.object({
          height: z.int().exactOptional(),
          url: z.string().exactOptional(),
          width: z.int().exactOptional(),
        }),
      )
      .meta({
        description:
          'All the versions of this photo ordered from smallest to largest.  This list is guaranteed to include the photos specified by the above thumbnail and url properties.',
      })
      .exactOptional(),
    photo_id: z.string().exactOptional(),
    thumbnail: z
      .string()
      .meta({
        description:
          'A URL to a thumbnail of this photo.  The size of the thumbnail depends on the device_pixel_ratio parameter and it is not guaranteed to be square.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'A URL to a large version of this photo (but not necessarily the largest size available).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Photo = z.infer<typeof PhotoSchema>

export const PostSchema = z
  .object({
    content: z.string().exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time when the post was published.' })
      .exactOptional(),
    expiration: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the post will expire.   Currently only offer and wanted posts expire.  For all other posts, expiration is always null.\n',
      })
      .exactOptional(),
    footer: z
      .string()
      .meta({
        description:
          'Some groups add footers to posts that are separate and sometimes unrelated to the post itself - such as reminders about group rules or features (may be null).',
      })
      .exactOptional(),
    group_id: z
      .string()
      .meta({ description: 'The group ID of the post.  For public posts, this is always null.\n' })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ description: "May be null if a post hasn't been mapped." })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: "May be null if a post hasn't been mapped." })
      .exactOptional(),
    outcome: z
      .string()
      .meta({
        description:
          'For offer and wanted posts, this indicates the outcome of the post which is null if no outcome has been set yet.   <br /><br /> Offer post outcomes will be one of: satisfied, withdrawn, promised, expired <br /><br /> Wanted post outcomes will be one of: satisfied, withdrawn, expired <br /><br /> For all other posts, outcome is always null.\n',
      })
      .exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({
        description:
          'Details about the photos associated with this post (may be null if there are no photos).',
      })
      .exactOptional(),
    post_id: z.string().exactOptional(),
    repost_count: z
      .int()
      .meta({
        description:
          'The count of how many times this post has been reposted in the last 90 days. A value of zero is used to indicate that the post is not a repost. The count is specific to the source of the post (eg. the specific group the post is on). If a post is crossposted to multiple groups, the repost_count of the post on each group may be different for each group depending on how many times the post has been posted on that group in the last 90 days.\n',
      })
      .exactOptional(),
    reselling: z
      .boolean()
      .meta({
        description:
          "For wanted posts, whether the item is being requested in order to resell it or not. Will be null for all posts that are not wanted posts and for wanted posts where the poster hasn't indicated whether or not they intend to resell the item they are requesting.\n",
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The source of the post.  One of: groups, trashnothing, open_archive_groups.  A value of groups or open_archive_groups indicates the post is from a group and the group_id field will contain the ID of the group. A value of trashnothing indicates the post is a public post not associated with any group.\n',
      })
      .exactOptional(),
    title: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of post.  One of: offer, taken, wanted, received, admin\n' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The link to use to view the post on the trash nothing site.' })
      .exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .meta({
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
  })

export type Post = z.infer<typeof PostSchema>

export const MessageSchema = z
  .object({
    content: z.string().meta({ description: 'The content of the message.' }).exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time when the message was sent.' })
      .exactOptional(),
    email_attachments: z
      .array(z.string())
      .meta({
        description:
          'Every message a user receives is made available via the API and is sent to the user by email.  Some messages may contain unsupported attachments that are not available by the API but are emailed to the user (eg. documents, videos, zip files). The email_attachments field provides the names of all the unsupported attachments that were emailed to the user (will be null if there are no unsupported attachments).\n',
      })
      .exactOptional(),
    from_user_id: z
      .string()
      .meta({ description: 'The ID of the user that sent the message (the sender).' })
      .exactOptional(),
    message_id: z.string().exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({
        description:
          'Details about the photos associated with this message (may be null if there are no photos).',
      })
      .exactOptional(),
    post: PostSchema.exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Because many messages are received by email, all messages have a subject. The subject is often useful to allow the recipient to determine which post a message may be referring to.  In rare cases, some senders send emails with a subject and but no email body which causes the message content to be an empty string.\n',
      })
      .exactOptional(),
    to_user_id: z
      .string()
      .meta({ description: 'The ID of the user that received the message (the recipient).' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Message = z.infer<typeof MessageSchema>

export const UserSchema = z
  .object({
    about_me: z
      .string()
      .meta({
        description:
          'A short bio a user has written about themselves to help other members get to know them better. May be null if the user has not written anything about themselves.\n',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'A 2 letter country code for the country that has been automatically detected for the user (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ). May be null if no country has been set.\n',
      })
      .exactOptional(),
    feedback: z
      .object({
        percent_positive: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percent of feedback that this user has received in the last year that was positive. May be null if a user has not received enough feedback to calculate a percentage.\n',
          })
          .exactOptional(),
        restriction: z
          .string()
          .meta({
            description:
              "If the current user can leave positive or negative feedback on this user then restriction is null. <br /><br /> Otherwise, restriction is set to a string that explains why feedback is currently restricted and what type of feedback is restricted. The string will be one of the following:  no-recent-messages, negative-score, moderator, [days]-day-wait-for-negative <br /><br /> - **no-recent-messages**: The current user has not received any messages from this user in the last 30 days. <br /> - **negative-score**: The current user has a negative feedback and will not be able to leave feedback until their score is >= 0. <br /> - **moderator**: The user is a moderator and leaving feedback on moderators is not currently supported. <br /> - **[days]-day-wait-for-negative**: Positive feedback is not restricted but the current user must wait\n  some number of days before they will be able to leave negative feedback on this user.  This string can \n  change depending on the number of days.  For example, when the current user must wait one day, the\n  string will be '1-day-wait-for-negative'.  A wait is necessary because a lot of negative feedback results\n  from communication issues that are resolved with more time.\n",
          })
          .exactOptional(),
        score: z
          .int()
          .meta({
            description:
              'The feedback score of this user.  Higher scores are better.   Scores are calculated by substracting the total number of negative feedback from the total number of positive feedback that a user has received.  May be null if a user has not received enough feedback to calculate a score.\n',
          })
          .exactOptional(),
      })
      .exactOptional(),
    firstname: z
      .string()
      .meta({ description: 'The first name of the user (may be null).' })
      .exactOptional(),
    lastname: z
      .string()
      .meta({ description: 'The last name of the user (may be null).' })
      .exactOptional(),
    member_since: z
      .string()
      .meta({
        description:
          'The date and time when the user first became publicly active on a group (the date may be older than when the user signed up).',
      })
      .exactOptional(),
    profile_image: z
      .string()
      .meta({
        description:
          "A URL to a profile image for the user.  Profile images sizes vary based on the source (Google, Facebook, Gravatar, etc) and some can be as small as 64px by 64px.  Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
      })
      .exactOptional(),
    reply_time: z
      .int()
      .meta({
        description:
          'An estimate of how many seconds it takes this user to reply to messages. May be null when there is not enough data to calculate an estimate.\n',
      })
      .exactOptional(),
    user_id: z.string().exactOptional(),
    username: z
      .string()
      .meta({
        description:
          "A username that can be displayed for the user (the username is NOT guaranteed to be unique). Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type User = z.infer<typeof UserSchema>

export const ConversationSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Whether or not this conversation is archived.' })
      .exactOptional(),
    blocked: z
      .boolean()
      .meta({ description: 'Whether or not this conversation is blocked.' })
      .exactOptional(),
    conversation_id: z.string().exactOptional(),
    last_message_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time of the last message in this conversation.' })
      .exactOptional(),
    messages: z
      .array(MessageSchema)
      .meta({ description: 'The latest messages in this conversation.' })
      .exactOptional(),
    num_unread_messages: z
      .int()
      .meta({ description: 'The count of how many unread messages this conversation has.' })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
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
  })

export type Conversation = z.infer<typeof ConversationSchema>

export const CurrentUserSchema = z
  .intersection(
    UserSchema,
    z.object({
      digest_photos: z
        .boolean()
        .meta({
          description: 'Whether or not photos are included in the digest emails sent to the user.',
        })
        .exactOptional(),
      email: z
        .object({
          address: z.string().meta({ description: 'The email address.' }).exactOptional(),
          bouncing: z
            .boolean()
            .meta({
              description:
                "Whether or not this email address has been bouncing emails that are sent to it.  When bouncing is true, no emails will be sent to the user.  If the user thinks that their email account shouldn't be bouncing emails, use the email not bouncing endpoint to reset bouncing to false.\n",
            })
            .exactOptional(),
          spam_stop: z
            .boolean()
            .meta({
              description:
                "Whether or not emails have been stopped because of a spam complaint from the users' email account. When spam_stop is first set to true, it indicates that all emails have been automatically disabled for the users' account (eg. digest and alerts).  The user will need to re-enable digests and re-add any alerts that they had previously set up.\n",
            })
            .exactOptional(),
        })
        .meta({ description: "Data related to the users' email address." })
        .exactOptional(),
      email_message_delay: z
        .string()
        .meta({
          description:
            "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
        })
        .exactOptional(),
      email_post_reminders: z
        .boolean()
        .meta({
          description:
            'Whether or not post reminder emails are enabled for this user (to remind them to update or repost their posts).',
        })
        .exactOptional(),
      email_posts_frequency: z
        .string()
        .meta({
          description:
            'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> Will be null if new post email notifications are turned off.\n',
        })
        .exactOptional(),
      email_search_alerts: z
        .boolean()
        .meta({ description: 'Whether or not search alert emails are enabled for this user.' })
        .exactOptional(),
      has_password: z
        .boolean()
        .meta({
          description:
            "Whether or not the user has a password (accounts created using 3rd party providers like Facebook don't have passwords set). <br /><br /> When has_password is false, the only way to set a password on the users' account is to send the user a password reset email.\n",
        })
        .exactOptional(),
      last_listings_view: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The UTC date and time when the user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page.\n',
        })
        .exactOptional(),
      location: z
        .object({
          latitude: z.number().exactOptional(),
          longitude: z.number().exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'A text description of the location specified by latitude and longitude.',
            })
            .exactOptional(),
          radius: z
            .number()
            .min(0)
            .max(257500)
            .meta({
              description:
                'Defines the radius (in meters) of a circle around the point specified by latitude and longitude.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "The users' location.  The location is used to determine which posts are shown to the user (may be null).",
        })
        .exactOptional(),
      profile_image_source: z
        .string()
        .meta({
          description:
            "The source of the users' profile image. One of: gravatar, facebook, google, freegle, custom\n",
        })
        .exactOptional(),
      public_name: z
        .boolean()
        .meta({
          description:
            'Whether or not the user has chosen to make their first and last name public.',
        })
        .exactOptional(),
      public_post_sources: z
        .array(z.string())
        .meta({
          description:
            "A list of the public post sources the user is interested in seeing posts from (currently only 'trashnothing' is supported). If the array is empty, no sources are enabled and the user will only see posts from the groups they are a member of. <br /><br /> NOTE: Additional sources may be added in the future so clients should take care to support arbitrary sources being returned.\n",
        })
        .exactOptional(),
      show_all_group_posts: z
        .boolean()
        .meta({
          description:
            "If true, all group posts from the users' groups are shown to them on the main posts page and in the digests. <br /><br /> If false, only group posts in the area defined by the users' location are shown.\n",
        })
        .exactOptional(),
      signup: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC date and time when the user signed up.' })
        .exactOptional(),
      special_notices: z
        .boolean()
        .meta({
          description:
            'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email.\n',
        })
        .exactOptional(),
      uses_fair_offer_policy: z
        .boolean()
        .meta({
          description:
            'Whether or not the user used the Fair Offer Policy (see https://trashnothing.com/fair_offer_policy ) the last time they posted.',
        })
        .exactOptional(),
      verified: z
        .boolean()
        .meta({
          description:
            'Whether or not the user has verified their account. The user account will be limited (eg. they will not be able to reply to posts) until their account is verified.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type CurrentUser = z.infer<typeof CurrentUserSchema>

export const FeedbackSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'A comment written by the reviewer about the user (may be null).' })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the feedback was submitted.' })
      .exactOptional(),
    feedback_id: z.string().exactOptional(),
    positive: z
      .boolean()
      .meta({ description: 'Set to true for positive feedback and false for negative feedback.' })
      .exactOptional(),
    reviewer_user_id: z
      .string()
      .meta({ description: 'The user ID of the user that submitted the feedback.' })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The user ID of the user that the feedback is about.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        content: 'Fred gave me a great antique table for my new apartment!',
        date: '2020-03-01T12:01:22',
        positive: true,
        reviewer_user_id: 9191,
        user_id: 2946512,
      },
    ],
  })

export type Feedback = z.infer<typeof FeedbackSchema>

export const GeolocateBoundsSchema = z
  .object({ default: BoundingBoxSchema.exactOptional(), limit: BoundingBoxSchema.exactOptional() })
  .meta({
    description:
      "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
  })

export type GeolocateBounds = z.infer<typeof GeolocateBoundsSchema>

export const GroupSchema = z
  .object({
    country: z
      .object({
        abbreviation: z
          .string()
          .meta({
            description:
              'A 2 letter country code for the country (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ).\n',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the country.' }).exactOptional(),
      })
      .meta({
        description:
          'Provides information about the country that is associated with a group.  May be null.',
        examples: [{ abbreviation: 'US', name: 'United States' }],
      })
      .exactOptional(),
    group_id: z.string().exactOptional(),
    has_questions: z
      .boolean()
      .meta({
        description:
          'When true, anyone requesting membership to this group will be required to answer a new membership questionnaire.',
      })
      .exactOptional(),
    homepage: z.string().meta({ description: 'A URL to the group homepage.' }).exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'A unique identifier for the group that is used in URLs.' })
      .exactOptional(),
    latitude: z.number().exactOptional(),
    longitude: z.number().exactOptional(),
    member_count: z
      .int()
      .meta({ description: 'The number of members who belong to the group.' })
      .exactOptional(),
    membership: z
      .object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC date and time when the membership was last updated.\n' })
          .exactOptional(),
        questionnaire: z
          .object({
            message: z
              .string()
              .meta({
                description:
                  'A message from the group moderators to be displayed above the questions (may be null).',
              })
              .exactOptional(),
            questions: z
              .array(z.string())
              .meta({ description: 'The list of questions.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Membership questionnaire data.  Will be null unless the membership status is pending-questions.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'One of: subscribed, pending, pending-questions\n' })
          .exactOptional(),
      })
      .meta({
        description:
          "Provides information about the current users' active or pending membership to this group (if any).  Will be null if there is no active or pending membership to this group.\n",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the group (not guaranteed to be unique).' })
      .exactOptional(),
    open_archives: z
      .boolean()
      .meta({
        description:
          'When true, the group posts are viewable by anyone.  When false, the group posts can only be viewed by members of the group.',
      })
      .exactOptional(),
    open_membership: z
      .boolean()
      .meta({
        description:
          'When true, the group allows anyone to join.  When false, the group moderators review and approve applicants.',
      })
      .exactOptional(),
    region: z
      .object({
        abbreviation: z
          .string()
          .meta({
            description:
              'A 2 letter abbreviation for the region (is not guaranteed to be globally unique but is unique among all the regions in the country).',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the region.' }).exactOptional(),
      })
      .meta({
        description:
          'Provides information about an area within a country that a group is associated with (eg. a state in the US or a province in Canada).  May be null.',
        examples: [{ abbreviation: 'CA', name: 'California' }],
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'The timezone that the group is in (eg. America/New_York).' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Group = z.infer<typeof GroupSchema>

export const GroupNoticeSchema = z
  .object({
    content: z.string().exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time when this notice was received.' })
      .exactOptional(),
    group_id: z.string().exactOptional(),
    notice_id: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({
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
  })

export type GroupNotice = z.infer<typeof GroupNoticeSchema>

export const PhotoResultSchema = z
  .object({
    photo_id: z.string().exactOptional(),
    thumbnail: z
      .object({
        height: z.int().exactOptional(),
        url: z.string().exactOptional(),
        width: z.int().exactOptional(),
      })
      .meta({ description: 'Photo thumbnail data.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type PhotoResult = z.infer<typeof PhotoResultSchema>

export const PostSearchResultSchema = z
  .intersection(
    PostSchema,
    z.object({
      search_content: z
        .string()
        .meta({
          description:
            'A snippet of the post content as HTML with the parts of the content that matched the search query (if any) wrapped in an HTML span tags with the class \'highlight\' (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the post content matched the search query. <br /><br /> NOTE: This is not the full content of the post  It is just a snippet of around 200 characters that can be used to display the parts of the post content relevant to the search query.\n',
        })
        .exactOptional(),
      search_title: z
        .string()
        .meta({
          description:
            'The post subject as HTML with the parts of the subject that matched the search query (if any) wrapped in HTML span tags with the class \'highlight\'. (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the subject matched the search query.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type PostSearchResult = z.infer<typeof PostSearchResultSchema>

export const StorySchema = z
  .object({
    content: z.string().exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time when the post was published.' })
      .exactOptional(),
    like_count: z
      .int()
      .meta({ description: 'The number of people who have liked this story.' })
      .exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({
        description:
          'Details about the photos associated with this story (may be null if there are no photos).',
      })
      .exactOptional(),
    share_url: z
      .string()
      .meta({
        description:
          'A URL that can be used to share the story (may be null if the story is not public).',
      })
      .exactOptional(),
    story_id: z.string().exactOptional(),
    title: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
    user_liked: z
      .boolean()
      .meta({ description: 'Whether or not the current user has liked this story or not.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Story = z.infer<typeof StorySchema>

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
      schema: z.object({
        message_id: z
          .string()
          .meta({
            description:
              'The message_id of the most recent message from the conversations that the client has downloaded.',
          }),
      }),
    },
  },
  required: true,
}

export const getConversationsHandler = defineHandler({
  query: z.object({
    category: z.string().default('inbox').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
    num_messages: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(30),
      )
      .default(10)
      .exactOptional(),
    include_num_unread: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    conversations: z.array(ConversationSchema).exactOptional(),
    num_unread: z
      .int()
      .meta({
        description:
          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
      })
      .exactOptional(),
    page: z.int().exactOptional(),
    per_page: z.int().exactOptional(),
  }),
})

export const putConversationsArchiveAllHandler = defineHandler({
  form: z.object({
    message_id: z
      .string()
      .meta({
        description:
          'The message_id of the most recent message from the conversations that the client has downloaded.',
      }),
  }),
})

export const putConversationsMarkAllReadHandler = defineHandler({
  form: z.object({
    message_id: z
      .string()
      .meta({
        description:
          'The message_id of the most recent message from the conversations that the client has downloaded.',
      }),
  }),
})

export const getConversationsSearchHandler = defineHandler({
  query: z.object({
    search: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    conversations: z.array(ConversationSchema).exactOptional(),
    page: z.int().exactOptional(),
    per_page: z.int().exactOptional(),
    search: z.string().exactOptional(),
  }),
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  query: z.object({ message_id: z.string() }),
})

export const putConversationsConversationIdArchiveHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
})

export const putConversationsConversationIdBlockHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
})

export const putConversationsConversationIdMarkReadHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  form: z.object({
    message_id: z
      .string()
      .meta({
        description:
          'The ID of the newest message in the conversation that the current user has read.',
      }),
  }),
})

export const getConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    include_conversation: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    conversation: ConversationSchema.exactOptional(),
    messages: z.array(MessageSchema).exactOptional(),
    page: z.int().exactOptional(),
    per_page: z.int().exactOptional(),
  }),
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  form: z.object({
    content: z.string().meta({ description: 'The content of the reply.' }),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
      })
      .exactOptional(),
    photo_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this message.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const postConversationsConversationIdReportHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  form: z.object({
    reason: z
      .string()
      .meta({ description: 'A user provided reason why the conversation is being reported.' }),
  }),
})

export const putConversationsConversationIdUnarchiveHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
})

export const putConversationsConversationIdUnblockHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
})

export const postFeedbackHandler = defineHandler({
  form: z.object({
    message: z.string().meta({ description: 'The message.' }),
    meta: z
      .string()
      .meta({
        description:
          'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'The subject.' }),
  }),
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    distance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(150),
      )
      .default(100)
      .exactOptional(),
    country: z.string().exactOptional(),
    region: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last group being returned (an integer between start_index and num_groups).',
      })
      .exactOptional(),
    groups: z.array(GroupSchema).exactOptional(),
    num_groups: z
      .int()
      .meta({ description: 'The total number of groups available.' })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the groups being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of groups being returned per page.' })
      .exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first group being returned (an integer between 1 and num_groups).',
      })
      .exactOptional(),
  }),
})

export const getGroupsMultipleHandler = defineHandler({
  query: z.object({ group_ids: z.string() }),
  response: z.array(GroupSchema),
})

export const postGroupsSubscribeHandler = defineHandler({
  form: z.object({
    group_ids: z
      .string()
      .meta({ description: 'A comma separated list of the IDs of the groups to join.' }),
  }),
  response: z.object({
    groups: z
      .array(GroupSchema)
      .meta({
        description:
          "Updated data about the groups and the current users' membership to each group.",
      })
      .exactOptional(),
    over_group_limit: z
      .boolean()
      .meta({
        description:
          "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
      })
      .exactOptional(),
  }),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  response: GroupSchema,
})

export const postGroupsGroupIdAnswersHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  json: z.record(z.string(), z.string()),
  response: GroupSchema,
})

export const postGroupsGroupIdContactHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  form: z.object({
    message: z.string().meta({ description: 'The body of the message.' }),
    subject: z.string().meta({ description: 'The subject of the message.' }),
  }),
})

export const postGroupsGroupIdUnsubscribeHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  response: GroupSchema,
})

export const postPhotosHandler = defineHandler({
  form: z.object({
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
      })
      .exactOptional(),
    photo: z.file().meta({ description: 'Photo to upload.' }),
  }),
  response: PhotoResultSchema,
})

export const getPhotosMultipleHandler = defineHandler({
  query: z.object({
    photo_ids: z.string(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.array(PhotoResultSchema),
})

export const deletePhotosPhotoIdHandler = defineHandler({
  param: z.object({ photo_id: z.string() }),
})

export const postPhotosPhotoIdRotateHandler = defineHandler({
  param: z.object({ photo_id: z.string() }),
  query: z.object({
    degrees: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: PhotoResultSchema,
})

export const getPostsHandler = defineHandler({
  query: z.object({
    sort_by: z.string().default('date').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    user_state: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    last_listings_view: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const postPostsHandler = defineHandler({
  form: z.object({
    content: z
      .string()
      .meta({ description: 'A longer description of the item(s).' })
      .exactOptional(),
    expires_in: z
      .string()
      .meta({
        description:
          "When the post should expire.  Defaults to 90 days. Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before it's approved and so it will never be published.\n",
      })
      .exactOptional(),
    fair_offer: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({
        description:
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
      })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({ description: 'A comma separated list of group IDs to submit the post to (if any).' })
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
      })
      .exactOptional(),
    location: z.string().min(2).max(30).meta({ description: 'A short location description.' }),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
      })
      .exactOptional(),
    photo_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this post.',
      })
      .exactOptional(),
    preferences: z
      .string()
      .meta({
        description:
          'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the post submission process and user input.  Some warnings returned after submitting  a post have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      })
      .exactOptional(),
    repost: z
      .string()
      .meta({
        description:
          'If the post is a repost of an existing post, this should be set to the post_id of the post that is being reposted.\n',
      })
      .exactOptional(),
    reselling: z
      .string()
      .meta({
        description:
          'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          "A JSON string representing a temporary object that is used to store data about the submission process for a single post.  The first time a post is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that post is successfully submitted and then it  can be discarded so that the next post will start over with a new empty session object.  Every time a post is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      }),
    title: z.string().min(2).max(35).meta({ description: 'A short description of the item(s).' }),
    type: z.string().meta({ description: 'The type of post.  One of: offer, wanted\n' }),
  }),
  response: z.object({
    identifier: z
      .string()
      .meta({
        description:
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Contains text describing the reason a post  was not successful.  Is null on success.\n',
      })
      .exactOptional(),
    preference_key: z
      .string()
      .meta({
        description:
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description:
          "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      })
      .exactOptional(),
    session: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      })
      .exactOptional(),
  }),
})

export const getPostsAllHandler = defineHandler({
  query: z.object({
    types: z.string(),
    date_min: z.iso.datetime({ offset: true }),
    date_max: z.iso.datetime({ offset: true }),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({ posts: z.array(PostSchema).exactOptional() }),
})

export const getPostsAllChangesHandler = defineHandler({
  query: z.object({
    date_min: z.iso.datetime({ offset: true }),
    date_max: z.iso.datetime({ offset: true }),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    changes: z
      .array(
        z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The UTC date and time when the post was changed.' })
            .exactOptional(),
          post_id: z.string().exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getPostsMultipleHandler = defineHandler({
  query: z.object({ post_ids: z.string() }),
  response: z.object({
    forbidden: z
      .array(z.string())
      .meta({ description: 'The IDs of posts that are forbidden for the current user.' })
      .exactOptional(),
    not_found: z
      .array(z.string())
      .meta({
        description:
          "The IDs of posts that weren't found (may have been deleted or never existed).",
      })
      .exactOptional(),
    posts: z.array(PostSchema).exactOptional(),
  }),
})

export const getPostsSearchHandler = defineHandler({
  query: z.object({
    search: z.string(),
    sort_by: z.string().default('relevance').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    user_state: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSearchResultSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const getPostsPostIdHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: PostSchema,
})

export const putPostsPostIdHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  form: z.object({
    content: z
      .string()
      .meta({ description: 'A longer description of the item(s).' })
      .exactOptional(),
    expires_in: z
      .string()
      .meta({
        description:
          "When the post should expire.   Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before the update is approved and so it will never be published.\n<br><br> NOTE: The max expiration for a post is 90 days after the post is published.  So updates to posts that try to set an longer expiration will be silently changed to just apply the max expiration.\n",
      })
      .exactOptional(),
    fair_offer: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({
        description:
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
      })
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
      })
      .exactOptional(),
    location: z.string().min(2).max(30).meta({ description: 'A short location description.' }),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
      })
      .exactOptional(),
    photo_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this post.',
      })
      .exactOptional(),
    preferences: z
      .string()
      .meta({
        description:
          'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the update submission process and user input.  Some warnings returned after submitting  an update have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      })
      .exactOptional(),
    reselling: z
      .string()
      .meta({
        description:
          'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          "A JSON string representing a temporary object that is used to store data about the update process for a single post.  The first time a post update is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that update is successfully submitted and then it  can be discarded so that the next update will start over with a new empty session object.  Every time an update is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      }),
    title: z.string().min(2).max(35).meta({ description: 'A short description of the item(s).' }),
    type: z.string().meta({ description: 'The type of post.  One of: offer, wanted\n' }),
  }),
  response: z.object({
    identifier: z
      .string()
      .meta({
        description:
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Contains text describing the reason a post update was not successful.  Is null on success.\n',
      })
      .exactOptional(),
    preference_key: z
      .string()
      .meta({
        description:
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description:
          "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      })
      .exactOptional(),
    session: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      })
      .exactOptional(),
  }),
})

export const deletePostsPostIdHandler = defineHandler({ param: z.object({ post_id: z.string() }) })

export const putPostsPostIdBookmarkHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
})

export const deletePostsPostIdBookmarkHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
})

export const getPostsPostIdDisplayHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: z.object({
    author: UserSchema.exactOptional(),
    author_offer_count: z
      .int()
      .meta({ description: 'Count of offer posts made by the post author in the last 90 days.' })
      .exactOptional(),
    author_posts: z
      .array(PostSchema)
      .meta({
        description:
          'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
      })
      .exactOptional(),
    author_wanted_count: z
      .int()
      .meta({ description: 'Count of wanted posts made by the post author in the last 90 days.' })
      .exactOptional(),
    bookmarked: z
      .boolean()
      .meta({
        description:
          "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
      })
      .exactOptional(),
    feedback: z
      .array(FeedbackSchema)
      .meta({ description: 'Feedback the current user has left on the post author.' })
      .exactOptional(),
    groups: z
      .array(GroupSchema)
      .meta({ description: 'The groups the post is published on.' })
      .exactOptional(),
    post: PostSchema.exactOptional(),
    replied: z
      .boolean()
      .meta({
        description:
          "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
      })
      .exactOptional(),
    user_can_reply: z
      .boolean()
      .meta({
        description:
          'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
      })
      .exactOptional(),
    viewed: z
      .boolean()
      .meta({
        description:
          "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
      })
      .exactOptional(),
  }),
})

export const putPostsPostIdPromiseHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: PostSchema,
})

export const postPostsPostIdReplyHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  form: z.object({
    message: z.string().meta({ description: 'The message to send to the post author.' }),
    photo_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this reply.',
      })
      .exactOptional(),
  }),
})

export const postPostsPostIdReportHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  form: z.object({
    details: z
      .string()
      .meta({
        description:
          "An explanation from the current user for why they are reporting this post.   This is useful for users to provide evidence or explain why there is a problem with the post. <br /><br /> NOTE: If reason is set to 'other', details are required.\n",
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          "The reason that this post is being reported.  Must be one of: 'spam', 'not free (for sale/trade/borrow)', 'illegal item', 'not family-friendly', 'other', 'mislabeled: is a Want', 'mislabeled: is an Offer'. <br /><br /> NOTE: If reason is set to 'other', the details parameter is required to be set.\n",
      }),
  }),
})

export const putPostsPostIdSatisfyHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: PostSchema,
})

export const postPostsPostIdShareHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
})

export const putPostsPostIdUnpromiseHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: PostSchema,
})

export const putPostsPostIdWithdrawHandler = defineHandler({
  param: z.object({ post_id: z.string() }),
  response: PostSchema,
})

export const getStoriesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    sort_by: z.string().default('date').exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({ stories: z.array(StorySchema).exactOptional() }),
})

export const postStoriesHandler = defineHandler({
  form: z.object({
    content: z.string().meta({ description: 'The content of the story.' }),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
      })
      .exactOptional(),
    photo_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this story.',
      })
      .exactOptional(),
    sharing: z
      .string()
      .meta({
        description:
          'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
      }),
    title: z.string().max(80).meta({ description: 'The title of the story.' }),
  }),
  response: StorySchema,
})

export const getStoriesStoryIdHandler = defineHandler({
  param: z.object({ story_id: z.string() }),
  query: z.object({
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: StorySchema,
})

export const putStoriesStoryIdLikeHandler = defineHandler({
  param: z.object({ story_id: z.string() }),
  query: z.object({
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: StorySchema,
})

export const putStoriesStoryIdUnlikeHandler = defineHandler({
  param: z.object({ story_id: z.string() }),
  query: z.object({
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: StorySchema,
})

export const postStoriesStoryIdViewedHandler = defineHandler({
  param: z.object({ story_id: z.string() }),
})

export const getUsersMeHandler = defineHandler({ response: CurrentUserSchema })

export const putUsersMeHandler = defineHandler({
  form: z.object({
    about_me: z
      .string()
      .max(4096)
      .meta({
        description:
          'A short bio a user has written about themselves to help other members get to know them better.',
      })
      .exactOptional(),
    digest_photos: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Whether or not to include photos in the digest emails. Set to 1 to enable photos and 0 to disable photos.\n',
      })
      .exactOptional(),
    email_message_delay: z
      .string()
      .meta({
        description:
          "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
      })
      .exactOptional(),
    email_newsletters: z
      .string()
      .meta({
        description:
          'If set to 1, the user will receive occasional email newsletters from trash nothing.  To disable, set to 0.',
      })
      .exactOptional(),
    email_post_reminders: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'If set to 1, the user will receive emails to remind them to handle their old posts.  To disable, set to 0.',
      })
      .exactOptional(),
    email_posts_frequency: z
      .string()
      .meta({
        description:
          'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> To turn off new post email notifications, set this to an empty string.\n',
      })
      .exactOptional(),
    email_search_alerts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'If set to 1, the user will receive emails when new posts that match one of their search alerts.  To disable, set to 0.',
      })
      .exactOptional(),
    firstname: z
      .string()
      .max(64)
      .meta({ description: 'The first name of the user.' })
      .exactOptional(),
    last_listings_view: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the user last viewed the newest posts on the All Posts page.',
      })
      .exactOptional(),
    lastname: z
      .string()
      .max(64)
      .meta({ description: 'The last name of the user.' })
      .exactOptional(),
    notify_about_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'If set to 1, the user will be notified about reposts. This affects digests and search alerts. If set to 0, the user will not be notified about reposts. <br /><br /> This does not affect the posts that are returned by the /posts endpoint which has an include_reposts option for this purpose. <br /><br /> See the repost_count field of post objects for details about how reposts are identified.\n',
      })
      .exactOptional(),
    old_password: z
      .string()
      .meta({
        description:
          'The users current password.  This is required when the user is changing their password.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          "A new password for the users' account.  When setting a new password, the old_password parameter must be passed and set to the users' current password. <br /><br /> NOTE: The password and old_password properties can NOT be used when the user property has_password is false.  Instead, use the password reset endpoint to have a new password emailed to the user.\n",
      })
      .exactOptional(),
    profile_image_source: z
      .string()
      .meta({
        description:
          "The source of the users' profile image. The values this can be set to change dynamically based on the users' account. To get the values that can be used, use the source properties returned by the profile images endpoint.\n",
      })
      .exactOptional(),
    public_name: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "Whether or not the users' first and last name will be visible to other users. Set to 1 to enable and 0 to disable.\n",
      })
      .exactOptional(),
    public_post_sources: z
      .string()
      .meta({
        description:
          "A comma separated list of the sources to show public posts from. Currently only 'trashnothing' is supported.\nIf not passed, all sources will be enabled.\nIf set to an empty string, no sources will be enabled which effectively disables public posts for the user so that the user will only see posts from the groups they are a member of.  Setting to an empty string is only allowed if the user is a member of one or more groups.\n",
      })
      .exactOptional(),
    show_all_group_posts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "Set to 1 to show all group posts on the main posts page and in the digests.  Set to 0 to only show group posts in the area defined by the users' location.  Can only be set to 0 if the users' location is already set.\n",
      })
      .exactOptional(),
    special_notices: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email. Set to 1 to enable and 0 to disable.\n',
      })
      .exactOptional(),
  }),
  response: CurrentUserSchema,
})

export const getUsersMeAlertsHandler = defineHandler({ response: z.array(AlertSchema) })

export const putUsersMeAlertsHandler = defineHandler({
  form: z.object({
    search: z
      .string()
      .meta({
        description:
          'When a post matches this search query, an email alert will be sent.  Must have a length >= 2 and < 255 characters.',
      }),
    types: z
      .string()
      .meta({
        description:
          'A comma separated list of the post types that the alert should match against. The available post types are: offer, wanted\n',
      }),
  }),
  response: AlertSchema,
})

export const deleteUsersMeAlertsAlertIdHandler = defineHandler({
  param: z.object({ alert_id: z.string() }),
})

export const postUsersMeEmailHandler = defineHandler({
  form: z.object({ address: z.string().meta({ description: 'The new email address.' }) }),
})

export const putUsersMeEmailNotBouncingHandler = defineHandler({ response: CurrentUserSchema })

export const getUsersMeGroupsHandler = defineHandler({
  query: z.object({ membership: z.string().exactOptional() }),
  response: z.array(GroupSchema),
})

export const putUsersMeLocationHandler = defineHandler({
  form: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    name: z
      .string()
      .meta({
        description:
          'A name that describes the location specified by the given latitude and longitude (must be <= 128 characters).',
      }),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .meta({
        description:
          'A radius in meters that defines a circle around the point specified by latitude and longitude. Only posts within the area specified by this circle will be shown.\nIf set to 0, effectively disables public posts for the user.\n',
      }),
  }),
  response: CurrentUserSchema,
})

export const getUsersMeNoticesHandler = defineHandler({
  query: z.object({ group_ids: z.string().exactOptional() }),
  response: z.array(GroupNoticeSchema),
})

export const getUsersMePostLocationsHandler = defineHandler({
  response: z.array(
    z.object({
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
      name: z
        .string()
        .meta({ description: 'The location name used when submitting new posts.' })
        .exactOptional(),
    }),
  ),
})

export const putUsersMePostLocationsHandler = defineHandler({
  form: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    name: z
      .string()
      .meta({
        description:
          'A name that describes the location specified by the given latitude and longitude (must be >= 2 characters and <= 30 characters).',
      }),
  }),
  response: z.array(
    z.object({
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
      name: z
        .string()
        .meta({ description: 'The location name used when submitting new posts.' })
        .exactOptional(),
    }),
  ),
})

export const getUsersMePostsHandler = defineHandler({
  query: z.object({
    sort_by: z.string().default('date').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    user_state: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    last_listings_view: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const getUsersMePostsSearchHandler = defineHandler({
  query: z.object({
    search: z.string(),
    sort_by: z.string().default('relevance').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    user_state: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSearchResultSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const postUsersMeProfileImageHandler = defineHandler({
  form: z.object({
    crop: z
      .string()
      .meta({
        description:
          'If the photo needs to be cropped, a JSON encoded object with the crop arguments can be passed. The supported crop arguments are below.  All arguments except rotate are required. <br /><br /> - **original_width**: Original width of the photo before being cropped or rotated (in pixels).<br /> - **original_height**: Original height of the photo before being cropped or rotated (in pixels).<br /> - **x**: The x-coordinate of the top left corner of the cropped area.<br /> - **y**: The y-coordinate of the top left corner of the cropped area.<br /> - **size**: The size of the square cropped area.<br /> - **rotate**: (optional) The number of degrees to rotate the image before cropping.\n  Currently only 90, 180 and 270 are supported which correspond to rotate left, rotate upside down and rotate right.\n<br />\n',
      })
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
      })
      .exactOptional(),
    photo: z.file().meta({ description: 'Photo to upload.' }).exactOptional(),
    photo_id: z
      .string()
      .meta({ description: 'Photo to use (if already uploaded).' })
      .exactOptional(),
    set_default: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({
        description:
          "Whether or not to set the photo as the users' default profile image.  Set to 1 to enable and 0 to disable.\n",
      })
      .exactOptional(),
  }),
  response: z.object({
    photo: PhotoResultSchema.exactOptional(),
    user: CurrentUserSchema.exactOptional(),
  }),
})

export const getUsersMeProfileImagesHandler = defineHandler({
  response: z.array(
    z.object({
      image: z.string().meta({ description: 'An image URL.' }).exactOptional(),
      source: z
        .string()
        .meta({
          description:
            "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
        })
        .exactOptional(),
    }),
  ),
})

export const postUsersMeResendVerificationHandler = defineHandler({})

export const postUsersMeResetPasswordHandler = defineHandler({})

export const postUsersReportHandler = defineHandler({
  form: z.object({
    group_id: z
      .string()
      .meta({
        description:
          'The ID of the group to report the user to.  This may be disregarded in cases where user_email is set and can be used to automatically identify which group the user should be reported to (because some email addresses are specific to certain groups).\n',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'The body of the message.' }),
    subject: z.string().meta({ description: 'The subject of the message.' }).exactOptional(),
    user_email: z
      .string()
      .meta({
        description:
          'The email of the user to report.  Often users only know to identify other users by their email addresses so allowing users to enter an email address can be easier in certain cases.\n',
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          'The ID of the user to report.  One of user_id or user_email must be passed but only user_id will be used if both are passed.',
      })
      .exactOptional(),
  }),
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const getUsersUserIdDisplayHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.object({
    feedback: z
      .array(FeedbackSchema)
      .meta({ description: 'Feedback the current user has left on the user.' })
      .exactOptional(),
    offer_count: z
      .int()
      .meta({ description: 'Count of offer posts made by the user in the last 90 days.' })
      .exactOptional(),
    posts: z
      .array(PostSchema)
      .meta({
        description:
          'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
      })
      .exactOptional(),
    user: UserSchema.exactOptional(),
    wanted_count: z
      .int()
      .meta({ description: 'Count of wanted posts made by the user in the last 90 days.' })
      .exactOptional(),
  }),
})

export const postUsersUserIdFeedbackHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  form: z.object({
    category: z
      .string()
      .meta({
        description:
          "For positive feedback, category should not be set. <br /><br /> For negative feedback, category should be set to one of: NO_SHOW, UNRESPONSIVE, LATE_OR_TOO_EARLY, ITEM_NOT_AS_DESCRIBED, BROKEN_PROMISE, RUDE, RESELLER, SELLING, UNWANTED_MESSAGES, COMMUNICATION, OTHER <br /><br /> Below are descriptions for each of these categories: <br /><br /> **NO_SHOW** - The user did not show up when they said they would.<br /> **UNRESPONSIVE** - The user failed to respond when a response was expected.<br /> **LATE_OR_TOO_EARLY** - The user showed up later than they said they would (or too early).<br /> **ITEM_NOT_AS_DESCRIBED** - The user gave away an item that had a misleading on incomplete description.<br /> **BROKEN_PROMISE** - The user broke a promise.<br /> **RUDE** - The user was rude or impolite.<br /> **RESELLER** - The user is obtaining free items to sell on other sites without disclosing their intent to resell.<br /> **SELLING** - The user is selling items on trash nothing.<br /> **UNWANTED_MESSAGES** - The user is sending off-topic or unrelated messages.<br />           **COMMUNICATION** - The users' communication is unclear, confusing or bad.<br /> **OTHER** - This category is for anything that does not fit in any of the above categories.\n",
      })
      .exactOptional(),
    content: z
      .string()
      .max(16384)
      .meta({
        description:
          'A comment written by the current user about the user they are leaving feedback on. This is optional for positive feedback but is required for negative feedback.\n',
      })
      .exactOptional(),
    positive: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'If set to 1, the feedback is positive.  If set to 0, the feedback is negative.',
      }),
  }),
  response: z.object({
    feedback: FeedbackSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  }),
})

export const deleteUsersUserIdFeedbackHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.object({ user: UserSchema.exactOptional() }),
})

export const getUsersUserIdPostsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    sort_by: z.string().default('date').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    last_listings_view: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const getUsersUserIdPostsSearchHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    search: z.string(),
    sort_by: z.string().default('relevance').exactOptional(),
    types: z.string(),
    sources: z.string(),
    group_ids: z
      .string()
      .default('The group IDs of every group the current user is a member of.')
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    device_pixel_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(257500),
      )
      .exactOptional(),
    date_min: z.iso.datetime({ offset: true }).exactOptional(),
    date_max: z.iso.datetime({ offset: true }).exactOptional(),
    outcomes: z.string().default('').exactOptional(),
    include_reposts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({
    end_index: z
      .int()
      .meta({
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      })
      .exactOptional(),
    group_ids: z
      .array(z.string())
      .meta({
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      })
      .exactOptional(),
    num_pages: z
      .int()
      .meta({ description: 'The total number of pages available.' })
      .exactOptional(),
    num_posts: z
      .int()
      .meta({ description: 'The total number of posts available.' })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The page number of the posts being returned.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of posts being returned per page.' })
      .exactOptional(),
    posts: z.array(PostSearchResultSchema).exactOptional(),
    start_index: z
      .int()
      .meta({
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      })
      .exactOptional(),
  }),
})

export const getUsersUserIdProfileImageHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({ default: z.string().exactOptional() }),
})
