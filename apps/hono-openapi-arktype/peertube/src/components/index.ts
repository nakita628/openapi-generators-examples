import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IdSchema = type('number.integer >= 1').configure({ ref: 'id' })

export type Id = typeof IdSchema.infer

export const UUIDv4Schema = type('string.uuid')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
  .configure({ ref: 'UUIDv4' })

export type UUIDv4 = typeof UUIDv4Schema.infer

export const ShortUUIDSchema = type('string')
  .describe('translation of a uuid v4 with a bigger alphabet to have a shorter uuid')
  .configure({ ref: 'shortUUID' })

export type ShortUUID = typeof ShortUUIDSchema.infer

export const UsernameSchema = type('string')
  .and(/\/^[a-z0-9._]+$\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('immutable name of the user, used to find or mention its actor')
  .configure({ ref: 'username' })

export type Username = typeof UsernameSchema.infer

export const UsernameChannelSchema = type('string')
  .and(/\/^[a-zA-Z0-9\\-_.:]+$\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('immutable name of the channel, used to interact with its actor')
  .configure({ ref: 'usernameChannel' })

export type UsernameChannel = typeof UsernameChannelSchema.infer

export const PasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'password' })

export type Password = typeof PasswordSchema.infer

export const CurrentPasswordSchema = type('string')
  .describe(
    'Password of the authenticated user, required if [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation) is enabled',
  )
  .configure({ ref: 'currentPassword' })

export type CurrentPassword = typeof CurrentPasswordSchema.infer

export const VideoCategorySetSchema = type('number.integer')
  .describe(
    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
  )
  .configure({ ref: 'VideoCategorySet' })

export type VideoCategorySet = typeof VideoCategorySetSchema.infer

export const VideoConstantNumberCategorySchema = type({
  'id?': VideoCategorySetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoConstantNumber-Category' })

export type VideoConstantNumberCategory = typeof VideoConstantNumberCategorySchema.infer

export const VideoLicenceSetSchema = type('number.integer')
  .describe(
    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
  )
  .configure({ ref: 'VideoLicenceSet' })

export type VideoLicenceSet = typeof VideoLicenceSetSchema.infer

export const VideoConstantNumberLicenceSchema = type({
  'id?': VideoLicenceSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoConstantNumber-Licence' })

export type VideoConstantNumberLicence = typeof VideoConstantNumberLicenceSchema.infer

export const VideoLanguageSetSchema = type('string')
  .describe(
    'language id of the video (see [/videos/languages](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlanguages.html))',
  )
  .configure({ ref: 'VideoLanguageSet' })

export type VideoLanguageSet = typeof VideoLanguageSetSchema.infer

export const VideoConstantStringLanguageSchema = type({
  'id?': VideoLanguageSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoConstantString-Language' })

export type VideoConstantStringLanguage = typeof VideoConstantStringLanguageSchema.infer

export const VideoPlaylistPrivacySetSchema = type('1 | 2 | 3')
  .describe(
    'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
  )
  .configure({ ref: 'VideoPlaylistPrivacySet' })

export type VideoPlaylistPrivacySet = typeof VideoPlaylistPrivacySetSchema.infer

export const VideoPlaylistPrivacyConstantSchema = type({
  'id?': VideoPlaylistPrivacySetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoPlaylistPrivacyConstant' })

export type VideoPlaylistPrivacyConstant = typeof VideoPlaylistPrivacyConstantSchema.infer

export const VideoPlaylistTypeSetSchema = type('1 | 2')
  .describe('The video playlist type (Regular = `1`, Watch Later = `2`)')
  .configure({ ref: 'VideoPlaylistTypeSet' })

export type VideoPlaylistTypeSet = typeof VideoPlaylistTypeSetSchema.infer

export const VideoPlaylistTypeConstantSchema = type({
  'id?': VideoPlaylistTypeSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoPlaylistTypeConstant' })

export type VideoPlaylistTypeConstant = typeof VideoPlaylistTypeConstantSchema.infer

export const VideoPrivacySetSchema = type('1 | 2 | 3 | 4 | 5')
  .describe(
    'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
  )
  .configure({ ref: 'VideoPrivacySet' })

export type VideoPrivacySet = typeof VideoPrivacySetSchema.infer

export const VideoPrivacyConstantSchema = type({
  'id?': VideoPrivacySetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoPrivacyConstant' })

export type VideoPrivacyConstant = typeof VideoPrivacyConstantSchema.infer

export const VideoCommentsPolicySetSchema = type('1 | 2 | 3')
  .describe('Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)')
  .configure({ ref: 'VideoCommentsPolicySet' })

export type VideoCommentsPolicySet = typeof VideoCommentsPolicySetSchema.infer

export const VideoCommentsPolicyConstantSchema = type({
  'id?': VideoCommentsPolicySetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoCommentsPolicyConstant' })

export type VideoCommentsPolicyConstant = typeof VideoCommentsPolicyConstantSchema.infer

export const VideoRecommendationScopeSetSchema = type('1 | 2 | 3 | 4')
  .describe(
    'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
  )
  .configure({ ref: 'VideoRecommendationScopeSet' })

export type VideoRecommendationScopeSet = typeof VideoRecommendationScopeSetSchema.infer

export const VideoRecommendationScopeConstantSchema = type({
  'id?': VideoRecommendationScopeSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoRecommendationScopeConstant' })

export type VideoRecommendationScopeConstant = typeof VideoRecommendationScopeConstantSchema.infer

export const VideoAIUsageSetSchema = type('1 | 2 | 3 | 4')
  .describe(
    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
  )
  .configure({ ref: 'VideoAIUsageSet' })

export type VideoAIUsageSet = typeof VideoAIUsageSetSchema.infer

export const VideoAIUsageConstantSchema = type({
  'id?': VideoAIUsageSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoAIUsageConstant' })

export type VideoAIUsageConstant = typeof VideoAIUsageConstantSchema.infer

export const VideoCommercialContentSetSchema = type('1 | 2 | 3')
  .describe(
    '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
  )
  .configure({ ref: 'VideoCommercialContentSet' })

export type VideoCommercialContentSet = typeof VideoCommercialContentSetSchema.infer

export const VideoCommercialContentConstantSchema = type({
  'id?': VideoCommercialContentSetSchema,
  'label?': 'string',
}).configure({ ref: 'VideoCommercialContentConstant' })

export type VideoCommercialContentConstant = typeof VideoCommercialContentConstantSchema.infer

export const BlockStatusSchema = type({
  'accounts?': type({
    '[string]': type({
      'blockedByServer?': 'boolean',
      'blockedByServerSubscription?': 'string',
      'blockedByUser?': 'boolean',
    }),
  }),
  'hosts?': type({
    '[string]': type({
      'blockedByServer?': 'boolean',
      'blockedByServerSubscription?': 'string',
      'blockedByUser?': 'boolean',
    }),
  }),
}).configure({ ref: 'BlockStatus' })

export type BlockStatus = typeof BlockStatusSchema.infer

export const NSFWPolicySchema = type("'display' | 'warn' | 'do_not_list'").configure({
  ref: 'NSFWPolicy',
})

export type NSFWPolicy = typeof NSFWPolicySchema.infer

export const NSFWFlagSchema = type('0 | 1 | 2 | 4')
  .describe(
    '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
  )
  .configure({ ref: 'NSFWFlag' })

export type NSFWFlag = typeof NSFWFlagSchema.infer

export const UserRoleSchema = type('0 | 1 | 2')
  .describe('The user role (Admin = `0`, Moderator = `1`, User = `2`)')
  .configure({ ref: 'UserRole' })

export type UserRole = typeof UserRoleSchema.infer

export const UserAdminFlagsSchema = type('0 | 1')
  .describe('Admin flags for the user (None = `0`, Bypass video blocklist = `1`)')
  .configure({ ref: 'UserAdminFlags' })

export type UserAdminFlags = typeof UserAdminFlagsSchema.infer

export const LiveVideoLatencyModeSchema = type('1 | 2 | 3')
  .describe('The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)')
  .configure({ ref: 'LiveVideoLatencyMode' })

export type LiveVideoLatencyMode = typeof LiveVideoLatencyModeSchema.infer

export const LiveVideoReplaySettingsSchema = type({ 'privacy?': VideoPrivacySetSchema }).configure({
  ref: 'LiveVideoReplaySettings',
})

export type LiveVideoReplaySettings = typeof LiveVideoReplaySettingsSchema.infer

export const VideoChannelActivityActionSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11')
  .describe(
    'The activity action:\n  - CREATE: 1\n  - UPDATE: 2\n  - DELETE: 3\n  - UPDATE_CAPTIONS: 4\n  - UPDATE_CHAPTERS: 5\n  - UPDATE_PASSWORDS: 6\n  - CREATE_STUDIO_TASKS: 7\n  - UPDATE_SOURCE_FILE: 8\n  - UPDATE_ELEMENTS: 9\n  - REMOVE_CHANNEL_OWNERSHIP: 10\n  - CREATE_CHANNEL_OWNERSHIP: 11\n',
  )
  .configure({ ref: 'VideoChannelActivityAction' })

export type VideoChannelActivityAction = typeof VideoChannelActivityActionSchema.infer

export const VideoChannelActivityTargetSchema = type('1 | 2 | 3 | 4 | 5')
  .describe(
    'The activity target:\n  - VIDEO: 1,\n  - PLAYLIST: 2,\n  - CHANNEL: 3,\n  - CHANNEL_SYNC: 4,\n  - VIDEO_IMPORT: 5\n',
  )
  .configure({ ref: 'VideoChannelActivityTarget' })

export type VideoChannelActivityTarget = typeof VideoChannelActivityTargetSchema.infer

export const VideoStateConstantSchema = type({
  'id?': type
    .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)
    .describe(
      'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n- `10`: To move to the file system\n- `11`: Moving to the file system failed\n- `12`: Import failed\n- `13`: To duplicate, the files of another video are being copied\n- `14`: Duplication failed, the files of the other video could not be copied\n- `15`: The studio edition of a video saved as a new video failed\n',
    ),
  'label?': 'string',
}).configure({ ref: 'VideoStateConstant' })

export type VideoStateConstant = typeof VideoStateConstantSchema.infer

export const UserExportStateSchema = type('1 | 2 | 3 | 4')
  .describe(
    'The user export state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  )
  .configure({ ref: 'UserExportState' })

export type UserExportState = typeof UserExportStateSchema.infer

export const UserImportStateSchema = type('1 | 2 | 3 | 4')
  .describe(
    'The user import state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  )
  .configure({ ref: 'UserImportState' })

export type UserImportState = typeof UserImportStateSchema.infer

export const AbuseStateSetSchema = type('1 | 2 | 3')
  .describe('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)')
  .configure({ ref: 'AbuseStateSet' })

export type AbuseStateSet = typeof AbuseStateSetSchema.infer

export const AbuseStateConstantSchema = type({
  'id?': AbuseStateSetSchema,
  'label?': 'string',
}).configure({ ref: 'AbuseStateConstant' })

export type AbuseStateConstant = typeof AbuseStateConstantSchema.infer

export const AbusePredefinedReasonsSchema = type(
  "'violentOrAbusive' | 'hatefulOrAbusive' | 'spamOrMisleading' | 'privacy' | 'rights' | 'serverRules' | 'thumbnails' | 'captions'",
)
  .array()
  .configure({ ref: 'AbusePredefinedReasons' })

export type AbusePredefinedReasons = typeof AbusePredefinedReasonsSchema.infer

export const VideoResolutionSetSchema = type('number.integer')
  .describe(
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  )
  .configure({ ref: 'VideoResolutionSet' })

export type VideoResolutionSet = typeof VideoResolutionSetSchema.infer

export const VideoResolutionConstantSchema = type({
  'id?': VideoResolutionSetSchema,
  'label?': 'string',
})
  .describe('resolutions and their labels for the video')
  .configure({ ref: 'VideoResolutionConstant' })

export type VideoResolutionConstant = typeof VideoResolutionConstantSchema.infer

export const VideoScheduledUpdateSchema = type({
  'privacy?': VideoPrivacySetSchema,
  updateAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When to update the video'),
}).configure({ ref: 'VideoScheduledUpdate' })

export type VideoScheduledUpdate = typeof VideoScheduledUpdateSchema.infer

export const ActorImageSchema = type({
  'path?': type('string | null').describe(
    'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'fileUrl?': type('string').describe('**PeerTube >= 7.1**'),
  'width?': 'number.integer',
  'height?': type('number.integer').describe('**PeerTube >= 7.3**'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ActorImage' })

export type ActorImage = typeof ActorImageSchema.infer

export const AccountSummarySchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'displayName?': 'string',
  'url?': 'string.url',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'avatars?': type(ActorImageSchema).array(),
}).configure({ ref: 'AccountSummary' })

export type AccountSummary = typeof AccountSummarySchema.infer

export const ThumbnailSchema = type({
  'fileUrl?': 'string',
  'width?': 'number.integer',
  'height?': 'number.integer',
  'aspectRatio?': 'string',
}).configure({ ref: 'Thumbnail' })

export type Thumbnail = typeof ThumbnailSchema.infer

export const VideoChannelSummarySchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'displayName?': 'string',
  'url?': 'string.url',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'avatars?': type(ActorImageSchema).array(),
}).configure({ ref: 'VideoChannelSummary' })

export type VideoChannelSummary = typeof VideoChannelSummarySchema.infer

export const VideoSummarySchema = type({
  'id?': IdSchema.describe('object id for the video'),
  'uuid?': UUIDv4Schema.describe(
    'universal identifier for the video, that can be used across instances',
  ),
  'shortUUID?': ShortUUIDSchema,
  'name?': 'string',
  'isLive?': 'boolean',
  'nsfw?': 'boolean',
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'thumbnails?': type(ThumbnailSchema)
    .array()
    .describe('**PeerTube >= 8.1** Array of thumbnails for the video'),
  'channel?': VideoChannelSummarySchema,
}).configure({ ref: 'VideoSummary' })

export type VideoSummary = typeof VideoSummarySchema.infer

export const LiveScheduleSchema = type({
  'startAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the stream is scheduled to air at'),
}).configure({ ref: 'LiveSchedule' })

export type LiveSchedule = typeof LiveScheduleSchema.infer

export const VideoSchema = type({
  'id?': IdSchema.describe('object id for the video'),
  'uuid?': UUIDv4Schema.describe(
    'universal identifier for the video, that can be used across instances',
  ),
  'shortUUID?': ShortUUIDSchema,
  'isLive?': 'boolean',
  'liveSchedules?': type(LiveScheduleSchema).array(),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('time at which the video object was first drafted'),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("last time the video's metadata was modified"),
  'originallyPublishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
    ),
  'category?': VideoConstantNumberCategorySchema.describe(
    'category in which the video is classified',
  ),
  'licence?': VideoConstantNumberLicenceSchema.describe(
    'licence under which the video is distributed',
  ),
  'language?': VideoConstantStringLanguageSchema.describe('main language used in the video'),
  'privacy?': VideoPrivacyConstantSchema.describe('privacy policy used to distribute the video'),
  'truncatedDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('truncated description of the video, written in Markdown.\n'),
  'duration?': type('number.integer').describe('duration of the video in seconds'),
  'aspectRatio?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('**PeerTube >= 6.1** Aspect ratio of the video stream'),
  'isLocal?': 'boolean',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('title of the video'),
  'thumbnailPath?': type('string | null').describe(
    'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'previewPath?': type('string | null').describe(
    'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'thumbnails?': type(ThumbnailSchema)
    .array()
    .describe('**PeerTube >= 8.1** Array of thumbnails for the video'),
  'embedPath?': 'string',
  'views?': 'number.integer',
  'likes?': 'number.integer',
  'dislikes?': 'number.integer',
  'comments?': type('number.integer').describe(
    '**PeerTube >= 7.2** Number of comments on the video',
  ),
  'nsfw?': 'boolean',
  'nsfwFlags?': NSFWFlagSchema,
  'nsfwSummary?': type('string').describe(
    '**PeerTube >= 7.2** More information about the sensitive content of the video',
  ),
  'aiUsage?': VideoAIUsageConstantSchema,
  'commercialContent?': VideoCommercialContentConstantSchema,
  'recommendationScope?': VideoRecommendationScopeConstantSchema,
  'waitTranscoding?': 'boolean | null',
  'state?': VideoStateConstantSchema.describe(
    'represents the internal state of the video processing within the PeerTube instance',
  ),
  'scheduledUpdate?': type(VideoScheduledUpdateSchema).or('null'),
  'blacklisted?': 'boolean | null',
  'blacklistedReason?': 'string | null',
  'account?': AccountSummarySchema,
  'channel?': VideoChannelSummarySchema,
  'userHistory?': type(type({ 'currentTime?': 'number.integer' })).or('null'),
  'captionLanguages?': type('string[]').describe(
    '**PeerTube >= 9.0** Languages of the video captions. Only returned by video lists',
  ),
}).configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const PlaylistElementSchema = type({
  'position?': 'number.integer',
  'startTimestamp?': 'number.integer',
  'stopTimestamp?': 'number.integer',
  'video?': type(VideoSchema).or('null'),
}).configure({ ref: 'PlaylistElement' })

export type PlaylistElement = typeof PlaylistElementSchema.infer

export const FileStorageSchema = type('0 | 1')
  .describe('The file storage type:\n  - `0` File system\n  - `1` Object storage\n')
  .configure({ ref: 'FileStorage' })

export type FileStorage = typeof FileStorageSchema.infer

export const VideoFileSchema = type({
  'id?': IdSchema,
  'magnetUri?': type('string.url')
    .and(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .describe('magnet URI allowing to resolve the video via BitTorrent without a metainfo file'),
  'resolution?': VideoResolutionConstantSchema,
  'size?': type('number.integer').describe('Video file size in bytes'),
  'torrentUrl?': type('string.url').describe('Direct URL of the torrent file'),
  'torrentDownloadUrl?': type('string.url').describe(
    'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
  ),
  'fileUrl?': type('string.url').describe('Direct URL of the video'),
  'playlistUrl?': type('string.url').describe(
    'Playlist URL of the file if it is owned by a playlist',
  ),
  'fileDownloadUrl?': type('string.url').describe(
    'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
  ),
  'fps?': type('number').describe('Frames per second of the video file'),
  'width?': type('number').describe('**PeerTube >= 6.1** Video stream width'),
  'height?': type('number').describe('**PeerTube >= 6.1** Video stream height'),
  'metadataUrl?': type('string.url').describe(
    'URL dereferencing the output of ffprobe on the file',
  ),
  'hasAudio?': type('boolean').describe(
    '**PeerTube >= 6.2** The file container has an audio stream',
  ),
  'hasVideo?': type('boolean').describe(
    '**PeerTube >= 6.2** The file container has a video stream',
  ),
  'storage?': FileStorageSchema,
}).configure({ ref: 'VideoFile' })

export type VideoFile = typeof VideoFileSchema.infer

export const VideoStreamingPlaylistsHLSSchema = type({
  'playlistUrl?': 'string.url',
  'segmentsSha256Url?': 'string.url',
  'files?': type(VideoFileSchema)
    .array()
    .describe(
      'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    ),
  'redundancies?': type(type({ 'baseUrl?': 'string.url' })).array(),
}).configure({ ref: 'VideoStreamingPlaylists-HLS' })

export type VideoStreamingPlaylistsHLS = typeof VideoStreamingPlaylistsHLSSchema.infer

export const VideoStreamingPlaylistsSchema = type(
  type({ 'id?': IdSchema, 'type?': type('1').describe('Playlist type:\n- `1`: HLS\n') }),
)
  .and(VideoStreamingPlaylistsHLSSchema)
  .configure({ ref: 'VideoStreamingPlaylists' })

export type VideoStreamingPlaylists = typeof VideoStreamingPlaylistsSchema.infer

export const VideoInfoSchema = type({
  'id?': 'unknown',
  'uuid?': 'unknown',
  'name?': 'unknown',
  'state?': 'unknown',
}).configure({ ref: 'VideoInfo' })

export type VideoInfo = typeof VideoInfoSchema.infer

export const ServerErrorSchema = type({
  'type?': type('string').describe(
    'URI identifying the error type. `about:blank` when the error has no specific type. Otherwise it links to the corresponding section of the [Errors](https://docs.joinpeertube.org/api-rest-reference/api.html#errors) documentation; the type name itself is also available in `code`.\n',
  ),
  'detail?': 'string',
  'status?': 'number.integer',
  'code?': 'string',
}).configure({ ref: 'ServerError' })

export type ServerError = typeof ServerErrorSchema.infer

export const ActorSchema = type({
  'id?': IdSchema,
  'url?': 'string.url',
  'name?': UsernameSchema.describe('immutable name of the actor, used to find or mention it'),
  'avatars?': type(ActorImageSchema).array(),
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ).describe('server on which the actor is resident'),
  'hostRedundancyAllowed?': type('boolean | null').describe(
    "whether this actor's host allows redundancy of its videos",
  ),
  'followingCount?': type('number.integer >= 0').describe(
    'number of actors subscribed to by this actor, as seen by this instance',
  ),
  'followersCount?': type('number.integer >= 0').describe(
    'number of followers of this actor, as seen by this instance',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Actor' })

export type Actor = typeof ActorSchema.infer

export const AccountSchema = type(ActorSchema)
  .and(
    type({
      'userId?': type(IdSchema).or('null').describe('object id for the user tied to this account'),
      'displayName?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('editable name of the account, displayed in its representations'),
      'description?': type('string | null').describe(
        "text or bio displayed on the account's profile",
      ),
    }),
  )
  .configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const VideoChannelSchema = type(ActorSchema)
  .and(
    type({
      'displayName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('editable name of the channel, displayed in its representations'),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      ).or('null'),
      'support?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      )
        .or('null')
        .describe(
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        ),
      'publicEmail?': type('string.email | null').describe(
        'Public email visible in podcast RSS feeds',
      ),
      'isLocal?': 'boolean',
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'banners?': type(ActorImageSchema).array(),
      'ownerAccount?': AccountSchema,
      'videosCount?': type('number.integer').describe('only included when `withStats` is true'),
      'viewsPerDay?': type(
        type({
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'views?': 'number.integer',
        }),
      )
        .array()
        .describe(
          'only included when `withStats` is true. Chronologically ordered, spans the whole `statsDays` range. Each point aggregates `viewsGroupInterval` worth of views, starting at `date`\n',
        ),
      'viewsGroupInterval?': type("'day' | 'week' | 'month'").describe(
        'bucket size of `viewsPerDay`, only included when `withStats` is true',
      ),
      'totalViews?': type('number.integer').describe(
        'lifetime views of all the channel videos, only included when `withStats` is true',
      ),
    }),
  )
  .configure({ ref: 'VideoChannel' })

export type VideoChannel = typeof VideoChannelSchema.infer

export const VideoDetailsSchema = type(VideoSchema)
  .and(
    type({
      'viewers?': type('number.integer').describe(
        'If the video is a live, you have the amount of current viewers',
      ),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      )
        .or('null')
        .describe('full description of the video, written in Markdown.\n'),
      'support?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      )
        .or('null')
        .describe('A text tell the audience how to support the video creator'),
      'channel?': VideoChannelSchema,
      'account?': AccountSchema,
      'tags?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        ).array(),
      ).and(type('1 <= unknown[] <= 5')),
      'commentsPolicy?': VideoCommentsPolicyConstantSchema,
      'downloadEnabled?': 'boolean',
      'inputFileUpdatedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Latest input file update. Null if the file has never been replaced since the original upload',
        ),
      'trackerUrls?': type('string.url[]').describe(
        'WebTorrent (`ws://` or `wss://`) and BitTorrent (`http://` or `https://`) trackers of the video\n',
      ),
      'files?': type(VideoFileSchema)
        .array()
        .describe(
          'Web compatible video files. If Web Video is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        ),
      'streamingPlaylists?': type(VideoStreamingPlaylistsSchema)
        .array()
        .describe(
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        ),
    }),
  )
  .configure({ ref: 'VideoDetails' })

export type VideoDetails = typeof VideoDetailsSchema.infer

export const FileRedundancyInformationSchema = type({
  'id?': IdSchema,
  'fileUrl?': 'string.url',
  'strategy?': "'manual' | 'most-views' | 'trending' | 'recently-added'",
  'size?': 'number.integer',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'FileRedundancyInformation' })

export type FileRedundancyInformation = typeof FileRedundancyInformationSchema.infer

export const VideoRedundancySchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'url?': 'string.url',
  'uuid?': UUIDv4Schema,
  'redundancies?': type({ 'streamingPlaylists?': type(FileRedundancyInformationSchema).array() }),
}).configure({ ref: 'VideoRedundancy' })

export type VideoRedundancy = typeof VideoRedundancySchema.infer

export const BlocklistSubscriptionSummarySchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'BlocklistSubscriptionSummary' })

export type BlocklistSubscriptionSummary = typeof BlocklistSubscriptionSummarySchema.infer

export const AccountBlockSchema = type({
  'byAccount?': AccountSchema,
  'blockedAccount?': AccountSchema,
  'blocklistSubscription?': type(BlocklistSubscriptionSummarySchema).or('null'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AccountBlock' })

export type AccountBlock = typeof AccountBlockSchema.infer

export const ServerBlockSchema = type({
  'byAccount?': AccountSchema,
  'blockedServer?': type({
    'host?': type(
      /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
    ),
  }),
  'blocklistSubscription?': type(BlocklistSubscriptionSummarySchema).or('null'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ServerBlock' })

export type ServerBlock = typeof ServerBlockSchema.infer

export const BlocklistSubscriptionSchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'url?': 'string.url',
  'mutedAccountsCount?': 'number.integer >= 0',
  'mutedServersCount?': 'number.integer >= 0',
  'lastSyncAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'BlocklistSubscription' })

export type BlocklistSubscription = typeof BlocklistSubscriptionSchema.infer

export const BlocklistLogSchema = type({
  'id?': IdSchema,
  'action?': "'add' | 'delete'",
  'target?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'BlocklistLog' })

export type BlocklistLog = typeof BlocklistLogSchema.infer

export const AutoMuteListSchema = type({
  'name?': 'string',
  'actions?': type(
    type({
      'type?': "'block' | 'unblock'",
      'target?': 'string',
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  ).array(),
}).configure({ ref: 'AutoMuteList' })

export type AutoMuteList = typeof AutoMuteListSchema.infer

export const CommentAutoTagPoliciesSchema = type({
  'review?': type('string[]').describe(
    'Auto tags that automatically set the comment in review state',
  ),
}).configure({ ref: 'CommentAutoTagPolicies' })

export type CommentAutoTagPolicies = typeof CommentAutoTagPoliciesSchema.infer

export const VideoAutoTagPoliciesSchema = type({
  'autoBlock?': type('string[]').describe(
    'Auto tags that will automatically block videos matching these tags',
  ),
}).configure({ ref: 'VideoAutoTagPolicies' })

export type VideoAutoTagPolicies = typeof VideoAutoTagPoliciesSchema.infer

export const AutomaticTagAvailableSchema = type({
  'available?': type(
    type({
      'name?': type('string').describe('tag name'),
      'type?': "'core' | 'watched-words-list'",
    }),
  )
    .array()
    .describe(
      'Available auto tags that can be used to filter objects or set a comment in review state',
    ),
}).configure({ ref: 'AutomaticTagAvailable' })

export type AutomaticTagAvailable = typeof AutomaticTagAvailableSchema.infer

export const VideoImportStateConstantSchema = type({
  'id?': type('1 | 2 | 3 | 4 | 5 | 6').describe(
    'The video import state (Pending = `1`, Success = `2`, Failed = `3`, Rejected = `4`, Cancelled = `5`, Processing = `6`)\n',
  ),
  'label?': 'string',
}).configure({ ref: 'VideoImportStateConstant' })

export type VideoImportStateConstant = typeof VideoImportStateConstantSchema.infer

export const AddVideoPasswordsSchema = type('unknown[]')
  .and(type('unknown[] <= 100'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .configure({ ref: 'AddVideoPasswords' })

export type AddVideoPasswords = typeof AddVideoPasswordsSchema.infer

export const VideoUploadRequestCommonSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('Video name'),
  channelId: type('number.integer >= 1').describe('Channel id that will contain this video'),
  'privacy?': VideoPrivacySetSchema,
  'category?': VideoCategorySetSchema,
  'licence?': VideoLicenceSetSchema,
  'language?': VideoLanguageSetSchema,
  'description?': type('string').describe('Video description'),
  'waitTranscoding?': type('boolean').describe(
    'Whether or not we wait transcoding before publish the video',
  ),
  'generateTranscription?': type('boolean').describe(
    '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
  ),
  'support?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('A text tell the audience how to support the video creator'),
  'nsfw?': type('boolean').describe('Whether or not this video contains sensitive content'),
  'nsfwSummary?': type('unknown').describe(
    'More information about the sensitive content of the video',
  ),
  'nsfwFlags?': NSFWFlagSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 5'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Video tags (maximum 5 tags each between 2 and 30 characters)'),
  'commentsPolicy?': VideoCommentsPolicySetSchema,
  'recommendationScope?': VideoRecommendationScopeSetSchema,
  'aiUsage?': VideoAIUsageSetSchema,
  'commercialContent?': VideoCommercialContentSetSchema,
  'downloadEnabled?': type('boolean').describe('Enable or disable downloading for this video'),
  'originallyPublishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the content was originally published'),
  'scheduleUpdate?': VideoScheduledUpdateSchema,
  'thumbnailfile?': type('File').describe('Video thumbnail file'),
  'previewfile?': type('File').describe('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
  'videoPasswords?': AddVideoPasswordsSchema,
}).configure({ ref: 'VideoUploadRequestCommon' })

export type VideoUploadRequestCommon = typeof VideoUploadRequestCommonSchema.infer

export const VideoCreateImportSchema = type(
  type(type(type({ targetUrl: 'unknown' })).or(type({ magnetUri: 'unknown' }))).or(
    type({ torrentfile: 'unknown' }),
  ),
)
  .and(VideoUploadRequestCommonSchema)
  .configure({ ref: 'VideoCreateImport' })

export type VideoCreateImport = typeof VideoCreateImportSchema.infer

export const VideoImportSchema = type({
  'id?': IdSchema,
  'targetUrl?': type('string.url').describe("remote URL where to find the import's source video"),
  'magnetUri?': type('string.url')
    .and(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .describe("magnet URI allowing to resolve the import's source video"),
  'torrentfile?': type('File').describe('Torrent file containing only the video file'),
  'torrentName?': 'string',
  'state?': VideoImportStateConstantSchema,
  'error?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'video?': type(VideoSchema).or('null'),
}).configure({ ref: 'VideoImport' })

export type VideoImport = typeof VideoImportSchema.infer

export const VideoImportsListSchema = type({
  'total?': 'number.integer',
  'data?': type(type(VideoImportSchema).array()).and(type('unknown[] <= 100')),
}).configure({ ref: 'VideoImportsList' })

export type VideoImportsList = typeof VideoImportsListSchema.infer

export const AbuseSchema = type({
  'id?': IdSchema,
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
  'predefinedReasons?': AbusePredefinedReasonsSchema,
  'reporterAccount?': AccountSchema,
  'state?': AbuseStateConstantSchema,
  'moderationComment?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
  'video?': type({
    'id?': 'number.integer',
    'uuid?': UUIDv4Schema,
    'shortUUID?': ShortUUIDSchema,
    'name?': 'string',
    'nsfw?': 'boolean',
    'startAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'endAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'deleted?': 'boolean',
    'blacklisted?': 'boolean',
    'thumbnailPath?': type('string | null').describe(
      'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
    ),
    'thumbnails?': type(ThumbnailSchema)
      .array()
      .describe('**PeerTube >= 8.1** Array of thumbnails for the video'),
    'channel?': VideoChannelSchema,
  }),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Abuse' })

export type Abuse = typeof AbuseSchema.infer

export const AbuseMessageSchema = type({
  'id?': IdSchema,
  'message?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
  'byModerator?': 'boolean',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'account?': AccountSummarySchema,
}).configure({ ref: 'AbuseMessage' })

export type AbuseMessage = typeof AbuseMessageSchema.infer

export const VideoBlacklistSchema = type({
  'id?': IdSchema,
  'reason?': type('string').describe('Reason for the block (public)'),
  'internalNote?': type('string').describe('Internal note for moderators/admins'),
  'unfederated?': 'boolean',
  'type?': type('number.integer').describe(
    '- `1`: manual block - `2`: automatic block by instance policy - `3`: automatic block by auto-tag policy\n',
  ),
  'video?': VideoSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'VideoBlacklist' })

export type VideoBlacklist = typeof VideoBlacklistSchema.infer

export const VideoBlacklistCreateSchema = type({
  'reason?': type('string').describe('Reason for the block (public)'),
  'unfederate?': type('boolean').describe('Whether to unfederate the video'),
  'internalNote?': type('string').describe('Internal note for moderators/admins'),
}).configure({ ref: 'VideoBlacklistCreate' })

export type VideoBlacklistCreate = typeof VideoBlacklistCreateSchema.infer

export const VideoBlacklistUpdateSchema = type({
  'reason?': type('string').describe('Reason for the block (displayed publicly)'),
  'internalNote?': type('string').describe('Internal note for moderators/admins'),
}).configure({ ref: 'VideoBlacklistUpdate' })

export type VideoBlacklistUpdate = typeof VideoBlacklistUpdateSchema.infer

export const ChangeOwnershipStateSchema = type('1 | 2 | 3')
  .describe('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)')
  .configure({ ref: 'ChangeOwnershipState' })

export type ChangeOwnershipState = typeof ChangeOwnershipStateSchema.infer

export const ChangeOwnershipSchema = type({
  'id?': IdSchema,
  'state?': type({ 'id?': ChangeOwnershipStateSchema, 'label?': 'string' }),
  'initiatorAccount?': AccountSchema,
  'nextOwnerAccount?': AccountSchema,
  'video?': VideoSummarySchema,
  'videoChannel?': VideoChannelSummarySchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Representation of a ownership change')
  .configure({ ref: 'ChangeOwnership' })

export type ChangeOwnership = typeof ChangeOwnershipSchema.infer

export const VideoPlaylistSchema = type({
  'id?': IdSchema,
  'uuid?': UUIDv4Schema,
  'shortUUID?': ShortUUIDSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'isLocal?': 'boolean',
  'videosLength?': 'number.integer >= 0',
  'thumbnailPath?': type('string | null').describe(
    'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'thumbnails?': type(ThumbnailSchema)
    .array()
    .describe('**PeerTube >= 8.1** Array of thumbnails for the playlist'),
  'privacy?': VideoPlaylistPrivacyConstantSchema,
  'type?': VideoPlaylistTypeConstantSchema,
  'ownerAccount?': AccountSummarySchema,
  'videoChannel?': VideoChannelSummarySchema,
  'videoChannelPosition?': type('number.integer >= 1').describe(
    'Position of the playlist in the channel',
  ),
}).configure({ ref: 'VideoPlaylist' })

export type VideoPlaylist = typeof VideoPlaylistSchema.infer

export const VideoCommentSchema = type({
  'id?': IdSchema,
  'url?': 'string.url',
  'text?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the comment'),
  'threadId?': IdSchema,
  'inReplyToCommentId?': type(IdSchema).or('null'),
  'videoId?': 'unknown',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'isDeleted?': 'boolean',
  'heldForReview?': 'boolean',
  'totalRepliesFromVideoAuthor?': 'number.integer >= 0',
  'totalReplies?': 'number.integer >= 0',
  'account?': AccountSchema,
}).configure({ ref: 'VideoComment' })

export type VideoComment = typeof VideoCommentSchema.infer

export const VideoCommentThreadTreeSchema = scope({
  VideoCommentSchema: VideoCommentSchema,
  VideoCommentThreadTreeSchema: {
    'comment?': 'VideoCommentSchema',
    'children?': [
      'VideoCommentThreadTreeSchema[]',
      '@',
      'Direct replies of `comment`. The server truncates the tree in depth (see the `maxDepth` parameter) and in width, so this array may contain less elements than `totalChildren`. Missing replies can be fetched using `GET /api/v1/videos/{id}/comments/{commentId}/replies`\n',
    ],
    'totalChildren?': [
      'number.integer >= 0',
      '@',
      'Total number of direct replies of `comment` the current user can see',
    ],
  },
})
  .export()
  .VideoCommentThreadTreeSchema.configure({ ref: 'VideoCommentThreadTree' })

export type VideoCommentThreadTree = typeof VideoCommentThreadTreeSchema.infer

export const VideoCommentForOwnerOrAdminSchema = type({
  'id?': IdSchema,
  'url?': 'unknown',
  'text?': 'unknown',
  'heldForReview?': 'unknown',
  'threadId?': IdSchema,
  'inReplyToCommentId?': 'unknown',
  'createdAt?': 'unknown',
  'updatedAt?': 'unknown',
  'account?': AccountSchema,
  'video?': VideoInfoSchema,
  'automaticTags?': 'string[]',
}).configure({ ref: 'VideoCommentForOwnerOrAdmin' })

export type VideoCommentForOwnerOrAdmin = typeof VideoCommentForOwnerOrAdminSchema.infer

export const StoryboardSchema = type({
  'storyboardPath?': type('string | null').describe(
    'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'fileUrl?': type('string').describe('**PeerTube >= 7.1**'),
  'totalHeight?': 'number.integer',
  'totalWidth?': 'number.integer',
  'spriteHeight?': 'number.integer',
  'spriteWidth?': 'number.integer',
  'spriteDuration?': 'number.integer',
}).configure({ ref: 'Storyboard' })

export type Storyboard = typeof StoryboardSchema.infer

export const VideoCaptionSchema = type({
  'language?': VideoConstantStringLanguageSchema,
  'automaticallyGenerated?': 'boolean',
  'captionPath?': type('string | null').describe(
    'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
  ),
  'fileUrl?': type('string').describe('**PeerTube >= 7.1**'),
  'm3u8Url?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'VideoCaption' })

export type VideoCaption = typeof VideoCaptionSchema.infer

export const VideoChaptersSchema = type({
  'chapters?': type({ 'title?': 'string', 'timecode?': 'number.integer' }),
}).configure({ ref: 'VideoChapters' })

export type VideoChapters = typeof VideoChaptersSchema.infer

export const PodcastChaptersSchema = type({
  'version?': 'string',
  'chapters?': type(
    type({
      'startTime?': type('number.integer').describe('Start of the chapter, in seconds'),
      'title?': 'string',
    }),
  ).array(),
})
  .describe(
    'Podcasting 2.0 JSON chapters, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/examples/chapters/jsonChapters.md',
  )
  .configure({ ref: 'PodcastChapters' })

export type PodcastChapters = typeof PodcastChaptersSchema.infer

export const VideoSourceSchema = type({
  'inputFilename?': type('string').describe('Uploaded/imported filename'),
  'fileDownloadUrl?': type('string').describe(
    '**PeerTube >= 6.1** If enabled by the admin, the video source file is kept on the server and can be downloaded by the owner',
  ),
  'resolution?': VideoResolutionConstantSchema.describe('**PeerTube >= 6.1**'),
  'size?': type('number.integer').describe('**PeerTube >= 6.1** Video file size in bytes'),
  'fps?': type('number').describe('**PeerTube >= 6.1** Frames per second of the video file'),
  'width?': type('number.integer').describe('**PeerTube >= 6.1** Video stream width'),
  'height?': type('number.integer').describe('**PeerTube >= 6.1** Video stream height'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'VideoSource' })

export type VideoSource = typeof VideoSourceSchema.infer

export const ActorInfoSchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'displayName?': 'string',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'avatars?': type(ActorImageSchema).array(),
}).configure({ ref: 'ActorInfo' })

export type ActorInfo = typeof ActorInfoSchema.infer

export const VideoStatsUserAgentDeviceSchema = type(
  "'console' | 'embedded' | 'mobile' | 'smarttv' | 'tablet' | 'wearable' | 'xr' | 'desktop'",
).configure({ ref: 'VideoStatsUserAgentDevice' })

export type VideoStatsUserAgentDevice = typeof VideoStatsUserAgentDeviceSchema.infer

export const UserViewingVideoSchema = type({
  currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
  'viewEvent?': type("'seek'").describe(
    'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
  ),
  'sessionId?': type('string').describe(
    'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
  ),
  'client?': type('string').describe(
    'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
  ),
  'device?': VideoStatsUserAgentDeviceSchema.describe(
    'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
  ),
  'operatingSystem?': type('string').describe(
    'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
  ),
}).configure({ ref: 'UserViewingVideo' })

export type UserViewingVideo = typeof UserViewingVideoSchema.infer

export const VideoStatsOverallSchema = type({
  'averageWatchTime?': 'number',
  'totalWatchTime?': 'number',
  'viewersPeak?': 'number',
  'totalViewers?': 'number',
  'viewersPeakDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'countries?': type(type({ 'isoCode?': 'string', 'viewers?': 'number' })).array(),
  'subdivisions?': type(type({ 'name?': 'string', 'viewers?': 'number' })).array(),
}).configure({ ref: 'VideoStatsOverall' })

export type VideoStatsOverall = typeof VideoStatsOverallSchema.infer

export const VideoStatsUserAgentSchema = type({
  'clients?': type(type({ 'name?': 'string', 'viewers?': 'number' })).array(),
  'devices?': type(
    type({ 'name?': VideoStatsUserAgentDeviceSchema, 'viewers?': 'number' }),
  ).array(),
  'operatingSystem?': type(type({ 'name?': 'string', 'viewers?': 'number' })).array(),
}).configure({ ref: 'VideoStatsUserAgent' })

export type VideoStatsUserAgent = typeof VideoStatsUserAgentSchema.infer

export const VideoStatsRetentionSchema = type({
  'data?': type(type({ 'second?': 'number', 'retentionPercent?': 'number' })).array(),
}).configure({ ref: 'VideoStatsRetention' })

export type VideoStatsRetention = typeof VideoStatsRetentionSchema.infer

export const VideoStatsTimeserieSchema = type({
  'data?': type(type({ 'date?': 'string', 'value?': 'number' })).array(),
}).configure({ ref: 'VideoStatsTimeserie' })

export type VideoStatsTimeserie = typeof VideoStatsTimeserieSchema.infer

export const ServerConfigSchema = type({
  'instance?': type({
    'name?': 'string',
    'shortDescription?': 'string',
    'defaultClientRoute?': 'string',
    'isNSFW?': 'boolean',
    'defaultNSFWPolicy?': 'string',
    'serverCountry?': 'string',
    'defaultLanguage?': 'string',
    'support?': type({ 'text?': 'string' }),
    'social?': type({
      'externalLink?': 'string',
      'mastodonLink?': 'string',
      'blueskyLink?': 'string',
      'xLink?': 'string',
    }),
    'customizations?': type({ 'javascript?': 'string', 'css?': 'string' }),
    'avatars?': type(ActorImageSchema).array(),
    'banners?': type(ActorImageSchema).array(),
  }),
  'search?': type({ 'remoteUri?': type({ 'users?': 'boolean', 'anonymous?': 'boolean' }) }),
  'plugin?': type({ 'registered?': 'string[]' }),
  'theme?': type({ 'registered?': 'string[]' }),
  'email?': type({ 'enabled?': 'boolean' }),
  'contactForm?': type({ 'enabled?': 'boolean' }),
  'serverVersion?': 'string',
  'serverCommit?': 'string',
  'signup?': type({
    'allowed?': 'boolean',
    'allowedForCurrentIP?': 'boolean',
    'requiresEmailVerification?': 'boolean',
  }),
  'transcoding?': type({
    'hls?': type({ 'enabled?': 'boolean' }),
    'web_videos?': type({ 'enabled?': 'boolean' }),
    'enabledResolutions?': type(VideoResolutionSetSchema).array(),
  }),
  'live?': type({
    'enabled?': 'boolean',
    'allowReplay?': 'boolean',
    'dvr?': type({
      'maxWindow?': type('number.integer >= 0').describe(
        '**PeerTube >= 8.2** Max DVR window of a live, in seconds. `0` means DVR is disabled on the instance\n',
      ),
    }),
    'latencySetting?': type({ 'enabled?': 'boolean' }),
    'maxDuration?': type('number.integer').describe(
      'Max duration of a live, in milliseconds. `-1` means no limit',
    ),
    'maxInstanceLives?': type('number.integer').describe(
      'Max number of concurrent lives on the instance. `-1` means no limit',
    ),
    'maxUserLives?': type('number.integer').describe(
      'Max number of concurrent lives per user. `-1` means no limit',
    ),
    'transcoding?': type({
      'enabled?': 'boolean',
      'enabledResolutions?': type(VideoResolutionSetSchema).array(),
    }),
    'rtmp?': type({ 'port?': 'number.integer' }),
  }),
  'import?': type({
    'videos?': type({
      'http?': type({ 'enabled?': 'boolean' }),
      'torrent?': type({ 'enabled?': 'boolean' }),
    }),
    'videoChannelSynchronization?': type({ 'enabled?': 'boolean' }),
    'users?': type({
      'enabled?': 'boolean',
      'resumableUpload?': type({
        'minChunkSize?': type('number').describe(
          'In bytes. Minimum size of a user archive import chunk (except the last one), `0` if there is no minimum',
        ),
      }),
    }),
  }),
  'export?': type({
    'users?': type({
      'enabled?': 'boolean',
      'exportExpiration?': type('number').describe('In milliseconds'),
      'maxUserVideoQuota?': type('number').describe('In bytes'),
    }),
  }),
  'autoBlacklist?': type({ 'videos?': type({ 'ofUsers?': type({ 'enabled?': 'boolean' }) }) }),
  'blocklist?': type({ 'publicLog?': type({ 'enabled?': 'boolean' }) }),
  'avatar?': type({
    'file?': type({ 'size?': type({ 'max?': 'number.integer' }) }),
    'extensions?': 'string[]',
  }),
  'video?': type({
    'image?': type({ 'extensions?': 'string[]', 'size?': type({ 'max?': 'number.integer' }) }),
    'file?': type({ 'extensions?': 'string[]' }),
  }),
  'videoCaption?': type({
    'file?': type({ 'size?': type({ 'max?': 'number.integer' }), 'extensions?': 'string[]' }),
  }),
  'user?': type({
    'videoQuota?': type('number.integer').describe('In bytes'),
    'videoQuotaDaily?': type('number.integer').describe('In bytes'),
  }),
  'trending?': type({ 'videos?': type({ 'intervalDays?': 'number.integer' }) }),
  'tracker?': type({ 'enabled?': 'boolean' }),
  'followings?': type({
    'instance?': type({ 'autoFollowIndex?': type({ 'indexUrl?': 'string.url' }) }),
  }),
  'federation?': type({ 'enabled?': 'boolean' }),
  'homepage?': type({ 'enabled?': 'boolean' }),
  'openTelemetry?': type({
    'metrics?': type({
      'enabled?': 'boolean',
      'playbackStatsInterval?': type('number').describe('Milliseconds'),
    }),
  }).describe('PeerTube >= 6.1'),
  'views?': type({
    'videos?': type({
      'countViewAfter?': type('number').describe('Milliseconds'),
      'watchingInterval?': type({
        'anonymous?': type('number').describe('Milliseconds'),
        'users?': type('number').describe('Milliseconds'),
      }),
    }),
  }).describe('PeerTube >= 6.1'),
}).configure({ ref: 'ServerConfig' })

export type ServerConfig = typeof ServerConfigSchema.infer

export const SendClientLogSchema = type({
  message: 'string',
  url: type('string').describe('URL of the current user page'),
  level: "'error' | 'warn'",
  'stackTrace?': type('string').describe('Stack trace of the error if there is one'),
  'userAgent?': type('string').describe('User agent of the web browser that sends the message'),
  'meta?': type('string').describe('Additional information regarding this log'),
}).configure({ ref: 'SendClientLog' })

export type SendClientLog = typeof SendClientLogSchema.infer

export const ServerStatsSchema = type({
  'totalUsers?': 'number',
  'totalDailyActiveUsers?': 'number',
  'totalWeeklyActiveUsers?': 'number',
  'totalMonthlyActiveUsers?': 'number',
  'totalModerators?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled total moderators stats',
  ),
  'totalAdmins?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled total admins stats',
  ),
  'totalLocalVideos?': 'number',
  'totalLocalVideoViews?': type('number').describe('Total video views made on the instance'),
  'totalLocalVideoDownloads?': type('number').describe(
    'Total video downloads made on the instance',
  ),
  'totalLocalVideoComments?': type('number').describe('Total comments made by local users'),
  'totalLocalVideoFilesSize?': 'number',
  'totalVideos?': 'number',
  'totalVideoComments?': 'number',
  'totalLocalVideoChannels?': 'number',
  'totalLocalDailyActiveVideoChannels?': 'number',
  'totalLocalWeeklyActiveVideoChannels?': 'number',
  'totalLocalMonthlyActiveVideoChannels?': 'number',
  'totalLocalPlaylists?': 'number',
  'totalInstanceFollowers?': 'number',
  'totalInstanceFollowing?': 'number',
  'videosRedundancy?': type(
    type({
      'strategy?': 'string',
      'totalSize?': 'number',
      'totalUsed?': 'number',
      'totalVideoFiles?': 'number',
      'totalVideos?': 'number',
    }),
  ).array(),
  'totalActivityPubMessagesProcessed?': 'number',
  'totalActivityPubMessagesSuccesses?': 'number',
  'totalActivityPubMessagesErrors?': 'number',
  'activityPubMessagesProcessedPerSecond?': 'number',
  'totalActivityPubMessagesWaiting?': 'number',
  'averageRegistrationRequestResponseTimeMs?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
  ),
  'totalRegistrationRequestsProcessed?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
  ),
  'totalRegistrationRequests?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
  ),
  'averageAbuseResponseTimeMs?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
  ),
  'totalAbusesProcessed?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
  ),
  'totalAbuses?': type('number').describe(
    '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
  ),
}).configure({ ref: 'ServerStats' })

export type ServerStats = typeof ServerStatsSchema.infer

export const ServerConfigAboutSchema = type({
  'instance?': type({
    'name?': 'string',
    'shortDescription?': 'string',
    'description?': 'string',
    'terms?': 'string',
    'codeOfConduct?': 'string',
    'hardwareInformation?': 'string',
    'creationReason?': 'string',
    'moderationInformation?': 'string',
    'administrator?': 'string',
    'maintenanceLifetime?': 'string',
    'businessModel?': 'string',
    'support?': type({ 'text?': 'string' }),
    'languages?': 'string[]',
    'categories?': 'number.integer[]',
    'avatars?': type(ActorImageSchema).array(),
    'banners?': type(ActorImageSchema).array(),
  }),
}).configure({ ref: 'ServerConfigAbout' })

export type ServerConfigAbout = typeof ServerConfigAboutSchema.infer

export const InstanceTranslationSchema = type({
  'language?': type('string').describe('Locale of the web interface'),
  'shortDescription?': 'string',
  'description?': 'string',
  'terms?': 'string',
  'codeOfConduct?': 'string',
  'moderationInformation?': 'string',
  'administrator?': 'string',
  'creationReason?': 'string',
  'maintenanceLifetime?': 'string',
  'businessModel?': 'string',
  'hardwareInformation?': 'string',
  'supportText?': 'string',
}).configure({ ref: 'InstanceTranslation' })

export type InstanceTranslation = typeof InstanceTranslationSchema.infer

export const ServerConfigCustomSchema = type({
  'instance?': type({
    'name?': 'string',
    'shortDescription?': 'string',
    'description?': 'string',
    'terms?': 'string',
    'codeOfConduct?': 'string',
    'creationReason?': 'string',
    'moderationInformation?': 'string',
    'administrator?': 'string',
    'maintenanceLifetime?': 'string',
    'businessModel?': 'string',
    'hardwareInformation?': 'string',
    'translations?': type(InstanceTranslationSchema)
      .array()
      .describe(
        'Translations of the instance information. Empty fields fall back to the default instance information',
      ),
    'languages?': 'string[]',
    'categories?': 'number[]',
    'isNSFW?': 'boolean',
    'defaultNSFWPolicy?': 'string',
    'serverCountry?': 'string',
    'support?': type({ 'text?': 'string' }),
    'social?': type({
      'externalLink?': 'string',
      'mastodonLink?': 'string',
      'blueskyLink?': 'string',
      'xLink?': 'string',
    }),
    'defaultClientRoute?': 'string',
    'customizations?': type({ 'javascript?': 'string', 'css?': 'string' }),
  }),
  'theme?': type({ 'default?': 'string' }),
  'services?': type({ 'twitter?': type({ 'username?': 'string' }) }),
  'cache?': type({
    'previews?': type({ 'size?': 'number.integer' }),
    'captions?': type({ 'size?': 'number.integer' }),
  }),
  'signup?': type({
    'enabled?': 'boolean',
    'limit?': 'number.integer',
    'requiresEmailVerification?': 'boolean',
  }),
  'admin?': type({ 'email?': 'string.email' }),
  'contactForm?': type({ 'enabled?': 'boolean' }),
  'user?': type({ 'videoQuota?': 'number.integer', 'videoQuotaDaily?': 'number.integer' }).describe(
    'Settings that apply to new users, if registration is enabled',
  ),
  'transcoding?': type({
    'enabled?': 'boolean',
    'originalFile?': type({ 'keep?': 'boolean' }),
    'allowAdditionalExtensions?': type('boolean').describe(
      'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
    ),
    'allowAudioFiles?': type('boolean').describe(
      'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
    ),
    'threads?': type('number.integer').describe(
      'Amount of threads used by ffmpeg for 1 transcoding job',
    ),
    'concurrency?': type('number').describe('Amount of transcoding jobs to execute in parallel'),
    'profile?': type("'default'").describe(
      "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
    ),
    'resolutions?': type({
      '0p?': 'boolean',
      '144p?': 'boolean',
      '240p?': 'boolean',
      '360p?': 'boolean',
      '480p?': 'boolean',
      '720p?': 'boolean',
      '1080p?': 'boolean',
      '1440p?': 'boolean',
      '2160p?': 'boolean',
    }).describe('Resolutions to transcode _new videos_ to'),
    'web_videos?': type({ 'enabled?': 'boolean' }).describe('Web Video specific settings'),
    'hls?': type({ 'enabled?': 'boolean', 'splitAudioAndVideo?': 'boolean' }).describe(
      'HLS specific settings',
    ),
  }).describe('Settings pertaining to transcoding jobs'),
  'import?': type({
    'videos?': type({
      'http?': type({ 'enabled?': 'boolean' }),
      'torrent?': type({ 'enabled?': 'boolean' }),
    }),
    'video_channel_synchronization?': type({ 'enabled?': 'boolean' }),
  }),
  'autoBlacklist?': type({ 'videos?': type({ 'ofUsers?': type({ 'enabled?': 'boolean' }) }) }),
  'blocklist?': type({ 'publicLog?': type({ 'enabled?': 'boolean' }) }),
  'followers?': type({
    'instance?': type({ 'enabled?': 'boolean', 'manualApproval?': 'boolean' }),
  }),
  'storyboard?': type({ 'enabled?': 'boolean' }),
  'defaults?': type({
    'publish?': type({
      'downloadEnabled?': 'boolean',
      'commentsPolicy?': VideoCommentsPolicySetSchema,
      'recommendationScope?': VideoRecommendationScopeSetSchema,
      'privacy?': VideoPrivacySetSchema,
      'licence?': VideoLicenceSetSchema,
    }),
    'p2p?': type({
      'webapp?': type({ 'enabled?': 'boolean' }),
      'embed?': type({ 'enabled?': 'boolean' }),
    }),
    'player?': type({ 'autoPlay?': 'boolean' }),
  }),
}).configure({ ref: 'ServerConfigCustom' })

export type ServerConfigCustom = typeof ServerConfigCustomSchema.infer

export const CustomHomepageSchema = type({ 'content?': 'string' }).configure({
  ref: 'CustomHomepage',
})

export type CustomHomepage = typeof CustomHomepageSchema.infer

export const FollowSchema = type({
  'id?': IdSchema,
  'follower?': ActorSchema,
  'following?': ActorSchema,
  'score?': type('number').describe(
    'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
  ),
  'state?': "'pending' | 'accepted'",
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Follow' })

export type Follow = typeof FollowSchema.infer

export const PredefinedAbuseReasonsSchema = type(
  type(
    "'violentOrAbusive' | 'hatefulOrAbusive' | 'spamOrMisleading' | 'privacy' | 'rights' | 'serverRules' | 'thumbnails' | 'captions'",
  ).array(),
)
  .and(type('unknown[] <= 8'))
  .describe('Reason categories that help triage reports')
  .configure({ ref: 'PredefinedAbuseReasons' })

export type PredefinedAbuseReasons = typeof PredefinedAbuseReasonsSchema.infer

export const JobTypeSchema = type
  .enumerated(
    'activitypub-cleaner',
    'activitypub-follow',
    'activitypub-http-broadcast',
    'activitypub-http-broadcast-parallel',
    'activitypub-http-fetcher',
    'activitypub-http-unicast',
    'activitypub-refresher',
    'actor-keys',
    'after-video-channel-import',
    'build-automatic-tags',
    'build-object-automatic-tags',
    'create-user-export',
    'email',
    'federate-video',
    'generate-video-storyboard',
    'import-user-archive',
    'manage-video-torrent',
    'move-to-file-system',
    'move-to-object-storage',
    'notify',
    'transcoding-job-builder',
    'video-channel-import',
    'video-file-import',
    'video-files-lifecycle',
    'video-import',
    'video-live-ending',
    'video-redundancy',
    'video-studio-edition',
    'video-transcoding',
    'video-transcription',
    'videos-stats',
  )
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const JobSchema = type({
  'id?': IdSchema,
  'state?': "'active' | 'completed' | 'failed' | 'waiting' | 'delayed'",
  'type?': JobTypeSchema,
  'data?': 'unknown',
  'error?': 'unknown',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'processedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'canCancel?': type('boolean').describe(
    'Whether this job is currently running and supports cancellation',
  ),
}).configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const AddUserResponseSchema = type({
  'user?': type({ 'id?': IdSchema, 'account?': type({ 'id?': IdSchema }) }),
}).configure({ ref: 'AddUserResponse' })

export type AddUserResponse = typeof AddUserResponseSchema.infer

export const VideoUploadRequestLegacySchema = type(VideoUploadRequestCommonSchema)
  .and(type({ videofile: type('File').describe('Video file') }))
  .configure({ ref: 'VideoUploadRequestLegacy' })

export type VideoUploadRequestLegacy = typeof VideoUploadRequestLegacySchema.infer

export const VideoUploadRequestResumableSchema = type(VideoUploadRequestCommonSchema)
  .and(
    type({
      filename: type('string').describe('Video filename including extension'),
      'thumbnailfile?': type('File').describe('Video thumbnail file'),
      'previewfile?': type('File').describe(
        'Deprecated in PeerTube v8.1, use thumbnailfile instead',
      ),
    }),
  )
  .configure({ ref: 'VideoUploadRequestResumable' })

export type VideoUploadRequestResumable = typeof VideoUploadRequestResumableSchema.infer

export const VideoUploadResponseSchema = type({
  'video?': type({ 'id?': 'unknown', 'uuid?': 'unknown', 'shortUUID?': 'unknown' }),
}).configure({ ref: 'VideoUploadResponse' })

export type VideoUploadResponse = typeof VideoUploadResponseSchema.infer

export const VideoReplaceSourceRequestResumableSchema = type({
  'filename?': type('string').describe('Video filename including extension'),
}).configure({ ref: 'VideoReplaceSourceRequestResumable' })

export type VideoReplaceSourceRequestResumable =
  typeof VideoReplaceSourceRequestResumableSchema.infer

export const UserImportResumableSchema = type({
  'filename?': type('string').describe('Archive filename including extension'),
}).configure({ ref: 'UserImportResumable' })

export type UserImportResumable = typeof UserImportResumableSchema.infer

export const CommentThreadResponseSchema = type({
  'total?': type('number.integer').describe('Total threads (included deleted ones) on this video'),
  'totalNotDeletedComments?': type('number.integer').describe(
    'Total not-deleted threads (included deleted ones) on this video',
  ),
  'data?': type(type(VideoCommentSchema).array()).and(type('unknown[] <= 100')),
}).configure({ ref: 'CommentThreadResponse' })

export type CommentThreadResponse = typeof CommentThreadResponseSchema.infer

export const CommentThreadPostResponseSchema = type({ 'comment?': VideoCommentSchema }).configure({
  ref: 'CommentThreadPostResponse',
})

export type CommentThreadPostResponse = typeof CommentThreadPostResponseSchema.infer

export const VideoTokenResponseSchema = type({
  'files?': type({
    'token?': 'string',
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
}).configure({ ref: 'VideoTokenResponse' })

export type VideoTokenResponse = typeof VideoTokenResponseSchema.infer

export const VideoListResponseSchema = type({
  'total?': 'number.integer',
  'data?': type(type(VideoSchema).array()).and(type('unknown[] <= 100')),
}).configure({ ref: 'VideoListResponse' })

export type VideoListResponse = typeof VideoListResponseSchema.infer

export const ChannelActivityListResponseSchema = type({
  'total?': 'number.integer',
  'data?': type(
    type({
      'id?': 'number.integer',
      'account?': type(AccountSummarySchema)
        .or('null')
        .describe('The account may have been deleted'),
      'action?': type({ 'id?': VideoChannelActivityActionSchema, 'label?': 'string' }),
      'targetType?': type({ 'id?': VideoChannelActivityTargetSchema, 'label?': 'string' }),
      'details?': 'unknown',
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'channel?': type({
        'id?': IdSchema,
        'name?': 'string',
        'displayName?': 'string',
        'url?': 'string.url',
      }),
      'video?': type(
        type({
          'id?': IdSchema,
          'name?': 'string',
          'uuid?': UUIDv4Schema,
          'shortUUID?': ShortUUIDSchema,
          'url?': 'string.url',
          'isLive?': 'boolean',
        }),
      ).or('null'),
      'videoImport?': type(
        type({
          'id?': IdSchema,
          'name?': 'string',
          'uuid?': UUIDv4Schema,
          'shortUUID?': ShortUUIDSchema,
          'url?': 'string.url',
          'targetUrl?': 'string.url',
        }),
      ).or('null'),
      'playlist?': type(
        type({
          'id?': IdSchema,
          'name?': 'string',
          'uuid?': UUIDv4Schema,
          'shortUUID?': ShortUUIDSchema,
          'url?': 'string.url',
        }),
      ).or('null'),
      'channelSync?': type(type({ 'id?': IdSchema, 'externalChannelUrl?': 'string.url' })).or(
        'null',
      ),
    }),
  ).array(),
}).configure({ ref: 'ChannelActivityListResponse' })

export type ChannelActivityListResponse = typeof ChannelActivityListResponseSchema.infer

export const NotificationSettingValueSchema = type('number.integer')
  .describe(
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  )
  .configure({ ref: 'NotificationSettingValue' })

export type NotificationSettingValue = typeof NotificationSettingValueSchema.infer

export const UserNotificationSettingsSchema = type({
  'abuseAsModerator?': NotificationSettingValueSchema,
  'videoAutoBlacklistAsModerator?': NotificationSettingValueSchema,
  'newUserRegistration?': NotificationSettingValueSchema,
  'newVideoFromSubscription?': NotificationSettingValueSchema,
  'blacklistOnMyVideo?': NotificationSettingValueSchema,
  'myVideoPublished?': NotificationSettingValueSchema,
  'myVideoImportFinished?': NotificationSettingValueSchema,
  'commentMention?': NotificationSettingValueSchema,
  'newCommentOnMyVideo?': NotificationSettingValueSchema,
  'newFollow?': NotificationSettingValueSchema,
  'newInstanceFollower?': NotificationSettingValueSchema,
  'autoInstanceFollowing?': NotificationSettingValueSchema,
  'abuseStateChange?': NotificationSettingValueSchema,
  'abuseNewMessage?': NotificationSettingValueSchema,
  'newPeerTubeVersion?': NotificationSettingValueSchema,
  'newPluginVersion?': NotificationSettingValueSchema,
  'myVideoStudioEditionFinished?': NotificationSettingValueSchema,
  'myVideoTranscriptionGenerated?': NotificationSettingValueSchema,
}).configure({ ref: 'UserNotificationSettings' })

export type UserNotificationSettings = typeof UserNotificationSettingsSchema.infer

export const UserSchema = type({
  'id?': IdSchema,
  'username?': UsernameSchema,
  'email?': type('string.email').describe('The user email'),
  'emailVerified?': type('boolean').describe('Has the user confirmed their email address?'),
  'nsfwPolicy?': NSFWPolicySchema,
  'nsfwFlagsDisplayed?': NSFWFlagSchema,
  'nsfwFlagsHidden?': NSFWFlagSchema,
  'nsfwFlagsWarned?': NSFWFlagSchema,
  'nsfwFlagsBlurred?': NSFWFlagSchema,
  'aiUsagesHidden?': type(VideoAIUsageSetSchema)
    .array()
    .describe('**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists'),
  'adminFlags?': UserAdminFlagsSchema,
  'autoPlayNextVideo?': type('boolean').describe(
    'Automatically start playing the upcoming video after the currently playing video',
  ),
  'autoPlayNextVideoPlaylist?': type('boolean').describe(
    'Automatically start playing the video on the playlist after the currently playing video',
  ),
  'autoPlayVideo?': type('boolean').describe(
    'Automatically start playing the video on the watch page',
  ),
  'p2pEnabled?': type('boolean').describe('whether to enable P2P in the player or not'),
  'videosHistoryEnabled?': type('boolean').describe(
    'whether to keep track of watched history or not',
  ),
  'videoLanguages?': type('string[]').describe('list of languages to filter videos down to'),
  'videoCategories?': type('number.integer[] | null').describe(
    'list of categories to filter videos down to (`null` means all categories)',
  ),
  'videoLive?': type("'true' | 'false' | 'both'").describe(
    'filter videos down to lives (`true`), VODs (`false`) or display both',
  ),
  'language?': type('string').describe('default language for this user'),
  'videoQuota?': type('number.integer').describe('The user video quota in bytes'),
  'videoQuotaDaily?': type('number.integer').describe('The user daily video quota in bytes'),
  'role?': type({ 'id?': UserRoleSchema, 'label?': "'User' | 'Moderator' | 'Administrator'" }),
  'theme?': type('string').describe('Theme enabled by this user'),
  'account?': AccountSchema,
  'notificationSettings?': UserNotificationSettingsSchema,
  'videoChannels?': type(VideoChannelSchema).array(),
  'blocked?': 'boolean',
  'blockedReason?': 'string',
  'noInstanceConfigWarningModal?': 'boolean',
  'noAccountSetupWarningModal?': 'boolean',
  'noWelcomeModal?': 'boolean',
  'createdAt?': 'string',
  'pluginAuth?': type('string').describe('Auth plugin to use to authenticate the user'),
  'lastLoginDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'twoFactorEnabled?': type('boolean').describe(
    'Whether the user has enabled two-factor authentication or not',
  ),
  'newFeaturesInfoRead?': type('number').describe('New features information the user has read'),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserWithStatsSchema = type(UserSchema)
  .and(
    type({
      'videosCount?': type('number.integer').describe('Count of videos published'),
      'abusesCount?': type('number.integer').describe(
        'Count of reports/abuses of which the user is a target',
      ),
      'abusesAcceptedCount?': type('number.integer').describe(
        'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
      ),
      'abusesCreatedCount?': type('number.integer').describe(
        'Count of reports/abuses created by the user',
      ),
      'videoCommentsCount?': type('number.integer').describe('Count of comments published'),
    }),
  )
  .configure({ ref: 'UserWithStats' })

export type UserWithStats = typeof UserWithStatsSchema.infer

export const AddUserSchema = type({
  username: UsernameSchema,
  password: PasswordSchema,
  email: type('string.email').describe('The user email'),
  'videoQuota?': type('number.integer').describe('The user video quota in bytes'),
  'videoQuotaDaily?': type('number.integer').describe('The user daily video quota in bytes'),
  'channelName?': UsernameChannelSchema,
  role: UserRoleSchema,
  'adminFlags?': UserAdminFlagsSchema,
  'currentPassword?': CurrentPasswordSchema.describe(
    'Required to create an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)',
  ),
}).configure({ ref: 'AddUser' })

export type AddUser = typeof AddUserSchema.infer

export const UpdateUserSchema = type({
  'email?': type('unknown').describe('The updated email of the user'),
  'emailVerified?': type('boolean').describe('Set the email as verified'),
  'videoQuota?': type('number.integer').describe('The updated video quota of the user in bytes'),
  'videoQuotaDaily?': type('number.integer').describe(
    'The updated daily video quota of the user in bytes',
  ),
  'pluginAuth?': type('string | null').describe('The auth plugin to use to authenticate the user'),
  'role?': UserRoleSchema,
  'adminFlags?': UserAdminFlagsSchema,
  'password?': PasswordSchema,
  'currentPassword?': CurrentPasswordSchema.describe(
    'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
  ),
}).configure({ ref: 'UpdateUser' })

export type UpdateUser = typeof UpdateUserSchema.infer

export const UpdateMeSchema = type({
  'password?': PasswordSchema,
  'currentPassword?': PasswordSchema,
  'email?': type('unknown').describe('new email used for login and service communications'),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('new name of the user in its representations'),
  'nsfwPolicy?': type("'true' | 'false' | 'both'").describe('new NSFW display policy'),
  'nsfwFlagsDisplayed?': NSFWFlagSchema,
  'nsfwFlagsHidden?': NSFWFlagSchema,
  'nsfwFlagsWarned?': NSFWFlagSchema,
  'nsfwFlagsBlurred?': NSFWFlagSchema,
  'aiUsagesHidden?': type(VideoAIUsageSetSchema)
    .array()
    .describe('**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists'),
  'p2pEnabled?': type('boolean').describe('whether to enable P2P in the player or not'),
  'autoPlayVideo?': type('boolean').describe(
    'new preference regarding playing videos automatically',
  ),
  'autoPlayNextVideo?': type('boolean').describe(
    'new preference regarding playing following videos automatically',
  ),
  'autoPlayNextVideoPlaylist?': type('boolean').describe(
    'new preference regarding playing following playlist videos automatically',
  ),
  'videosHistoryEnabled?': type('boolean').describe(
    'whether to keep track of watched history or not',
  ),
  'videoLanguages?': type('string[]').describe('list of languages to filter videos down to'),
  'videoCategories?': type('number.integer[] | null').describe(
    'list of categories to filter videos down to (`null` means all categories)',
  ),
  'videoLive?': type("'true' | 'false' | 'both'").describe(
    'filter videos down to lives (`true`), VODs (`false`) or display both',
  ),
  'language?': type('string').describe('default language for this user'),
  'theme?': 'string',
  'noInstanceConfigWarningModal?': 'boolean',
  'noAccountSetupWarningModal?': 'boolean',
  'noWelcomeModal?': 'boolean',
}).configure({ ref: 'UpdateMe' })

export type UpdateMe = typeof UpdateMeSchema.infer

export const GetMeVideoRatingSchema = type({
  id: IdSchema,
  rating: type("'like' | 'dislike' | 'none'").describe('Rating of the video'),
}).configure({ ref: 'GetMeVideoRating' })

export type GetMeVideoRating = typeof GetMeVideoRatingSchema.infer

export const VideoRatingSchema = type({
  video: VideoSchema,
  rating: type("'like' | 'dislike' | 'none'").describe('Rating of the video'),
}).configure({ ref: 'VideoRating' })

export type VideoRating = typeof VideoRatingSchema.infer

export const RegisterUserSchema = type({
  username: UsernameSchema.describe(
    'immutable name of the user, used to find or mention its actor',
  ),
  password: PasswordSchema,
  email: type('string.email').describe(
    'email of the user, used for login or service communications',
  ),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('editable name of the user, displayed in its representations'),
  'channel?': type({ 'name?': UsernameChannelSchema, 'displayName?': 'string' }).describe(
    'channel base information used to create the first channel of the user',
  ),
  'signupClient?': type("'peertube-app'").describe(
    '**PeerTube >= 9.0** Client used to sign up. If set, links of the verification and registration accepted emails\nmake the web client propose to open this client\n',
  ),
}).configure({ ref: 'RegisterUser' })

export type RegisterUser = typeof RegisterUserSchema.infer

export const UserRegistrationRequestSchema = type(RegisterUserSchema)
  .and(
    type({
      registrationReason: type('string').describe(
        'reason for the user to register on the instance',
      ),
    }),
  )
  .configure({ ref: 'UserRegistrationRequest' })

export type UserRegistrationRequest = typeof UserRegistrationRequestSchema.infer

export const UserRegistrationAcceptOrRejectSchema = type({
  moderationResponse: type('string').describe('Moderation response to send to the user'),
  'preventEmailDelivery?': type('boolean').describe(
    "Set it to true if you don't want PeerTube to send an email to the user",
  ),
}).configure({ ref: 'UserRegistrationAcceptOrReject' })

export type UserRegistrationAcceptOrReject = typeof UserRegistrationAcceptOrRejectSchema.infer

export const AuditLogActionSchema = type("'create' | 'update' | 'delete'").configure({
  ref: 'AuditLogAction',
})

export type AuditLogAction = typeof AuditLogActionSchema.infer

export const AuditLogEntityTypeSchema = type
  .enumerated(
    'video',
    'video-import',
    'video-live',
    'video-source',
    'video-file',
    'video-caption',
    'video-chapters',
    'video-password',
    'video-embed-privacy',
    'video-transcoding',
    'video-transcription',
    'video-studio-edition',
    'video-player-settings',
    'ownership-change',
    'comment',
    'channel',
    'channel-sync',
    'channel-videos-import',
    'channel-collaborator',
    'channel-player-settings',
    'channel-playlists-order',
    'playlist',
    'playlist-element',
    'playlist-elements-order',
    'user',
    'registration',
    'password-reset',
    'token-session',
    'failed-login',
    'scoped-token',
    'user-export',
    'user-import',
    'abuse',
    'abuse-message',
    'video-block',
    'account-block',
    'server-block',
    'blocklist-subscription',
    'watched-words-list',
    'watched-words-subscription',
    'automatic-tag-policy',
    'config',
    'instance-image',
    'instance-homepage',
    'instance-host',
    'plugin',
    'follow',
    'server-redundancy',
    'video-redundancy',
    'job-queue',
    'job',
    'runner',
    'runner-registration-token',
    'debug-command',
    'storage-prune',
  )
  .configure({ ref: 'AuditLogEntityType' })

export type AuditLogEntityType = typeof AuditLogEntityTypeSchema.infer

export const AuditLogSchema = type({
  'id?': IdSchema,
  'action?': AuditLogActionSchema,
  'entityType?': AuditLogEntityTypeSchema,
  'entityId?': type('number.integer | null').describe(
    'Id of the audited entity, `null` for the instance configuration',
  ),
  'user?': type({
    'id?': type('number.integer | null').describe(
      '`null` if the user has been deleted, for remote actors or for entries imported from the legacy audit log files',
    ),
    'username?': type('string').describe(
      'Username at the time of the action, or the actor handle for remote actors',
    ),
  }),
  'ip?': type('string | null').describe(
    'IP address of the request, anonymized if `log.anonymize_ip` is enabled',
  ),
  'entity?': type('unknown').describe(
    'Snapshot of the entity after the action (before the action for deletions)',
  ),
  'changes?': type(type({ '[string]': type({ 'old?': 'unknown', 'new?': 'unknown' }) }))
    .or('null')
    .describe('Only for updates. Keys are dot-separated paths of the changed entity attributes'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Same as `createdAt`. Field of the format used before audit logs were stored in the database',
  ),
  'level?': type("'audit'").describe(
    'Field of the format used before audit logs were stored in the database',
  ),
  'message?': type('string').describe(
    'JSON string containing the `user`, `domain` (entity type), `action`, `entityId`, `ip` and `changes` of the entry, and the properties of the audited entity.\nField of the format used before audit logs were stored in the database\n',
  ),
}).configure({ ref: 'AuditLog' })

export type AuditLog = typeof AuditLogSchema.infer

export const UserRegistrationStateSchema = type('1 | 2 | 3')
  .describe('The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)')
  .configure({ ref: 'UserRegistrationState' })

export type UserRegistrationState = typeof UserRegistrationStateSchema.infer

export const UserRegistrationSchema = type({
  'id?': IdSchema,
  'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }),
  'registrationReason?': 'string',
  'moderationResponse?': 'string | null',
  'username?': 'string',
  'email?': 'string.email',
  'emailVerified?': 'boolean',
  'accountDisplayName?': 'string',
  'channelHandle?': 'string',
  'channelDisplayName?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': type(type({ 'id?': IdSchema }))
    .or('null')
    .describe(
      'If the registration has been accepted, this is a partial user object created by the registration',
    ),
}).configure({ ref: 'UserRegistration' })

export type UserRegistration = typeof UserRegistrationSchema.infer

export const OAuthClientSchema = type({
  'client_id?': type('string')
    .and(/\/^[a-z0-9]$\//)
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters')),
  'client_secret?': type('string')
    .and(/\/^[a-zA-Z0-9]$\//)
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters')),
}).configure({ ref: 'OAuthClient' })

export type OAuthClient = typeof OAuthClientSchema.infer

export const OAuthTokenPasswordSchema = type(OAuthClientSchema)
  .and(
    type({
      'grant_type?': "'password'",
      'username?': UsernameSchema,
      'password?': PasswordSchema,
      'externalAuthToken?': type('string').describe(
        'If you want to authenticate using an external authentication token you got from an auth plugin (like `peertube-plugin-auth-openid-connect` for example) instead of a password or a refresh token, provide it here.',
      ),
    }),
  )
  .configure({ ref: 'OAuthToken-password' })

export type OAuthTokenPassword = typeof OAuthTokenPasswordSchema.infer

export const OAuthTokenRefreshTokenSchema = type(OAuthClientSchema)
  .and(type({ 'grant_type?': "'refresh_token'", 'refresh_token?': 'string' }))
  .configure({ ref: 'OAuthToken-refresh_token' })

export type OAuthTokenRefreshToken = typeof OAuthTokenRefreshTokenSchema.infer

export const VideoChannelEditSchema = type({
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('Channel display name'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('Channel description'),
  'support?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('How to support/fund the channel'),
  'publicEmail?': type('string.email | null').describe('Public email visible in podcast RSS feeds'),
}).configure({ ref: 'VideoChannelEdit' })

export type VideoChannelEdit = typeof VideoChannelEditSchema.infer

export const VideoChannelCreateSchema = type(VideoChannelEditSchema)
  .and(type({ 'name?': UsernameChannelSchema.describe('username of the channel to create') }))
  .configure({ ref: 'VideoChannelCreate' })

export type VideoChannelCreate = typeof VideoChannelCreateSchema.infer

export const VideoChannelUpdateSchema = type(VideoChannelEditSchema)
  .and(
    type({
      'bulkVideosSupportUpdate?': type('boolean').describe(
        'Update the support field for all videos of this channel',
      ),
    }),
  )
  .configure({ ref: 'VideoChannelUpdate' })

export type VideoChannelUpdate = typeof VideoChannelUpdateSchema.infer

export const VideoChannelListSchema = type({
  'total?': 'number.integer',
  'data?': type(type(VideoChannelSchema).and(ActorSchema)).array(),
}).configure({ ref: 'VideoChannelList' })

export type VideoChannelList = typeof VideoChannelListSchema.infer

export const ImportVideosInChannelCreateSchema = type({
  externalChannelUrl: 'string',
  'videoChannelSyncId?': type('number.integer').describe(
    'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
  ),
}).configure({ ref: 'ImportVideosInChannelCreate' })

export type ImportVideosInChannelCreate = typeof ImportVideosInChannelCreateSchema.infer

export const VideoChannelSyncSchema = type({
  'id?': IdSchema,
  'state?': type({ 'id?': 'number.integer', 'label?': 'string' }),
  'externalChannelUrl?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastSyncAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'channel?': VideoChannelSchema,
  'videoPrivacy?': type('number.integer | null').describe(
    'Default privacy of videos imported by this synchronization',
  ),
}).configure({ ref: 'VideoChannelSync' })

export type VideoChannelSync = typeof VideoChannelSyncSchema.infer

export const VideoChannelSyncListSchema = type({
  'total?': 'number.integer',
  'data?': type(VideoChannelSyncSchema).array(),
}).configure({ ref: 'VideoChannelSyncList' })

export type VideoChannelSyncList = typeof VideoChannelSyncListSchema.infer

export const VideoChannelSyncCreateSchema = type({
  'externalChannelUrl?': 'string',
  'videoChannelId?': IdSchema,
  'videoPrivacy?': type('number.integer').describe(
    'Privacy of imported videos (1 = PUBLIC, 2 = UNLISTED, 3 = PRIVATE, 4 = INTERNAL).\nPassword protected privacy is not supported\n',
  ),
}).configure({ ref: 'VideoChannelSyncCreate' })

export type VideoChannelSyncCreate = typeof VideoChannelSyncCreateSchema.infer

export const MRSSPeerLinkSchema = type({
  'href?': 'string',
  'type?': "'application/x-bittorrent'",
}).configure({ ref: 'MRSSPeerLink' })

export type MRSSPeerLink = typeof MRSSPeerLinkSchema.infer

export const MRSSGroupContentSchema = type({
  'url?': 'string.url',
  'fileSize?': 'number.integer',
  'type?': 'string',
  'framerate?': 'number.integer',
  'duration?': 'number.integer',
  'height?': 'number.integer',
  'lang?': 'string',
}).configure({ ref: 'MRSSGroupContent' })

export type MRSSGroupContent = typeof MRSSGroupContentSchema.infer

export const VideoCommentsForXMLSchema = type(
  type({
    'link?': 'string.url',
    'guid?': 'string',
    'pubDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'content:encoded?': 'string',
    'dc:creator?': 'string',
  }),
)
  .array()
  .configure({ ref: 'VideoCommentsForXML' })

export type VideoCommentsForXML = typeof VideoCommentsForXMLSchema.infer

export const VideosForXMLSchema = type(
  type({
    'link?': type('string.url').describe('video watch page URL'),
    'guid?': type('string').describe('video canonical URL'),
    'pubDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('video publication date'),
    'description?': type('string').describe('video description'),
    'content:encoded?': type('string').describe('video description'),
    'dc:creator?': type('string').describe('publisher user name'),
    'media:category?': type('number.integer').describe('video category (MRSS)'),
    'media:community?': type({
      'media:statistics?': type({ 'views?': 'number.integer' }),
    }).describe('see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)'),
    'media:embed?': type({
      'url?': type('string.url').describe(
        'video embed path, relative to the canonical URL domain (MRSS)',
      ),
    }),
    'media:player?': type({
      'url?': type('string.url').describe(
        'video watch path, relative to the canonical URL domain (MRSS)',
      ),
    }),
    'media:thumbnail?': type({
      'url?': 'string.url',
      'height?': 'number.integer',
      'width?': 'number.integer',
    }),
    'media:title?': type('string').describe(
      'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
    ),
    'media:description?': 'string',
    'media:rating?': type("'nonadult' | 'adult'").describe(
      'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
    ),
    'enclosure?': type({
      'url?': 'string.url',
      'type?': "'application/x-bittorrent'",
      'length?': 'number.integer',
    }).describe('main streamable file for the video'),
    'media:group?': type(type(MRSSPeerLinkSchema).or(MRSSGroupContentSchema))
      .array()
      .describe(
        'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      ),
  }),
)
  .array()
  .configure({ ref: 'VideosForXML' })

export type VideosForXML = typeof VideosForXMLSchema.infer

export const NotificationTypeSchema = type
  .enumerated(
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
  )
  .describe(
    'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
  )
  .configure({ ref: 'NotificationType' })

export type NotificationType = typeof NotificationTypeSchema.infer

export const NewFeatureInfoTypeSchema = type('1')
  .describe(
    'Represent a new feature that can be displayed to inform users. One of the following values:\n\n  - `1` CHANNEL_COLLABORATION\n',
  )
  .configure({ ref: 'NewFeatureInfoType' })

export type NewFeatureInfoType = typeof NewFeatureInfoTypeSchema.infer

export const NotificationSchema = type({
  'id?': IdSchema,
  'type?': NotificationTypeSchema,
  'read?': 'boolean',
  'video?': type(type(VideoInfoSchema).and(type({ 'channel?': ActorInfoSchema }))).or('null'),
  'videoImport?': type(
    type({
      'id?': IdSchema,
      'video?': type(VideoInfoSchema).or('null'),
      'torrentName?': 'string | null',
      'magnetUri?': 'unknown',
      'targetUri?': 'string.url | null',
    }),
  ).or('null'),
  'comment?': type(
    type({
      'id?': IdSchema,
      'threadId?': 'number.integer',
      'video?': VideoInfoSchema,
      'account?': ActorInfoSchema,
      'heldForReview?': 'boolean',
    }),
  ).or('null'),
  'videoAbuse?': type(type({ 'id?': IdSchema, 'video?': VideoInfoSchema })).or('null'),
  'videoBlacklist?': type(type({ 'id?': IdSchema, 'video?': VideoInfoSchema })).or('null'),
  'account?': type(ActorInfoSchema).or('null'),
  'actorFollow?': type(
    type({
      'id?': IdSchema,
      'follower?': ActorInfoSchema,
      'state?': "'pending' | 'accepted'",
      'following?': type({
        'type?': "'account' | 'channel' | 'instance'",
        'name?': 'string',
        'displayName?': 'string',
        'host?': type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      }),
    }),
  ).or('null'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationListResponseSchema = type({
  'total?': 'number.integer',
  'data?': type(type(NotificationSchema).array()).and(type('unknown[] <= 100')),
}).configure({ ref: 'NotificationListResponse' })

export type NotificationListResponse = typeof NotificationListResponseSchema.infer

export const PluginSchema = type({
  'name?': 'string',
  'type?': type('1 | 2').describe('- `1`: PLUGIN\n- `2`: THEME\n'),
  'latestVersion?': 'string',
  'version?': 'string',
  'enabled?': 'boolean',
  'uninstalled?': 'boolean',
  'peertubeEngine?': 'string',
  'description?': 'string',
  'homepage?': 'string.url',
  'settings?': 'unknown',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Plugin' })

export type Plugin = typeof PluginSchema.infer

export const PluginResponseSchema = type({
  'total?': 'number.integer',
  'data?': type(type(PluginSchema).array()).and(type('unknown[] <= 100')),
}).configure({ ref: 'PluginResponse' })

export type PluginResponse = typeof PluginResponseSchema.infer

export const LiveVideoDVRWindowSchema = type('number.integer >= 0')
  .describe(
    '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
  )
  .configure({ ref: 'LiveVideoDVRWindow' })

export type LiveVideoDVRWindow = typeof LiveVideoDVRWindowSchema.infer

export const LiveVideoUpdateSchema = type({
  'saveReplay?': 'boolean',
  'replaySettings?': LiveVideoReplaySettingsSchema,
  'permanentLive?': type('boolean').describe('User can stream multiple times in a permanent live'),
  'latencyMode?': LiveVideoLatencyModeSchema.describe(
    'User can select live latency mode if enabled by the instance',
  ),
  'dvrWindow?': LiveVideoDVRWindowSchema,
  'schedules?': type(type(LiveScheduleSchema).array()).and(type('unknown[] <= 10')),
}).configure({ ref: 'LiveVideoUpdate' })

export type LiveVideoUpdate = typeof LiveVideoUpdateSchema.infer

export const LiveVideoResponseSchema = type({
  'rtmpUrl?': type('string').describe(
    'Included in the response if an appropriate token is provided',
  ),
  'rtmpsUrl?': type('string').describe(
    'Included in the response if an appropriate token is provided',
  ),
  'streamKey?': type('string').describe(
    'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
  ),
  'saveReplay?': 'boolean',
  'replaySettings?': LiveVideoReplaySettingsSchema,
  'permanentLive?': type('boolean').describe('User can stream multiple times in a permanent live'),
  'latencyMode?': LiveVideoLatencyModeSchema.describe(
    'User can select live latency mode if enabled by the instance',
  ),
  'dvrWindow?': type('number.integer >= 0').describe(
    '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` means DVR is disabled.\n',
  ),
  'schedules?': type(type(LiveScheduleSchema).array()).and(type('unknown[] <= 10')),
}).configure({ ref: 'LiveVideoResponse' })

export type LiveVideoResponse = typeof LiveVideoResponseSchema.infer

export const TokenSessionSchema = type({
  'id?': 'number.integer',
  'currentSession?': type('boolean').describe('Is this session the current one?'),
  'loginDevice?': type('string').describe('Device used to login'),
  'loginIP?': type('string.ip.v4').describe('IP address used to login'),
  'loginDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the login'),
  'lastActivityDevice?': 'string',
  'lastActivityIP?': 'string.ip.v4',
  'lastActivityDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'TokenSession' })

export type TokenSession = typeof TokenSessionSchema.infer

export const RequestTwoFactorResponseSchema = type({
  'otpRequest?': type({
    'requestToken?': type('string').describe('The token to send to confirm this request'),
    'secret?': type('string').describe('The OTP secret'),
    'uri?': type('string').describe('The OTP URI'),
  }),
}).configure({ ref: 'RequestTwoFactorResponse' })

export type RequestTwoFactorResponse = typeof RequestTwoFactorResponseSchema.infer

export const VideoStudioCreateTaskSchema = type(
  type(
    type(
      type(
        type(
          type({
            'name?': "'cut'",
            'options?': type({ 'start?': 'number.integer', 'end?': 'number.integer' }),
          }),
        ).or(type({ 'name?': "'add-intro'", 'options?': type({ 'file?': 'File' }) })),
      ).or(type({ 'name?': "'add-outro'", 'options?': type({ 'file?': 'File' }) })),
    ).or(type({ 'name?': "'add-watermark'", 'options?': type({ 'file?': 'File' }) })),
  ).or(
    type({
      'name?': "'remove-segments'",
      'options?': type({
        segments: type(
          type(type({ start: 'number.integer >= 0', end: 'number.integer >= 1' })).array(),
        ).and(type('unknown[] >= 1')),
      }),
    }),
  ),
)
  .array()
  .configure({ ref: 'VideoStudioCreateTask' })

export type VideoStudioCreateTask = typeof VideoStudioCreateTaskSchema.infer

export const LiveVideoSessionResponseSchema = type({
  'id?': 'number.integer',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date of the live session'),
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('End date of the live session'),
  'error?': type('1 | 2 | 3 | 4 | 5 | null').describe(
    'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
  ),
  'replayVideo?': type({
    'id?': 'number',
    'uuid?': UUIDv4Schema,
    'shortUUID?': ShortUUIDSchema,
  }).describe('Video replay information'),
}).configure({ ref: 'LiveVideoSessionResponse' })

export type LiveVideoSessionResponse = typeof LiveVideoSessionResponseSchema.infer

export const PlaybackMetricCreateSchema = type({
  playerMode: "'p2p-media-loader' | 'web-video'",
  'resolution?': type('number').describe('Current player video resolution'),
  'fps?': type('number').describe('Current player video fps'),
  p2pEnabled: 'boolean',
  'p2pPeers?': type('number').describe("P2P peers connected (doesn't include WebSeed peers)"),
  resolutionChanges: type('number').describe(
    'How many resolution changes occurred since the last metric creation',
  ),
  'bufferStalled?': type('number').describe(
    'How many times buffer has been stalled since the last metric creation',
  ),
  errors: type('number').describe('How many errors occurred since the last metric creation'),
  downloadedBytesP2P: type('number').describe(
    'How many bytes were downloaded with P2P since the last metric creation',
  ),
  downloadedBytesHTTP: type('number').describe(
    'How many bytes were downloaded with HTTP since the last metric creation',
  ),
  uploadedBytesP2P: type('number').describe(
    'How many bytes were uploaded with P2P since the last metric creation',
  ),
  videoId: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
}).configure({ ref: 'PlaybackMetricCreate' })

export type PlaybackMetricCreate = typeof PlaybackMetricCreateSchema.infer

export const RunnerRegistrationTokenSchema = type({
  'id?': 'number.integer',
  'registrationToken?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'registeredRunnersCount?': 'number.integer',
}).configure({ ref: 'RunnerRegistrationToken' })

export type RunnerRegistrationToken = typeof RunnerRegistrationTokenSchema.infer

export const RunnerSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'description?': 'string',
  'ip?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastContact?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': type('string | null').describe(
    'Version of the runner, sent when it registers or requests jobs. `null` if the runner never sent its version',
  ),
}).configure({ ref: 'Runner' })

export type Runner = typeof RunnerSchema.infer

export const RunnerVersionSchema = type('string')
  .and(/^\d+\.\d+\.\d+(-(rc|alpha|beta)\.\d+)?$/)
  .describe('Version of the runner, updated on the runner model if provided')
  .configure({ ref: 'RunnerVersion' })

export type RunnerVersion = typeof RunnerVersionSchema.infer

export const RunnerJobTypeSchema = type(
  "'vod-web-video-transcoding' | 'vod-hls-transcoding' | 'vod-audio-merge-transcoding' | 'live-rtmp-hls-transcoding'",
).configure({ ref: 'RunnerJobType' })

export type RunnerJobType = typeof RunnerJobTypeSchema.infer

export const RunnerJobStateSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')
  .describe(
    'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
  )
  .configure({ ref: 'RunnerJobState' })

export type RunnerJobState = typeof RunnerJobStateSchema.infer

export const RunnerJobStateConstantSchema = type({
  'id?': RunnerJobStateSchema,
  'label?': 'string',
}).configure({ ref: 'RunnerJobStateConstant' })

export type RunnerJobStateConstant = typeof RunnerJobStateConstantSchema.infer

export const RunnerJobPayloadSchema = type(
  type(
    type({
      'input?': type({ 'videoFileUrl?': 'string' }),
      'output?': type({ 'resolution?': 'number', 'fps?': 'number' }),
    }),
  ).or(
    type({
      'input?': type({ 'videoFileUrl?': 'string' }),
      'output?': type({ 'resolution?': 'number', 'fps?': 'number' }),
    }),
  ),
)
  .or(
    type({
      'input?': type({ 'audioFileUrl?': 'string', 'previewFileUrl?': 'string' }),
      'output?': type({ 'resolution?': 'number', 'fps?': 'number' }),
    }),
  )
  .configure({ ref: 'RunnerJobPayload' })

export type RunnerJobPayload = typeof RunnerJobPayloadSchema.infer

export const RunnerJobSchema = type({
  'uuid?': UUIDv4Schema,
  'type?': RunnerJobTypeSchema,
  'state?': RunnerJobStateConstantSchema,
  'payload?': RunnerJobPayloadSchema,
  'failures?': type('number.integer').describe(
    'Number of times a remote runner failed to process this job. After too many failures, the job in "error" state',
  ),
  'error?': type('string | null').describe('Error message if the job is errored'),
  'progress?': type('number.integer').describe('Percentage progress'),
  'priority?': type('number.integer').describe('Job priority (less has more priority)'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parent?': type(
    type({
      'type?': RunnerJobTypeSchema,
      'state?': RunnerJobStateConstantSchema,
      'uuid?': UUIDv4Schema,
    }),
  )
    .or('null')
    .describe('If job has a parent job'),
  'runner?': type(type({ 'id?': 'number', 'name?': 'string', 'description?': 'string' }))
    .or('null')
    .describe('If job is associated to a runner'),
}).configure({ ref: 'RunnerJob' })

export type RunnerJob = typeof RunnerJobSchema.infer

export const RunnerJobAdminSchema = type(RunnerJobSchema)
  .and(type({ 'privatePayload?': type({}) }))
  .configure({ ref: 'RunnerJobAdmin' })

export type RunnerJobAdmin = typeof RunnerJobAdminSchema.infer

export const WatchedWordsListsSchema = type({
  'id?': IdSchema,
  'listName?': 'string',
  'words?': 'string[]',
  'subscriptionUrl?': 'string.url | null',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'WatchedWordsLists' })

export type WatchedWordsLists = typeof WatchedWordsListsSchema.infer

export const WatchedWordsSubscriptionSchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'url?': 'string.url',
  'importedWordsCount?': 'number.integer >= 0',
  'lastSyncAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'state?': type({ 'id?': '1 | 2 | 3 | 4', 'label?': 'string' }),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'WatchedWordsSubscription' })

export type WatchedWordsSubscription = typeof WatchedWordsSubscriptionSchema.infer

export const VideoPasswordSchema = type({
  'id?': IdSchema,
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
  ),
  'videoId?': IdSchema,
}).configure({ ref: 'VideoPassword' })

export type VideoPassword = typeof VideoPasswordSchema.infer

export const VideoPasswordListSchema = type({
  'total?': 'number.integer',
  'data?': type(VideoPasswordSchema).array(),
}).configure({ ref: 'VideoPasswordList' })

export type VideoPasswordList = typeof VideoPasswordListSchema.infer

export const VideoEmbedPrivacySchema = type('1 | 2 | 3 | 4')
  .describe(
    'The video embed privacy level:\n  - `1` All allowed: anyone can embed the video\n  - `2` Allowlist: only the domains in the allowlist can embed the video\n  - `3` Remote restrictions: the remote instance has restrictions on where the video can be embedded\n  - `4` Nobody can embed this video\n',
  )
  .configure({ ref: 'VideoEmbedPrivacy' })

export type VideoEmbedPrivacy = typeof VideoEmbedPrivacySchema.infer

export const PlayerThemeSchema = type("'galaxy' | 'lucide'")
  .describe('The player theme to use')
  .configure({ ref: 'PlayerTheme' })

export type PlayerTheme = typeof PlayerThemeSchema.infer

export const PlayerThemeChannelSettingSchema = type("'instance-default' | 'galaxy' | 'lucide'")
  .describe(
    'Player theme setting for a channel:\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  )
  .configure({ ref: 'PlayerThemeChannelSetting' })

export type PlayerThemeChannelSetting = typeof PlayerThemeChannelSettingSchema.infer

export const PlayerThemeVideoSettingSchema = type(
  "'channel-default' | 'instance-default' | 'galaxy' | 'lucide'",
)
  .describe(
    'Player theme setting for a video:\n  - `channel-default` Use the channel default theme\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  )
  .configure({ ref: 'PlayerThemeVideoSetting' })

export type PlayerThemeVideoSetting = typeof PlayerThemeVideoSettingSchema.infer

export const PlayerVideoSettingsSchema = type({ 'theme?': PlayerThemeVideoSettingSchema })
  .describe('Player settings for a video')
  .configure({ ref: 'PlayerVideoSettings' })

export type PlayerVideoSettings = typeof PlayerVideoSettingsSchema.infer

export const PlayerChannelSettingsSchema = type({ 'theme?': PlayerThemeChannelSettingSchema })
  .describe('Player settings for a channel')
  .configure({ ref: 'PlayerChannelSettings' })

export type PlayerChannelSettings = typeof PlayerChannelSettingsSchema.infer

export const PlayerVideoSettingsUpdateSchema = type({ theme: PlayerThemeVideoSettingSchema })
  .describe('Player settings update for a video')
  .configure({ ref: 'PlayerVideoSettingsUpdate' })

export type PlayerVideoSettingsUpdate = typeof PlayerVideoSettingsUpdateSchema.infer

export const PlayerChannelSettingsUpdateSchema = type({ theme: PlayerThemeChannelSettingSchema })
  .describe('Player settings update for a channel')
  .configure({ ref: 'PlayerChannelSettingsUpdate' })

export type PlayerChannelSettingsUpdate = typeof PlayerChannelSettingsUpdateSchema.infer

export const VideoChannelCollaboratorStateSchema = type('1 | 2')
  .describe('The user import state:\n  - `1`: Pending\n  - `2`: Accepted\n')
  .configure({ ref: 'VideoChannelCollaboratorState' })

export type VideoChannelCollaboratorState = typeof VideoChannelCollaboratorStateSchema.infer

export const VideoChannelCollaboratorSchema = type({
  'id?': IdSchema,
  'account?': AccountSummarySchema,
  'state?': type({ 'id?': VideoChannelCollaboratorStateSchema, 'label?': 'string' }),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Representation of a channel collaboration')
  .configure({ ref: 'VideoChannelCollaborator' })

export type VideoChannelCollaborator = typeof VideoChannelCollaboratorSchema.infer

export const StartParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const CountParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const SortParamsSchema = resolver(type('string'))
export const SearchParamsSchema = resolver(type('string'))
export const SearchTargetParamsSchema = resolver(type("'local' | 'search-index'"))
export const MySubscriptionSortParamsSchema = resolver(
  type("'-id' | '-createdAt' | '-channelUpdatedAt'"),
)
export const VideosSortParamsSchema = resolver(
  type(
    "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
  ).describe(
    'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
  ),
)
export const VideosSearchSortParamsSchema = resolver(
  type("'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-match'"),
)
export const CommentsSortParamsSchema = resolver(type("'-createdAt' | '-totalReplies'"))
export const BlacklistsSortParamsSchema = resolver(
  type("'-id' | 'name' | '-duration' | '-views' | '-likes' | '-dislikes' | '-uuid' | '-createdAt'"),
)
export const UsersSearchParamsSchema = resolver(type('string'))
export const UsersBlockedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const UsersRoleParamsSchema = resolver(UserRoleSchema)
export const UsersSortParamsSchema = resolver(type("'-id' | '-username' | '-createdAt'"))
export const AbusesSortParamsSchema = resolver(type("'-id' | '-createdAt' | '-state'"))
export const VideoRedundanciesSortParamsSchema = resolver(type("'name'"))
export const FollowersSortParamsSchema = resolver(type("'createdAt'"))
export const RegistrationTokenSortParamsSchema = resolver(type("'createdAt'"))
export const RunnerSortParamsSchema = resolver(type("'createdAt'"))
export const RunnerJobSortParamsSchema = resolver(
  type("'updatedAt' | 'createdAt' | 'priority' | 'state' | 'progress'"),
)
export const NameParamsSchema = resolver(type('string'))
export const IdParamsSchema = resolver(IdSchema)
export const TokenSessionIdParamsSchema = resolver(IdSchema)
export const UserIdParamsSchema = resolver(IdSchema)
export const RegistrationIdParamsSchema = resolver(IdSchema)
export const IdOrUUIDParamsSchema = resolver(
  type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
)
export const PlaylistIdParamsSchema = resolver(IdSchema)
export const VideoIdOrUUIDParamsSchema = resolver(
  type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
)
export const PlaylistElementIdParamsSchema = resolver(IdSchema)
export const AbuseIdParamsSchema = resolver(IdSchema)
export const AbuseMessageIdParamsSchema = resolver(IdSchema)
export const CaptionLanguageParamsSchema = resolver(VideoLanguageSetSchema)
export const ChannelHandleParamsSchema = resolver(type('string'))
export const ChannelSyncIdParamsSchema = resolver(IdSchema)
export const SubscriptionHandleParamsSchema = resolver(type('string'))
export const ThreadIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CommentIdParamsSchema = resolver(IdSchema)
export const CommentMaxDepthParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 10'),
)
export const CommentRepliesPerLevelParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 30'),
)
export const CommentRepliesSortParamsSchema = resolver(type("'createdAt' | '-createdAt'"))
export const IsLiveParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeScheduledLiveParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CategoryOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      VideoCategorySetSchema,
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VideoCategorySetSchema).array(),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const TagsOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 5')),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const TagsAllOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const LanguageOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      VideoLanguageSetSchema,
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VideoLanguageSetSchema).array(),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const AutoTagOneOfVideoParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const StateOneOfVideoParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('unknown'),
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const ChannelNameOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const AutoTagOneOfCommentParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      type('string'),
      type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const IsHeldForReviewParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const LicenceOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      VideoLicenceSetSchema,
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VideoLicenceSetSchema).array(),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const SkipCountParamsSchema = resolver(type("'true' | 'false'"))
export const NsfwParamsSchema = resolver(type("'true' | 'false'"))
export const NsfwFlagsIncludedParamsSchema = resolver(NSFWFlagSchema)
export const NsfwFlagsExcludedParamsSchema = resolver(NSFWFlagSchema)
export const AiUsageOneOfParamsSchema = resolver(
  type('unknown').pipe((data, ctx) => {
    for (const branch of [
      VideoAIUsageSetSchema,
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VideoAIUsageSetSchema).array(),
      ),
    ]) {
      const out = branch(data)
      if (!(out instanceof type.errors)) return out
    }
    return ctx.error('one of the members')
  }),
)
export const IsLocalParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const HasHLSFilesParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const HasWebVideoFilesParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PrivacyOneOfParamsSchema = resolver(VideoPrivacySetSchema)
export const ExcludeAlreadyWatchedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const UuidsParamsSchema = resolver(type('unknown'))
export const HostParamsSchema = resolver(type('string'))
export const HandlesParamsSchema = resolver(type('unknown'))
export const IncludeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
)
export const SubscriptionsUrisParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string.url[]'),
)
export const NpmNameParamsSchema = resolver(type('string'))
export const JobTypeParamsSchema = resolver(JobTypeSchema)
export const FollowStateParamsSchema = resolver(type("'pending' | 'accepted'"))
export const ActorTypeParamsSchema = resolver(
  type("'Person' | 'Application' | 'Group' | 'Service' | 'Organization'"),
)
export const StaticFilenameParamsSchema = resolver(type('string'))
export const VideoFileTokenParamsSchema = resolver(type('string'))
export const ReinjectVideoFileTokenParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const VideoPlaylistTypeParamsSchema = resolver(VideoPlaylistTypeSetSchema)
export const RegistrationTokenIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const RunnerIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const JobUUIDParamsSchema = resolver(UUIDv4Schema)
export const PasswordIdParamsSchema = resolver(IdSchema)
export const OnLocalVideoParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeMutedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const VideoChannelIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VideoIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SearchVideoForCommentsParamsSchema = resolver(type('string'))
export const SearchAccountForCommentsParamsSchema = resolver(type('string'))
export const VideoPasswordHeaderParamsSchema = resolver(type('string'))
export const ResumableUploadInitContentLengthHeaderParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const ResumableUploadInitContentTypeHeaderParamsSchema = resolver(type('string'))
export const ResumableUploadChunkContentRangeHeaderParamsSchema = resolver(type('string'))
export const ResumableUploadChunkContentLengthHeaderParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const ResumableUploadIdParamsSchema = resolver(type('string'))
export const LogoTypeParamParamsSchema = resolver(
  type("'favicon' | 'header-wide' | 'header-square' | 'opengraph'"),
)
export const IncludeCollaborationsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CollaboratorIdParamsSchema = resolver(IdSchema)

export const OAuth2SecurityScheme = {
  description:
    'Authenticating via OAuth requires the following steps:\n- Have an activated account\n- [Generate] an access token for that account at `/api/v1/users/token`.\n- Make requests with the *Authorization: Bearer <token\\>* header\n- Profit, depending on the role assigned to the account\n\nNote that the __access token is valid for 1 day__ and is given\nalong with a __refresh token valid for 2 weeks__.\n\n[Generate]: https://docs.joinpeertube.org/api/rest-getting-started\n',
  type: 'oauth2',
  flows: {
    password: {
      tokenUrl: '/api/v1/users/token',
      scopes: { admin: 'Admin scope', moderator: 'Moderator scope', user: 'User scope' },
    },
  },
}
