import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe(
  'A search alert that the user has created so that they can be notified when new posts match the search query specified by the alert.',
)

export type Alert = typeof AlertSchema.infer

export const BoundingBoxSchema = type({
  'northeast?': type({ 'latitude?': 'number', 'longitude?': 'number' }).describe(
    'The point defining the northeast corner of the bounding box.',
  ),
  'southwest?': type({ 'latitude?': 'number', 'longitude?': 'number' }).describe(
    'The point defining the southwest corner of the bounding box.',
  ),
}).describe('A geographic bounding box defined by its southwest and northeast points.')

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
})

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
}).describe('An offer, wanted, admin, taken or received post.')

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
}).describe('A message between two users.')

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
})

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
}).describe('A conversation between the current user and another user.')

export type Conversation = typeof ConversationSchema.infer

export const CurrentUserSchema = type(UserSchema).and(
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
})

export type Feedback = typeof FeedbackSchema.infer

export const GeolocateBoundsSchema = type({
  'default?': BoundingBoxSchema,
  'limit?': BoundingBoxSchema,
}).describe(
  "Two bounding boxes that make using Google Maps' geocoder easier. <br /><br /> The default bounding box defines the area in which the post is probably located.  This is useful for providing a bounds to Google Maps geocoder. <br /><br /> The limit bounding box is a larger bounding box that contains the default bounding box. This is useful for discarding Google Maps geocoding results that are outside of this bounding box.\n",
)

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
}).describe(
  'Groups are run by volunteer moderators and provide a way to group activity in a specific location. Because each group is usually run by different people, there can be variations in rules from group to group (eg. who is allowed to join, what is allowed to be posted, how often reposts are allowed).\n',
)

export type Group = typeof GroupSchema.infer

export const GroupNoticeSchema = type({
  'content?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time when this notice was received.'),
  'group_id?': 'string',
  'notice_id?': 'string',
  'title?': 'string',
}).describe(
  'Group notices are created by group moderators in order to provide useful information to the group members (eg. group rules and guidelines).',
)

export type GroupNotice = typeof GroupNoticeSchema.infer

export const PhotoResultSchema = type({
  'photo_id?': 'string',
  'thumbnail?': type({
    'height?': 'number.integer',
    'url?': 'string',
    'width?': 'number.integer',
  }).describe('Photo thumbnail data.'),
}).describe('The result of uploading or editing a photo.')

export type PhotoResult = typeof PhotoResultSchema.infer

export const PostSearchResultSchema = type(PostSchema).and(
  type({
    'search_content?': type('string').describe(
      'A snippet of the post content as HTML with the parts of the content that matched the search query (if any) wrapped in an HTML span tags with the class \'highlight\' (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the post content matched the search query. <br /><br /> NOTE: This is not the full content of the post  It is just a snippet of around 200 characters that can be used to display the parts of the post content relevant to the search query.\n',
    ),
    'search_title?': type('string').describe(
      'The post subject as HTML with the parts of the subject that matched the search query (if any) wrapped in HTML span tags with the class \'highlight\'. (eg. &lt;span class="highlight"&gt;matched words&lt;/span&gt;). May be null if none of the words in the subject matched the search query.\n',
    ),
  }),
)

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
}).describe('A user story')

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
      schema: type({
        message_id: type('string').describe(
          'The message_id of the most recent message from the conversations that the client has downloaded.',
        ),
      }),
    },
  },
  required: true,
}

export const getConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'num_messages?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 30'),
      'include_num_unread?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversations?': type(ConversationSchema).array(),
      'num_unread?': type('number.integer').describe(
        'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
      ),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
    })['~standard'],
  },
})

export const putConversationsArchiveAllHandler = defineHandler({
  form: {
    '~standard': type({
      message_id: type('string').describe(
        'The message_id of the most recent message from the conversations that the client has downloaded.',
      ),
    })['~standard'],
  },
})

export const putConversationsMarkAllReadHandler = defineHandler({
  form: {
    '~standard': type({
      message_id: type('string').describe(
        'The message_id of the most recent message from the conversations that the client has downloaded.',
      ),
    })['~standard'],
  },
})

export const getConversationsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      search: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversations?': type(ConversationSchema).array(),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
      'search?': 'string',
    })['~standard'],
  },
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  query: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const putConversationsConversationIdArchiveHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
})

export const putConversationsConversationIdBlockHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
})

export const putConversationsConversationIdMarkReadHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      message_id: type('string').describe(
        'The ID of the newest message in the conversation that the current user has read.',
      ),
    })['~standard'],
  },
})

export const getConversationsConversationIdMessagesHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_conversation?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation?': ConversationSchema,
      'messages?': type(MessageSchema).array(),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
    })['~standard'],
  },
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      content: type('string').describe('The content of the reply.'),
      'device_pixel_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
      'photo_ids?': type('string').describe(
        'A comma separated list of the IDs of the photos that should be attached to this message.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postConversationsConversationIdReportHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      reason: type('string').describe(
        'A user provided reason why the conversation is being reported.',
      ),
    })['~standard'],
  },
})

export const putConversationsConversationIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
})

export const putConversationsConversationIdUnblockHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
})

export const postFeedbackHandler = defineHandler({
  form: {
    '~standard': type({
      message: type('string').describe('The message.'),
      'meta?': type('string').describe(
        'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
      ),
      subject: type('string').describe('The subject.'),
    })['~standard'],
  },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 150'),
      'country?': 'string',
      'region?': 'string',
      'postal_code?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last group being returned (an integer between start_index and num_groups).',
      ),
      'groups?': type(GroupSchema).array(),
      'num_groups?': type('number.integer').describe('The total number of groups available.'),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'page?': type('number.integer').describe('The page number of the groups being returned.'),
      'per_page?': type('number.integer').describe('The number of groups being returned per page.'),
      'start_index?': type('number.integer').describe(
        'The index of the first group being returned (an integer between 1 and num_groups).',
      ),
    })['~standard'],
  },
})

export const getGroupsMultipleHandler = defineHandler({
  query: { '~standard': type({ group_ids: 'string' })['~standard'] },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const postGroupsSubscribeHandler = defineHandler({
  form: {
    '~standard': type({
      group_ids: type('string').describe(
        'A comma separated list of the IDs of the groups to join.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'groups?': type(GroupSchema)
        .array()
        .describe("Updated data about the groups and the current users' membership to each group."),
      'over_group_limit?': type('boolean').describe(
        "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
      ),
    })['~standard'],
  },
})

export const getGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postGroupsGroupIdAnswersHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postGroupsGroupIdContactHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      message: type('string').describe('The body of the message.'),
      subject: type('string').describe('The subject of the message.'),
    })['~standard'],
  },
})

export const postGroupsGroupIdUnsubscribeHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postPhotosHandler = defineHandler({
  form: {
    '~standard': type({
      'device_pixel_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
      photo: type('File').describe('Photo to upload.'),
    })['~standard'],
  },
  response: { '~standard': PhotoResultSchema['~standard'] },
})

export const getPhotosMultipleHandler = defineHandler({
  query: {
    '~standard': type({
      photo_ids: 'string',
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PhotoResultSchema).array()['~standard'] },
})

export const deletePhotosPhotoIdHandler = defineHandler({
  param: { '~standard': type({ photo_id: 'string' })['~standard'] },
})

export const postPhotosPhotoIdRotateHandler = defineHandler({
  param: { '~standard': type({ photo_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      degrees: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PhotoResultSchema['~standard'] },
})

export const getPostsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'user_state?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'last_listings_view?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const postPostsHandler = defineHandler({
  form: {
    '~standard': type({
      'content?': type('string').describe('A longer description of the item(s).'),
      'expires_in?': type('string').describe(
        "When the post should expire.  Defaults to 90 days. Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before it's approved and so it will never be published.\n",
      ),
      'fair_offer?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        ),
      'group_ids?': type('string').describe(
        'A comma separated list of group IDs to submit the post to (if any).',
      ),
      'latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
        ),
      location: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('A short location description.'),
      'longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
        ),
      'photo_ids?': type('string').describe(
        'A comma separated list of the IDs of the photos that should be attached to this post.',
      ),
      'preferences?': type('string').describe(
        'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the post submission process and user input.  Some warnings returned after submitting  a post have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      ),
      'repost?': type('string').describe(
        'If the post is a repost of an existing post, this should be set to the post_id of the post that is being reposted.\n',
      ),
      'reselling?': type('string').describe(
        'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      ),
      session: type('string').describe(
        "A JSON string representing a temporary object that is used to store data about the submission process for a single post.  The first time a post is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that post is successfully submitted and then it  can be discarded so that the next post will start over with a new empty session object.  Every time a post is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      ),
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe('A short description of the item(s).'),
      type: type('string').describe('The type of post.  One of: offer, wanted\n'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'identifier?': type('string').describe(
        'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      ),
      'message?': type('string').describe(
        'Contains text describing the reason a post  was not successful.  Is null on success.\n',
      ),
      'preference_key?': type('string').describe(
        "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      ),
      'result?': type('string').describe(
        "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      ),
      'session?': type({ '[string]': 'string' }).describe(
        "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      ),
    })['~standard'],
  },
})

export const getPostsAllHandler = defineHandler({
  query: {
    '~standard': type({
      types: 'string',
      date_min: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_max: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'posts?': type(PostSchema).array() })['~standard'] },
})

export const getPostsAllChangesHandler = defineHandler({
  query: {
    '~standard': type({
      date_min: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_max: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'changes?': type(
        type({
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC date and time when the post was changed.'),
          'post_id?': 'string',
          'type?': type('string').describe(
            'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getPostsMultipleHandler = defineHandler({
  query: { '~standard': type({ post_ids: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'forbidden?': type('string[]').describe(
        'The IDs of posts that are forbidden for the current user.',
      ),
      'not_found?': type('string[]').describe(
        "The IDs of posts that weren't found (may have been deleted or never existed).",
      ),
      'posts?': type(PostSchema).array(),
    })['~standard'],
  },
})

export const getPostsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      search: 'string',
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'user_state?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSearchResultSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const getPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const putPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'content?': type('string').describe('A longer description of the item(s).'),
      'expires_in?': type('string').describe(
        "When the post should expire.   Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before the update is approved and so it will never be published.\n<br><br> NOTE: The max expiration for a post is 90 days after the post is published.  So updates to posts that try to set an longer expiration will be silently changed to just apply the max expiration.\n",
      ),
      'fair_offer?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        ),
      'latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
        ),
      location: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('A short location description.'),
      'longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
        ),
      'photo_ids?': type('string').describe(
        'A comma separated list of the IDs of the photos that should be attached to this post.',
      ),
      'preferences?': type('string').describe(
        'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the update submission process and user input.  Some warnings returned after submitting  an update have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      ),
      'reselling?': type('string').describe(
        'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      ),
      session: type('string').describe(
        "A JSON string representing a temporary object that is used to store data about the update process for a single post.  The first time a post update is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that update is successfully submitted and then it  can be discarded so that the next update will start over with a new empty session object.  Every time an update is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
      ),
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe('A short description of the item(s).'),
      type: type('string').describe('The type of post.  One of: offer, wanted\n'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'identifier?': type('string').describe(
        'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      ),
      'message?': type('string').describe(
        'Contains text describing the reason a post update was not successful.  Is null on success.\n',
      ),
      'preference_key?': type('string').describe(
        "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      ),
      'result?': type('string').describe(
        "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      ),
      'session?': type({ '[string]': 'string' }).describe(
        "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      ),
    })['~standard'],
  },
})

export const deletePostsPostIdHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
})

export const putPostsPostIdBookmarkHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
})

export const deletePostsPostIdBookmarkHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
})

export const getPostsPostIdDisplayHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'author?': UserSchema,
      'author_offer_count?': type('number.integer').describe(
        'Count of offer posts made by the post author in the last 90 days.',
      ),
      'author_posts?': type(PostSchema)
        .array()
        .describe(
          'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
        ),
      'author_wanted_count?': type('number.integer').describe(
        'Count of wanted posts made by the post author in the last 90 days.',
      ),
      'bookmarked?': type('boolean').describe(
        "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
      ),
      'feedback?': type(FeedbackSchema)
        .array()
        .describe('Feedback the current user has left on the post author.'),
      'groups?': type(GroupSchema).array().describe('The groups the post is published on.'),
      'post?': PostSchema,
      'replied?': type('boolean').describe(
        "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
      ),
      'user_can_reply?': type('boolean').describe(
        'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
      ),
      'viewed?': type('boolean').describe(
        "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
      ),
    })['~standard'],
  },
})

export const putPostsPostIdPromiseHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const postPostsPostIdReplyHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      message: type('string').describe('The message to send to the post author.'),
      'photo_ids?': type('string').describe(
        'A comma separated list of the IDs of the photos that should be attached to this reply.',
      ),
    })['~standard'],
  },
})

export const postPostsPostIdReportHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'details?': type('string').describe(
        "An explanation from the current user for why they are reporting this post.   This is useful for users to provide evidence or explain why there is a problem with the post. <br /><br /> NOTE: If reason is set to 'other', details are required.\n",
      ),
      reason: type('string').describe(
        "The reason that this post is being reported.  Must be one of: 'spam', 'not free (for sale/trade/borrow)', 'illegal item', 'not family-friendly', 'other', 'mislabeled: is a Want', 'mislabeled: is an Offer'. <br /><br /> NOTE: If reason is set to 'other', the details parameter is required to be set.\n",
      ),
    })['~standard'],
  },
})

export const putPostsPostIdSatisfyHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const postPostsPostIdShareHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
})

export const putPostsPostIdUnpromiseHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const putPostsPostIdWithdrawHandler = defineHandler({
  param: { '~standard': type({ post_id: 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const getStoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'sort_by?': 'string',
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'stories?': type(StorySchema).array() })['~standard'] },
})

export const postStoriesHandler = defineHandler({
  form: {
    '~standard': type({
      content: type('string').describe('The content of the story.'),
      'device_pixel_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
      'photo_ids?': type('string').describe(
        'A comma separated list of the IDs of the photos that should be attached to this story.',
      ),
      sharing: type('string').describe(
        'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
      ),
      title: type('string')
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
        .describe('The title of the story.'),
    })['~standard'],
  },
  response: { '~standard': StorySchema['~standard'] },
})

export const getStoriesStoryIdHandler = defineHandler({
  param: { '~standard': type({ story_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': StorySchema['~standard'] },
})

export const putStoriesStoryIdLikeHandler = defineHandler({
  param: { '~standard': type({ story_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': StorySchema['~standard'] },
})

export const putStoriesStoryIdUnlikeHandler = defineHandler({
  param: { '~standard': type({ story_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': StorySchema['~standard'] },
})

export const postStoriesStoryIdViewedHandler = defineHandler({
  param: { '~standard': type({ story_id: 'string' })['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  response: { '~standard': CurrentUserSchema['~standard'] },
})

export const putUsersMeHandler = defineHandler({
  form: {
    '~standard': type({
      'about_me?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'A short bio a user has written about themselves to help other members get to know them better.',
        ),
      'digest_photos?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Whether or not to include photos in the digest emails. Set to 1 to enable photos and 0 to disable photos.\n',
        ),
      'email_message_delay?': type('string').describe(
        "How quickly new messages from other users are emailed to this user. One of: immediate, 30_minutes, 1_hour, 2_hours, 4_hours, 6_hours, 8_hours <br /> If set to anything other than immediate, the user will receive a digest email summarizing all of the new messages that they haven't viewed.\n",
      ),
      'email_newsletters?': type('string').describe(
        'If set to 1, the user will receive occasional email newsletters from trash nothing.  To disable, set to 0.',
      ),
      'email_post_reminders?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'If set to 1, the user will receive emails to remind them to handle their old posts.  To disable, set to 0.',
        ),
      'email_posts_frequency?': type('string').describe(
        'How often new post email notifications are sent to the user. One of: weekly, twice_weekly, daily, 12_hours, 8_hours, 6_hours, 4_hours, 2_hours, hourly <br /><br /> To turn off new post email notifications, set this to an empty string.\n',
      ),
      'email_search_alerts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'If set to 1, the user will receive emails when new posts that match one of their search alerts.  To disable, set to 0.',
        ),
      'firstname?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The first name of the user.'),
      'last_listings_view?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time when the user last viewed the newest posts on the All Posts page.',
      ),
      'lastname?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The last name of the user.'),
      'notify_about_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'If set to 1, the user will be notified about reposts. This affects digests and search alerts. If set to 0, the user will not be notified about reposts. <br /><br /> This does not affect the posts that are returned by the /posts endpoint which has an include_reposts option for this purpose. <br /><br /> See the repost_count field of post objects for details about how reposts are identified.\n',
        ),
      'old_password?': type('string').describe(
        'The users current password.  This is required when the user is changing their password.',
      ),
      'password?': type('string').describe(
        "A new password for the users' account.  When setting a new password, the old_password parameter must be passed and set to the users' current password. <br /><br /> NOTE: The password and old_password properties can NOT be used when the user property has_password is false.  Instead, use the password reset endpoint to have a new password emailed to the user.\n",
      ),
      'profile_image_source?': type('string').describe(
        "The source of the users' profile image. The values this can be set to change dynamically based on the users' account. To get the values that can be used, use the source properties returned by the profile images endpoint.\n",
      ),
      'public_name?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "Whether or not the users' first and last name will be visible to other users. Set to 1 to enable and 0 to disable.\n",
        ),
      'public_post_sources?': type('string').describe(
        "A comma separated list of the sources to show public posts from. Currently only 'trashnothing' is supported.\nIf not passed, all sources will be enabled.\nIf set to an empty string, no sources will be enabled which effectively disables public posts for the user so that the user will only see posts from the groups they are a member of.  Setting to an empty string is only allowed if the user is a member of one or more groups.\n",
      ),
      'show_all_group_posts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "Set to 1 to show all group posts on the main posts page and in the digests.  Set to 0 to only show group posts in the area defined by the users' location.  Can only be set to 0 if the users' location is already set.\n",
        ),
      'special_notices?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Whether or not the user wants to receive special notice emails from the groups they are a member of. Special notices are admin posts that the group moderators choose to send out by email. Set to 1 to enable and 0 to disable.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': CurrentUserSchema['~standard'] },
})

export const getUsersMeAlertsHandler = defineHandler({
  response: { '~standard': type(AlertSchema).array()['~standard'] },
})

export const putUsersMeAlertsHandler = defineHandler({
  form: {
    '~standard': type({
      search: type('string').describe(
        'When a post matches this search query, an email alert will be sent.  Must have a length >= 2 and < 255 characters.',
      ),
      types: type('string').describe(
        'A comma separated list of the post types that the alert should match against. The available post types are: offer, wanted\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AlertSchema['~standard'] },
})

export const deleteUsersMeAlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alert_id: 'string' })['~standard'] },
})

export const postUsersMeEmailHandler = defineHandler({
  form: {
    '~standard': type({ address: type('string').describe('The new email address.') })['~standard'],
  },
})

export const putUsersMeEmailNotBouncingHandler = defineHandler({
  response: { '~standard': CurrentUserSchema['~standard'] },
})

export const getUsersMeGroupsHandler = defineHandler({
  query: { '~standard': type({ 'membership?': 'string' })['~standard'] },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const putUsersMeLocationHandler = defineHandler({
  form: {
    '~standard': type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      name: type('string').describe(
        'A name that describes the location specified by the given latitude and longitude (must be <= 128 characters).',
      ),
      radius: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500')
        .describe(
          'A radius in meters that defines a circle around the point specified by latitude and longitude. Only posts within the area specified by this circle will be shown.\nIf set to 0, effectively disables public posts for the user.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': CurrentUserSchema['~standard'] },
})

export const getUsersMeNoticesHandler = defineHandler({
  query: { '~standard': type({ 'group_ids?': 'string' })['~standard'] },
  response: { '~standard': type(GroupNoticeSchema).array()['~standard'] },
})

export const getUsersMePostLocationsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'latitude?': 'number',
        'longitude?': 'number',
        'name?': type('string').describe('The location name used when submitting new posts.'),
      }),
    ).array()['~standard'],
  },
})

export const putUsersMePostLocationsHandler = defineHandler({
  form: {
    '~standard': type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      name: type('string').describe(
        'A name that describes the location specified by the given latitude and longitude (must be >= 2 characters and <= 30 characters).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'latitude?': 'number',
        'longitude?': 'number',
        'name?': type('string').describe('The location name used when submitting new posts.'),
      }),
    ).array()['~standard'],
  },
})

export const getUsersMePostsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'user_state?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'last_listings_view?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const getUsersMePostsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      search: 'string',
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'user_state?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSearchResultSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const postUsersMeProfileImageHandler = defineHandler({
  form: {
    '~standard': type({
      'crop?': type('string').describe(
        'If the photo needs to be cropped, a JSON encoded object with the crop arguments can be passed. The supported crop arguments are below.  All arguments except rotate are required. <br /><br /> - **original_width**: Original width of the photo before being cropped or rotated (in pixels).<br /> - **original_height**: Original height of the photo before being cropped or rotated (in pixels).<br /> - **x**: The x-coordinate of the top left corner of the cropped area.<br /> - **y**: The y-coordinate of the top left corner of the cropped area.<br /> - **size**: The size of the square cropped area.<br /> - **rotate**: (optional) The number of degrees to rotate the image before cropping.\n  Currently only 90, 180 and 270 are supported which correspond to rotate left, rotate upside down and rotate right.\n<br />\n',
      ),
      'device_pixel_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
      'photo?': type('File').describe('Photo to upload.'),
      'photo_id?': type('string').describe('Photo to use (if already uploaded).'),
      'set_default?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "Whether or not to set the photo as the users' default profile image.  Set to 1 to enable and 0 to disable.\n",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'photo?': PhotoResultSchema, 'user?': CurrentUserSchema })['~standard'],
  },
})

export const getUsersMeProfileImagesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'image?': type('string').describe('An image URL.'),
        'source?': type('string').describe(
          "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
        ),
      }),
    ).array()['~standard'],
  },
})

export const postUsersMeResendVerificationHandler = defineHandler({})

export const postUsersMeResetPasswordHandler = defineHandler({})

export const postUsersReportHandler = defineHandler({
  form: {
    '~standard': type({
      'group_id?': type('string').describe(
        'The ID of the group to report the user to.  This may be disregarded in cases where user_email is set and can be used to automatically identify which group the user should be reported to (because some email addresses are specific to certain groups).\n',
      ),
      message: type('string').describe('The body of the message.'),
      'subject?': type('string').describe('The subject of the message.'),
      'user_email?': type('string').describe(
        'The email of the user to report.  Often users only know to identify other users by their email addresses so allowing users to enter an email address can be easier in certain cases.\n',
      ),
      'user_id?': type('string').describe(
        'The ID of the user to report.  One of user_id or user_email must be passed but only user_id will be used if both are passed.',
      ),
    })['~standard'],
  },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUserIdDisplayHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'feedback?': type(FeedbackSchema)
        .array()
        .describe('Feedback the current user has left on the user.'),
      'offer_count?': type('number.integer').describe(
        'Count of offer posts made by the user in the last 90 days.',
      ),
      'posts?': type(PostSchema)
        .array()
        .describe(
          'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
        ),
      'user?': UserSchema,
      'wanted_count?': type('number.integer').describe(
        'Count of wanted posts made by the user in the last 90 days.',
      ),
    })['~standard'],
  },
})

export const postUsersUserIdFeedbackHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'category?': type('string').describe(
        "For positive feedback, category should not be set. <br /><br /> For negative feedback, category should be set to one of: NO_SHOW, UNRESPONSIVE, LATE_OR_TOO_EARLY, ITEM_NOT_AS_DESCRIBED, BROKEN_PROMISE, RUDE, RESELLER, SELLING, UNWANTED_MESSAGES, COMMUNICATION, OTHER <br /><br /> Below are descriptions for each of these categories: <br /><br /> **NO_SHOW** - The user did not show up when they said they would.<br /> **UNRESPONSIVE** - The user failed to respond when a response was expected.<br /> **LATE_OR_TOO_EARLY** - The user showed up later than they said they would (or too early).<br /> **ITEM_NOT_AS_DESCRIBED** - The user gave away an item that had a misleading on incomplete description.<br /> **BROKEN_PROMISE** - The user broke a promise.<br /> **RUDE** - The user was rude or impolite.<br /> **RESELLER** - The user is obtaining free items to sell on other sites without disclosing their intent to resell.<br /> **SELLING** - The user is selling items on trash nothing.<br /> **UNWANTED_MESSAGES** - The user is sending off-topic or unrelated messages.<br />           **COMMUNICATION** - The users' communication is unclear, confusing or bad.<br /> **OTHER** - This category is for anything that does not fit in any of the above categories.\n",
      ),
      'content?': type('string')
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe(
          'A comment written by the current user about the user they are leaving feedback on. This is optional for positive feedback but is required for negative feedback.\n',
        ),
      positive: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('If set to 1, the feedback is positive.  If set to 0, the feedback is negative.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'feedback?': FeedbackSchema, 'user?': UserSchema })['~standard'],
  },
})

export const deleteUsersUserIdFeedbackHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'user?': UserSchema })['~standard'] },
})

export const getUsersUserIdPostsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'last_listings_view?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const getUsersUserIdPostsSearchHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      search: 'string',
      'sort_by?': 'string',
      types: 'string',
      sources: 'string',
      'group_ids?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 257500'),
      'date_min?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_max?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'outcomes?': 'string',
      'include_reposts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'end_index?': type('number.integer').describe(
        'The index of the last post being returned (an integer between start_index and num_posts).',
      ),
      'group_ids?': type('string[]').describe(
        "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      ),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'num_posts?': type('number.integer').describe('The total number of posts available.'),
      'page?': type('number.integer').describe('The page number of the posts being returned.'),
      'per_page?': type('number.integer').describe('The number of posts being returned per page.'),
      'posts?': type(PostSearchResultSchema).array(),
      'start_index?': type('number.integer').describe(
        'The index of the first post being returned (an integer between 1 and num_posts).',
      ),
    })['~standard'],
  },
})

export const getUsersUserIdProfileImageHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'default?': 'string' })['~standard'] },
})
