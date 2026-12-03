import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ examples: [42] }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const UUIDv4Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] }),
)

export type UUIDv4 = v.InferOutput<typeof UUIDv4Schema>

export const ShortUUIDSchema = v.pipe(
  v.string(),
  v.description('translation of a uuid v4 with a bigger alphabet to have a shorter uuid'),
  v.metadata({ examples: ['2y84q2MQUMWPbiEcxNXMgC'] }),
)

export type ShortUUID = v.InferOutput<typeof ShortUUIDSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\/^[a-z0-9._]+$\//), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('immutable name of the user, used to find or mention its actor'),
  v.metadata({ examples: ['chocobozzz'] }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const UsernameChannelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\/^[a-zA-Z0-9\\-_.:]+$\//), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('immutable name of the channel, used to interact with its actor'),
  v.metadata({ examples: ['framasoft_videos'] }),
)

export type UsernameChannel = v.InferOutput<typeof UsernameChannelSchema>

export const PasswordSchema = v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50))

export type Password = v.InferOutput<typeof PasswordSchema>

export const CurrentPasswordSchema = v.pipe(
  v.string(),
  v.description(
    'Password of the authenticated user, required if [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation) is enabled',
  ),
)

export type CurrentPassword = v.InferOutput<typeof CurrentPasswordSchema>

export const VideoCategorySetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
  ),
  v.metadata({ examples: [15] }),
)

export type VideoCategorySet = v.InferOutput<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = v.partial(
  v.object({
    id: VideoCategorySetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['Science & Technology'] })),
  }),
)

export type VideoConstantNumberCategory = v.InferOutput<typeof VideoConstantNumberCategorySchema>

export const VideoLicenceSetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
  ),
  v.metadata({ examples: [2] }),
)

export type VideoLicenceSet = v.InferOutput<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = v.partial(
  v.object({
    id: VideoLicenceSetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['Attribution - Share Alike'] })),
  }),
)

export type VideoConstantNumberLicence = v.InferOutput<typeof VideoConstantNumberLicenceSchema>

export const VideoLanguageSetSchema = v.pipe(
  v.string(),
  v.description(
    'language id of the video (see [/videos/languages](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlanguages.html))',
  ),
  v.metadata({ examples: ['en'] }),
)

export type VideoLanguageSet = v.InferOutput<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = v.partial(
  v.object({
    id: VideoLanguageSetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
  }),
)

export type VideoConstantStringLanguage = v.InferOutput<typeof VideoConstantStringLanguageSchema>

export const VideoPlaylistPrivacySetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
  ),
)

export type VideoPlaylistPrivacySet = v.InferOutput<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = v.partial(
  v.object({ id: VideoPlaylistPrivacySetSchema, label: v.string() }),
)

export type VideoPlaylistPrivacyConstant = v.InferOutput<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
)

export type VideoPlaylistTypeSet = v.InferOutput<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = v.partial(
  v.object({ id: VideoPlaylistTypeSetSchema, label: v.string() }),
)

export type VideoPlaylistTypeConstant = v.InferOutput<typeof VideoPlaylistTypeConstantSchema>

export const VideoPrivacySetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
  ),
)

export type VideoPrivacySet = v.InferOutput<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = v.partial(
  v.object({ id: VideoPrivacySetSchema, label: v.string() }),
)

export type VideoPrivacyConstant = v.InferOutput<typeof VideoPrivacyConstantSchema>

export const VideoCommentsPolicySetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
  ),
)

export type VideoCommentsPolicySet = v.InferOutput<typeof VideoCommentsPolicySetSchema>

export const VideoCommentsPolicyConstantSchema = v.partial(
  v.object({ id: VideoCommentsPolicySetSchema, label: v.string() }),
)

export type VideoCommentsPolicyConstant = v.InferOutput<typeof VideoCommentsPolicyConstantSchema>

export const VideoRecommendationScopeSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
  ),
)

export type VideoRecommendationScopeSet = v.InferOutput<typeof VideoRecommendationScopeSetSchema>

export const VideoRecommendationScopeConstantSchema = v.partial(
  v.object({ id: VideoRecommendationScopeSetSchema, label: v.string() }),
)

export type VideoRecommendationScopeConstant = v.InferOutput<
  typeof VideoRecommendationScopeConstantSchema
>

export const VideoAIUsageSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
  ),
)

export type VideoAIUsageSet = v.InferOutput<typeof VideoAIUsageSetSchema>

export const VideoAIUsageConstantSchema = v.partial(
  v.object({ id: VideoAIUsageSetSchema, label: v.string() }),
)

export type VideoAIUsageConstant = v.InferOutput<typeof VideoAIUsageConstantSchema>

export const VideoCommercialContentSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
  ),
)

export type VideoCommercialContentSet = v.InferOutput<typeof VideoCommercialContentSetSchema>

export const VideoCommercialContentConstantSchema = v.partial(
  v.object({ id: VideoCommercialContentSetSchema, label: v.string() }),
)

export type VideoCommercialContentConstant = v.InferOutput<
  typeof VideoCommercialContentConstantSchema
>

export const BlockStatusSchema = v.partial(
  v.object({
    accounts: v.record(
      v.string(),
      v.partial(
        v.object({
          blockedByServer: v.boolean(),
          blockedByServerSubscription: v.string(),
          blockedByUser: v.boolean(),
        }),
      ),
    ),
    hosts: v.record(
      v.string(),
      v.partial(
        v.object({
          blockedByServer: v.boolean(),
          blockedByServerSubscription: v.string(),
          blockedByUser: v.boolean(),
        }),
      ),
    ),
  }),
)

export type BlockStatus = v.InferOutput<typeof BlockStatusSchema>

export const NSFWPolicySchema = v.picklist(['display', 'warn', 'do_not_list'])

export type NSFWPolicy = v.InferOutput<typeof NSFWPolicySchema>

export const NSFWFlagSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
  v.description(
    '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
  ),
)

export type NSFWFlag = v.InferOutput<typeof NSFWFlagSchema>

export const UserRoleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('The user role (Admin = `0`, Moderator = `1`, User = `2`)'),
  v.metadata({ examples: [2] }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const UserAdminFlagsSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Admin flags for the user (None = `0`, Bypass video blocklist = `1`)'),
  v.metadata({ examples: [1] }),
)

export type UserAdminFlags = v.InferOutput<typeof UserAdminFlagsSchema>

export const LiveVideoLatencyModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)'),
)

export type LiveVideoLatencyMode = v.InferOutput<typeof LiveVideoLatencyModeSchema>

export const LiveVideoReplaySettingsSchema = v.partial(v.object({ privacy: VideoPrivacySetSchema }))

export type LiveVideoReplaySettings = v.InferOutput<typeof LiveVideoReplaySettingsSchema>

export const VideoChannelActivityActionSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
  ]),
  v.description(
    'The activity action:\n  - CREATE: 1\n  - UPDATE: 2\n  - DELETE: 3\n  - UPDATE_CAPTIONS: 4\n  - UPDATE_CHAPTERS: 5\n  - UPDATE_PASSWORDS: 6\n  - CREATE_STUDIO_TASKS: 7\n  - UPDATE_SOURCE_FILE: 8\n  - UPDATE_ELEMENTS: 9\n  - REMOVE_CHANNEL_OWNERSHIP: 10\n  - CREATE_CHANNEL_OWNERSHIP: 11\n',
  ),
)

export type VideoChannelActivityAction = v.InferOutput<typeof VideoChannelActivityActionSchema>

export const VideoChannelActivityTargetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'The activity target:\n  - VIDEO: 1,\n  - PLAYLIST: 2,\n  - CHANNEL: 3,\n  - CHANNEL_SYNC: 4,\n  - VIDEO_IMPORT: 5\n',
  ),
)

export type VideoChannelActivityTarget = v.InferOutput<typeof VideoChannelActivityTargetSchema>

export const VideoStateConstantSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
        v.literal(9),
        v.literal(10),
        v.literal(11),
        v.literal(12),
        v.literal(13),
        v.literal(14),
        v.literal(15),
      ]),
      v.description(
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n- `10`: To move to the file system\n- `11`: Moving to the file system failed\n- `12`: Import failed\n- `13`: To duplicate, the files of another video are being copied\n- `14`: Duplication failed, the files of the other video could not be copied\n- `15`: The studio edition of a video saved as a new video failed\n',
      ),
    ),
    label: v.string(),
  }),
)

export type VideoStateConstant = v.InferOutput<typeof VideoStateConstantSchema>

export const UserExportStateSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'The user export state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  ),
)

export type UserExportState = v.InferOutput<typeof UserExportStateSchema>

export const UserImportStateSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'The user import state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  ),
)

export type UserImportState = v.InferOutput<typeof UserImportStateSchema>

export const AbuseStateSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
)

export type AbuseStateSet = v.InferOutput<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = v.partial(
  v.object({ id: AbuseStateSetSchema, label: v.string() }),
)

export type AbuseStateConstant = v.InferOutput<typeof AbuseStateConstantSchema>

export const AbusePredefinedReasonsSchema = v.pipe(
  v.array(
    v.picklist([
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ]),
  ),
  v.metadata({ examples: [['spamOrMisleading']] }),
)

export type AbusePredefinedReasons = v.InferOutput<typeof AbusePredefinedReasonsSchema>

export const VideoResolutionSetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  ),
  v.metadata({ examples: [240] }),
)

export type VideoResolutionSet = v.InferOutput<typeof VideoResolutionSetSchema>

export const VideoResolutionConstantSchema = v.pipe(
  v.partial(
    v.object({
      id: VideoResolutionSetSchema,
      label: v.pipe(v.string(), v.metadata({ examples: ['240p'] })),
    }),
  ),
  v.description('resolutions and their labels for the video'),
)

export type VideoResolutionConstant = v.InferOutput<typeof VideoResolutionConstantSchema>

export const VideoScheduledUpdateSchema = v.object({
  privacy: v.optional(VideoPrivacySetSchema),
  updateAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When to update the video'),
  ),
})

export type VideoScheduledUpdate = v.InferOutput<typeof VideoScheduledUpdateSchema>

export const ActorImageSchema = v.partial(
  v.object({
    path: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    fileUrl: v.pipe(v.string(), v.description('**PeerTube >= 7.1**')),
    width: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.pipe(v.number(), v.integer()), v.description('**PeerTube >= 7.3**')),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ActorImage = v.InferOutput<typeof ActorImageSchema>

export const AccountSummarySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    displayName: v.string(),
    url: v.pipe(v.string(), v.url()),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    avatars: v.array(ActorImageSchema),
  }),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const ThumbnailSchema = v.partial(
  v.object({
    fileUrl: v.string(),
    width: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.number(), v.integer()),
    aspectRatio: v.pipe(v.string(), v.metadata({ examples: ['16:9'] })),
  }),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const VideoChannelSummarySchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    displayName: v.string(),
    url: v.pipe(v.string(), v.url()),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    avatars: v.array(ActorImageSchema),
  }),
)

export type VideoChannelSummary = v.InferOutput<typeof VideoChannelSummarySchema>

export const VideoSummarySchema = v.partial(
  v.object({
    id: v.pipe(IdSchema, v.description('object id for the video')),
    uuid: v.pipe(
      UUIDv4Schema,
      v.description('universal identifier for the video, that can be used across instances'),
    ),
    shortUUID: ShortUUIDSchema,
    name: v.string(),
    isLive: v.boolean(),
    nsfw: v.boolean(),
    publishedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    thumbnails: v.pipe(
      v.array(ThumbnailSchema),
      v.description('**PeerTube >= 8.1** Array of thumbnails for the video'),
    ),
    channel: VideoChannelSummarySchema,
  }),
)

export type VideoSummary = v.InferOutput<typeof VideoSummarySchema>

export const LiveScheduleSchema = v.partial(
  v.object({
    startAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when the stream is scheduled to air at'),
    ),
  }),
)

export type LiveSchedule = v.InferOutput<typeof LiveScheduleSchema>

export const VideoSchema = v.partial(
  v.object({
    id: v.pipe(IdSchema, v.description('object id for the video')),
    uuid: v.pipe(
      UUIDv4Schema,
      v.description('universal identifier for the video, that can be used across instances'),
    ),
    shortUUID: ShortUUIDSchema,
    isLive: v.boolean(),
    liveSchedules: v.array(LiveScheduleSchema),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('time at which the video object was first drafted'),
      v.metadata({ examples: ['2017-10-01T10:52:46.396Z'] }),
    ),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
      ),
      v.metadata({ examples: ['2018-10-01T10:52:46.396Z'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("last time the video's metadata was modified"),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    originallyPublishedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
      ),
      v.metadata({ examples: ['2010-10-01T10:52:46.396Z'] }),
    ),
    category: v.pipe(
      VideoConstantNumberCategorySchema,
      v.description('category in which the video is classified'),
    ),
    licence: v.pipe(
      VideoConstantNumberLicenceSchema,
      v.description('licence under which the video is distributed'),
    ),
    language: v.pipe(
      VideoConstantStringLanguageSchema,
      v.description('main language used in the video'),
    ),
    privacy: v.pipe(
      VideoPrivacyConstantSchema,
      v.description('privacy policy used to distribute the video'),
    ),
    truncatedDescription: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250))),
      v.description('truncated description of the video, written in Markdown.\n'),
      v.metadata({
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
        ],
      }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('duration of the video in seconds'),
      v.metadata({ examples: [1419] }),
    ),
    aspectRatio: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('**PeerTube >= 6.1** Aspect ratio of the video stream'),
      v.metadata({ examples: [1.778] }),
    ),
    isLocal: v.boolean(),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('title of the video'),
      v.metadata({ examples: ['What is PeerTube?'] }),
    ),
    thumbnailPath: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    previewPath: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    thumbnails: v.pipe(
      v.array(ThumbnailSchema),
      v.description('**PeerTube >= 8.1** Array of thumbnails for the video'),
    ),
    embedPath: v.pipe(
      v.string(),
      v.metadata({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] }),
    ),
    views: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1337] })),
    likes: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
    dislikes: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
    comments: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**PeerTube >= 7.2** Number of comments on the video'),
    ),
    nsfw: v.boolean(),
    nsfwFlags: NSFWFlagSchema,
    nsfwSummary: v.pipe(
      v.string(),
      v.description(
        '**PeerTube >= 7.2** More information about the sensitive content of the video',
      ),
    ),
    aiUsage: VideoAIUsageConstantSchema,
    commercialContent: VideoCommercialContentConstantSchema,
    recommendationScope: VideoRecommendationScopeConstantSchema,
    waitTranscoding: v.nullable(v.boolean()),
    state: v.pipe(
      VideoStateConstantSchema,
      v.description(
        'represents the internal state of the video processing within the PeerTube instance',
      ),
    ),
    scheduledUpdate: v.nullable(VideoScheduledUpdateSchema),
    blacklisted: v.nullable(v.boolean()),
    blacklistedReason: v.nullable(v.string()),
    account: AccountSummarySchema,
    channel: VideoChannelSummarySchema,
    userHistory: v.nullable(v.partial(v.object({ currentTime: v.pipe(v.number(), v.integer()) }))),
    captionLanguages: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['fr'] }))),
      v.description(
        '**PeerTube >= 9.0** Languages of the video captions. Only returned by video lists',
      ),
    ),
  }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const PlaylistElementSchema = v.partial(
  v.object({
    position: v.pipe(v.number(), v.integer()),
    startTimestamp: v.pipe(v.number(), v.integer()),
    stopTimestamp: v.pipe(v.number(), v.integer()),
    video: v.nullable(VideoSchema),
  }),
)

export type PlaylistElement = v.InferOutput<typeof PlaylistElementSchema>

export const FileStorageSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('The file storage type:\n  - `0` File system\n  - `1` Object storage\n'),
)

export type FileStorage = v.InferOutput<typeof FileStorageSchema>

export const VideoFileSchema = v.partial(
  v.object({
    id: IdSchema,
    magnetUri: v.pipe(
      v.pipe(v.string(), v.url(), v.regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)),
      v.description(
        'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
      ),
    ),
    resolution: VideoResolutionConstantSchema,
    size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Video file size in bytes')),
    torrentUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Direct URL of the torrent file'),
    ),
    torrentDownloadUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
      ),
    ),
    fileUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('Direct URL of the video')),
    playlistUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Playlist URL of the file if it is owned by a playlist'),
    ),
    fileDownloadUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
      ),
    ),
    fps: v.pipe(v.number(), v.description('Frames per second of the video file')),
    width: v.pipe(v.number(), v.description('**PeerTube >= 6.1** Video stream width')),
    height: v.pipe(v.number(), v.description('**PeerTube >= 6.1** Video stream height')),
    metadataUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL dereferencing the output of ffprobe on the file'),
    ),
    hasAudio: v.pipe(
      v.boolean(),
      v.description('**PeerTube >= 6.2** The file container has an audio stream'),
    ),
    hasVideo: v.pipe(
      v.boolean(),
      v.description('**PeerTube >= 6.2** The file container has a video stream'),
    ),
    storage: FileStorageSchema,
  }),
)

export type VideoFile = v.InferOutput<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = v.partial(
  v.object({
    playlistUrl: v.pipe(v.string(), v.url()),
    segmentsSha256Url: v.pipe(v.string(), v.url()),
    files: v.pipe(
      v.array(VideoFileSchema),
      v.description(
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
      ),
    ),
    redundancies: v.array(v.partial(v.object({ baseUrl: v.pipe(v.string(), v.url()) }))),
  }),
)

export type VideoStreamingPlaylistsHLS = v.InferOutput<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = v.intersect([
  v.partial(
    v.object({
      id: IdSchema,
      type: v.pipe(v.literal(1), v.description('Playlist type:\n- `1`: HLS\n')),
    }),
  ),
  VideoStreamingPlaylistsHLSSchema,
])

export type VideoStreamingPlaylists = v.InferOutput<typeof VideoStreamingPlaylistsSchema>

export const VideoInfoSchema = v.partial(
  v.object({ id: v.unknown(), uuid: v.unknown(), name: v.unknown(), state: v.unknown() }),
)

export type VideoInfo = v.InferOutput<typeof VideoInfoSchema>

export const ServerErrorSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        'URI identifying the error type. `about:blank` when the error has no specific type. Otherwise it links to the corresponding section of the [Errors](https://docs.joinpeertube.org/api-rest-reference/api.html#errors) documentation; the type name itself is also available in `code`.\n',
      ),
      v.metadata({
        examples: [
          'https://docs.joinpeertube.org/api-rest-reference/api.html#video-requires-password',
        ],
      }),
    ),
    detail: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Please provide a password to access this password protected video'],
      }),
    ),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [403] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['video_requires_password'] })),
  }),
)

export type ServerError = v.InferOutput<typeof ServerErrorSchema>

export const ActorSchema = v.partial(
  v.object({
    id: IdSchema,
    url: v.pipe(v.string(), v.url()),
    name: v.pipe(
      UsernameSchema,
      v.description('immutable name of the actor, used to find or mention it'),
    ),
    avatars: v.array(ActorImageSchema),
    host: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description('server on which the actor is resident'),
    ),
    hostRedundancyAllowed: v.pipe(
      v.nullable(v.boolean()),
      v.description("whether this actor's host allows redundancy of its videos"),
    ),
    followingCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('number of actors subscribed to by this actor, as seen by this instance'),
    ),
    followersCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('number of followers of this actor, as seen by this instance'),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const AccountSchema = v.intersect([
  ActorSchema,
  v.partial(
    v.object({
      userId: v.pipe(
        v.nullable(IdSchema),
        v.description('object id for the user tied to this account'),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('editable name of the account, displayed in its representations'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description("text or bio displayed on the account's profile"),
      ),
    }),
  ),
])

export type Account = v.InferOutput<typeof AccountSchema>

export const VideoChannelSchema = v.intersect([
  ActorSchema,
  v.partial(
    v.object({
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
        v.description('editable name of the channel, displayed in its representations'),
        v.metadata({ examples: ['Videos of Framasoft'] }),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.metadata({ examples: ['Videos made with <3 by Framasoft'] }),
      ),
      support: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.description(
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        ),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      publicEmail: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('Public email visible in podcast RSS feeds'),
      ),
      isLocal: v.boolean(),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      banners: v.array(ActorImageSchema),
      ownerAccount: AccountSchema,
      videosCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('only included when `withStats` is true'),
      ),
      viewsPerDay: v.pipe(
        v.array(
          v.partial(
            v.object({
              date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              views: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        v.description(
          'only included when `withStats` is true. Chronologically ordered, spans the whole `statsDays` range. Each point aggregates `viewsGroupInterval` worth of views, starting at `date`\n',
        ),
      ),
      viewsGroupInterval: v.pipe(
        v.picklist(['day', 'week', 'month']),
        v.description('bucket size of `viewsPerDay`, only included when `withStats` is true'),
      ),
      totalViews: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'lifetime views of all the channel videos, only included when `withStats` is true',
        ),
      ),
    }),
  ),
])

export type VideoChannel = v.InferOutput<typeof VideoChannelSchema>

export const VideoDetailsSchema = v.intersect([
  VideoSchema,
  v.partial(
    v.object({
      viewers: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('If the video is a live, you have the amount of current viewers'),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.description('full description of the video, written in Markdown.\n'),
        v.metadata({
          examples: [
            '"**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network,\nbased on free/libre software!*\\r\\n\\r\\n**Animation Produced by:** [LILA](https://libreart.info) - [ZeMarmot Team](https://film.zemarmot.net)\\r\\n\n*Directed by* Aryeom\\r\\n*Assistant* Jehan\\r\\n**Licence**: [CC-By-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)\\r\\n\\r\\n\n**Sponsored by** [Framasoft](https://framasoft.org)\\r\\n\\r\\n**Music**: [Red Step Forward](http://play.dogmazic.net/song.php?song_id=52491) - CC-By Ken Bushima\\r\\n\\r\\n\n**Movie Clip**: [Caminades 3: Llamigos](http://www.caminandes.com/) CC-By Blender Institute\\r\\n\\r\\n**Video sources**: https://gitlab.gnome.org/Jehan/what-is-peertube/"\n',
          ],
        }),
      ),
      support: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.description('A text tell the audience how to support the video creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      channel: VideoChannelSchema,
      account: AccountSchema,
      tags: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.metadata({ examples: [['flowers', 'gardening']] }),
      ),
      commentsPolicy: VideoCommentsPolicyConstantSchema,
      downloadEnabled: v.boolean(),
      inputFileUpdatedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Latest input file update. Null if the file has never been replaced since the original upload',
        ),
      ),
      trackerUrls: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'WebTorrent (`ws://` or `wss://`) and BitTorrent (`http://` or `https://`) trackers of the video\n',
        ),
        v.metadata({
          examples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        }),
      ),
      files: v.pipe(
        v.array(VideoFileSchema),
        v.description(
          'Web compatible video files. If Web Video is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        ),
      ),
      streamingPlaylists: v.pipe(
        v.array(VideoStreamingPlaylistsSchema),
        v.description(
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        ),
      ),
    }),
  ),
])

export type VideoDetails = v.InferOutput<typeof VideoDetailsSchema>

export const FileRedundancyInformationSchema = v.partial(
  v.object({
    id: IdSchema,
    fileUrl: v.pipe(v.string(), v.url()),
    strategy: v.picklist(['manual', 'most-views', 'trending', 'recently-added']),
    size: v.pipe(v.number(), v.integer()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiresOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type FileRedundancyInformation = v.InferOutput<typeof FileRedundancyInformationSchema>

export const VideoRedundancySchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
    uuid: UUIDv4Schema,
    redundancies: v.partial(
      v.object({ streamingPlaylists: v.array(FileRedundancyInformationSchema) }),
    ),
  }),
)

export type VideoRedundancy = v.InferOutput<typeof VideoRedundancySchema>

export const BlocklistSubscriptionSummarySchema = v.partial(
  v.object({ id: IdSchema, name: v.string(), url: v.pipe(v.string(), v.url()) }),
)

export type BlocklistSubscriptionSummary = v.InferOutput<typeof BlocklistSubscriptionSummarySchema>

export const AccountBlockSchema = v.partial(
  v.object({
    byAccount: AccountSchema,
    blockedAccount: AccountSchema,
    blocklistSubscription: v.nullable(BlocklistSubscriptionSummarySchema),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AccountBlock = v.InferOutput<typeof AccountBlockSchema>

export const ServerBlockSchema = v.partial(
  v.object({
    byAccount: AccountSchema,
    blockedServer: v.partial(
      v.object({
        host: v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      }),
    ),
    blocklistSubscription: v.nullable(BlocklistSubscriptionSummarySchema),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ServerBlock = v.InferOutput<typeof ServerBlockSchema>

export const BlocklistSubscriptionSchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
    mutedAccountsCount: v.pipe(v.number(), v.integer(), v.minValue(0)),
    mutedServersCount: v.pipe(v.number(), v.integer(), v.minValue(0)),
    lastSyncAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BlocklistSubscription = v.InferOutput<typeof BlocklistSubscriptionSchema>

export const BlocklistLogSchema = v.partial(
  v.object({
    id: IdSchema,
    action: v.picklist(['add', 'delete']),
    target: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BlocklistLog = v.InferOutput<typeof BlocklistLogSchema>

export const AutoMuteListSchema = v.partial(
  v.object({
    name: v.string(),
    actions: v.array(
      v.partial(
        v.object({
          type: v.picklist(['block', 'unblock']),
          target: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  }),
)

export type AutoMuteList = v.InferOutput<typeof AutoMuteListSchema>

export const CommentAutoTagPoliciesSchema = v.partial(
  v.object({
    review: v.pipe(
      v.array(v.string()),
      v.description('Auto tags that automatically set the comment in review state'),
    ),
  }),
)

export type CommentAutoTagPolicies = v.InferOutput<typeof CommentAutoTagPoliciesSchema>

export const VideoAutoTagPoliciesSchema = v.partial(
  v.object({
    autoBlock: v.pipe(
      v.array(v.string()),
      v.description('Auto tags that will automatically block videos matching these tags'),
    ),
  }),
)

export type VideoAutoTagPolicies = v.InferOutput<typeof VideoAutoTagPoliciesSchema>

export const AutomaticTagAvailableSchema = v.partial(
  v.object({
    available: v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('tag name')),
            type: v.picklist(['core', 'watched-words-list']),
          }),
        ),
      ),
      v.description(
        'Available auto tags that can be used to filter objects or set a comment in review state',
      ),
    ),
  }),
)

export type AutomaticTagAvailable = v.InferOutput<typeof AutomaticTagAvailableSchema>

export const VideoImportStateConstantSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5), v.literal(6)]),
      v.description(
        'The video import state (Pending = `1`, Success = `2`, Failed = `3`, Rejected = `4`, Cancelled = `5`, Processing = `6`)\n',
      ),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: ['Pending'] })),
  }),
)

export type VideoImportStateConstant = v.InferOutput<typeof VideoImportStateConstantSchema>

export const AddVideoPasswordsSchema = v.pipe(
  v.array(v.unknown()),
  v.maxLength(100),
  v.check((input) => new Set(input).size === input.length),
)

export type AddVideoPasswords = v.InferOutput<typeof AddVideoPasswordsSchema>

export const VideoUploadRequestCommonSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
    v.description('Video name'),
    v.metadata({ examples: ['What is PeerTube?'] }),
  ),
  channelId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Channel id that will contain this video'),
    v.metadata({ examples: [3] }),
  ),
  privacy: v.optional(VideoPrivacySetSchema),
  category: v.optional(VideoCategorySetSchema),
  licence: v.optional(VideoLicenceSetSchema),
  language: v.optional(VideoLanguageSetSchema),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Video description'),
      v.metadata({
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
        ],
      }),
    ),
  ),
  waitTranscoding: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not we wait transcoding before publish the video'),
    ),
  ),
  generateTranscription: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
      ),
    ),
  ),
  support: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
      v.description('A text tell the audience how to support the video creator'),
      v.metadata({
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
  ),
  nsfw: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this video contains sensitive content')),
  ),
  nsfwSummary: v.optional(
    v.pipe(v.any(), v.description('More information about the sensitive content of the video')),
  ),
  nsfwFlags: v.optional(NSFWFlagSchema),
  tags: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.minLength(1),
        v.maxLength(5),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
      v.metadata({ examples: [['framasoft', 'peertube']] }),
    ),
  ),
  commentsPolicy: v.optional(VideoCommentsPolicySetSchema),
  recommendationScope: v.optional(VideoRecommendationScopeSetSchema),
  aiUsage: v.optional(VideoAIUsageSetSchema),
  commercialContent: v.optional(VideoCommercialContentSetSchema),
  downloadEnabled: v.optional(
    v.pipe(v.boolean(), v.description('Enable or disable downloading for this video')),
  ),
  originallyPublishedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when the content was originally published'),
    ),
  ),
  scheduleUpdate: v.optional(VideoScheduledUpdateSchema),
  thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
  previewfile: v.optional(
    v.pipe(
      v.file(),
      v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
      v.metadata({ deprecated: true }),
    ),
  ),
  videoPasswords: v.optional(AddVideoPasswordsSchema),
})

export type VideoUploadRequestCommon = v.InferOutput<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = v.intersect([
  v.union([
    v.object({ targetUrl: v.unknown() }),
    v.object({ magnetUri: v.unknown() }),
    v.object({ torrentfile: v.unknown() }),
  ]),
  VideoUploadRequestCommonSchema,
])

export type VideoCreateImport = v.InferOutput<typeof VideoCreateImportSchema>

export const VideoImportSchema = v.partial(
  v.object({
    id: IdSchema,
    targetUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("remote URL where to find the import's source video"),
      v.metadata({
        examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
      }),
    ),
    magnetUri: v.pipe(
      v.pipe(v.string(), v.url(), v.regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)),
      v.description("magnet URI allowing to resolve the import's source video"),
    ),
    torrentfile: v.pipe(v.file(), v.description('Torrent file containing only the video file')),
    torrentName: v.string(),
    state: VideoImportStateConstantSchema,
    error: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    video: v.nullable(VideoSchema),
  }),
)

export type VideoImport = v.InferOutput<typeof VideoImportSchema>

export const VideoImportsListSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.pipe(v.array(VideoImportSchema), v.maxLength(100)),
  }),
)

export type VideoImportsList = v.InferOutput<typeof VideoImportsListSchema>

export const AbuseSchema = v.partial(
  v.object({
    id: IdSchema,
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.metadata({ examples: ['The video is a spam'] }),
    ),
    predefinedReasons: AbusePredefinedReasonsSchema,
    reporterAccount: AccountSchema,
    state: AbuseStateConstantSchema,
    moderationComment: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.metadata({ examples: ['Decided to ban the server since it spams us regularly'] }),
    ),
    video: v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        uuid: UUIDv4Schema,
        shortUUID: ShortUUIDSchema,
        name: v.string(),
        nsfw: v.boolean(),
        startAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        deleted: v.boolean(),
        blacklisted: v.boolean(),
        thumbnailPath: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
        thumbnails: v.pipe(
          v.array(ThumbnailSchema),
          v.description('**PeerTube >= 8.1** Array of thumbnails for the video'),
        ),
        channel: VideoChannelSchema,
      }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Abuse = v.InferOutput<typeof AbuseSchema>

export const AbuseMessageSchema = v.partial(
  v.object({
    id: IdSchema,
    message: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
    byModerator: v.boolean(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    account: AccountSummarySchema,
  }),
)

export type AbuseMessage = v.InferOutput<typeof AbuseMessageSchema>

export const VideoBlacklistSchema = v.partial(
  v.object({
    id: IdSchema,
    reason: v.pipe(v.string(), v.description('Reason for the block (public)')),
    internalNote: v.pipe(v.string(), v.description('Internal note for moderators/admins')),
    unfederated: v.boolean(),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '- `1`: manual block - `2`: automatic block by instance policy - `3`: automatic block by auto-tag policy\n',
      ),
    ),
    video: VideoSchema,
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type VideoBlacklist = v.InferOutput<typeof VideoBlacklistSchema>

export const VideoBlacklistCreateSchema = v.partial(
  v.object({
    reason: v.pipe(v.string(), v.description('Reason for the block (public)')),
    unfederate: v.pipe(v.boolean(), v.description('Whether to unfederate the video')),
    internalNote: v.pipe(v.string(), v.description('Internal note for moderators/admins')),
  }),
)

export type VideoBlacklistCreate = v.InferOutput<typeof VideoBlacklistCreateSchema>

export const VideoBlacklistUpdateSchema = v.partial(
  v.object({
    reason: v.pipe(v.string(), v.description('Reason for the block (displayed publicly)')),
    internalNote: v.pipe(v.string(), v.description('Internal note for moderators/admins')),
  }),
)

export type VideoBlacklistUpdate = v.InferOutput<typeof VideoBlacklistUpdateSchema>

export const ChangeOwnershipStateSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
)

export type ChangeOwnershipState = v.InferOutput<typeof ChangeOwnershipStateSchema>

export const ChangeOwnershipSchema = v.pipe(
  v.partial(
    v.object({
      id: IdSchema,
      state: v.partial(v.object({ id: ChangeOwnershipStateSchema, label: v.string() })),
      initiatorAccount: AccountSchema,
      nextOwnerAccount: AccountSchema,
      video: VideoSummarySchema,
      videoChannel: VideoChannelSummarySchema,
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Representation of a ownership change'),
)

export type ChangeOwnership = v.InferOutput<typeof ChangeOwnershipSchema>

export const VideoPlaylistSchema = v.partial(
  v.object({
    id: IdSchema,
    uuid: UUIDv4Schema,
    shortUUID: ShortUUIDSchema,
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
    displayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
    isLocal: v.boolean(),
    videosLength: v.pipe(v.number(), v.integer(), v.minValue(0)),
    thumbnailPath: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    thumbnails: v.pipe(
      v.array(ThumbnailSchema),
      v.description('**PeerTube >= 8.1** Array of thumbnails for the playlist'),
    ),
    privacy: VideoPlaylistPrivacyConstantSchema,
    type: VideoPlaylistTypeConstantSchema,
    ownerAccount: AccountSummarySchema,
    videoChannel: VideoChannelSummarySchema,
    videoChannelPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Position of the playlist in the channel'),
    ),
  }),
)

export type VideoPlaylist = v.InferOutput<typeof VideoPlaylistSchema>

export const VideoCommentSchema = v.object({
  id: v.optional(IdSchema),
  url: v.optional(v.pipe(v.string(), v.url())),
  text: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Text of the comment'),
      v.metadata({ examples: ['This video is wonderful!'] }),
    ),
  ),
  threadId: v.optional(IdSchema),
  inReplyToCommentId: v.optional(v.nullable(IdSchema)),
  videoId: v.optional(v.unknown()),
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    null,
  ),
  isDeleted: v.optional(v.boolean(), false),
  heldForReview: v.optional(v.boolean()),
  totalRepliesFromVideoAuthor: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  totalReplies: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  account: v.optional(AccountSchema),
})

export type VideoComment = v.InferOutput<typeof VideoCommentSchema>

type VideoCommentThreadTreeType = {
  comment?: v.InferOutput<typeof VideoCommentSchema> | undefined
  children?: VideoCommentThreadTreeType[] | undefined
  totalChildren?: number | undefined
}

export const VideoCommentThreadTreeSchema: v.GenericSchema<VideoCommentThreadTreeType> = v.partial(
  v.object({
    comment: VideoCommentSchema,
    children: v.pipe(
      v.array(v.lazy(() => VideoCommentThreadTreeSchema)),
      v.description(
        'Direct replies of `comment`. The server truncates the tree in depth (see the `maxDepth` parameter) and in width, so this array may contain less elements than `totalChildren`. Missing replies can be fetched using `GET /api/v1/videos/{id}/comments/{commentId}/replies`\n',
      ),
    ),
    totalChildren: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of direct replies of `comment` the current user can see'),
    ),
  }),
)

export type VideoCommentThreadTree = v.InferOutput<typeof VideoCommentThreadTreeSchema>

export const VideoCommentForOwnerOrAdminSchema = v.partial(
  v.object({
    id: IdSchema,
    url: v.unknown(),
    text: v.unknown(),
    heldForReview: v.unknown(),
    threadId: IdSchema,
    inReplyToCommentId: v.unknown(),
    createdAt: v.unknown(),
    updatedAt: v.unknown(),
    account: AccountSchema,
    video: VideoInfoSchema,
    automaticTags: v.array(v.string()),
  }),
)

export type VideoCommentForOwnerOrAdmin = v.InferOutput<typeof VideoCommentForOwnerOrAdminSchema>

export const StoryboardSchema = v.partial(
  v.object({
    storyboardPath: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    fileUrl: v.pipe(v.string(), v.description('**PeerTube >= 7.1**')),
    totalHeight: v.pipe(v.number(), v.integer()),
    totalWidth: v.pipe(v.number(), v.integer()),
    spriteHeight: v.pipe(v.number(), v.integer()),
    spriteWidth: v.pipe(v.number(), v.integer()),
    spriteDuration: v.pipe(v.number(), v.integer()),
  }),
)

export type Storyboard = v.InferOutput<typeof StoryboardSchema>

export const VideoCaptionSchema = v.partial(
  v.object({
    language: VideoConstantStringLanguageSchema,
    automaticallyGenerated: v.boolean(),
    captionPath: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    fileUrl: v.pipe(v.string(), v.description('**PeerTube >= 7.1**')),
    m3u8Url: v.string(),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type VideoCaption = v.InferOutput<typeof VideoCaptionSchema>

export const VideoChaptersSchema = v.partial(
  v.object({
    chapters: v.partial(v.object({ title: v.string(), timecode: v.pipe(v.number(), v.integer()) })),
  }),
)

export type VideoChapters = v.InferOutput<typeof VideoChaptersSchema>

export const PodcastChaptersSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.metadata({ examples: ['1.2.0'] })),
      chapters: v.array(
        v.partial(
          v.object({
            startTime: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Start of the chapter, in seconds'),
            ),
            title: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.description(
    'Podcasting 2.0 JSON chapters, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/examples/chapters/jsonChapters.md',
  ),
)

export type PodcastChapters = v.InferOutput<typeof PodcastChaptersSchema>

export const VideoSourceSchema = v.partial(
  v.object({
    inputFilename: v.pipe(v.string(), v.description('Uploaded/imported filename')),
    fileDownloadUrl: v.pipe(
      v.string(),
      v.description(
        '**PeerTube >= 6.1** If enabled by the admin, the video source file is kept on the server and can be downloaded by the owner',
      ),
    ),
    resolution: v.pipe(VideoResolutionConstantSchema, v.description('**PeerTube >= 6.1**')),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**PeerTube >= 6.1** Video file size in bytes'),
    ),
    fps: v.pipe(
      v.number(),
      v.description('**PeerTube >= 6.1** Frames per second of the video file'),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**PeerTube >= 6.1** Video stream width'),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**PeerTube >= 6.1** Video stream height'),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type VideoSource = v.InferOutput<typeof VideoSourceSchema>

export const ActorInfoSchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    displayName: v.string(),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    avatars: v.array(ActorImageSchema),
  }),
)

export type ActorInfo = v.InferOutput<typeof ActorInfoSchema>

export const VideoStatsUserAgentDeviceSchema = v.picklist([
  'console',
  'embedded',
  'mobile',
  'smarttv',
  'tablet',
  'wearable',
  'xr',
  'desktop',
])

export type VideoStatsUserAgentDevice = v.InferOutput<typeof VideoStatsUserAgentDeviceSchema>

export const UserViewingVideoSchema = v.object({
  currentTime: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('timestamp within the video, in seconds'),
    v.metadata({ examples: [5] }),
  ),
  viewEvent: v.optional(
    v.pipe(
      v.literal('seek'),
      v.description('Event since last viewing call:\n * `seek` - If the user seeked the video\n'),
    ),
  ),
  sessionId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
      ),
    ),
  ),
  client: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
      ),
    ),
  ),
  device: v.optional(
    v.pipe(
      VideoStatsUserAgentDeviceSchema,
      v.description(
        'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
      ),
    ),
  ),
  operatingSystem: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
      ),
    ),
  ),
})

export type UserViewingVideo = v.InferOutput<typeof UserViewingVideoSchema>

export const VideoStatsOverallSchema = v.partial(
  v.object({
    averageWatchTime: v.number(),
    totalWatchTime: v.number(),
    viewersPeak: v.number(),
    totalViewers: v.number(),
    viewersPeakDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    countries: v.array(v.partial(v.object({ isoCode: v.string(), viewers: v.number() }))),
    subdivisions: v.array(v.partial(v.object({ name: v.string(), viewers: v.number() }))),
  }),
)

export type VideoStatsOverall = v.InferOutput<typeof VideoStatsOverallSchema>

export const VideoStatsUserAgentSchema = v.partial(
  v.object({
    clients: v.array(v.partial(v.object({ name: v.string(), viewers: v.number() }))),
    devices: v.array(
      v.partial(v.object({ name: VideoStatsUserAgentDeviceSchema, viewers: v.number() })),
    ),
    operatingSystem: v.array(v.partial(v.object({ name: v.string(), viewers: v.number() }))),
  }),
)

export type VideoStatsUserAgent = v.InferOutput<typeof VideoStatsUserAgentSchema>

export const VideoStatsRetentionSchema = v.partial(
  v.object({
    data: v.array(v.partial(v.object({ second: v.number(), retentionPercent: v.number() }))),
  }),
)

export type VideoStatsRetention = v.InferOutput<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = v.partial(
  v.object({ data: v.array(v.partial(v.object({ date: v.string(), value: v.number() }))) }),
)

export type VideoStatsTimeserie = v.InferOutput<typeof VideoStatsTimeserieSchema>

export const ServerConfigSchema = v.partial(
  v.object({
    instance: v.partial(
      v.object({
        name: v.string(),
        shortDescription: v.string(),
        defaultClientRoute: v.string(),
        isNSFW: v.boolean(),
        defaultNSFWPolicy: v.string(),
        serverCountry: v.string(),
        defaultLanguage: v.string(),
        support: v.partial(v.object({ text: v.string() })),
        social: v.partial(
          v.object({
            externalLink: v.string(),
            mastodonLink: v.string(),
            blueskyLink: v.string(),
            xLink: v.string(),
          }),
        ),
        customizations: v.partial(v.object({ javascript: v.string(), css: v.string() })),
        avatars: v.array(ActorImageSchema),
        banners: v.array(ActorImageSchema),
      }),
    ),
    search: v.partial(
      v.object({ remoteUri: v.partial(v.object({ users: v.boolean(), anonymous: v.boolean() })) }),
    ),
    plugin: v.partial(v.object({ registered: v.array(v.string()) })),
    theme: v.partial(v.object({ registered: v.array(v.string()) })),
    email: v.partial(v.object({ enabled: v.boolean() })),
    contactForm: v.partial(v.object({ enabled: v.boolean() })),
    serverVersion: v.string(),
    serverCommit: v.string(),
    signup: v.partial(
      v.object({
        allowed: v.boolean(),
        allowedForCurrentIP: v.boolean(),
        requiresEmailVerification: v.boolean(),
      }),
    ),
    transcoding: v.partial(
      v.object({
        hls: v.partial(v.object({ enabled: v.boolean() })),
        web_videos: v.partial(v.object({ enabled: v.boolean() })),
        enabledResolutions: v.array(VideoResolutionSetSchema),
      }),
    ),
    live: v.partial(
      v.object({
        enabled: v.boolean(),
        allowReplay: v.boolean(),
        dvr: v.partial(
          v.object({
            maxWindow: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                '**PeerTube >= 8.2** Max DVR window of a live, in seconds. `0` means DVR is disabled on the instance\n',
              ),
            ),
          }),
        ),
        latencySetting: v.partial(v.object({ enabled: v.boolean() })),
        maxDuration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max duration of a live, in milliseconds. `-1` means no limit'),
        ),
        maxInstanceLives: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max number of concurrent lives on the instance. `-1` means no limit'),
        ),
        maxUserLives: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Max number of concurrent lives per user. `-1` means no limit'),
        ),
        transcoding: v.partial(
          v.object({ enabled: v.boolean(), enabledResolutions: v.array(VideoResolutionSetSchema) }),
        ),
        rtmp: v.partial(v.object({ port: v.pipe(v.number(), v.integer()) })),
      }),
    ),
    import: v.partial(
      v.object({
        videos: v.partial(
          v.object({
            http: v.partial(v.object({ enabled: v.boolean() })),
            torrent: v.partial(v.object({ enabled: v.boolean() })),
          }),
        ),
        videoChannelSynchronization: v.partial(v.object({ enabled: v.boolean() })),
        users: v.partial(
          v.object({
            enabled: v.boolean(),
            resumableUpload: v.partial(
              v.object({
                minChunkSize: v.pipe(
                  v.number(),
                  v.description(
                    'In bytes. Minimum size of a user archive import chunk (except the last one), `0` if there is no minimum',
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    export: v.partial(
      v.object({
        users: v.partial(
          v.object({
            enabled: v.boolean(),
            exportExpiration: v.pipe(v.number(), v.description('In milliseconds')),
            maxUserVideoQuota: v.pipe(v.number(), v.description('In bytes')),
          }),
        ),
      }),
    ),
    autoBlacklist: v.partial(
      v.object({
        videos: v.partial(v.object({ ofUsers: v.partial(v.object({ enabled: v.boolean() })) })),
      }),
    ),
    blocklist: v.partial(v.object({ publicLog: v.partial(v.object({ enabled: v.boolean() })) })),
    avatar: v.partial(
      v.object({
        file: v.partial(
          v.object({ size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })) }),
        ),
        extensions: v.array(v.string()),
      }),
    ),
    video: v.partial(
      v.object({
        image: v.partial(
          v.object({
            extensions: v.array(v.string()),
            size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
          }),
        ),
        file: v.partial(v.object({ extensions: v.array(v.string()) })),
      }),
    ),
    videoCaption: v.partial(
      v.object({
        file: v.partial(
          v.object({
            size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
            extensions: v.array(v.string()),
          }),
        ),
      }),
    ),
    user: v.partial(
      v.object({
        videoQuota: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('In bytes'),
          v.metadata({ examples: [16810141515] }),
        ),
        videoQuotaDaily: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('In bytes'),
          v.metadata({ examples: [1681014151] }),
        ),
      }),
    ),
    trending: v.partial(
      v.object({ videos: v.partial(v.object({ intervalDays: v.pipe(v.number(), v.integer()) })) }),
    ),
    tracker: v.partial(v.object({ enabled: v.boolean() })),
    followings: v.partial(
      v.object({
        instance: v.partial(
          v.object({
            autoFollowIndex: v.partial(v.object({ indexUrl: v.pipe(v.string(), v.url()) })),
          }),
        ),
      }),
    ),
    federation: v.partial(v.object({ enabled: v.boolean() })),
    homepage: v.partial(v.object({ enabled: v.boolean() })),
    openTelemetry: v.pipe(
      v.partial(
        v.object({
          metrics: v.partial(
            v.object({
              enabled: v.boolean(),
              playbackStatsInterval: v.pipe(v.number(), v.description('Milliseconds')),
            }),
          ),
        }),
      ),
      v.description('PeerTube >= 6.1'),
    ),
    views: v.pipe(
      v.partial(
        v.object({
          videos: v.partial(
            v.object({
              countViewAfter: v.pipe(v.number(), v.description('Milliseconds')),
              watchingInterval: v.partial(
                v.object({
                  anonymous: v.pipe(v.number(), v.description('Milliseconds')),
                  users: v.pipe(v.number(), v.description('Milliseconds')),
                }),
              ),
            }),
          ),
        }),
      ),
      v.description('PeerTube >= 6.1'),
    ),
  }),
)

export type ServerConfig = v.InferOutput<typeof ServerConfigSchema>

export const SendClientLogSchema = v.object({
  message: v.string(),
  url: v.pipe(v.string(), v.description('URL of the current user page')),
  level: v.picklist(['error', 'warn']),
  stackTrace: v.optional(
    v.pipe(v.string(), v.description('Stack trace of the error if there is one')),
  ),
  userAgent: v.optional(
    v.pipe(v.string(), v.description('User agent of the web browser that sends the message')),
  ),
  meta: v.optional(v.pipe(v.string(), v.description('Additional information regarding this log'))),
})

export type SendClientLog = v.InferOutput<typeof SendClientLogSchema>

export const ServerStatsSchema = v.partial(
  v.object({
    totalUsers: v.number(),
    totalDailyActiveUsers: v.number(),
    totalWeeklyActiveUsers: v.number(),
    totalMonthlyActiveUsers: v.number(),
    totalModerators: v.pipe(
      v.number(),
      v.description(
        '**PeerTube >= 6.1** Value is null if the admin disabled total moderators stats',
      ),
    ),
    totalAdmins: v.pipe(
      v.number(),
      v.description('**PeerTube >= 6.1** Value is null if the admin disabled total admins stats'),
    ),
    totalLocalVideos: v.number(),
    totalLocalVideoViews: v.pipe(
      v.number(),
      v.description('Total video views made on the instance'),
    ),
    totalLocalVideoDownloads: v.pipe(
      v.number(),
      v.description('Total video downloads made on the instance'),
    ),
    totalLocalVideoComments: v.pipe(
      v.number(),
      v.description('Total comments made by local users'),
    ),
    totalLocalVideoFilesSize: v.number(),
    totalVideos: v.number(),
    totalVideoComments: v.number(),
    totalLocalVideoChannels: v.number(),
    totalLocalDailyActiveVideoChannels: v.number(),
    totalLocalWeeklyActiveVideoChannels: v.number(),
    totalLocalMonthlyActiveVideoChannels: v.number(),
    totalLocalPlaylists: v.number(),
    totalInstanceFollowers: v.number(),
    totalInstanceFollowing: v.number(),
    videosRedundancy: v.array(
      v.partial(
        v.object({
          strategy: v.string(),
          totalSize: v.number(),
          totalUsed: v.number(),
          totalVideoFiles: v.number(),
          totalVideos: v.number(),
        }),
      ),
    ),
    totalActivityPubMessagesProcessed: v.number(),
    totalActivityPubMessagesSuccesses: v.number(),
    totalActivityPubMessagesErrors: v.number(),
    activityPubMessagesProcessedPerSecond: v.number(),
    totalActivityPubMessagesWaiting: v.number(),
    averageRegistrationRequestResponseTimeMs: v.pipe(
      v.number(),
      v.description(
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      ),
    ),
    totalRegistrationRequestsProcessed: v.pipe(
      v.number(),
      v.description(
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      ),
    ),
    totalRegistrationRequests: v.pipe(
      v.number(),
      v.description(
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      ),
    ),
    averageAbuseResponseTimeMs: v.pipe(
      v.number(),
      v.description('**PeerTube >= 6.1** Value is null if the admin disabled abuses stats'),
    ),
    totalAbusesProcessed: v.pipe(
      v.number(),
      v.description('**PeerTube >= 6.1** Value is null if the admin disabled abuses stats'),
    ),
    totalAbuses: v.pipe(
      v.number(),
      v.description('**PeerTube >= 6.1** Value is null if the admin disabled abuses stats'),
    ),
  }),
)

export type ServerStats = v.InferOutput<typeof ServerStatsSchema>

export const ServerConfigAboutSchema = v.partial(
  v.object({
    instance: v.partial(
      v.object({
        name: v.string(),
        shortDescription: v.string(),
        description: v.string(),
        terms: v.string(),
        codeOfConduct: v.string(),
        hardwareInformation: v.string(),
        creationReason: v.string(),
        moderationInformation: v.string(),
        administrator: v.string(),
        maintenanceLifetime: v.string(),
        businessModel: v.string(),
        support: v.partial(v.object({ text: v.string() })),
        languages: v.array(v.string()),
        categories: v.array(v.pipe(v.number(), v.integer())),
        avatars: v.array(ActorImageSchema),
        banners: v.array(ActorImageSchema),
      }),
    ),
  }),
)

export type ServerConfigAbout = v.InferOutput<typeof ServerConfigAboutSchema>

export const InstanceTranslationSchema = v.partial(
  v.object({
    language: v.pipe(
      v.string(),
      v.description('Locale of the web interface'),
      v.metadata({ examples: ['fr-FR'] }),
    ),
    shortDescription: v.string(),
    description: v.string(),
    terms: v.string(),
    codeOfConduct: v.string(),
    moderationInformation: v.string(),
    administrator: v.string(),
    creationReason: v.string(),
    maintenanceLifetime: v.string(),
    businessModel: v.string(),
    hardwareInformation: v.string(),
    supportText: v.string(),
  }),
)

export type InstanceTranslation = v.InferOutput<typeof InstanceTranslationSchema>

export const ServerConfigCustomSchema = v.partial(
  v.object({
    instance: v.partial(
      v.object({
        name: v.string(),
        shortDescription: v.string(),
        description: v.string(),
        terms: v.string(),
        codeOfConduct: v.string(),
        creationReason: v.string(),
        moderationInformation: v.string(),
        administrator: v.string(),
        maintenanceLifetime: v.string(),
        businessModel: v.string(),
        hardwareInformation: v.string(),
        translations: v.pipe(
          v.array(InstanceTranslationSchema),
          v.description(
            'Translations of the instance information. Empty fields fall back to the default instance information',
          ),
        ),
        languages: v.array(v.string()),
        categories: v.array(v.number()),
        isNSFW: v.boolean(),
        defaultNSFWPolicy: v.string(),
        serverCountry: v.string(),
        support: v.partial(v.object({ text: v.string() })),
        social: v.partial(
          v.object({
            externalLink: v.string(),
            mastodonLink: v.string(),
            blueskyLink: v.string(),
            xLink: v.string(),
          }),
        ),
        defaultClientRoute: v.string(),
        customizations: v.partial(v.object({ javascript: v.string(), css: v.string() })),
      }),
    ),
    theme: v.partial(v.object({ default: v.string() })),
    services: v.partial(v.object({ twitter: v.partial(v.object({ username: v.string() })) })),
    cache: v.partial(
      v.object({
        previews: v.partial(v.object({ size: v.pipe(v.number(), v.integer()) })),
        captions: v.partial(v.object({ size: v.pipe(v.number(), v.integer()) })),
      }),
    ),
    signup: v.partial(
      v.object({
        enabled: v.boolean(),
        limit: v.pipe(v.number(), v.integer()),
        requiresEmailVerification: v.boolean(),
      }),
    ),
    admin: v.partial(v.object({ email: v.pipe(v.string(), v.email()) })),
    contactForm: v.partial(v.object({ enabled: v.boolean() })),
    user: v.pipe(
      v.partial(
        v.object({
          videoQuota: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [16810141515] }),
          ),
          videoQuotaDaily: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [1681014151] }),
          ),
        }),
      ),
      v.description('Settings that apply to new users, if registration is enabled'),
    ),
    transcoding: v.pipe(
      v.partial(
        v.object({
          enabled: v.boolean(),
          originalFile: v.partial(v.object({ keep: v.boolean() })),
          allowAdditionalExtensions: v.pipe(
            v.boolean(),
            v.description(
              'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
            ),
          ),
          allowAudioFiles: v.pipe(
            v.boolean(),
            v.description(
              'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
            ),
          ),
          threads: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of threads used by ffmpeg for 1 transcoding job'),
          ),
          concurrency: v.pipe(
            v.number(),
            v.description('Amount of transcoding jobs to execute in parallel'),
          ),
          profile: v.pipe(
            v.literal('default'),
            v.description(
              "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
            ),
          ),
          resolutions: v.pipe(
            v.partial(
              v.object({
                '0p': v.boolean(),
                '144p': v.boolean(),
                '240p': v.boolean(),
                '360p': v.boolean(),
                '480p': v.boolean(),
                '720p': v.boolean(),
                '1080p': v.boolean(),
                '1440p': v.boolean(),
                '2160p': v.boolean(),
              }),
            ),
            v.description('Resolutions to transcode _new videos_ to'),
          ),
          web_videos: v.pipe(
            v.partial(v.object({ enabled: v.boolean() })),
            v.description('Web Video specific settings'),
          ),
          hls: v.pipe(
            v.partial(v.object({ enabled: v.boolean(), splitAudioAndVideo: v.boolean() })),
            v.description('HLS specific settings'),
          ),
        }),
      ),
      v.description('Settings pertaining to transcoding jobs'),
    ),
    import: v.partial(
      v.object({
        videos: v.partial(
          v.object({
            http: v.partial(v.object({ enabled: v.boolean() })),
            torrent: v.partial(v.object({ enabled: v.boolean() })),
          }),
        ),
        video_channel_synchronization: v.partial(v.object({ enabled: v.boolean() })),
      }),
    ),
    autoBlacklist: v.partial(
      v.object({
        videos: v.partial(v.object({ ofUsers: v.partial(v.object({ enabled: v.boolean() })) })),
      }),
    ),
    blocklist: v.partial(v.object({ publicLog: v.partial(v.object({ enabled: v.boolean() })) })),
    followers: v.partial(
      v.object({
        instance: v.partial(v.object({ enabled: v.boolean(), manualApproval: v.boolean() })),
      }),
    ),
    storyboard: v.partial(v.object({ enabled: v.boolean() })),
    defaults: v.partial(
      v.object({
        publish: v.partial(
          v.object({
            downloadEnabled: v.boolean(),
            commentsPolicy: VideoCommentsPolicySetSchema,
            recommendationScope: VideoRecommendationScopeSetSchema,
            privacy: VideoPrivacySetSchema,
            licence: VideoLicenceSetSchema,
          }),
        ),
        p2p: v.partial(
          v.object({
            webapp: v.partial(v.object({ enabled: v.boolean() })),
            embed: v.partial(v.object({ enabled: v.boolean() })),
          }),
        ),
        player: v.partial(v.object({ autoPlay: v.boolean() })),
      }),
    ),
  }),
)

export type ServerConfigCustom = v.InferOutput<typeof ServerConfigCustomSchema>

export const CustomHomepageSchema = v.partial(v.object({ content: v.string() }))

export type CustomHomepage = v.InferOutput<typeof CustomHomepageSchema>

export const FollowSchema = v.partial(
  v.object({
    id: IdSchema,
    follower: ActorSchema,
    following: ActorSchema,
    score: v.pipe(
      v.number(),
      v.description(
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
      ),
    ),
    state: v.picklist(['pending', 'accepted']),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Follow = v.InferOutput<typeof FollowSchema>

export const PredefinedAbuseReasonsSchema = v.pipe(
  v.pipe(
    v.array(
      v.picklist([
        'violentOrAbusive',
        'hatefulOrAbusive',
        'spamOrMisleading',
        'privacy',
        'rights',
        'serverRules',
        'thumbnails',
        'captions',
      ]),
    ),
    v.maxLength(8),
  ),
  v.description('Reason categories that help triage reports'),
)

export type PredefinedAbuseReasons = v.InferOutput<typeof PredefinedAbuseReasonsSchema>

export const JobTypeSchema = v.picklist([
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
])

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const JobSchema = v.partial(
  v.object({
    id: IdSchema,
    state: v.picklist(['active', 'completed', 'failed', 'waiting', 'delayed']),
    type: JobTypeSchema,
    data: v.any(),
    error: v.any(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    finishedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    processedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    canCancel: v.pipe(
      v.boolean(),
      v.description('Whether this job is currently running and supports cancellation'),
    ),
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const AddUserResponseSchema = v.partial(
  v.object({
    user: v.partial(v.object({ id: IdSchema, account: v.partial(v.object({ id: IdSchema })) })),
  }),
)

export type AddUserResponse = v.InferOutput<typeof AddUserResponseSchema>

export const VideoUploadRequestLegacySchema = v.intersect([
  VideoUploadRequestCommonSchema,
  v.object({ videofile: v.pipe(v.file(), v.description('Video file')) }),
])

export type VideoUploadRequestLegacy = v.InferOutput<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = v.intersect([
  VideoUploadRequestCommonSchema,
  v.object({
    filename: v.pipe(
      v.string(),
      v.description('Video filename including extension'),
      v.metadata({ examples: ['what_is_peertube.mp4'] }),
    ),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
    previewfile: v.optional(
      v.pipe(
        v.file(),
        v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
])

export type VideoUploadRequestResumable = v.InferOutput<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = v.partial(
  v.object({
    video: v.partial(v.object({ id: v.unknown(), uuid: v.unknown(), shortUUID: v.unknown() })),
  }),
)

export type VideoUploadResponse = v.InferOutput<typeof VideoUploadResponseSchema>

export const VideoReplaceSourceRequestResumableSchema = v.partial(
  v.object({
    filename: v.pipe(
      v.string(),
      v.description('Video filename including extension'),
      v.metadata({ examples: ['what_is_peertube.mp4'] }),
    ),
  }),
)

export type VideoReplaceSourceRequestResumable = v.InferOutput<
  typeof VideoReplaceSourceRequestResumableSchema
>

export const UserImportResumableSchema = v.partial(
  v.object({
    filename: v.pipe(
      v.string(),
      v.description('Archive filename including extension'),
      v.metadata({ examples: ['user-export-6-2024-02-09T10_12_11.682Z'] }),
    ),
  }),
)

export type UserImportResumable = v.InferOutput<typeof UserImportResumableSchema>

export const CommentThreadResponseSchema = v.partial(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total threads (included deleted ones) on this video'),
    ),
    totalNotDeletedComments: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total not-deleted threads (included deleted ones) on this video'),
    ),
    data: v.pipe(v.array(VideoCommentSchema), v.maxLength(100)),
  }),
)

export type CommentThreadResponse = v.InferOutput<typeof CommentThreadResponseSchema>

export const CommentThreadPostResponseSchema = v.partial(v.object({ comment: VideoCommentSchema }))

export type CommentThreadPostResponse = v.InferOutput<typeof CommentThreadPostResponseSchema>

export const VideoTokenResponseSchema = v.partial(
  v.object({
    files: v.partial(
      v.object({
        token: v.string(),
        expires: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
)

export type VideoTokenResponse = v.InferOutput<typeof VideoTokenResponseSchema>

export const VideoListResponseSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.pipe(v.array(VideoSchema), v.maxLength(100)),
  }),
)

export type VideoListResponse = v.InferOutput<typeof VideoListResponseSchema>

export const ChannelActivityListResponseSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          account: v.pipe(
            v.nullable(AccountSummarySchema),
            v.description('The account may have been deleted'),
          ),
          action: v.partial(v.object({ id: VideoChannelActivityActionSchema, label: v.string() })),
          targetType: v.partial(
            v.object({ id: VideoChannelActivityTargetSchema, label: v.string() }),
          ),
          details: v.any(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          channel: v.partial(
            v.object({
              id: IdSchema,
              name: v.string(),
              displayName: v.string(),
              url: v.pipe(v.string(), v.url()),
            }),
          ),
          video: v.nullable(
            v.partial(
              v.object({
                id: IdSchema,
                name: v.string(),
                uuid: UUIDv4Schema,
                shortUUID: ShortUUIDSchema,
                url: v.pipe(v.string(), v.url()),
                isLive: v.boolean(),
              }),
            ),
          ),
          videoImport: v.nullable(
            v.partial(
              v.object({
                id: IdSchema,
                name: v.string(),
                uuid: UUIDv4Schema,
                shortUUID: ShortUUIDSchema,
                url: v.pipe(v.string(), v.url()),
                targetUrl: v.pipe(v.string(), v.url()),
              }),
            ),
          ),
          playlist: v.nullable(
            v.partial(
              v.object({
                id: IdSchema,
                name: v.string(),
                uuid: UUIDv4Schema,
                shortUUID: ShortUUIDSchema,
                url: v.pipe(v.string(), v.url()),
              }),
            ),
          ),
          channelSync: v.nullable(
            v.partial(v.object({ id: IdSchema, externalChannelUrl: v.pipe(v.string(), v.url()) })),
          ),
        }),
      ),
    ),
  }),
)

export type ChannelActivityListResponse = v.InferOutput<typeof ChannelActivityListResponseSchema>

export const NotificationSettingValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  ),
)

export type NotificationSettingValue = v.InferOutput<typeof NotificationSettingValueSchema>

export const UserNotificationSettingsSchema = v.partial(
  v.object({
    abuseAsModerator: NotificationSettingValueSchema,
    videoAutoBlacklistAsModerator: NotificationSettingValueSchema,
    newUserRegistration: NotificationSettingValueSchema,
    newVideoFromSubscription: NotificationSettingValueSchema,
    blacklistOnMyVideo: NotificationSettingValueSchema,
    myVideoPublished: NotificationSettingValueSchema,
    myVideoImportFinished: NotificationSettingValueSchema,
    commentMention: NotificationSettingValueSchema,
    newCommentOnMyVideo: NotificationSettingValueSchema,
    newFollow: NotificationSettingValueSchema,
    newInstanceFollower: NotificationSettingValueSchema,
    autoInstanceFollowing: NotificationSettingValueSchema,
    abuseStateChange: NotificationSettingValueSchema,
    abuseNewMessage: NotificationSettingValueSchema,
    newPeerTubeVersion: NotificationSettingValueSchema,
    newPluginVersion: NotificationSettingValueSchema,
    myVideoStudioEditionFinished: NotificationSettingValueSchema,
    myVideoTranscriptionGenerated: NotificationSettingValueSchema,
  }),
)

export type UserNotificationSettings = v.InferOutput<typeof UserNotificationSettingsSchema>

export const UserSchema = v.partial(
  v.object({
    id: IdSchema,
    username: UsernameSchema,
    email: v.pipe(v.pipe(v.string(), v.email()), v.description('The user email')),
    emailVerified: v.pipe(
      v.boolean(),
      v.description('Has the user confirmed their email address?'),
    ),
    nsfwPolicy: NSFWPolicySchema,
    nsfwFlagsDisplayed: NSFWFlagSchema,
    nsfwFlagsHidden: NSFWFlagSchema,
    nsfwFlagsWarned: NSFWFlagSchema,
    nsfwFlagsBlurred: NSFWFlagSchema,
    aiUsagesHidden: v.pipe(
      v.array(VideoAIUsageSetSchema),
      v.description('**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists'),
    ),
    adminFlags: UserAdminFlagsSchema,
    autoPlayNextVideo: v.pipe(
      v.boolean(),
      v.description(
        'Automatically start playing the upcoming video after the currently playing video',
      ),
    ),
    autoPlayNextVideoPlaylist: v.pipe(
      v.boolean(),
      v.description(
        'Automatically start playing the video on the playlist after the currently playing video',
      ),
    ),
    autoPlayVideo: v.pipe(
      v.boolean(),
      v.description('Automatically start playing the video on the watch page'),
    ),
    p2pEnabled: v.pipe(v.boolean(), v.description('whether to enable P2P in the player or not')),
    videosHistoryEnabled: v.pipe(
      v.boolean(),
      v.description('whether to keep track of watched history or not'),
    ),
    videoLanguages: v.pipe(
      v.array(v.string()),
      v.description('list of languages to filter videos down to'),
    ),
    videoCategories: v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer()))),
      v.description('list of categories to filter videos down to (`null` means all categories)'),
    ),
    videoLive: v.pipe(
      v.picklist(['true', 'false', 'both']),
      v.description('filter videos down to lives (`true`), VODs (`false`) or display both'),
    ),
    language: v.pipe(v.string(), v.description('default language for this user')),
    videoQuota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
    videoQuotaDaily: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user daily video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
    role: v.partial(
      v.object({ id: UserRoleSchema, label: v.picklist(['User', 'Moderator', 'Administrator']) }),
    ),
    theme: v.pipe(v.string(), v.description('Theme enabled by this user')),
    account: AccountSchema,
    notificationSettings: UserNotificationSettingsSchema,
    videoChannels: v.array(VideoChannelSchema),
    blocked: v.boolean(),
    blockedReason: v.string(),
    noInstanceConfigWarningModal: v.boolean(),
    noAccountSetupWarningModal: v.boolean(),
    noWelcomeModal: v.boolean(),
    createdAt: v.string(),
    pluginAuth: v.pipe(v.string(), v.description('Auth plugin to use to authenticate the user')),
    lastLoginDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    twoFactorEnabled: v.pipe(
      v.boolean(),
      v.description('Whether the user has enabled two-factor authentication or not'),
    ),
    newFeaturesInfoRead: v.pipe(
      v.number(),
      v.description('New features information the user has read'),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserWithStatsSchema = v.intersect([
  UserSchema,
  v.partial(
    v.object({
      videosCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of videos published'),
      ),
      abusesCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of reports/abuses of which the user is a target'),
      ),
      abusesAcceptedCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
        ),
      ),
      abusesCreatedCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of reports/abuses created by the user'),
      ),
      videoCommentsCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of comments published'),
      ),
    }),
  ),
])

export type UserWithStats = v.InferOutput<typeof UserWithStatsSchema>

export const AddUserSchema = v.object({
  username: UsernameSchema,
  password: PasswordSchema,
  email: v.pipe(v.pipe(v.string(), v.email()), v.description('The user email')),
  videoQuota: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
  ),
  videoQuotaDaily: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user daily video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
  ),
  channelName: v.optional(UsernameChannelSchema),
  role: UserRoleSchema,
  adminFlags: v.optional(UserAdminFlagsSchema),
  currentPassword: v.optional(
    v.pipe(
      CurrentPasswordSchema,
      v.description(
        'Required to create an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)',
      ),
    ),
  ),
})

export type AddUser = v.InferOutput<typeof AddUserSchema>

export const UpdateUserSchema = v.partial(
  v.object({
    email: v.pipe(v.unknown(), v.description('The updated email of the user')),
    emailVerified: v.pipe(v.boolean(), v.description('Set the email as verified')),
    videoQuota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The updated video quota of the user in bytes'),
    ),
    videoQuotaDaily: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The updated daily video quota of the user in bytes'),
    ),
    pluginAuth: v.pipe(
      v.nullable(v.string()),
      v.description('The auth plugin to use to authenticate the user'),
      v.metadata({ examples: ['peertube-plugin-auth-saml2'] }),
    ),
    role: UserRoleSchema,
    adminFlags: UserAdminFlagsSchema,
    password: PasswordSchema,
    currentPassword: v.pipe(
      CurrentPasswordSchema,
      v.description(
        'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
      ),
    ),
  }),
)

export type UpdateUser = v.InferOutput<typeof UpdateUserSchema>

export const UpdateMeSchema = v.partial(
  v.object({
    password: PasswordSchema,
    currentPassword: PasswordSchema,
    email: v.pipe(
      v.unknown(),
      v.description('new email used for login and service communications'),
    ),
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('new name of the user in its representations'),
    ),
    nsfwPolicy: v.pipe(
      v.picklist(['true', 'false', 'both']),
      v.description('new NSFW display policy'),
    ),
    nsfwFlagsDisplayed: NSFWFlagSchema,
    nsfwFlagsHidden: NSFWFlagSchema,
    nsfwFlagsWarned: NSFWFlagSchema,
    nsfwFlagsBlurred: NSFWFlagSchema,
    aiUsagesHidden: v.pipe(
      v.array(VideoAIUsageSetSchema),
      v.description('**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists'),
    ),
    p2pEnabled: v.pipe(v.boolean(), v.description('whether to enable P2P in the player or not')),
    autoPlayVideo: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing videos automatically'),
    ),
    autoPlayNextVideo: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing following videos automatically'),
    ),
    autoPlayNextVideoPlaylist: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing following playlist videos automatically'),
    ),
    videosHistoryEnabled: v.pipe(
      v.boolean(),
      v.description('whether to keep track of watched history or not'),
    ),
    videoLanguages: v.pipe(
      v.array(v.string()),
      v.description('list of languages to filter videos down to'),
    ),
    videoCategories: v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer()))),
      v.description('list of categories to filter videos down to (`null` means all categories)'),
    ),
    videoLive: v.pipe(
      v.picklist(['true', 'false', 'both']),
      v.description('filter videos down to lives (`true`), VODs (`false`) or display both'),
    ),
    language: v.pipe(v.string(), v.description('default language for this user')),
    theme: v.string(),
    noInstanceConfigWarningModal: v.boolean(),
    noAccountSetupWarningModal: v.boolean(),
    noWelcomeModal: v.boolean(),
  }),
)

export type UpdateMe = v.InferOutput<typeof UpdateMeSchema>

export const GetMeVideoRatingSchema = v.object({
  id: IdSchema,
  rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
})

export type GetMeVideoRating = v.InferOutput<typeof GetMeVideoRatingSchema>

export const VideoRatingSchema = v.object({
  video: VideoSchema,
  rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
})

export type VideoRating = v.InferOutput<typeof VideoRatingSchema>

export const RegisterUserSchema = v.object({
  username: v.pipe(
    UsernameSchema,
    v.description('immutable name of the user, used to find or mention its actor'),
  ),
  password: PasswordSchema,
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('email of the user, used for login or service communications'),
  ),
  displayName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
      v.description('editable name of the user, displayed in its representations'),
    ),
  ),
  channel: v.optional(
    v.pipe(
      v.partial(v.object({ name: UsernameChannelSchema, displayName: v.string() })),
      v.description('channel base information used to create the first channel of the user'),
    ),
  ),
  signupClient: v.optional(
    v.pipe(
      v.literal('peertube-app'),
      v.description(
        '**PeerTube >= 9.0** Client used to sign up. If set, links of the verification and registration accepted emails\nmake the web client propose to open this client\n',
      ),
    ),
  ),
})

export type RegisterUser = v.InferOutput<typeof RegisterUserSchema>

export const UserRegistrationRequestSchema = v.intersect([
  RegisterUserSchema,
  v.object({
    registrationReason: v.pipe(
      v.string(),
      v.description('reason for the user to register on the instance'),
    ),
  }),
])

export type UserRegistrationRequest = v.InferOutput<typeof UserRegistrationRequestSchema>

export const UserRegistrationAcceptOrRejectSchema = v.object({
  moderationResponse: v.pipe(v.string(), v.description('Moderation response to send to the user')),
  preventEmailDelivery: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Set it to true if you don't want PeerTube to send an email to the user"),
    ),
  ),
})

export type UserRegistrationAcceptOrReject = v.InferOutput<
  typeof UserRegistrationAcceptOrRejectSchema
>

export const AuditLogActionSchema = v.picklist(['create', 'update', 'delete'])

export type AuditLogAction = v.InferOutput<typeof AuditLogActionSchema>

export const AuditLogEntityTypeSchema = v.picklist([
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
])

export type AuditLogEntityType = v.InferOutput<typeof AuditLogEntityTypeSchema>

export const AuditLogSchema = v.partial(
  v.object({
    id: IdSchema,
    action: AuditLogActionSchema,
    entityType: AuditLogEntityTypeSchema,
    entityId: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Id of the audited entity, `null` for the instance configuration'),
    ),
    user: v.partial(
      v.object({
        id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            '`null` if the user has been deleted, for remote actors or for entries imported from the legacy audit log files',
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'Username at the time of the action, or the actor handle for remote actors',
          ),
        ),
      }),
    ),
    ip: v.pipe(
      v.nullable(v.string()),
      v.description('IP address of the request, anonymized if `log.anonymize_ip` is enabled'),
    ),
    entity: v.pipe(
      v.any(),
      v.description('Snapshot of the entity after the action (before the action for deletions)'),
    ),
    changes: v.pipe(
      v.nullable(v.record(v.string(), v.partial(v.object({ old: v.any(), new: v.any() })))),
      v.description(
        'Only for updates. Keys are dot-separated paths of the changed entity attributes',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Same as `createdAt`. Field of the format used before audit logs were stored in the database',
      ),
      v.metadata({ deprecated: true }),
    ),
    level: v.pipe(
      v.literal('audit'),
      v.description('Field of the format used before audit logs were stored in the database'),
      v.metadata({ deprecated: true }),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'JSON string containing the `user`, `domain` (entity type), `action`, `entityId`, `ip` and `changes` of the entry, and the properties of the audited entity.\nField of the format used before audit logs were stored in the database\n',
      ),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const UserRegistrationStateSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
)

export type UserRegistrationState = v.InferOutput<typeof UserRegistrationStateSchema>

export const UserRegistrationSchema = v.partial(
  v.object({
    id: IdSchema,
    state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
    registrationReason: v.string(),
    moderationResponse: v.nullable(v.string()),
    username: v.string(),
    email: v.pipe(v.string(), v.email()),
    emailVerified: v.boolean(),
    accountDisplayName: v.string(),
    channelHandle: v.string(),
    channelDisplayName: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.pipe(
      v.nullable(v.partial(v.object({ id: IdSchema }))),
      v.description(
        'If the registration has been accepted, this is a partial user object created by the registration',
      ),
    ),
  }),
)

export type UserRegistration = v.InferOutput<typeof UserRegistrationSchema>

export const OAuthClientSchema = v.partial(
  v.object({
    client_id: v.pipe(
      v.pipe(v.string(), v.regex(/\/^[a-z0-9]$\//), v.codePoints(32)),
      v.metadata({ examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] }),
    ),
    client_secret: v.pipe(
      v.pipe(v.string(), v.regex(/\/^[a-zA-Z0-9]$\//), v.codePoints(32)),
      v.metadata({ examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] }),
    ),
  }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = v.intersect([
  OAuthClientSchema,
  v.partial(
    v.object({
      grant_type: v.literal('password'),
      username: UsernameSchema,
      password: PasswordSchema,
      externalAuthToken: v.pipe(
        v.string(),
        v.description(
          'If you want to authenticate using an external authentication token you got from an auth plugin (like `peertube-plugin-auth-openid-connect` for example) instead of a password or a refresh token, provide it here.',
        ),
      ),
    }),
  ),
])

export type OAuthTokenPassword = v.InferOutput<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = v.intersect([
  OAuthClientSchema,
  v.partial(
    v.object({
      grant_type: v.literal('refresh_token'),
      refresh_token: v.pipe(
        v.string(),
        v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
      ),
    }),
  ),
])

export type OAuthTokenRefreshToken = v.InferOutput<typeof OAuthTokenRefreshTokenSchema>

export const VideoChannelEditSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
      v.description('Channel display name'),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
      v.description('Channel description'),
    ),
    support: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
      v.description('How to support/fund the channel'),
    ),
    publicEmail: v.pipe(
      v.nullable(v.pipe(v.string(), v.email())),
      v.description('Public email visible in podcast RSS feeds'),
    ),
  }),
)

export type VideoChannelEdit = v.InferOutput<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = v.intersect([
  VideoChannelEditSchema,
  v.partial(
    v.object({
      name: v.pipe(UsernameChannelSchema, v.description('username of the channel to create')),
    }),
  ),
])

export type VideoChannelCreate = v.InferOutput<typeof VideoChannelCreateSchema>

export const VideoChannelUpdateSchema = v.intersect([
  VideoChannelEditSchema,
  v.partial(
    v.object({
      bulkVideosSupportUpdate: v.pipe(
        v.boolean(),
        v.description('Update the support field for all videos of this channel'),
      ),
    }),
  ),
])

export type VideoChannelUpdate = v.InferOutput<typeof VideoChannelUpdateSchema>

export const VideoChannelListSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.array(v.intersect([VideoChannelSchema, ActorSchema])),
  }),
)

export type VideoChannelList = v.InferOutput<typeof VideoChannelListSchema>

export const ImportVideosInChannelCreateSchema = v.object({
  externalChannelUrl: v.pipe(
    v.string(),
    v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  videoChannelSyncId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
      ),
    ),
  ),
})

export type ImportVideosInChannelCreate = v.InferOutput<typeof ImportVideosInChannelCreateSchema>

export const VideoChannelSyncSchema = v.partial(
  v.object({
    id: IdSchema,
    state: v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        label: v.pipe(v.string(), v.metadata({ examples: ['PROCESSING'] })),
      }),
    ),
    externalChannelUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastSyncAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    channel: VideoChannelSchema,
    videoPrivacy: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Default privacy of videos imported by this synchronization'),
    ),
  }),
)

export type VideoChannelSync = v.InferOutput<typeof VideoChannelSyncSchema>

export const VideoChannelSyncListSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.array(VideoChannelSyncSchema),
  }),
)

export type VideoChannelSyncList = v.InferOutput<typeof VideoChannelSyncListSchema>

export const VideoChannelSyncCreateSchema = v.partial(
  v.object({
    externalChannelUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    videoChannelId: IdSchema,
    videoPrivacy: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Privacy of imported videos (1 = PUBLIC, 2 = UNLISTED, 3 = PRIVATE, 4 = INTERNAL).\nPassword protected privacy is not supported\n',
      ),
    ),
  }),
)

export type VideoChannelSyncCreate = v.InferOutput<typeof VideoChannelSyncCreateSchema>

export const MRSSPeerLinkSchema = v.partial(
  v.object({ href: v.string(), type: v.literal('application/x-bittorrent') }),
)

export type MRSSPeerLink = v.InferOutput<typeof MRSSPeerLinkSchema>

export const MRSSGroupContentSchema = v.partial(
  v.object({
    url: v.pipe(v.string(), v.url()),
    fileSize: v.pipe(v.number(), v.integer()),
    type: v.string(),
    framerate: v.pipe(v.number(), v.integer()),
    duration: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.number(), v.integer()),
    lang: v.string(),
  }),
)

export type MRSSGroupContent = v.InferOutput<typeof MRSSGroupContentSchema>

export const VideoCommentsForXMLSchema = v.array(
  v.partial(
    v.object({
      link: v.pipe(v.string(), v.url()),
      guid: v.string(),
      pubDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'content:encoded': v.string(),
      'dc:creator': v.string(),
    }),
  ),
)

export type VideoCommentsForXML = v.InferOutput<typeof VideoCommentsForXMLSchema>

export const VideosForXMLSchema = v.array(
  v.partial(
    v.object({
      link: v.pipe(v.pipe(v.string(), v.url()), v.description('video watch page URL')),
      guid: v.pipe(v.string(), v.description('video canonical URL')),
      pubDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('video publication date'),
      ),
      description: v.pipe(v.string(), v.description('video description')),
      'content:encoded': v.pipe(v.string(), v.description('video description')),
      'dc:creator': v.pipe(v.string(), v.description('publisher user name')),
      'media:category': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('video category (MRSS)'),
      ),
      'media:community': v.pipe(
        v.partial(
          v.object({
            'media:statistics': v.partial(v.object({ views: v.pipe(v.number(), v.integer()) })),
          }),
        ),
        v.description(
          'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        ),
      ),
      'media:embed': v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('video embed path, relative to the canonical URL domain (MRSS)'),
          ),
        }),
      ),
      'media:player': v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('video watch path, relative to the canonical URL domain (MRSS)'),
          ),
        }),
      ),
      'media:thumbnail': v.partial(
        v.object({
          url: v.pipe(v.string(), v.url()),
          height: v.pipe(v.number(), v.integer()),
          width: v.pipe(v.number(), v.integer()),
        }),
      ),
      'media:title': v.pipe(
        v.string(),
        v.description(
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
        ),
      ),
      'media:description': v.string(),
      'media:rating': v.pipe(
        v.picklist(['nonadult', 'adult']),
        v.description('see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)'),
      ),
      enclosure: v.pipe(
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.url()),
            type: v.literal('application/x-bittorrent'),
            length: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('main streamable file for the video'),
      ),
      'media:group': v.pipe(
        v.array(v.union([MRSSPeerLinkSchema, MRSSGroupContentSchema])),
        v.description(
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
        ),
      ),
    }),
  ),
)

export type VideosForXML = v.InferOutput<typeof VideosForXMLSchema>

export const NotificationTypeSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
    v.literal(18),
    v.literal(19),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(26),
    v.literal(27),
    v.literal(28),
    v.literal(29),
    v.literal(30),
    v.literal(31),
    v.literal(32),
    v.literal(33),
    v.literal(34),
  ]),
  v.description(
    'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
  ),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const NewFeatureInfoTypeSchema = v.pipe(
  v.literal(1),
  v.description(
    'Represent a new feature that can be displayed to inform users. One of the following values:\n\n  - `1` CHANNEL_COLLABORATION\n',
  ),
)

export type NewFeatureInfoType = v.InferOutput<typeof NewFeatureInfoTypeSchema>

export const NotificationSchema = v.partial(
  v.object({
    id: IdSchema,
    type: NotificationTypeSchema,
    read: v.boolean(),
    video: v.nullable(
      v.intersect([VideoInfoSchema, v.partial(v.object({ channel: ActorInfoSchema }))]),
    ),
    videoImport: v.nullable(
      v.partial(
        v.object({
          id: IdSchema,
          video: v.nullable(VideoInfoSchema),
          torrentName: v.nullable(v.string()),
          magnetUri: v.unknown(),
          targetUri: v.nullable(v.pipe(v.string(), v.url())),
        }),
      ),
    ),
    comment: v.nullable(
      v.partial(
        v.object({
          id: IdSchema,
          threadId: v.pipe(v.number(), v.integer()),
          video: VideoInfoSchema,
          account: ActorInfoSchema,
          heldForReview: v.boolean(),
        }),
      ),
    ),
    videoAbuse: v.nullable(v.partial(v.object({ id: IdSchema, video: VideoInfoSchema }))),
    videoBlacklist: v.nullable(v.partial(v.object({ id: IdSchema, video: VideoInfoSchema }))),
    account: v.nullable(ActorInfoSchema),
    actorFollow: v.nullable(
      v.partial(
        v.object({
          id: IdSchema,
          follower: ActorInfoSchema,
          state: v.picklist(['pending', 'accepted']),
          following: v.partial(
            v.object({
              type: v.picklist(['account', 'channel', 'instance']),
              name: v.string(),
              displayName: v.string(),
              host: v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationListResponseSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.pipe(v.array(NotificationSchema), v.maxLength(100)),
  }),
)

export type NotificationListResponse = v.InferOutput<typeof NotificationListResponseSchema>

export const PluginSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    type: v.pipe(
      v.union([v.literal(1), v.literal(2)]),
      v.description('- `1`: PLUGIN\n- `2`: THEME\n'),
    ),
    latestVersion: v.pipe(v.string(), v.metadata({ examples: ['0.0.3'] })),
    version: v.pipe(v.string(), v.metadata({ examples: ['0.0.1'] })),
    enabled: v.boolean(),
    uninstalled: v.boolean(),
    peertubeEngine: v.pipe(v.string(), v.metadata({ examples: ['2.2.0'] })),
    description: v.string(),
    homepage: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({
        examples: [
          'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
        ],
      }),
    ),
    settings: v.any(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginResponseSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.pipe(v.array(PluginSchema), v.maxLength(100)),
  }),
)

export type PluginResponse = v.InferOutput<typeof PluginResponseSchema>

export const LiveVideoDVRWindowSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description(
    '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
  ),
)

export type LiveVideoDVRWindow = v.InferOutput<typeof LiveVideoDVRWindowSchema>

export const LiveVideoUpdateSchema = v.partial(
  v.object({
    saveReplay: v.boolean(),
    replaySettings: LiveVideoReplaySettingsSchema,
    permanentLive: v.pipe(
      v.boolean(),
      v.description('User can stream multiple times in a permanent live'),
    ),
    latencyMode: v.pipe(
      LiveVideoLatencyModeSchema,
      v.description('User can select live latency mode if enabled by the instance'),
    ),
    dvrWindow: LiveVideoDVRWindowSchema,
    schedules: v.pipe(v.array(LiveScheduleSchema), v.maxLength(10)),
  }),
)

export type LiveVideoUpdate = v.InferOutput<typeof LiveVideoUpdateSchema>

export const LiveVideoResponseSchema = v.partial(
  v.object({
    rtmpUrl: v.pipe(
      v.string(),
      v.description('Included in the response if an appropriate token is provided'),
    ),
    rtmpsUrl: v.pipe(
      v.string(),
      v.description('Included in the response if an appropriate token is provided'),
    ),
    streamKey: v.pipe(
      v.string(),
      v.description(
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
      ),
    ),
    saveReplay: v.boolean(),
    replaySettings: LiveVideoReplaySettingsSchema,
    permanentLive: v.pipe(
      v.boolean(),
      v.description('User can stream multiple times in a permanent live'),
    ),
    latencyMode: v.pipe(
      LiveVideoLatencyModeSchema,
      v.description('User can select live latency mode if enabled by the instance'),
    ),
    dvrWindow: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` means DVR is disabled.\n',
      ),
    ),
    schedules: v.pipe(v.array(LiveScheduleSchema), v.maxLength(10)),
  }),
)

export type LiveVideoResponse = v.InferOutput<typeof LiveVideoResponseSchema>

export const TokenSessionSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    currentSession: v.pipe(v.boolean(), v.description('Is this session the current one?')),
    loginDevice: v.pipe(v.string(), v.description('Device used to login')),
    loginIP: v.pipe(v.pipe(v.string(), v.ipv4()), v.description('IP address used to login')),
    loginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of the login'),
    ),
    lastActivityDevice: v.string(),
    lastActivityIP: v.pipe(v.string(), v.ipv4()),
    lastActivityDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TokenSession = v.InferOutput<typeof TokenSessionSchema>

export const RequestTwoFactorResponseSchema = v.partial(
  v.object({
    otpRequest: v.partial(
      v.object({
        requestToken: v.pipe(
          v.string(),
          v.description('The token to send to confirm this request'),
        ),
        secret: v.pipe(v.string(), v.description('The OTP secret')),
        uri: v.pipe(v.string(), v.description('The OTP URI')),
      }),
    ),
  }),
)

export type RequestTwoFactorResponse = v.InferOutput<typeof RequestTwoFactorResponseSchema>

export const VideoStudioCreateTaskSchema = v.array(
  v.union([
    v.partial(
      v.object({
        name: v.literal('cut'),
        options: v.partial(
          v.object({
            start: v.pipe(v.number(), v.integer()),
            end: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
    v.partial(
      v.object({ name: v.literal('add-intro'), options: v.partial(v.object({ file: v.file() })) }),
    ),
    v.partial(
      v.object({ name: v.literal('add-outro'), options: v.partial(v.object({ file: v.file() })) }),
    ),
    v.partial(
      v.object({
        name: v.literal('add-watermark'),
        options: v.partial(v.object({ file: v.file() })),
      }),
    ),
    v.partial(
      v.object({
        name: v.literal('remove-segments'),
        options: v.object({
          segments: v.pipe(
            v.array(
              v.object({
                start: v.pipe(v.number(), v.integer(), v.minValue(0)),
                end: v.pipe(v.number(), v.integer(), v.minValue(1)),
              }),
            ),
            v.minLength(1),
          ),
        }),
      }),
    ),
  ]),
)

export type VideoStudioCreateTask = v.InferOutput<typeof VideoStudioCreateTaskSchema>

export const LiveVideoSessionResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start date of the live session'),
    ),
    endDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('End date of the live session'),
    ),
    error: v.pipe(
      v.nullable(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)])),
      v.description(
        'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
      ),
    ),
    replayVideo: v.pipe(
      v.partial(v.object({ id: v.number(), uuid: UUIDv4Schema, shortUUID: ShortUUIDSchema })),
      v.description('Video replay information'),
    ),
  }),
)

export type LiveVideoSessionResponse = v.InferOutput<typeof LiveVideoSessionResponseSchema>

export const PlaybackMetricCreateSchema = v.object({
  playerMode: v.picklist(['p2p-media-loader', 'web-video']),
  resolution: v.optional(v.pipe(v.number(), v.description('Current player video resolution'))),
  fps: v.optional(v.pipe(v.number(), v.description('Current player video fps'))),
  p2pEnabled: v.boolean(),
  p2pPeers: v.optional(
    v.pipe(v.number(), v.description("P2P peers connected (doesn't include WebSeed peers)")),
  ),
  resolutionChanges: v.pipe(
    v.number(),
    v.description('How many resolution changes occurred since the last metric creation'),
  ),
  bufferStalled: v.optional(
    v.pipe(
      v.number(),
      v.description('How many times buffer has been stalled since the last metric creation'),
    ),
  ),
  errors: v.pipe(
    v.number(),
    v.description('How many errors occurred since the last metric creation'),
  ),
  downloadedBytesP2P: v.pipe(
    v.number(),
    v.description('How many bytes were downloaded with P2P since the last metric creation'),
  ),
  downloadedBytesHTTP: v.pipe(
    v.number(),
    v.description('How many bytes were downloaded with HTTP since the last metric creation'),
  ),
  uploadedBytesP2P: v.pipe(
    v.number(),
    v.description('How many bytes were uploaded with P2P since the last metric creation'),
  ),
  videoId: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
})

export type PlaybackMetricCreate = v.InferOutput<typeof PlaybackMetricCreateSchema>

export const RunnerRegistrationTokenSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    registrationToken: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    registeredRunnersCount: v.pipe(v.number(), v.integer()),
  }),
)

export type RunnerRegistrationToken = v.InferOutput<typeof RunnerRegistrationTokenSchema>

export const RunnerSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    description: v.string(),
    ip: v.string(),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastContact: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Version of the runner, sent when it registers or requests jobs. `null` if the runner never sent its version',
      ),
      v.metadata({ examples: ['0.4.0'] }),
    ),
  }),
)

export type Runner = v.InferOutput<typeof RunnerSchema>

export const RunnerVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+(-(rc|alpha|beta)\.\d+)?$/)),
  v.description('Version of the runner, updated on the runner model if provided'),
  v.metadata({ examples: ['0.4.0'] }),
)

export type RunnerVersion = v.InferOutput<typeof RunnerVersionSchema>

export const RunnerJobTypeSchema = v.picklist([
  'vod-web-video-transcoding',
  'vod-hls-transcoding',
  'vod-audio-merge-transcoding',
  'live-rtmp-hls-transcoding',
])

export type RunnerJobType = v.InferOutput<typeof RunnerJobTypeSchema>

export const RunnerJobStateSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
  ),
)

export type RunnerJobState = v.InferOutput<typeof RunnerJobStateSchema>

export const RunnerJobStateConstantSchema = v.partial(
  v.object({
    id: RunnerJobStateSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['Processing'] })),
  }),
)

export type RunnerJobStateConstant = v.InferOutput<typeof RunnerJobStateConstantSchema>

export const RunnerJobPayloadSchema = v.union([
  v.partial(
    v.object({
      input: v.partial(v.object({ videoFileUrl: v.string() })),
      output: v.partial(v.object({ resolution: v.number(), fps: v.number() })),
    }),
  ),
  v.partial(
    v.object({
      input: v.partial(v.object({ videoFileUrl: v.string() })),
      output: v.partial(v.object({ resolution: v.number(), fps: v.number() })),
    }),
  ),
  v.partial(
    v.object({
      input: v.partial(v.object({ audioFileUrl: v.string(), previewFileUrl: v.string() })),
      output: v.partial(v.object({ resolution: v.number(), fps: v.number() })),
    }),
  ),
])

export type RunnerJobPayload = v.InferOutput<typeof RunnerJobPayloadSchema>

export const RunnerJobSchema = v.partial(
  v.object({
    uuid: UUIDv4Schema,
    type: RunnerJobTypeSchema,
    state: RunnerJobStateConstantSchema,
    payload: RunnerJobPayloadSchema,
    failures: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of times a remote runner failed to process this job. After too many failures, the job in "error" state',
      ),
    ),
    error: v.pipe(v.nullable(v.string()), v.description('Error message if the job is errored')),
    progress: v.pipe(v.pipe(v.number(), v.integer()), v.description('Percentage progress')),
    priority: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Job priority (less has more priority)'),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    finishedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parent: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            type: RunnerJobTypeSchema,
            state: RunnerJobStateConstantSchema,
            uuid: UUIDv4Schema,
          }),
        ),
      ),
      v.description('If job has a parent job'),
    ),
    runner: v.pipe(
      v.nullable(
        v.partial(v.object({ id: v.number(), name: v.string(), description: v.string() })),
      ),
      v.description('If job is associated to a runner'),
    ),
  }),
)

export type RunnerJob = v.InferOutput<typeof RunnerJobSchema>

export const RunnerJobAdminSchema = v.intersect([
  RunnerJobSchema,
  v.partial(v.object({ privatePayload: v.object({}) })),
])

export type RunnerJobAdmin = v.InferOutput<typeof RunnerJobAdminSchema>

export const WatchedWordsListsSchema = v.partial(
  v.object({
    id: IdSchema,
    listName: v.string(),
    words: v.array(v.string()),
    subscriptionUrl: v.nullable(v.pipe(v.string(), v.url())),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
  }),
)

export type WatchedWordsLists = v.InferOutput<typeof WatchedWordsListsSchema>

export const WatchedWordsSubscriptionSchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
    importedWordsCount: v.pipe(v.number(), v.integer(), v.minValue(0)),
    lastSyncAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    state: v.partial(
      v.object({
        id: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        label: v.string(),
      }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
  }),
)

export type WatchedWordsSubscription = v.InferOutput<typeof WatchedWordsSubscriptionSchema>

export const VideoPasswordSchema = v.partial(
  v.object({ id: IdSchema, password: v.pipe(v.string(), v.minCodePoints(2)), videoId: IdSchema }),
)

export type VideoPassword = v.InferOutput<typeof VideoPasswordSchema>

export const VideoPasswordListSchema = v.partial(
  v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    data: v.array(VideoPasswordSchema),
  }),
)

export type VideoPasswordList = v.InferOutput<typeof VideoPasswordListSchema>

export const VideoEmbedPrivacySchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'The video embed privacy level:\n  - `1` All allowed: anyone can embed the video\n  - `2` Allowlist: only the domains in the allowlist can embed the video\n  - `3` Remote restrictions: the remote instance has restrictions on where the video can be embedded\n  - `4` Nobody can embed this video\n',
  ),
)

export type VideoEmbedPrivacy = v.InferOutput<typeof VideoEmbedPrivacySchema>

export const PlayerThemeSchema = v.pipe(
  v.picklist(['galaxy', 'lucide']),
  v.description('The player theme to use'),
)

export type PlayerTheme = v.InferOutput<typeof PlayerThemeSchema>

export const PlayerThemeChannelSettingSchema = v.pipe(
  v.picklist(['instance-default', 'galaxy', 'lucide']),
  v.description(
    'Player theme setting for a channel:\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  ),
)

export type PlayerThemeChannelSetting = v.InferOutput<typeof PlayerThemeChannelSettingSchema>

export const PlayerThemeVideoSettingSchema = v.pipe(
  v.picklist(['channel-default', 'instance-default', 'galaxy', 'lucide']),
  v.description(
    'Player theme setting for a video:\n  - `channel-default` Use the channel default theme\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  ),
)

export type PlayerThemeVideoSetting = v.InferOutput<typeof PlayerThemeVideoSettingSchema>

export const PlayerVideoSettingsSchema = v.pipe(
  v.partial(v.object({ theme: PlayerThemeVideoSettingSchema })),
  v.description('Player settings for a video'),
)

export type PlayerVideoSettings = v.InferOutput<typeof PlayerVideoSettingsSchema>

export const PlayerChannelSettingsSchema = v.pipe(
  v.partial(v.object({ theme: PlayerThemeChannelSettingSchema })),
  v.description('Player settings for a channel'),
)

export type PlayerChannelSettings = v.InferOutput<typeof PlayerChannelSettingsSchema>

export const PlayerVideoSettingsUpdateSchema = v.pipe(
  v.object({ theme: PlayerThemeVideoSettingSchema }),
  v.description('Player settings update for a video'),
)

export type PlayerVideoSettingsUpdate = v.InferOutput<typeof PlayerVideoSettingsUpdateSchema>

export const PlayerChannelSettingsUpdateSchema = v.pipe(
  v.object({ theme: PlayerThemeChannelSettingSchema }),
  v.description('Player settings update for a channel'),
)

export type PlayerChannelSettingsUpdate = v.InferOutput<typeof PlayerChannelSettingsUpdateSchema>

export const VideoChannelCollaboratorStateSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('The user import state:\n  - `1`: Pending\n  - `2`: Accepted\n'),
)

export type VideoChannelCollaboratorState = v.InferOutput<
  typeof VideoChannelCollaboratorStateSchema
>

export const VideoChannelCollaboratorSchema = v.pipe(
  v.partial(
    v.object({
      id: IdSchema,
      account: AccountSummarySchema,
      state: v.partial(v.object({ id: VideoChannelCollaboratorStateSchema, label: v.string() })),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Representation of a channel collaboration'),
)

export type VideoChannelCollaborator = v.InferOutput<typeof VideoChannelCollaboratorSchema>

export const StartParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const CountParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '15',
  ),
  v.metadata({ default: 15 }),
)
export const SortParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))
export const SearchParamsSchema = v.string()
export const SearchTargetParamsSchema = v.picklist(['local', 'search-index'])
export const MySubscriptionSortParamsSchema = v.picklist(['-id', '-createdAt', '-channelUpdatedAt'])
export const VideosSortParamsSchema = v.pipe(
  v.picklist([
    'name',
    '-duration',
    '-createdAt',
    '-publishedAt',
    '-views',
    '-likes',
    '-comments',
    '-trending',
    '-hot',
    '-best',
  ]),
  v.description(
    'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
  ),
)
export const VideosSearchSortParamsSchema = v.picklist([
  'name',
  '-duration',
  '-createdAt',
  '-publishedAt',
  '-views',
  '-likes',
  '-match',
])
export const CommentsSortParamsSchema = v.picklist(['-createdAt', '-totalReplies'])
export const BlacklistsSortParamsSchema = v.picklist([
  '-id',
  'name',
  '-duration',
  '-views',
  '-likes',
  '-dislikes',
  '-uuid',
  '-createdAt',
])
export const UsersSearchParamsSchema = v.string()
export const UsersBlockedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const UsersRoleParamsSchema = UserRoleSchema
export const UsersSortParamsSchema = v.picklist(['-id', '-username', '-createdAt'])
export const AbusesSortParamsSchema = v.picklist(['-id', '-createdAt', '-state'])
export const VideoRedundanciesSortParamsSchema = v.literal('name')
export const FollowersSortParamsSchema = v.literal('createdAt')
export const RegistrationTokenSortParamsSchema = v.literal('createdAt')
export const RunnerSortParamsSchema = v.literal('createdAt')
export const RunnerJobSortParamsSchema = v.picklist([
  'updatedAt',
  'createdAt',
  'priority',
  'state',
  'progress',
])
export const NameParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] }),
)
export const IdParamsSchema = IdSchema
export const TokenSessionIdParamsSchema = IdSchema
export const UserIdParamsSchema = IdSchema
export const RegistrationIdParamsSchema = IdSchema
export const IdOrUUIDParamsSchema = v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistIdParamsSchema = IdSchema
export const VideoIdOrUUIDParamsSchema = v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistElementIdParamsSchema = IdSchema
export const AbuseIdParamsSchema = IdSchema
export const AbuseMessageIdParamsSchema = IdSchema
export const CaptionLanguageParamsSchema = VideoLanguageSetSchema
export const ChannelHandleParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['my_username | my_username@example.com'] }),
)
export const ChannelSyncIdParamsSchema = IdSchema
export const SubscriptionHandleParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['my_username | my_username@example.com'] }),
)
export const ThreadIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CommentIdParamsSchema = IdSchema
export const CommentMaxDepthParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(10),
    ),
    '5',
  ),
  v.metadata({ default: 5 }),
)
export const CommentRepliesPerLevelParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(30),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const CommentRepliesSortParamsSchema = v.optional(
  v.picklist(['createdAt', '-createdAt']),
  'createdAt',
)
export const IsLiveParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IncludeScheduledLiveParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CategoryOneOfParamsSchema = v.union([
  VideoCategorySetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoCategorySetSchema),
  ),
])
export const TagsOneOfParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.maxLength(5),
  ),
])
export const TagsAllOfParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
])
export const LanguageOneOfParamsSchema = v.union([
  VideoLanguageSetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoLanguageSetSchema),
  ),
])
export const AutoTagOneOfVideoParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
])
export const StateOneOfVideoParamsSchema = v.union([
  v.unknown(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.unknown()),
  ),
])
export const ChannelNameOneOfParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
])
export const AutoTagOneOfCommentParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
])
export const IsHeldForReviewParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const LicenceOneOfParamsSchema = v.union([
  VideoLicenceSetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoLicenceSetSchema),
  ),
])
export const SkipCountParamsSchema = v.optional(v.picklist(['true', 'false']), 'false')
export const NsfwParamsSchema = v.picklist(['true', 'false'])
export const NsfwFlagsIncludedParamsSchema = NSFWFlagSchema
export const NsfwFlagsExcludedParamsSchema = NSFWFlagSchema
export const AiUsageOneOfParamsSchema = v.union([
  VideoAIUsageSetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoAIUsageSetSchema),
  ),
])
export const IsLocalParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const HasHLSFilesParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const HasWebVideoFilesParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema
export const ExcludeAlreadyWatchedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const UuidsParamsSchema = v.any()
export const HostParamsSchema = v.string()
export const HandlesParamsSchema = v.any()
export const IncludeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
  v.transform((input) => Number(input)),
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(4),
    v.literal(8),
    v.literal(16),
    v.literal(32),
  ]),
)
export const SubscriptionsUrisParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.url())),
)
export const NpmNameParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
)
export const JobTypeParamsSchema = JobTypeSchema
export const FollowStateParamsSchema = v.picklist(['pending', 'accepted'])
export const ActorTypeParamsSchema = v.picklist([
  'Person',
  'Application',
  'Group',
  'Service',
  'Organization',
])
export const StaticFilenameParamsSchema = v.string()
export const VideoFileTokenParamsSchema = v.string()
export const ReinjectVideoFileTokenParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema
export const RegistrationTokenIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const RunnerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const JobUUIDParamsSchema = UUIDv4Schema
export const PasswordIdParamsSchema = IdSchema
export const OnLocalVideoParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IncludeMutedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const VideoChannelIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const VideoIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SearchVideoForCommentsParamsSchema = v.string()
export const SearchAccountForCommentsParamsSchema = v.string()
export const VideoPasswordHeaderParamsSchema = v.string()
export const ResumableUploadInitContentLengthHeaderParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [2469036] }),
)
export const ResumableUploadInitContentTypeHeaderParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['video/mp4'] }),
)
export const ResumableUploadChunkContentRangeHeaderParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['bytes 0-262143/2469036'] }),
)
export const ResumableUploadChunkContentLengthHeaderParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [262144] }),
)
export const ResumableUploadIdParamsSchema = v.string()
export const LogoTypeParamParamsSchema = v.picklist([
  'favicon',
  'header-wide',
  'header-square',
  'opengraph',
])
export const IncludeCollaborationsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CollaboratorIdParamsSchema = IdSchema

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

export const getStaticWebVideosFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getStaticWebVideosPrivateFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
  query: v.partial(v.object({ videoFileToken: v.string() })),
})

export const getStaticStreamingPlaylistsHlsFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getStaticStreamingPlaylistsHlsPrivateFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
  query: v.partial(
    v.object({
      videoFileToken: v.string(),
      reinjectVideoFileToken: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getDownloadVideosGenerateVideoIdOrUUIDHandler = defineHandler({
  param: v.object({
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    videoFileIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    ),
    videoFileToken: v.optional(v.string()),
  }),
})

export const getFeedsVideoCommentsFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.partial(
    v.object({
      videoId: v.string(),
      accountId: v.string(),
      accountName: v.string(),
      videoChannelId: v.string(),
      videoChannelName: v.string(),
      isLocal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onLocalVideo: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({}),
})

export const getFeedsVideosFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.partial(
    v.object({
      accountId: v.string(),
      accountName: v.string(),
      videoChannelId: v.string(),
      videoChannelName: v.string(),
      sort: v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] })),
      nsfw: v.picklist(['true', 'false']),
      isLocal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
      privacyOneOf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
      hasHLSFiles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hasWebVideoFiles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({}),
})

export const getFeedsSubscriptionsFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.object({
    accountId: v.string(),
    token: v.string(),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.object({}),
})

export const getFeedsPodcastVideosXmlHandler = defineHandler({
  query: v.partial(
    v.object({
      videoChannelId: v.string(),
      playlistId: v.string(),
      enclosurePreference: v.picklist(['video-only', 'audio-only']),
    }),
  ),
})

export const getFeedsPodcastVideoChaptersJsonHandler = defineHandler({
  query: v.object({ videoId: v.string() }),
  response: PodcastChaptersSchema,
})

export const getApiV1AccountsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  response: AccountSchema,
})

export const getApiV1AccountsNameVideosHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1AccountsNameFollowersHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(FollowSchema),
    }),
  ),
})

export const getApiV1AccountsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AccountSchema),
    }),
  ),
})

export const getApiV1ConfigHandler = defineHandler({ response: ServerConfigSchema })

export const getApiV1ConfigAboutHandler = defineHandler({
  header: v.partial(v.object({ 'x-peertube-language': v.string() })),
  response: ServerConfigAboutSchema,
})

export const getApiV1ConfigCustomHandler = defineHandler({ response: ServerConfigCustomSchema })

export const putApiV1ConfigCustomHandler = defineHandler({})

export const deleteApiV1ConfigCustomHandler = defineHandler({})

export const postApiV1ConfigInstanceBannerPickHandler = defineHandler({
  form: v.partial(v.object({ bannerfile: v.pipe(v.file(), v.description('The file to upload.')) })),
})

export const deleteApiV1ConfigInstanceBannerHandler = defineHandler({})

export const postApiV1ConfigInstanceAvatarPickHandler = defineHandler({
  form: v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload.')) })),
})

export const deleteApiV1ConfigInstanceAvatarHandler = defineHandler({})

export const postApiV1ConfigInstanceLogoLogoTypePickHandler = defineHandler({
  param: v.object({
    logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']),
  }),
  form: v.partial(v.object({ logofile: v.pipe(v.file(), v.description('The file to upload.')) })),
})

export const deleteApiV1ConfigInstanceLogoLogoTypeHandler = defineHandler({
  param: v.object({
    logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']),
  }),
})

export const getApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  response: CustomHomepageSchema,
})

export const putApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  json: v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('content of the homepage, that will be injected in the client'),
      ),
    }),
  ),
})

export const postApiV1JobsPauseHandler = defineHandler({
  json: v.partial(
    v.object({
      processRoles: v.pipe(
        v.pipe(v.array(v.picklist(['primary', 'secondary'])), v.minLength(1)),
        v.description(
          'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
        ),
      ),
    }),
  ),
})

export const postApiV1JobsResumeHandler = defineHandler({
  json: v.partial(
    v.object({
      processRoles: v.pipe(
        v.pipe(v.array(v.picklist(['primary', 'secondary'])), v.minLength(1)),
        v.description(
          'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
        ),
      ),
    }),
  ),
})

export const getApiV1JobsStateHandler = defineHandler({
  param: v.object({
    state: v.picklist(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
  }),
  query: v.object({
    jobType: v.optional(JobTypeSchema),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.pipe(v.array(JobSchema), v.maxLength(100)),
    }),
  ),
})

export const postApiV1JobsJobTypeJobIdCancelHandler = defineHandler({
  param: v.object({ jobType: JobTypeSchema, jobId: v.string() }),
})

export const getApiV1ServerFollowersHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['pending', 'accepted'])),
    actorType: v.optional(
      v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(FollowSchema),
    }),
  ),
})

export const deleteApiV1ServerFollowersHandleHandler = defineHandler({
  param: v.object({ handle: v.pipe(v.string(), v.email()) }),
})

export const postApiV1ServerFollowersHandleRejectHandler = defineHandler({
  param: v.object({ handle: v.pipe(v.string(), v.email()) }),
})

export const postApiV1ServerFollowersHandleAcceptHandler = defineHandler({
  param: v.object({ handle: v.pipe(v.string(), v.email()) }),
})

export const getApiV1ServerFollowingHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['pending', 'accepted'])),
    actorType: v.optional(
      v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(FollowSchema),
    }),
  ),
})

export const postApiV1ServerFollowingHandler = defineHandler({
  json: v.partial(
    v.object({
      hosts: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      handles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
})

export const deleteApiV1ServerFollowingHostOrHandleHandler = defineHandler({
  param: v.object({ hostOrHandle: v.string() }),
})

export const getApiV1UsersHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string()),
    blocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
        v.description('The user role (Admin = `0`, Moderator = `1`, User = `2`)'),
        v.metadata({ examples: [2] }),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-id', '-username', '-createdAt'])),
  }),
  response: v.array(UserSchema),
})

export const postApiV1UsersHandler = defineHandler({
  json: AddUserSchema,
  response: AddUserResponseSchema,
})

export const getApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.partial(
    v.object({
      withStats: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.union([UserSchema, UserWithStatsSchema]),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UpdateUserSchema,
})

export const deleteApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1UsersIdBlockHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      reason: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
        v.description('Optional reason for blocking the user'),
      ),
    }),
  ),
})

export const postApiV1UsersIdUnblockHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1OauthClientsLocalHandler = defineHandler({ response: OAuthClientSchema })

export const postApiV1UsersTokenHandler = defineHandler({
  header: v.partial(v.object({ 'x-peertube-otp': v.string() })),
  form: v.union([
    v.intersect([OAuthTokenPasswordSchema, v.object({ grant_type: v.literal('password') })]),
    v.intersect([
      OAuthTokenRefreshTokenSchema,
      v.object({ grant_type: v.literal('refresh_token') }),
    ]),
  ]),
  response: v.partial(
    v.object({
      token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
      access_token: v.pipe(
        v.string(),
        v.description('valid for 1 day'),
        v.metadata({ examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description('valid for 2 weeks'),
        v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.metadata({ examples: [14399] }),
      ),
      refresh_token_expires_in: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.metadata({ examples: [1209600] }),
      ),
    }),
  ),
})

export const postApiV1UsersRevokeTokenHandler = defineHandler({})

export const getApiV1UsersIdTokenSessionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(TokenSessionSchema),
    }),
  ),
})

export const postApiV1UsersIdTokenSessionsTokenSessionIdRevokeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    tokenSessionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1UsersAskSendVerifyEmailHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.description('User email')) }),
})

export const postApiV1UsersRegistrationsAskSendVerifyEmailHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.description('Registration email')) }),
})

export const postApiV1UsersIdVerifyEmailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    verificationString: v.pipe(v.string(), v.url()),
    isPendingEmail: v.optional(v.boolean()),
  }),
})

export const postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({ verificationString: v.pipe(v.string(), v.url()) }),
})

export const postApiV1UsersAskResetPasswordHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.description('User email')) }),
})

export const postApiV1UsersIdResetPasswordHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({ verificationString: v.pipe(v.string(), v.url()), password: v.string() }),
})

export const postApiV1UsersIdTwoFactorRequestHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      currentPassword: v.pipe(
        v.string(),
        v.description('Password of the currently authenticated user'),
      ),
    }),
  ),
  response: v.array(RequestTwoFactorResponseSchema),
})

export const postApiV1UsersIdTwoFactorConfirmRequestHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
    otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
  }),
})

export const postApiV1UsersIdTwoFactorDisableHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      currentPassword: v.pipe(
        v.string(),
        v.description(
          'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
        ),
      ),
    }),
  ),
})

export const putApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-range': v.pipe(v.string(), v.metadata({ examples: ['bytes 0-262143/2469036'] })),
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [262144] }),
    ),
  }),
})

export const postApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  header: v.object({
    'x-upload-content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2469036] }),
    ),
    'x-upload-content-type': v.pipe(v.string(), v.metadata({ examples: ['video/mp4'] })),
  }),
  json: UserImportResumableSchema,
})

export const deleteApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const getApiV1UsersUserIdImportsLatestHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      state: v.partial(v.object({ id: UserImportStateSchema, label: v.string() })),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const postApiV1UsersUserIdExportsRequestHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      withVideoFiles: v.pipe(
        v.boolean(),
        v.description('Whether to include video files in the archive'),
      ),
    }),
  ),
  response: v.partial(
    v.object({ export: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) }),
  ),
})

export const getApiV1UsersUserIdExportsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      state: v.partial(v.object({ id: UserExportStateSchema, label: v.string() })),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Size of the archive file in bytes'),
      ),
      privateDownloadUrl: v.pipe(
        v.string(),
        v.description(
          'This URL already contains the JWT token, so no additional authentication credentials are required',
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expiresOn: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const deleteApiV1UsersUserIdExportsIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1UsersMeHandler = defineHandler({ response: v.array(UserSchema) })

export const putApiV1UsersMeHandler = defineHandler({ json: UpdateMeSchema })

export const deleteApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersMeVideosCommentsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      searchAccount: v.string(),
      searchVideo: v.string(),
      videoId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      videoChannelId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      autoTagOneOf: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
      isHeldForReview: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeCollaborations: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoCommentForOwnerOrAdminSchema),
    }),
  ),
})

export const getApiV1UsersMeVideosImportsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    includeCollaborations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    targetUrl: v.optional(v.string()),
    videoChannelSyncId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    search: v.optional(v.string()),
    stateOneOf: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
      ),
    ),
  }),
  response: VideoImportsListSchema,
})

export const getApiV1UsersMeVideoQuotaUsedHandler = defineHandler({
  response: v.partial(
    v.object({
      videoQuotaUsed: v.pipe(
        v.number(),
        v.description('The user video quota used so far in bytes'),
        v.metadata({ examples: [16810141515] }),
      ),
      videoQuotaUsedDaily: v.pipe(
        v.number(),
        v.description('The user video quota used today in bytes'),
        v.metadata({ examples: [1681014151] }),
      ),
    }),
  ),
})

export const getApiV1UsersMeVideosVideoIdOrUUIDRatingHandler = defineHandler({
  param: v.object({
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: GetMeVideoRatingSchema,
})

export const getApiV1UsersMeVideosHandler = defineHandler({
  query: v.object({
    channelNameOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search: v.optional(v.string()),
    includeCollaborations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeSubscriptionsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-id', '-createdAt', '-channelUpdatedAt'])),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1UsersMeSubscriptionsHandler = defineHandler({
  json: v.object({
    uri: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('uri of the video channels to subscribe to'),
    ),
  }),
})

export const getApiV1UsersMeSubscriptionsExistHandler = defineHandler({
  query: v.object({
    uris: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.url())),
    ),
  }),
  response: v.object({}),
})

export const getApiV1UsersMeSubscriptionsVideosHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: v.object({
    subscriptionHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  response: VideoChannelSchema,
})

export const deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: v.object({
    subscriptionHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const getApiV1UsersMeNotificationsHandler = defineHandler({
  query: v.object({
    typeOneOf: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
                  24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
                v.literal(16),
                v.literal(17),
                v.literal(18),
                v.literal(19),
                v.literal(20),
                v.literal(21),
                v.literal(22),
                v.literal(23),
                v.literal(24),
                v.literal(25),
                v.literal(26),
                v.literal(27),
                v.literal(28),
                v.literal(29),
                v.literal(30),
                v.literal(31),
                v.literal(32),
                v.literal(33),
                v.literal(34),
              ]),
            ),
            v.description(
              'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
            ),
          ),
        ),
      ),
    ),
    unread: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: NotificationListResponseSchema,
})

export const postApiV1UsersMeNotificationsReadHandler = defineHandler({
  json: v.object({
    ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('ids of the notifications to mark as read'),
    ),
  }),
})

export const postApiV1UsersMeNotificationsReadAllHandler = defineHandler({})

export const putApiV1UsersMeNotificationSettingsHandler = defineHandler({
  json: UserNotificationSettingsSchema,
})

export const postApiV1UsersMeNewFeatureInfoReadHandler = defineHandler({
  json: v.object({ feature: NewFeatureInfoTypeSchema }),
})

export const getApiV1UsersMeHistoryVideosHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUIDHandler = defineHandler({
  param: v.object({
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1UsersMeHistoryVideosRemoveHandler = defineHandler({
  form: v.partial(
    v.object({
      beforeDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('history before this date will be deleted'),
      ),
    }),
  ),
})

export const postApiV1UsersMeAvatarPickHandler = defineHandler({
  form: v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload')) })),
  response: v.partial(v.object({ avatars: v.array(ActorImageSchema) })),
})

export const deleteApiV1UsersMeAvatarHandler = defineHandler({})

export const postApiV1UsersRegisterHandler = defineHandler({
  json: v.intersect([
    RegisterUserSchema,
    v.partial(
      v.object({
        registrationReason: v.pipe(
          v.string(),
          v.description(
            'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
          ),
        ),
      }),
    ),
  ]),
  response: v.partial(
    v.object({
      state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
    }),
  ),
})

export const postApiV1UsersRegistrationsRequestHandler = defineHandler({
  json: UserRegistrationRequestSchema,
  response: v.partial(
    v.object({
      state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
    }),
  ),
})

export const postApiV1UsersRegistrationsRegistrationIdAcceptHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const postApiV1UsersRegistrationsRegistrationIdRejectHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const deleteApiV1UsersRegistrationsRegistrationIdHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1UsersRegistrationsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    search: v.optional(v.string()),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt', 'state', '-state'])),
    stateOneOf: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description('The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
          ),
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(UserRegistrationSchema),
    }),
  ),
})

export const getApiV1VideosOwnershipHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ChangeOwnershipSchema),
    }),
  ),
})

export const postApiV1VideosOwnershipIdAcceptHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({
    channelId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Target channel id owned by the authenticated user'),
    ),
  }),
})

export const postApiV1VideosOwnershipIdRefuseHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosOwnershipIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosVideoIdOrUUIDOwnershipHandler = defineHandler({
  param: v.object({
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ChangeOwnershipSchema),
    }),
  ),
})

export const postApiV1VideosVideoIdOrUUIDGiveOwnershipHandler = defineHandler({
  param: v.object({
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ username: v.string() }),
})

export const getApiV1VideoChannelsOwnershipHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ChangeOwnershipSchema),
    }),
  ),
})

export const postApiV1VideoChannelsOwnershipIdAcceptHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideoChannelsOwnershipIdRefuseHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideoChannelsOwnershipIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideoChannelsChannelHandleOwnershipHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ChangeOwnershipSchema),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleGiveOwnershipHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: v.object({ username: v.string() }),
})

export const postApiV1VideosIdTokenHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: VideoTokenResponseSchema,
})

export const postApiV1VideosIdStudioEditHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: v.object({
    tasks: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.union([
          v.partial(
            v.object({
              name: v.literal('cut'),
              options: v.partial(
                v.object({
                  start: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                }),
              ),
            }),
          ),
          v.partial(
            v.object({
              name: v.literal('add-intro'),
              options: v.partial(v.object({ file: v.file() })),
            }),
          ),
          v.partial(
            v.object({
              name: v.literal('add-outro'),
              options: v.partial(v.object({ file: v.file() })),
            }),
          ),
          v.partial(
            v.object({
              name: v.literal('add-watermark'),
              options: v.partial(v.object({ file: v.file() })),
            }),
          ),
          v.partial(
            v.object({
              name: v.literal('remove-segments'),
              options: v.object({
                segments: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      start: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      end: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    }),
                  ),
                  v.minLength(1),
                ),
              }),
            }),
          ),
        ]),
      ),
    ),
    saveAsNewVideo: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Keep the source video untouched: duplicate it, and edit the duplicate. The duplicate is created private, in the same channel as the source video, with the source video metadata. The size of the source video counts towards the user quota.\n',
      ),
    ),
  }),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosIdDuplicateHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description(
          'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
        ),
      ),
    }),
  ),
  response: VideoUploadResponseSchema,
})

export const getApiV1VideosHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1RecommendationsVideosHandler = defineHandler({
  query: v.object({
    scope: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
        ),
      ),
    ),
    videoId: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    excludeVideoIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        v.maxLength(50),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: VideoListResponseSchema,
})

export const getApiV1VideosCategoriesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1VideosLicencesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1VideosLanguagesHandler = defineHandler({
  query: v.partial(v.object({ scope: v.literal('subtitle') })),
  response: v.array(v.string()),
})

export const getApiV1VideosPrivaciesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: VideoDetailsSchema,
})

export const putApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: v.partial(
    v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'New channel of the video. The channel must be owned by the same account as the previous one. Use the "change ownership" endpoints to give a video to a channel owned by another account on the local PeerTube instance.',
        ),
      ),
      thumbnailfile: v.pipe(v.file(), v.description('Video thumbnail file')),
      previewfile: v.pipe(
        v.file(),
        v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
        v.metadata({ deprecated: true }),
      ),
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
        ),
        v.metadata({ examples: [15] }),
      ),
      licence: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
        ),
        v.metadata({ examples: [2] }),
      ),
      language: VideoLanguageSetSchema,
      privacy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
      description: v.pipe(v.string(), v.description('Video description')),
      waitTranscoding: v.pipe(
        v.string(),
        v.description('Whether or not we wait transcoding before publish the video'),
      ),
      support: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.description('A text tell the audience how to support the video creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      nsfw: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether or not this video contains sensitive content'),
      ),
      nsfwSummary: v.pipe(
        v.any(),
        v.description('More information about the sensitive content of the video'),
      ),
      nsfwFlags: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
      ),
      tags: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
      ),
      commentsPolicy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
        ),
      ),
      recommendationScope: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
        ),
      ),
      aiUsage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
        ),
      ),
      commercialContent: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
        ),
      ),
      downloadEnabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable downloading for this video'),
      ),
      originallyPublishedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date when the content was originally published'),
      ),
      scheduleUpdate: v.object({
        privacy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          ),
        ),
        updateAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When to update the video'),
        ),
      }),
      videoPasswords: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.unknown()),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
})

export const deleteApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosIdViewsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: UserViewingVideoSchema,
})

export const getApiV1VideosIdStatsOverallHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: VideoStatsOverallSchema,
})

export const getApiV1VideosIdStatsUserAgentHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: VideoStatsUserAgentSchema,
})

export const getApiV1VideosIdStatsRetentionHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoStatsRetentionSchema,
})

export const getApiV1VideosIdStatsTimeseriesMetricHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    metric: v.picklist(['viewers', 'aggregateWatchTime']),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: VideoStatsTimeserieSchema,
})

export const postApiV1VideosUploadHandler = defineHandler({
  form: v.intersect([
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
        v.metadata({ examples: ['What is PeerTube?'] }),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.description('Channel id that will contain this video'),
        v.metadata({ examples: [3] }),
      ),
      privacy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
          ),
          v.description(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
      ),
      licence: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      language: v.optional(VideoLanguageSetSchema),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Video description'),
          v.metadata({
            examples: [
              '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
            ],
          }),
        ),
      ),
      waitTranscoding: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not we wait transcoding before publish the video'),
        ),
      ),
      generateTranscription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
          ),
        ),
      ),
      support: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
          v.description('A text tell the audience how to support the video creator'),
          v.metadata({
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
        ),
      ),
      nsfw: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not this video contains sensitive content'),
        ),
      ),
      nsfwSummary: v.optional(
        v.pipe(v.any(), v.description('More information about the sensitive content of the video')),
      ),
      nsfwFlags: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
          ),
          v.description(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
            v.minLength(1),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          v.metadata({ examples: [['framasoft', 'peertube']] }),
        ),
      ),
      commentsPolicy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description(
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          ),
        ),
      ),
      recommendationScope: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          ),
        ),
      ),
      aiUsage: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
      ),
      commercialContent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          ),
        ),
      ),
      downloadEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable downloading for this video'),
        ),
      ),
      originallyPublishedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the content was originally published'),
        ),
      ),
      scheduleUpdate: v.optional(
        v.object({
          privacy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
              ),
              v.description(
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              ),
            ),
          ),
          updateAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When to update the video'),
          ),
        }),
      ),
      thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
      previewfile: v.optional(
        v.pipe(
          v.file(),
          v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
          v.metadata({ deprecated: true }),
        ),
      ),
      videoPasswords: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.unknown()),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
    v.object({ videofile: v.pipe(v.file(), v.description('Video file')) }),
  ]),
  response: VideoUploadResponseSchema,
})

export const putApiV1VideosUploadResumableHandler = defineHandler({
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-range': v.pipe(v.string(), v.metadata({ examples: ['bytes 0-262143/2469036'] })),
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [262144] }),
    ),
  }),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosUploadResumableHandler = defineHandler({
  header: v.object({
    'x-upload-content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2469036] }),
    ),
    'x-upload-content-type': v.pipe(v.string(), v.metadata({ examples: ['video/mp4'] })),
  }),
  json: VideoUploadRequestResumableSchema,
})

export const deleteApiV1VideosUploadResumableHandler = defineHandler({
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const postApiV1VideosImportsHandler = defineHandler({
  form: v.intersect([
    v.union([
      v.object({ targetUrl: v.unknown() }),
      v.object({ magnetUri: v.unknown() }),
      v.object({ torrentfile: v.unknown() }),
    ]),
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
        v.metadata({ examples: ['What is PeerTube?'] }),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.description('Channel id that will contain this video'),
        v.metadata({ examples: [3] }),
      ),
      privacy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
          ),
          v.description(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
      ),
      licence: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      language: v.optional(VideoLanguageSetSchema),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Video description'),
          v.metadata({
            examples: [
              '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
            ],
          }),
        ),
      ),
      waitTranscoding: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not we wait transcoding before publish the video'),
        ),
      ),
      generateTranscription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
          ),
        ),
      ),
      support: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
          v.description('A text tell the audience how to support the video creator'),
          v.metadata({
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
        ),
      ),
      nsfw: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not this video contains sensitive content'),
        ),
      ),
      nsfwSummary: v.optional(
        v.pipe(v.any(), v.description('More information about the sensitive content of the video')),
      ),
      nsfwFlags: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
          ),
          v.description(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
            v.minLength(1),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          v.metadata({ examples: [['framasoft', 'peertube']] }),
        ),
      ),
      commentsPolicy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description(
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          ),
        ),
      ),
      recommendationScope: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          ),
        ),
      ),
      aiUsage: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
      ),
      commercialContent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          ),
        ),
      ),
      downloadEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable downloading for this video'),
        ),
      ),
      originallyPublishedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the content was originally published'),
        ),
      ),
      scheduleUpdate: v.optional(
        v.object({
          privacy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
              ),
              v.description(
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              ),
            ),
          ),
          updateAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When to update the video'),
          ),
        }),
      ),
      thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
      previewfile: v.optional(
        v.pipe(
          v.file(),
          v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
          v.metadata({ deprecated: true }),
        ),
      ),
      videoPasswords: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.unknown()),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  ]),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosImportsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideosImportsIdRetryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideosIdImportRetryHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosImportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideosLiveHandler = defineHandler({
  form: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Channel id that will contain this live video'),
    ),
    saveReplay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    replaySettings: v.optional(
      v.partial(
        v.object({
          privacy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          ),
        }),
      ),
    ),
    permanentLive: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('User can stream multiple times in a permanent live'),
      ),
    ),
    latencyMode: v.optional(
      v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description(
            'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
          ),
        ),
        v.description('User can select live latency mode if enabled by the instance'),
      ),
    ),
    dvrWindow: v.optional(
      v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
          ),
        ),
        v.description(
          'Defaults to the max DVR window of the instance (`live.dvr.maxWindow` in `GET /api/v1/config`), so DVR is enabled by default if the instance allows it',
        ),
      ),
    ),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Live video/replay thumbnail file'))),
    previewfile: v.optional(
      v.pipe(
        v.file(),
        v.description('Deprecated in PeerTube v8.1, use thumbnailfile instead'),
        v.metadata({ deprecated: true }),
      ),
    ),
    privacy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    category: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
        ),
        v.metadata({ examples: [15] }),
      ),
    ),
    licence: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    language: v.optional(VideoLanguageSetSchema),
    description: v.optional(v.pipe(v.string(), v.description('Live video/replay description'))),
    support: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000))),
        v.description('A text tell the audience how to support the creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
    ),
    nsfw: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether or not this live video/replay contains sensitive content'),
      ),
    ),
    nsfwSummary: v.optional(
      v.pipe(v.any(), v.description('More information about the sensitive content of the video')),
    ),
    nsfwFlags: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('Live video/replay name'),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.description('Live video/replay tags (maximum 5 tags each between 2 and 30 characters)'),
      ),
    ),
    commentsPolicy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
        ),
      ),
    ),
    recommendationScope: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
        ),
      ),
    ),
    aiUsage: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
        ),
      ),
    ),
    commercialContent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
        ),
      ),
    ),
    downloadEnabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable downloading for the replay of this live video'),
      ),
    ),
    schedules: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LiveScheduleSchema),
        v.maxLength(10),
      ),
    ),
  }),
  response: VideoUploadResponseSchema,
})

export const getApiV1VideosLiveIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: LiveVideoResponseSchema,
})

export const putApiV1VideosLiveIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: LiveVideoUpdateSchema,
})

export const getApiV1VideosLiveIdSessionsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.partial(
    v.object({ sort: v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] })) }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(LiveVideoSessionResponseSchema),
    }),
  ),
})

export const getApiV1VideosIdLiveSessionHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: LiveVideoSessionResponseSchema,
})

export const getApiV1VideosIdSourceHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoSourceSchema,
})

export const deleteApiV1VideosIdSourceFileHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const putApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-range': v.pipe(v.string(), v.metadata({ examples: ['bytes 0-262143/2469036'] })),
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [262144] }),
    ),
  }),
})

export const postApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.object({
    'x-upload-content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2469036] }),
    ),
    'x-upload-content-type': v.pipe(v.string(), v.metadata({ examples: ['video/mp4'] })),
  }),
  json: VideoReplaceSourceRequestResumableSchema,
})

export const deleteApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const getApiV1UsersMeAbusesHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AbuseSchema),
    }),
  ),
})

export const getApiV1AbusesHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    predefinedReason: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'violentOrAbusive',
              'hatefulOrAbusive',
              'spamOrMisleading',
              'privacy',
              'rights',
              'serverRules',
              'thumbnails',
              'captions',
            ]),
          ),
          v.maxLength(8),
        ),
        v.description('Reason categories that help triage reports'),
      ),
    ),
    search: v.optional(v.string()),
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    searchReporter: v.optional(v.string()),
    searchReportee: v.optional(v.string()),
    searchVideo: v.optional(v.string()),
    searchVideoChannel: v.optional(v.string()),
    videoIs: v.optional(v.picklist(['deleted', 'blacklisted'])),
    filter: v.optional(v.picklist(['video', 'comment', 'account'])),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AbuseSchema),
    }),
  ),
})

export const postApiV1AbusesHandler = defineHandler({
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  json: v.object({
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.description('Reason why the user reports this video'),
    ),
    predefinedReasons: v.optional(PredefinedAbuseReasonsSchema),
    video: v.optional(
      v.partial(
        v.object({
          id: v.pipe(v.unknown(), v.description('Video id to report')),
          startAt: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Timestamp in the video that marks the beginning of the report'),
          ),
          endAt: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Timestamp in the video that marks the ending of the report'),
          ),
        }),
      ),
    ),
    comment: v.optional(
      v.partial(
        v.object({
          id: v.pipe(IdSchema, v.description('Comment id to report')),
          videoUUID: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'UUID of the video of the comment, required to report a comment of an unlisted video',
            ),
          ),
        }),
      ),
    ),
    account: v.optional(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account id to report')),
        }),
      ),
    ),
  }),
  response: v.partial(v.object({ abuse: v.partial(v.object({ id: IdSchema })) })),
})

export const putApiV1AbusesAbuseIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      state: AbuseStateSetSchema,
      moderationComment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
        v.description('Update the report comment visible only to the moderation team'),
      ),
    }),
  ),
})

export const deleteApiV1AbusesAbuseIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AbuseMessageSchema),
    }),
  ),
})

export const postApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.description('Message to send'),
    ),
  }),
})

export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    abuseMessageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const putApiV1VideosIdBlacklistHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: VideoBlacklistUpdateSchema,
})

export const postApiV1VideosIdBlacklistHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: VideoBlacklistCreateSchema,
})

export const deleteApiV1VideosIdBlacklistHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosBlacklistHandler = defineHandler({
  query: v.object({
    type: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
    ),
    search: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.picklist([
        '-id',
        'name',
        '-duration',
        '-views',
        '-likes',
        '-dislikes',
        '-uuid',
        '-createdAt',
      ]),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoBlacklistSchema),
    }),
  ),
})

export const getApiV1VideosIdStoryboardsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: v.partial(v.object({ storyboards: v.array(StoryboardSchema) })),
})

export const getApiV1VideosIdCaptionsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoCaptionSchema),
    }),
  ),
})

export const postApiV1VideosIdCaptionsGenerateHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ forceTranscription: v.optional(v.boolean(), false) }),
})

export const putApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
  form: v.partial(
    v.object({ captionfile: v.pipe(v.file(), v.description('The file to upload.')) }),
  ),
})

export const deleteApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
})

export const getApiV1VideosIdChaptersHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: VideoChaptersSchema,
})

export const putApiV1VideosIdChaptersHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.partial(
    v.object({
      chapters: v.pipe(
        v.array(
          v.partial(v.object({ title: v.string(), timecode: v.pipe(v.number(), v.integer()) })),
        ),
        v.maxLength(500),
      ),
    }),
  ),
})

export const getApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: v.partial(
    v.object({
      policy: v.partial(
        v.object({
          id: VideoEmbedPrivacySchema,
          label: v.pipe(v.string(), v.metadata({ examples: ['Allowlist'] })),
        }),
      ),
      domains: v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
    }),
  ),
})

export const putApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.partial(
    v.object({
      policy: VideoEmbedPrivacySchema,
      domains: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        v.maxLength(500),
      ),
    }),
  ),
})

export const getApiV1VideosIdEmbedPrivacyAllowedHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({ domain: v.string() }),
  response: v.partial(
    v.object({
      domainAllowed: v.boolean(),
      userBypassAllowed: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
        ),
      ),
    }),
  ),
})

export const getApiV1VideosIdPasswordsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoPasswordListSchema,
})

export const putApiV1VideosIdPasswordsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.partial(v.object({ passwords: AddVideoPasswordsSchema })),
})

export const postApiV1VideosIdPasswordsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.partial(v.object({ password: v.string() })),
})

export const deleteApiV1VideosIdPasswordsPasswordIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    passwordId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideoChannelsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1VideoChannelsHandler = defineHandler({
  json: VideoChannelCreateSchema,
  response: v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) })),
})

export const getApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  response: VideoChannelSchema,
})

export const putApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: VideoChannelUpdateSchema,
})

export const deleteApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const getApiV1VideoChannelsChannelHandleVideosHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1VideoChannelsChannelHandleActivitiesHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: ChannelActivityListResponseSchema,
})

export const getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoPlaylistSchema),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleVideoPlaylistsReorderHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: v.object({
    startPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Start position of the element to reorder'),
    ),
    insertAfterPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'New position for the block to reorder, to add the block before the first element',
      ),
    ),
    reorderLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('How many element from `startPosition` to reorder'),
      ),
    ),
  }),
})

export const getApiV1VideoChannelsChannelHandleFollowersHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(FollowSchema),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleAvatarPickHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  form: v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload.')) })),
  response: v.partial(v.object({ avatars: v.array(ActorImageSchema) })),
})

export const deleteApiV1VideoChannelsChannelHandleAvatarHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const postApiV1VideoChannelsChannelHandleBannerPickHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  form: v.partial(v.object({ bannerfile: v.pipe(v.file(), v.description('The file to upload.')) })),
  response: v.partial(v.object({ banners: v.array(ActorImageSchema) })),
})

export const deleteApiV1VideoChannelsChannelHandleBannerHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const postApiV1VideoChannelsChannelHandleImportVideosHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: ImportVideosInChannelCreateSchema,
})

export const postApiV1VideoChannelSyncsHandler = defineHandler({
  json: VideoChannelSyncCreateSchema,
  response: v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema })),
})

export const deleteApiV1VideoChannelSyncsChannelSyncIdHandler = defineHandler({
  param: v.object({
    channelSyncId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideoChannelSyncsChannelSyncIdSyncHandler = defineHandler({
  param: v.object({
    channelSyncId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PlayerVideoSettingsSchema,
})

export const putApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: PlayerVideoSettingsUpdateSchema,
  response: PlayerVideoSettingsSchema,
})

export const getApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PlayerChannelSettingsSchema,
})

export const putApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: PlayerChannelSettingsUpdateSchema,
  response: PlayerChannelSettingsSchema,
})

export const getApiV1VideoPlaylistsPrivaciesHandler = defineHandler({
  response: v.array(v.string()),
})

export const getApiV1VideoPlaylistsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoPlaylistSchema),
    }),
  ),
})

export const postApiV1VideoPlaylistsHandler = defineHandler({
  form: v.object({
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
      v.description('Video playlist display name'),
    ),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video playlist thumbnail file'))),
    privacy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('Video playlist description'),
      ),
    ),
    videoChannelId: v.optional(
      v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.description('Video channel in which the playlist will be published'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      videoPlaylist: v.partial(
        v.object({ id: IdSchema, uuid: UUIDv4Schema, shortUUID: v.unknown() }),
      ),
    }),
  ),
})

export const getApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: VideoPlaylistSchema,
})

export const putApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  form: v.partial(
    v.object({
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
        v.description('Video playlist display name'),
      ),
      thumbnailfile: v.pipe(v.file(), v.description('Video playlist thumbnail file')),
      privacy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
        ),
      ),
      description: v.pipe(v.string(), v.description('Video playlist description')),
      videoChannelId: v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.description('Video channel in which the playlist will be published'),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(IdSchema, v.description('Playlist element id')),
              position: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
              startTimestamp: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.metadata({ examples: [10] }),
              ),
              stopTimestamp: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.metadata({ examples: [41] }),
              ),
              video: VideoSchema,
            }),
          ),
        ),
        v.maxLength(100),
      ),
    }),
  ),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    videoId: v.pipe(
      v.union([v.unknown(), v.unknown()]),
      v.description('Video to add in the playlist'),
    ),
    startTimestamp: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start the video at this specific timestamp'),
      ),
    ),
    stopTimestamp: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Stop the video at this specific timestamp'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      videoPlaylistElement: v.partial(
        v.object({ id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })) }),
      ),
    }),
  ),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    startPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Start position of the element to reorder'),
    ),
    insertAfterPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'New position for the block to reorder, to add the block before the first element',
      ),
    ),
    reorderLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('How many element from `startPosition` to reorder'),
      ),
    ),
  }),
})

export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    playlistElementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      startTimestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start the video at this specific timestamp'),
      ),
      stopTimestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Stop the video at this specific timestamp'),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    playlistElementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1UsersMeVideoPlaylistsVideosExistHandler = defineHandler({
  query: v.object({
    videoIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      videoId: v.array(
        v.partial(
          v.object({
            playlistElementId: v.pipe(v.number(), v.integer()),
            playlistId: v.pipe(v.number(), v.integer()),
            startTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
            stopTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1AccountsNameVideoPlaylistsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
    includeCollaborations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    channelNameOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoPlaylistSchema),
    }),
  ),
})

export const getApiV1AccountsNameVideoChannelsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    withStats: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    statsDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [30, 90, 365, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(30), v.literal(90), v.literal(365), v.literal(0)]),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    search: v.optional(v.string()),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    includeCollaborations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1AccountsNameVideoChannelSyncsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    includeCollaborations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: VideoChannelSyncListSchema,
})

export const getApiV1AccountsNameRatingsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    rating: v.optional(v.picklist(['like', 'dislike'])),
  }),
  response: v.array(VideoRatingSchema),
})

export const getApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', '-totalReplies'])),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: CommentThreadResponseSchema,
})

export const postApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ text: v.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const getApiV1VideosIdCommentThreadsThreadIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    threadId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    maxDepth: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    repliesPerLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: VideoCommentThreadTreeSchema,
})

export const getApiV1VideosIdCommentsCommentIdRepliesHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['createdAt', '-createdAt']), 'createdAt'),
    maxDepth: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    repliesPerLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of direct replies of the comment'),
        v.metadata({ examples: [13] }),
      ),
      data: v.array(VideoCommentThreadTreeSchema),
    }),
  ),
})

export const getApiV1VideosCommentsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      searchAccount: v.string(),
      searchVideo: v.string(),
      videoId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      videoChannelId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      autoTagOneOf: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
      isLocal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onLocalVideo: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeMuted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoCommentForOwnerOrAdminSchema),
    }),
  ),
})

export const postApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  json: v.object({ text: v.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const deleteApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideosIdCommentsCommentIdApproveHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const putApiV1VideosIdRateHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: v.partial(v.object({ 'x-peertube-video-password': v.string() })),
  json: v.object({ rating: v.picklist(['like', 'dislike']) }),
})

export const deleteApiV1VideosIdHlsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosIdWebVideosHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosIdTranscodingHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({
    transcodingType: v.picklist(['hls', 'web-video']),
    forceTranscoding: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If the video is stuck in transcoding state, do it anyway'),
    ),
  }),
})

export const getApiV1SearchVideosHandler = defineHandler({
  query: v.object({
    search: v.string(),
    uuids: v.optional(v.any()),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-comments',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    nsfwFlagsIncluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    nsfwFlagsExcluded: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description(
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        ),
      ),
    ),
    aiUsageOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeScheduledLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(4),
          v.literal(8),
          v.literal(16),
          v.literal(32),
        ]),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebVideoFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    host: v.optional(v.string()),
    autoTagOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    stateOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.metadata({ examples: [42] }),
            ),
          ),
        ),
      ]),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        ),
      ),
    ),
    excludeAlreadyWatched: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originallyPublishedStartDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originallyPublishedEndDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    durationMin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    durationMax: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1SearchVideoChannelsHandler = defineHandler({
  query: v.object({
    search: v.string(),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    host: v.optional(v.string()),
    handles: v.optional(v.any()),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1SearchVideoPlaylistsHandler = defineHandler({
  query: v.object({
    search: v.string(),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    host: v.optional(v.string()),
    uuids: v.optional(v.any()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoPlaylistSchema),
    }),
  ),
})

export const getApiV1BlocklistStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      accounts: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      hosts: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BlockStatusSchema,
})

export const getApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AccountBlockSchema),
    }),
  ),
})

export const postApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  json: v.object({
    accountName: v.pipe(
      v.string(),
      v.description('Account name to block (format: name@host)'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
  }),
})

export const deleteApiV1UsersMeBlocklistAccountsAccountNameHandler = defineHandler({
  param: v.object({
    accountName: v.pipe(v.string(), v.metadata({ examples: ['user@example.com'] })),
  }),
})

export const getApiV1UsersMeBlocklistServersHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ServerBlockSchema),
    }),
  ),
})

export const postApiV1UsersMeBlocklistServersHandler = defineHandler({
  json: v.object({
    host: v.pipe(
      v.string(),
      v.description('Server host to block'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
})

export const deleteApiV1UsersMeBlocklistServersHostHandler = defineHandler({
  param: v.object({ host: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
})

export const getApiV1ServerBlocklistAccountsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    subscriptionName: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(AccountBlockSchema),
    }),
  ),
})

export const postApiV1ServerBlocklistAccountsHandler = defineHandler({
  json: v.object({
    accountName: v.pipe(
      v.string(),
      v.description('account to block, in the form `username@domain`'),
      v.metadata({ examples: ['chocobozzz@example.org'] }),
    ),
  }),
})

export const deleteApiV1ServerBlocklistAccountsAccountNameHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
})

export const getApiV1ServerBlocklistServersHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    subscriptionName: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(ServerBlockSchema),
    }),
  ),
})

export const postApiV1ServerBlocklistServersHandler = defineHandler({
  json: v.object({
    host: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description('server domain to block'),
    ),
  }),
})

export const deleteApiV1ServerBlocklistServersHostHandler = defineHandler({
  param: v.object({
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  }),
})

export const getApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(BlocklistSubscriptionSchema),
    }),
  ),
})

export const postApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  json: v.object({ url: v.pipe(v.string(), v.url()) }),
  response: BlocklistSubscriptionSchema,
})

export const deleteApiV1ServerBlocklistSubscriptionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1ServerBlocklistPublicLogHandler = defineHandler({
  query: v.object({
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: AutoMuteListSchema,
})

export const putApiV1ServerRedundancyHostHandler = defineHandler({
  param: v.object({
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  }),
  json: v.object({
    redundancyAllowed: v.pipe(
      v.boolean(),
      v.description("allow mirroring of the host's local videos"),
    ),
  }),
})

export const getApiV1ServerRedundancyVideosHandler = defineHandler({
  query: v.object({
    target: v.picklist(['my-videos', 'remote-videos']),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('name')),
  }),
  response: v.array(VideoRedundancySchema),
})

export const postApiV1ServerRedundancyVideosHandler = defineHandler({
  json: v.object({ videoId: v.unknown() }),
})

export const deleteApiV1ServerRedundancyVideosRedundancyIdHandler = defineHandler({
  param: v.object({ redundancyId: v.string() }),
})

export const getApiV1ServerStatsHandler = defineHandler({ response: ServerStatsSchema })

export const postApiV1ServerContactHandler = defineHandler({
  json: v.object({
    fromName: v.pipe(v.string(), v.description('Display name of the sender')),
    fromEmail: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address of the sender')),
    subject: v.optional(v.pipe(v.string(), v.description('Subject of the message'))),
    body: v.pipe(v.string(), v.description('Message body')),
  }),
})

export const getApiV1ServerDebugHandler = defineHandler({
  response: v.partial(
    v.object({
      ip: v.string(),
      activityPubMessagesWaiting: v.pipe(v.number(), v.integer()),
      secondariesUp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of secondary processes that recently sent a heartbeat'),
      ),
      processes: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.string(),
              role: v.picklist(['primary', 'secondary']),
              hostname: v.string(),
              pid: v.pipe(v.number(), v.integer()),
              version: v.string(),
              startedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the process started to serve requests'),
              ),
              lastSeenAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Processes of the platform that recently sent a heartbeat, the primary first',
        ),
      ),
    }),
  ),
})

export const postApiV1ServerDebugRunCommandHandler = defineHandler({
  json: v.union([
    v.object({
      command: v.picklist([
        'remove-dandling-resumable-uploads',
        'remove-expired-user-exports',
        'process-video-stats-buffer',
        'process-video-viewers',
        'process-update-videos-scheduler',
        'process-video-channel-sync-latest',
        'process-remove-old-stats',
        'process-video-files-lifecycle',
      ]),
    }),
    v.object({ command: v.literal('test-emails'), email: v.pipe(v.string(), v.email()) }),
  ]),
})

export const postApiV1ServerLogsClientHandler = defineHandler({ json: SendClientLogSchema })

export const getApiV1ServerLogsHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1ServerAuditLogsHandler = defineHandler({
  query: v.object({
    format: v.optional(v.picklist(['array', 'list']), 'array'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
    search: v.optional(v.string()),
    entityType: v.optional(AuditLogEntityTypeSchema),
    entityId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    action: v.optional(AuditLogActionSchema),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.union([
    v.pipe(v.array(AuditLogSchema), v.description('Default `array` format')),
    v.pipe(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AuditLogSchema),
        }),
      ),
      v.description('`list` format'),
    ),
  ]),
})

export const getApiV1PluginsHandler = defineHandler({
  query: v.object({
    pluginType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    uninstalled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: PluginResponseSchema,
})

export const getApiV1PluginsAvailableHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string()),
    pluginType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    currentPeerTubeEngine: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: PluginResponseSchema,
})

export const postApiV1PluginsInstallHandler = defineHandler({
  json: v.union([
    v.strictObject({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      currentPassword: v.optional(CurrentPasswordSchema),
    }),
    v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
  ]),
})

export const postApiV1PluginsUpdateHandler = defineHandler({
  json: v.union([
    v.strictObject({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      currentPassword: v.optional(CurrentPasswordSchema),
    }),
    v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
  ]),
})

export const postApiV1PluginsUninstallHandler = defineHandler({
  json: v.object({
    npmName: v.pipe(
      v.string(),
      v.description('name of the plugin/theme in its package.json'),
      v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
    ),
  }),
})

export const getApiV1PluginsNpmNameHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: PluginSchema,
})

export const putApiV1PluginsNpmNameSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  json: v.partial(v.object({ settings: v.any() })),
})

export const getApiV1PluginsNpmNamePublicSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: v.any(),
})

export const getApiV1PluginsNpmNameRegisteredSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: v.any(),
})

export const postApiV1MetricsPlaybackHandler = defineHandler({ json: PlaybackMetricCreateSchema })

export const postApiV1RunnersRegistrationTokensGenerateHandler = defineHandler({})

export const deleteApiV1RunnersRegistrationTokensRegistrationTokenIdHandler = defineHandler({
  param: v.object({
    registrationTokenId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1RunnersRegistrationTokensHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(RunnerRegistrationTokenSchema),
    }),
  ),
})

export const postApiV1RunnersRegisterHandler = defineHandler({
  json: v.object({
    registrationToken: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    version: v.optional(RunnerVersionSchema),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Runner id')),
      runnerToken: v.string(),
    }),
  ),
})

export const postApiV1RunnersUnregisterHandler = defineHandler({
  json: v.object({ runnerToken: v.string() }),
})

export const deleteApiV1RunnersRunnerIdHandler = defineHandler({
  param: v.object({
    runnerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ runnerToken: v.string() }),
})

export const getApiV1RunnersHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(RunnerSchema),
    }),
  ),
})

export const postApiV1RunnersJobsRequestHandler = defineHandler({
  json: v.object({
    runnerToken: v.string(),
    jobTypes: v.optional(
      v.pipe(v.array(v.string()), v.description('Filter jobs depending on their types')),
    ),
    version: v.optional(RunnerVersionSchema),
  }),
  response: v.partial(
    v.object({
      availableJobs: v.array(
        v.partial(
          v.object({
            uuid: UUIDv4Schema,
            type: RunnerJobTypeSchema,
            payload: RunnerJobPayloadSchema,
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDAcceptHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
  json: v.object({ runnerToken: v.string() }),
  response: v.partial(
    v.object({
      job: v.intersect([RunnerJobSchema, v.partial(v.object({ jobToken: v.string() }))]),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDAbortHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
  json: v.object({
    runnerToken: v.string(),
    jobToken: v.string(),
    reason: v.pipe(v.string(), v.description('Why the runner aborts this job')),
  }),
})

export const postApiV1RunnersJobsJobUUIDUpdateHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
  json: v.object({
    runnerToken: v.string(),
    jobToken: v.string(),
    progress: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Update job progression percentage (optional)'),
      ),
    ),
    payload: v.optional(
      v.union([
        v.pipe(
          v.partial(
            v.object({
              type: v.picklist(['add-chunk', 'remove-chunk']),
              masterPlaylistFile: v.file(),
              resolutionPlaylistFile: v.file(),
              resolutionPlaylistFilename: v.string(),
              videoChunkFile: v.file(),
              videoChunkFilename: v.string(),
            }),
          ),
          v.description('Provide live transcoding chunks update'),
        ),
      ]),
    ),
  }),
})

export const postApiV1RunnersJobsJobUUIDErrorHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
  json: v.object({
    runnerToken: v.string(),
    jobToken: v.string(),
    message: v.pipe(v.string(), v.description('Why the runner failed to process this job')),
  }),
})

export const postApiV1RunnersJobsJobUUIDSuccessHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
  json: v.object({
    runnerToken: v.string(),
    jobToken: v.string(),
    payload: v.union([
      v.partial(v.object({ videoFile: v.file() })),
      v.partial(v.object({ videoFile: v.file(), resolutionPlaylistFile: v.file() })),
      v.partial(v.object({ videoFile: v.file() })),
      v.object({}),
    ]),
  }),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioHandler =
  defineHandler({
    param: v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: v.object({ runnerToken: v.string(), jobToken: v.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityHandler = defineHandler({
  param: v.object({
    jobUUID: UUIDv4Schema,
    videoIdOrUUID: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ runnerToken: v.string(), jobToken: v.string() }),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityHandler =
  defineHandler({
    param: v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: v.object({ runnerToken: v.string(), jobToken: v.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityHandler =
  defineHandler({
    param: v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: v.object({ runnerToken: v.string(), jobToken: v.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameHandler =
  defineHandler({
    param: v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      filename: v.string(),
    }),
    json: v.object({ runnerToken: v.string(), jobToken: v.string() }),
  })

export const postApiV1RunnersJobsJobUUIDCancelHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
})

export const deleteApiV1RunnersJobsJobUUIDHandler = defineHandler({
  param: v.object({ jobUUID: UUIDv4Schema }),
})

export const getApiV1RunnersJobsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['updatedAt', 'createdAt', 'priority', 'state', 'progress'])),
    search: v.optional(v.string()),
    stateOneOf: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7, 8] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
              ]),
            ),
            v.description(
              'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
            ),
          ),
        ),
      ),
    ),
    typeOneOf: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RunnerJobTypeSchema),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(RunnerJobAdminSchema),
    }),
  ),
})

export const getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  response: CommentAutoTagPoliciesSchema,
})

export const putApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  json: v.partial(
    v.object({
      review: v.pipe(
        v.array(v.string()),
        v.description('Auto tags that automatically set the comment in review state'),
      ),
    }),
  ),
})

export const getApiV1AutomaticTagsAccountsAccountNameAvailableHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  response: AutomaticTagAvailableSchema,
})

export const getApiV1AutomaticTagsServerAvailableHandler = defineHandler({
  response: AutomaticTagAvailableSchema,
})

export const getApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  response: VideoAutoTagPoliciesSchema,
})

export const putApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  json: v.partial(
    v.object({
      autoBlock: v.pipe(
        v.array(v.string()),
        v.description('Auto tags that will automatically block videos matching these tags'),
      ),
    }),
  ),
})

export const getApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(WatchedWordsListsSchema),
    }),
  ),
})

export const postApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  json: v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })),
  response: v.partial(
    v.object({ watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) }),
  ),
})

export const putApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: v.object({ accountName: v.string(), listId: v.string() }),
  json: v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })),
})

export const deleteApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: v.object({ accountName: v.string(), listId: v.string() }),
})

export const getApiV1WatchedWordsServerListsHandler = defineHandler({
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(WatchedWordsListsSchema),
    }),
  ),
})

export const postApiV1WatchedWordsServerListsHandler = defineHandler({
  json: v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })),
  response: v.partial(
    v.object({ watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) }),
  ),
})

export const putApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: v.object({ listId: v.string() }),
  json: v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })),
})

export const deleteApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: v.object({ listId: v.string() }),
})

export const getApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(WatchedWordsSubscriptionSchema),
    }),
  ),
})

export const postApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
  json: v.object({ url: v.pipe(v.string(), v.url()) }),
  response: WatchedWordsSubscriptionSchema,
})

export const deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdHandler = defineHandler({
  param: v.object({
    accountName: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(WatchedWordsSubscriptionSchema),
    }),
  ),
})

export const postApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  json: v.object({ url: v.pipe(v.string(), v.url()) }),
  response: WatchedWordsSubscriptionSchema,
})

export const deleteApiV1WatchedWordsServerSubscriptionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiV1ClientConfigUpdateLanguageHandler = defineHandler({
  json: v.object({
    language: v.pipe(
      v.nullable(v.string()),
      v.description('Language code to set'),
      v.metadata({ examples: ['en-US'] }),
    ),
  }),
})

export const postApiV1ClientConfigUpdateInterfaceLanguageHandler = defineHandler({
  json: v.object({
    language: v.pipe(
      v.nullable(v.string()),
      v.description('Language code to set, or `null` to clear the preference'),
      v.metadata({ examples: ['en-US'] }),
    ),
  }),
})

export const getApiV1VideoChannelsChannelHandleCollaboratorsHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      data: v.array(VideoChannelCollaboratorSchema),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsInviteHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: v.partial(
    v.object({ accountHandle: v.pipe(v.string(), v.description('Local user username to invite')) }),
  ),
  response: v.partial(v.object({ collaborator: VideoChannelCollaboratorSchema })),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptHandler =
  defineHandler({
    param: v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
    }),
  })

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectHandler =
  defineHandler({
    param: v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
    }),
  })

export const deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdHandler =
  defineHandler({
    param: v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
    }),
  })
