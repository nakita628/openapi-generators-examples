import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlertSchema = type({
  'alert_id?': 'string',
  'last_sent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the alert was last triggered and sent out (may be null).'),
  'search?': type('string').describe('The search phrase that the alert triggers on.'),
  'send_count?': type('number.integer').describe(
    'The number of time the alert has triggered and been send out.',
  ),
  'types?': type('string[]').describe(
    'A list of the post types that the alert is set to match against.  The available post types are: offer, wanted <br /><br /> NOTE: Additional post types may be added in the future (eg. events) so clients should take care to support arbitrary types being returned.\n',
  ),
  'user_id?': 'string',
})
  .describe(
    'A search alert that the user has created so that they can be notified when new posts match the search query specified by the alert.',
  )
  .configure({ ref: 'Alert' })

export type Alert = typeof AlertSchema.infer

export const BoundingBoxSchema = type({
  'northeast?': type({ 'latitude?': 'number', 'longitude?': 'number' }).describe(
    'The point defining the northeast corner of the bounding box.',
  ),
  'southwest?': type({ 'latitude?': 'number', 'longitude?': 'number' }).describe(
    'The point defining the southwest corner of the bounding box.',
  ),
})
  .describe('A geographic bounding box defined by its southwest and northeast points.')
  .configure({ ref: 'BoundingBox' })

export type BoundingBox = typeof BoundingBoxSchema.infer

export const PhotoSchema = type({
  'blurhash?': type('string').describe(
    'A blurhash of the photo that can be used as a placeholder while the photo is loading (see: https://github.com/woltapp/blurhash). May be null if no blurhash is available and the length of the blurhash can vary based on the photo.\n',
  ),
  'images?': type(
    type({ 'height?': 'number.integer', 'url?': 'string', 'width?': 'number.integer' }),
  )
    .array()
    .describe(
      'All the versions of this photo ordered from smallest to largest.  This list is guaranteed to include the photos specified by the above thumbnail and url properties.',
    ),
  'photo_id?': 'string',
  'thumbnail?': type('string').describe(
    'A URL to a thumbnail of this photo.  The size of the thumbnail depends on the device_pixel_ratio parameter and it is not guaranteed to be square.',
  ),
  'url?': type('string').describe(
    'A URL to a large version of this photo (but not necessarily the largest size available).',
  ),
}).configure({ ref: 'Photo' })

export type Photo = typeof PhotoSchema.infer

export const PostSchema = type({
  'content?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the post was published.'),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC date and time when the post will expire.   Currently only offer and wanted posts expire.  For all other posts, expiration is always null.\n',
  ),
  'footer?': type('string').describe(
    'Some groups add footers to posts that are separate and sometimes unrelated to the post itself - such as reminders about group rules or features (may be null).',
  ),
  'group_id?': type('string').describe(
    'The group ID of the post.  For public posts, this is always null.\n',
  ),
  'latitude?': type('number').describe("May be null if a post hasn't been mapped."),
  'longitude?': type('number').describe("May be null if a post hasn't been mapped."),
  'outcome?': type('string').describe(
    'For offer and wanted posts, this indicates the outcome of the post which is null if no outcome has been set yet.   <br /><br /> Offer post outcomes will be one of: satisfied, withdrawn, promised, expired <br /><br /> Wanted post outcomes will be one of: satisfied, withdrawn, expired <br /><br /> For all other posts, outcome is always null.\n',
  ),
  'photos?': type(PhotoSchema)
    .array()
    .describe(
      'Details about the photos associated with this post (may be null if there are no photos).',
    ),
  'post_id?': 'string',
  'repost_count?': type('number.integer').describe(
    'The count of how many times this post has been reposted in the last 90 days. A value of zero is used to indicate that the post is not a repost. The count is specific to the source of the post (eg. the specific group the post is on). If a post is crossposted to multiple groups, the repost_count of the post on each group may be different for each group depending on how many times the post has been posted on that group in the last 90 days.\n',
  ),
  'reselling?': type('boolean').describe(
    "For wanted posts, whether the item is being requested in order to resell it or not. Will be null for all posts that are not wanted posts and for wanted posts where the poster hasn't indicated whether or not they intend to resell the item they are requesting.\n",
  ),
  'source?': type('string').describe(
    'The source of the post.  One of: groups, trashnothing, open_archive_groups.  A value of groups or open_archive_groups indicates the post is from a group and the group_id field will contain the ID of the group. A value of trashnothing indicates the post is a public post not associated with any group.\n',
  ),
  'title?': 'string',
  'type?': type('string').describe(
    'The type of post.  One of: offer, taken, wanted, received, admin\n',
  ),
  'url?': type('string').describe('The link to use to view the post on the trash nothing site.'),
  'user_id?': 'string',
})
  .describe('An offer, wanted, admin, taken or received post.')
  .configure({ ref: 'Post' })

export type Post = typeof PostSchema.infer

export const MessageSchema = type({
  'content?': type('string').describe('The content of the message.'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the message was sent.'),
  'email_attachments?': type('string[]').describe(
    'Every message a user receives is made available via the API and is sent to the user by email.  Some messages may contain unsupported attachments that are not available by the API but are emailed to the user (eg. documents, videos, zip files). The email_attachments field provides the names of all the unsupported attachments that were emailed to the user (will be null if there are no unsupported attachments).\n',
  ),
  'from_user_id?': type('string').describe(
    'The ID of the user that sent the message (the sender).',
  ),
  'message_id?': 'string',
  'photos?': type(PhotoSchema)
    .array()
    .describe(
      'Details about the photos associated with this message (may be null if there are no photos).',
    ),
  'post?': PostSchema,
  'subject?': type('string').describe(
    'Because many messages are received by email, all messages have a subject. The subject is often useful to allow the recipient to determine which post a message may be referring to.  In rare cases, some senders send emails with a subject and but no email body which causes the message content to be an empty string.\n',
  ),
  'to_user_id?': type('string').describe(
    'The ID of the user that received the message (the recipient).',
  ),
})
  .describe('A message between two users.')
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const UserSchema = type({
  'about_me?': type('string').describe(
    'A short bio a user has written about themselves to help other members get to know them better. May be null if the user has not written anything about themselves.\n',
  ),
  'country?': type('string').describe(
    'A 2 letter country code for the country that has been automatically detected for the user (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ). May be null if no country has been set.\n',
  ),
  'feedback?': type({
    'percent_positive?': type('number >= 0 & number <= 100').describe(
      'The percent of feedback that this user has received in the last year that was positive. May be null if a user has not received enough feedback to calculate a percentage.\n',
    ),
    'restriction?': type('string').describe(
      "If the current user can leave positive or negative feedback on this user then restriction is null. <br /><br /> Otherwise, restriction is set to a string that explains why feedback is currently restricted and what type of feedback is restricted. The string will be one of the following:  no-recent-messages, negative-score, moderator, [days]-day-wait-for-negative <br /><br /> - **no-recent-messages**: The current user has not received any messages from this user in the last 30 days. <br /> - **negative-score**: The current user has a negative feedback and will not be able to leave feedback until their score is >= 0. <br /> - **moderator**: The user is a moderator and leaving feedback on moderators is not currently supported. <br /> - **[days]-day-wait-for-negative**: Positive feedback is not restricted but the current user must wait\n  some number of days before they will be able to leave negative feedback on this user.  This string can \n  change depending on the number of days.  For example, when the current user must wait one day, the\n  string will be '1-day-wait-for-negative'.  A wait is necessary because a lot of negative feedback results\n  from communication issues that are resolved with more time.\n",
    ),
    'score?': type('number.integer').describe(
      'The feedback score of this user.  Higher scores are better.   Scores are calculated by substracting the total number of negative feedback from the total number of positive feedback that a user has received.  May be null if a user has not received enough feedback to calculate a score.\n',
    ),
  }),
  'firstname?': type('string').describe('The first name of the user (may be null).'),
  'lastname?': type('string').describe('The last name of the user (may be null).'),
  'member_since?': type('string').describe(
    'The date and time when the user first became publicly active on a group (the date may be older than when the user signed up).',
  ),
  'profile_image?': type('string').describe(
    "A URL to a profile image for the user.  Profile images sizes vary based on the source (Google, Facebook, Gravatar, etc) and some can be as small as 64px by 64px.  Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
  ),
  'reply_time?': type('number.integer').describe(
    'An estimate of how many seconds it takes this user to reply to messages. May be null when there is not enough data to calculate an estimate.\n',
  ),
  'user_id?': 'string',
  'username?': type('string').describe(
    "A username that can be displayed for the user (the username is NOT guaranteed to be unique). Will be null for api key requests and requests where the oauth user doesn't belong to any of the same groups as this user.\n",
  ),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ConversationSchema = type({
  'archived?': type('boolean').describe('Whether or not this conversation is archived.'),
  'blocked?': type('boolean').describe('Whether or not this conversation is blocked.'),
  'conversation_id?': 'string',
  'last_message_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time of the last message in this conversation.'),
  'messages?': type(MessageSchema).array().describe('The latest messages in this conversation.'),
  'num_unread_messages?': type('number.integer').describe(
    'The count of how many unread messages this conversation has.',
  ),
  'user?': UserSchema,
})
  .describe('A conversation between the current user and another user.')
  .configure({ ref: 'Conversation' })

export type Conversation = typeof ConversationSchema.infer

export const CurrentUserSchema = type(UserSchema)
  .and(
    type({
      'digest_photos?': type('boolean').describe(
        'Whether or not photos are included in the digest emails sent to the user.',
      ),
      'email?': type({
        'address?': type('string').describe('The email address.'),
        'bouncing?': type('boolean').describe(
          "Whether or not this email address has been bouncing emails that are sent to it.  When bouncing is true, no emails will be sent to the user.  If the user thinks that their email account shouldn't be bouncing emails, use the email not bouncing endpoint to reset bouncing to false.\n",
        ),
        'spam_stop?': type('boolean').describe(
          "Whether or not emails have been stopped because of a spam complaint from the users' email account. When spam_stop is first set to true, it indicates that all emails have been automatically disabled for the users' account (eg. digest and alerts).  The user will need to re-enable digests and re-add any alerts that they had previously set up.\n",
        ),
      }).describe("Data related to the users' email address."),
      'email_message_delay?': type('string').describe(
        "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
      ),
      'email_post_reminders?': type('boolean').describe(
        'Whether or not post reminder emails are enabled for this user (to remind them to update or repost their posts).',
      ),
      'email_posts_frequency?': type('string').describe(
        'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> Will be null if new post email notifications are turned off.\n',
      ),
      'email_search_alerts?': type('boolean').describe(
        'Whether or not search alert emails are enabled for this user.',
      ),
      'has_password?': type('boolean').describe(
        "Whether or not the user has a password (accounts created using 3rd party providers like Facebook don't have passwords set). <br /><br /> When has_password is false, the only way to set a password on the users' account is to send the user a password reset email.\n",
      ),
      'last_listings_view?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time when the user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page.\n',
      ),
      'location?': type({
        'latitude?': 'number',
        'longitude?': 'number',
        'name?': type('string').describe(
          'A text description of the location specified by latitude and longitude.',
        ),
        'radius?': type('number >= 0 & number <= 257500').describe(
          'Defines the radius (in meters) of a circle around the point specified by latitude and longitude.',
        ),
      }).describe(
        "The users' location.  The location is used to determine which posts are shown to the user (may be null).",
      ),
      'profile_image_source?': type('string').describe(
        "The source of the users' profile image. One of: gravatar, facebook, google, freegle, custom\n",
      ),
      'public_name?': type('boolean').describe(
        'Whether or not the user has chosen to make their first and last name public.',
      ),
      'public_post_sources?': type('string[]').describe(
        "A list of the public post sources the user is interested in seeing posts from (currently only 'trashnothing' is supported). If the array is empty, no sources are enabled and the user will only see posts from the groups they are a member of. <br /><br /> NOTE: Additional sources may be added in the future so clients should take care to support arbitrary sources being returned.\n",
      ),
      'show_all_group_posts?': type('boolean').describe(
        "If true, all group posts from the users' groups are shown to them on the main posts page and in the digests. <br /><br /> If false, only group posts in the area defined by the users' location are shown.\n",
      ),
      'signup?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC date and time when the user signed up.'),
      'special_notices?': type('boolean').describe(
        'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email.\n',
      ),
      'uses_fair_offer_policy?': type('boolean').describe(
        'Whether or not the user used the Fair Offer Policy (see https://trashnothing.com/fair_offer_policy ) the last time they posted.',
      ),
      'verified?': type('boolean').describe(
        'Whether or not the user has verified their account. The user account will be limited (eg. they will not be able to reply to posts) until their account is verified.\n',
      ),
    }),
  )
  .configure({ ref: 'CurrentUser' })

export type CurrentUser = typeof CurrentUserSchema.infer

export const FeedbackSchema = type({
  'content?': type('string').describe(
    'A comment written by the reviewer about the user (may be null).',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the feedback was submitted.'),
  'feedback_id?': 'string',
  'positive?': type('boolean').describe(
    'Set to true for positive feedback and false for negative feedback.',
  ),
  'reviewer_user_id?': type('string').describe(
    'The user ID of the user that submitted the feedback.',
  ),
  'user_id?': type('string').describe('The user ID of the user that the feedback is about.'),
}).configure({ ref: 'Feedback' })

export type Feedback = typeof FeedbackSchema.infer

export const GeolocateBoundsSchema = type({
  'default?': BoundingBoxSchema,
  'limit?': BoundingBoxSchema,
})
  .describe(
    "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
  )
  .configure({ ref: 'GeolocateBounds' })

export type GeolocateBounds = typeof GeolocateBoundsSchema.infer

export const GroupSchema = type({
  'country?': type({
    'abbreviation?': type('string').describe(
      'A 2 letter country code for the country (see https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 ).\n',
    ),
    'name?': type('string').describe('The name of the country.'),
  }).describe(
    'Provides information about the country that is associated with a group.  May be null.',
  ),
  'group_id?': 'string',
  'has_questions?': type('boolean').describe(
    'When true, anyone requesting membership to this group will be required to answer a new membership questionnaire.',
  ),
  'homepage?': type('string').describe('A URL to the group homepage.'),
  'identifier?': type('string').describe('A unique identifier for the group that is used in URLs.'),
  'latitude?': 'number',
  'longitude?': 'number',
  'member_count?': type('number.integer').describe(
    'The number of members who belong to the group.',
  ),
  'membership?': type({
    'date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC date and time when the membership was last updated.\n'),
    'questionnaire?': type({
      'message?': type('string').describe(
        'A message from the group moderators to be displayed above the questions (may be null).',
      ),
      'questions?': type('string[]').describe('The list of questions.'),
    }).describe(
      'Membership questionnaire data.  Will be null unless the membership status is pending-questions.',
    ),
    'status?': type('string').describe('One of: subscribed, pending, pending-questions\n'),
  }).describe(
    "Provides information about the current users' active or pending membership to this group (if any).  Will be null if there is no active or pending membership to this group.\n",
  ),
  'name?': type('string').describe('The name of the group (not guaranteed to be unique).'),
  'open_archives?': type('boolean').describe(
    'When true, the group posts are viewable by anyone.  When false, the group posts can only be viewed by members of the group.',
  ),
  'open_membership?': type('boolean').describe(
    'When true, the group allows anyone to join.  When false, the group moderators review and approve applicants.',
  ),
  'region?': type({
    'abbreviation?': type('string').describe(
      'A 2 letter abbreviation for the region (is not guaranteed to be globally unique but is unique among all the regions in the country).',
    ),
    'name?': type('string').describe('The name of the region.'),
  }).describe(
    'Provides information about an area within a country that a group is associated with (eg. a state in the US or a province in Canada).  May be null.',
  ),
  'timezone?': type('string').describe('The timezone that the group is in (eg. America/New_York).'),
})
  .describe(
    'Groups are run by volunteer moderators and provide a way to group activity in a specific location. Because each group is usually run by different people, there can be variations in rules from group to group (eg. who is allowed to join, what is allowed to be posted, how often reposts are allowed).\n',
  )
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GroupNoticeSchema = type({
  'content?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when this notice was received.'),
  'group_id?': 'string',
  'notice_id?': 'string',
  'title?': 'string',
})
  .describe(
    'Group notices are created by group moderators in order to provide useful information to the group members (eg. group rules and guidelines).',
  )
  .configure({ ref: 'GroupNotice' })

export type GroupNotice = typeof GroupNoticeSchema.infer

export const PhotoResultSchema = type({
  'photo_id?': 'string',
  'thumbnail?': type({
    'height?': 'number.integer',
    'url?': 'string',
    'width?': 'number.integer',
  }).describe('Photo thumbnail data.'),
})
  .describe('The result of uploading or editing a photo.')
  .configure({ ref: 'PhotoResult' })

export type PhotoResult = typeof PhotoResultSchema.infer

export const PostSearchResultSchema = type(PostSchema)
  .and(
    type({
      'search_content?': type('string').describe(
        'A snippet of the post content as HTML with the parts of the content that matched the search query (if any) wrapped in an HTML span tags with the class \'highlight\' (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the post content matched the search query. <br /><br /> NOTE: This is not the full content of the post  It is just a snippet of around 200 characters that can be used to display the parts of the post content relevant to the search query.\n',
      ),
      'search_title?': type('string').describe(
        'The post subject as HTML with the parts of the subject that matched the search query (if any) wrapped in HTML span tags with the class \'highlight\'. (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the subject matched the search query.\n',
      ),
    }),
  )
  .configure({ ref: 'PostSearchResult' })

export type PostSearchResult = typeof PostSearchResultSchema.infer

export const StorySchema = type({
  'content?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when the post was published.'),
  'like_count?': type('number.integer').describe('The number of people who have liked this story.'),
  'photos?': type(PhotoSchema)
    .array()
    .describe(
      'Details about the photos associated with this story (may be null if there are no photos).',
    ),
  'share_url?': type('string').describe(
    'A URL that can be used to share the story (may be null if the story is not public).',
  ),
  'story_id?': 'string',
  'title?': 'string',
  'user?': UserSchema,
  'user_liked?': type('boolean').describe(
    'Whether or not the current user has liked this story or not.',
  ),
})
  .describe('A user story')
  .configure({ ref: 'Story' })

export type Story = typeof StorySchema.infer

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
        type({
          message_id: type('string').describe(
            'The message_id of the most recent message from the conversations that the client has downloaded.',
          ),
        }),
      ),
    },
  },
  required: true,
}
