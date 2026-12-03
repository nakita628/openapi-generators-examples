import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({ jsonSchemaExamples: [42] })

export type Id = Schema.Schema.Type<typeof IdSchema>

export const UUIDv4Schema = Schema.String.check(
  Schema.isUUID(),
  Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
  Schema.makeFilter((input) => [...input].length === 36, { expected: 'a string of 36 characters' }),
).annotate({ jsonSchemaExamples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] })

export type UUIDv4 = Schema.Schema.Type<typeof UUIDv4Schema>

export const ShortUUIDSchema = Schema.String.annotate({
  description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
  jsonSchemaExamples: ['2y84q2MQUMWPbiEcxNXMgC'],
})

export type ShortUUID = Schema.Schema.Type<typeof ShortUUIDSchema>

export const UsernameSchema = Schema.String.check(
  Schema.isPattern(/\/^[a-z0-9._]+$\//),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description: 'immutable name of the user, used to find or mention its actor',
  jsonSchemaExamples: ['chocobozzz'],
})

export type Username = Schema.Schema.Type<typeof UsernameSchema>

export const UsernameChannelSchema = Schema.String.check(
  Schema.isPattern(/\/^[a-zA-Z0-9\\-_.:]+$\//),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description: 'immutable name of the channel, used to interact with its actor',
  jsonSchemaExamples: ['framasoft_videos'],
})

export type UsernameChannel = Schema.Schema.Type<typeof UsernameChannelSchema>

export const PasswordSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 6, {
    expected: 'a string of at least 6 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const CurrentPasswordSchema = Schema.String.annotate({
  description:
    'Password of the authenticated user, required if [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation) is enabled',
})

export type CurrentPassword = Schema.Schema.Type<typeof CurrentPasswordSchema>

export const VideoCategorySetSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
  jsonSchemaExamples: [15],
})

export type VideoCategorySet = Schema.Schema.Type<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = Schema.Struct({
  id: Schema.optionalKey(VideoCategorySetSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Science & Technology'] }),
  ),
})

export type VideoConstantNumberCategory = Schema.Schema.Type<
  typeof VideoConstantNumberCategorySchema
>

export const VideoLicenceSetSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
  jsonSchemaExamples: [2],
})

export type VideoLicenceSet = Schema.Schema.Type<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = Schema.Struct({
  id: Schema.optionalKey(VideoLicenceSetSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Attribution - Share Alike'] }),
  ),
})

export type VideoConstantNumberLicence = Schema.Schema.Type<typeof VideoConstantNumberLicenceSchema>

export const VideoLanguageSetSchema = Schema.String.annotate({
  description:
    'language id of the video (see [/videos/languages](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlanguages.html))',
  jsonSchemaExamples: ['en'],
})

export type VideoLanguageSet = Schema.Schema.Type<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = Schema.Struct({
  id: Schema.optionalKey(VideoLanguageSetSchema),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
})

export type VideoConstantStringLanguage = Schema.Schema.Type<
  typeof VideoConstantStringLanguageSchema
>

export const VideoPlaylistPrivacySetSchema = Schema.Literals([1, 2, 3]).annotate({
  description:
    'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
})

export type VideoPlaylistPrivacySet = Schema.Schema.Type<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPlaylistPrivacySetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoPlaylistPrivacyConstant = Schema.Schema.Type<
  typeof VideoPlaylistPrivacyConstantSchema
>

export const VideoPlaylistTypeSetSchema = Schema.Literals([1, 2]).annotate({
  description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
})

export type VideoPlaylistTypeSet = Schema.Schema.Type<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPlaylistTypeSetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoPlaylistTypeConstant = Schema.Schema.Type<typeof VideoPlaylistTypeConstantSchema>

export const VideoPrivacySetSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
})

export type VideoPrivacySet = Schema.Schema.Type<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPrivacySetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoPrivacyConstant = Schema.Schema.Type<typeof VideoPrivacyConstantSchema>

export const VideoCommentsPolicySetSchema = Schema.Literals([1, 2, 3]).annotate({
  description:
    'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
})

export type VideoCommentsPolicySet = Schema.Schema.Type<typeof VideoCommentsPolicySetSchema>

export const VideoCommentsPolicyConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoCommentsPolicySetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoCommentsPolicyConstant = Schema.Schema.Type<
  typeof VideoCommentsPolicyConstantSchema
>

export const VideoRecommendationScopeSetSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
})

export type VideoRecommendationScopeSet = Schema.Schema.Type<
  typeof VideoRecommendationScopeSetSchema
>

export const VideoRecommendationScopeConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoRecommendationScopeSetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoRecommendationScopeConstant = Schema.Schema.Type<
  typeof VideoRecommendationScopeConstantSchema
>

export const VideoAIUsageSetSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
})

export type VideoAIUsageSet = Schema.Schema.Type<typeof VideoAIUsageSetSchema>

export const VideoAIUsageConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoAIUsageSetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoAIUsageConstant = Schema.Schema.Type<typeof VideoAIUsageConstantSchema>

export const VideoCommercialContentSetSchema = Schema.Literals([1, 2, 3]).annotate({
  description:
    '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
})

export type VideoCommercialContentSet = Schema.Schema.Type<typeof VideoCommercialContentSetSchema>

export const VideoCommercialContentConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoCommercialContentSetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type VideoCommercialContentConstant = Schema.Schema.Type<
  typeof VideoCommercialContentConstantSchema
>

export const BlockStatusSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        blockedByServer: Schema.optionalKey(Schema.Boolean),
        blockedByServerSubscription: Schema.optionalKey(Schema.String),
        blockedByUser: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  hosts: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        blockedByServer: Schema.optionalKey(Schema.Boolean),
        blockedByServerSubscription: Schema.optionalKey(Schema.String),
        blockedByUser: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
})

export type BlockStatus = Schema.Schema.Type<typeof BlockStatusSchema>

export const NSFWPolicySchema = Schema.Literals(['display', 'warn', 'do_not_list'])

export type NSFWPolicy = Schema.Schema.Type<typeof NSFWPolicySchema>

export const NSFWFlagSchema = Schema.Literals([0, 1, 2, 4]).annotate({
  description:
    '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
})

export type NSFWFlag = Schema.Schema.Type<typeof NSFWFlagSchema>

export const UserRoleSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
  jsonSchemaExamples: [2],
})

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const UserAdminFlagsSchema = Schema.Literals([0, 1]).annotate({
  description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
  jsonSchemaExamples: [1],
})

export type UserAdminFlags = Schema.Schema.Type<typeof UserAdminFlagsSchema>

export const LiveVideoLatencyModeSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
})

export type LiveVideoLatencyMode = Schema.Schema.Type<typeof LiveVideoLatencyModeSchema>

export const LiveVideoReplaySettingsSchema = Schema.Struct({
  privacy: Schema.optionalKey(VideoPrivacySetSchema),
})

export type LiveVideoReplaySettings = Schema.Schema.Type<typeof LiveVideoReplaySettingsSchema>

export const VideoChannelActivityActionSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
]).annotate({
  description:
    'The activity action:\n  - CREATE: 1\n  - UPDATE: 2\n  - DELETE: 3\n  - UPDATE_CAPTIONS: 4\n  - UPDATE_CHAPTERS: 5\n  - UPDATE_PASSWORDS: 6\n  - CREATE_STUDIO_TASKS: 7\n  - UPDATE_SOURCE_FILE: 8\n  - UPDATE_ELEMENTS: 9\n  - REMOVE_CHANNEL_OWNERSHIP: 10\n  - CREATE_CHANNEL_OWNERSHIP: 11\n',
})

export type VideoChannelActivityAction = Schema.Schema.Type<typeof VideoChannelActivityActionSchema>

export const VideoChannelActivityTargetSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'The activity target:\n  - VIDEO: 1,\n  - PLAYLIST: 2,\n  - CHANNEL: 3,\n  - CHANNEL_SYNC: 4,\n  - VIDEO_IMPORT: 5\n',
})

export type VideoChannelActivityTarget = Schema.Schema.Type<typeof VideoChannelActivityTargetSchema>

export const VideoStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).annotate({
      description:
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n- `10`: To move to the file system\n- `11`: Moving to the file system failed\n- `12`: Import failed\n- `13`: To duplicate, the files of another video are being copied\n- `14`: Duplication failed, the files of the other video could not be copied\n- `15`: The studio edition of a video saved as a new video failed\n',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
})

export type VideoStateConstant = Schema.Schema.Type<typeof VideoStateConstantSchema>

export const UserExportStateSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'The user export state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
})

export type UserExportState = Schema.Schema.Type<typeof UserExportStateSchema>

export const UserImportStateSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'The user import state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
})

export type UserImportState = Schema.Schema.Type<typeof UserImportStateSchema>

export const AbuseStateSetSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
})

export type AbuseStateSet = Schema.Schema.Type<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(AbuseStateSetSchema),
  label: Schema.optionalKey(Schema.String),
})

export type AbuseStateConstant = Schema.Schema.Type<typeof AbuseStateConstantSchema>

export const AbusePredefinedReasonsSchema = Schema.Array(
  Schema.Literals([
    'violentOrAbusive',
    'hatefulOrAbusive',
    'spamOrMisleading',
    'privacy',
    'rights',
    'serverRules',
    'thumbnails',
    'captions',
  ]),
).annotate({ jsonSchemaExamples: [['spamOrMisleading']] })

export type AbusePredefinedReasons = Schema.Schema.Type<typeof AbusePredefinedReasonsSchema>

export const VideoResolutionSetSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  jsonSchemaExamples: [240],
})

export type VideoResolutionSet = Schema.Schema.Type<typeof VideoResolutionSetSchema>

export const VideoResolutionConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoResolutionSetSchema),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['240p'] })),
}).annotate({ description: 'resolutions and their labels for the video' })

export type VideoResolutionConstant = Schema.Schema.Type<typeof VideoResolutionConstantSchema>

export const VideoScheduledUpdateSchema = Schema.Struct({
  privacy: Schema.optionalKey(VideoPrivacySetSchema),
  updateAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When to update the video' }),
})

export type VideoScheduledUpdate = Schema.Schema.Type<typeof VideoScheduledUpdateSchema>

export const ActorImageSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  fileUrl: Schema.optionalKey(Schema.String.annotate({ description: '**PeerTube >= 7.1**' })),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '**PeerTube >= 7.3**' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ActorImage = Schema.Schema.Type<typeof ActorImageSchema>

export const AccountSummarySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
})

export type AccountSummary = Schema.Schema.Type<typeof AccountSummarySchema>

export const ThumbnailSchema = Schema.Struct({
  fileUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  aspectRatio: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16:9'] })),
})

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const VideoChannelSummarySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
})

export type VideoChannelSummary = Schema.Schema.Type<typeof VideoChannelSummarySchema>

export const VideoSummarySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema.annotate({ description: 'object id for the video' })),
  uuid: Schema.optionalKey(
    UUIDv4Schema.annotate({
      description: 'universal identifier for the video, that can be used across instances',
    }),
  ),
  shortUUID: Schema.optionalKey(ShortUUIDSchema),
  name: Schema.optionalKey(Schema.String),
  isLive: Schema.optionalKey(Schema.Boolean),
  nsfw: Schema.optionalKey(Schema.Boolean),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  thumbnails: Schema.optionalKey(
    Schema.Array(ThumbnailSchema).annotate({
      description: '**PeerTube >= 8.1** Array of thumbnails for the video',
    }),
  ),
  channel: Schema.optionalKey(VideoChannelSummarySchema),
})

export type VideoSummary = Schema.Schema.Type<typeof VideoSummarySchema>

export const LiveScheduleSchema = Schema.Struct({
  startAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the stream is scheduled to air at' }),
  ),
})

export type LiveSchedule = Schema.Schema.Type<typeof LiveScheduleSchema>

export const VideoSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema.annotate({ description: 'object id for the video' })),
  uuid: Schema.optionalKey(
    UUIDv4Schema.annotate({
      description: 'universal identifier for the video, that can be used across instances',
    }),
  ),
  shortUUID: Schema.optionalKey(ShortUUIDSchema),
  isLive: Schema.optionalKey(Schema.Boolean),
  liveSchedules: Schema.optionalKey(Schema.Array(LiveScheduleSchema)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'time at which the video object was first drafted',
      jsonSchemaExamples: ['2017-10-01T10:52:46.396Z'],
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
      jsonSchemaExamples: ['2018-10-01T10:52:46.396Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "last time the video's metadata was modified",
      jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'],
    }),
  ),
  originallyPublishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
      jsonSchemaExamples: ['2010-10-01T10:52:46.396Z'],
    }),
  ),
  category: Schema.optionalKey(
    VideoConstantNumberCategorySchema.annotate({
      description: 'category in which the video is classified',
    }),
  ),
  licence: Schema.optionalKey(
    VideoConstantNumberLicenceSchema.annotate({
      description: 'licence under which the video is distributed',
    }),
  ),
  language: Schema.optionalKey(
    VideoConstantStringLanguageSchema.annotate({ description: 'main language used in the video' }),
  ),
  privacy: Schema.optionalKey(
    VideoPrivacyConstantSchema.annotate({
      description: 'privacy policy used to distribute the video',
    }),
  ),
  truncatedDescription: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'truncated description of the video, written in Markdown.\n',
      jsonSchemaExamples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
      ],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'duration of the video in seconds',
      jsonSchemaExamples: [1419],
    }),
  ),
  aspectRatio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: '**PeerTube >= 6.1** Aspect ratio of the video stream',
      jsonSchemaExamples: [1.778],
    }),
  ),
  isLocal: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'title of the video', jsonSchemaExamples: ['What is PeerTube?'] }),
  ),
  thumbnailPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  previewPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  thumbnails: Schema.optionalKey(
    Schema.Array(ThumbnailSchema).annotate({
      description: '**PeerTube >= 8.1** Array of thumbnails for the video',
    }),
  ),
  embedPath: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'],
    }),
  ),
  views: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1337] }),
  ),
  likes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
  ),
  dislikes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
  ),
  comments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**PeerTube >= 7.2** Number of comments on the video',
    }),
  ),
  nsfw: Schema.optionalKey(Schema.Boolean),
  nsfwFlags: Schema.optionalKey(NSFWFlagSchema),
  nsfwSummary: Schema.optionalKey(
    Schema.String.annotate({
      description: '**PeerTube >= 7.2** More information about the sensitive content of the video',
    }),
  ),
  aiUsage: Schema.optionalKey(VideoAIUsageConstantSchema),
  commercialContent: Schema.optionalKey(VideoCommercialContentConstantSchema),
  recommendationScope: Schema.optionalKey(VideoRecommendationScopeConstantSchema),
  waitTranscoding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  state: Schema.optionalKey(
    VideoStateConstantSchema.annotate({
      description:
        'represents the internal state of the video processing within the PeerTube instance',
    }),
  ),
  scheduledUpdate: Schema.optionalKey(Schema.NullOr(VideoScheduledUpdateSchema)),
  blacklisted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  blacklistedReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  account: Schema.optionalKey(AccountSummarySchema),
  channel: Schema.optionalKey(VideoChannelSummarySchema),
  userHistory: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({ currentTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
    ),
  ),
  captionLanguages: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['fr'] })).annotate({
      description:
        '**PeerTube >= 9.0** Languages of the video captions. Only returned by video lists',
    }),
  ),
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const PlaylistElementSchema = Schema.Struct({
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  startTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stopTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  video: Schema.optionalKey(Schema.NullOr(VideoSchema)),
})

export type PlaylistElement = Schema.Schema.Type<typeof PlaylistElementSchema>

export const FileStorageSchema = Schema.Literals([0, 1]).annotate({
  description: 'The file storage type:\n  - `0` File system\n  - `1` Object storage\n',
})

export type FileStorage = Schema.Schema.Type<typeof FileStorageSchema>

export const VideoFileSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  magnetUri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/),
    ).annotate({
      description:
        'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
    }),
  ),
  resolution: Schema.optionalKey(VideoResolutionConstantSchema),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Video file size in bytes' }),
  ),
  torrentUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Direct URL of the torrent file',
    }),
  ),
  torrentDownloadUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
    }),
  ),
  fileUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Direct URL of the video',
    }),
  ),
  playlistUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Playlist URL of the file if it is owned by a playlist',
    }),
  ),
  fileDownloadUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
    }),
  ),
  fps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Frames per second of the video file' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: '**PeerTube >= 6.1** Video stream width' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: '**PeerTube >= 6.1** Video stream height' }),
  ),
  metadataUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL dereferencing the output of ffprobe on the file',
    }),
  ),
  hasAudio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '**PeerTube >= 6.2** The file container has an audio stream',
    }),
  ),
  hasVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '**PeerTube >= 6.2** The file container has a video stream',
    }),
  ),
  storage: Schema.optionalKey(FileStorageSchema),
})

export type VideoFile = Schema.Schema.Type<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = Schema.Struct({
  playlistUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  segmentsSha256Url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  files: Schema.optionalKey(
    Schema.Array(VideoFileSchema).annotate({
      description:
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    }),
  ),
  redundancies: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        baseUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    ),
  ),
})

export type VideoStreamingPlaylistsHLS = Schema.Schema.Type<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(IdSchema),
    type: Schema.optionalKey(
      Schema.Literal(1).annotate({ description: 'Playlist type:\n- `1`: HLS\n' }),
    ),
  })
  const M1 = VideoStreamingPlaylistsHLSSchema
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

export type VideoStreamingPlaylists = Schema.Schema.Type<typeof VideoStreamingPlaylistsSchema>

export const VideoInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Unknown),
  uuid: Schema.optionalKey(Schema.Unknown),
  name: Schema.optionalKey(Schema.Unknown),
  state: Schema.optionalKey(Schema.Unknown),
})

export type VideoInfo = Schema.Schema.Type<typeof VideoInfoSchema>

export const ServerErrorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI identifying the error type. `about:blank` when the error has no specific type. Otherwise it links to the corresponding section of the [Errors](https://docs.joinpeertube.org/api-rest-reference/api.html#errors) documentation; the type name itself is also available in `code`.\n',
      jsonSchemaExamples: [
        'https://docs.joinpeertube.org/api-rest-reference/api.html#video-requires-password',
      ],
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Please provide a password to access this password protected video'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [403] }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['video_requires_password'] }),
  ),
})

export type ServerError = Schema.Schema.Type<typeof ServerErrorSchema>

export const ActorSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  name: Schema.optionalKey(
    UsernameSchema.annotate({
      description: 'immutable name of the actor, used to find or mention it',
    }),
  ),
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ).annotate({ description: 'server on which the actor is resident' }),
  ),
  hostRedundancyAllowed: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: "whether this actor's host allows redundancy of its videos",
    }),
  ),
  followingCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'number of actors subscribed to by this actor, as seen by this instance',
    }),
  ),
  followersCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'number of followers of this actor, as seen by this instance',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const AccountSchema = (() => {
  const M0 = ActorSchema
  const M1 = Schema.Struct({
    userId: Schema.optionalKey(
      Schema.NullOr(IdSchema).annotate({
        description: 'object id for the user tied to this account',
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({ description: 'editable name of the account, displayed in its representations' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "text or bio displayed on the account's profile",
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

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const VideoChannelSchema = (() => {
  const M0 = ActorSchema
  const M1 = Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({
        description: 'editable name of the channel, displayed in its representations',
        jsonSchemaExamples: ['Videos of Framasoft'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['Videos made with <3 by Framasoft'] }),
    ),
    support: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description:
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
    publicEmail: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({ description: 'Public email visible in podcast RSS feeds' }),
    ),
    isLocal: Schema.optionalKey(Schema.Boolean),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    banners: Schema.optionalKey(Schema.Array(ActorImageSchema)),
    ownerAccount: Schema.optionalKey(AccountSchema),
    videosCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'only included when `withStats` is true',
      }),
    ),
    viewsPerDay: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({
        description:
          'only included when `withStats` is true. Chronologically ordered, spans the whole `statsDays` range. Each point aggregates `viewsGroupInterval` worth of views, starting at `date`\n',
      }),
    ),
    viewsGroupInterval: Schema.optionalKey(
      Schema.Literals(['day', 'week', 'month']).annotate({
        description: 'bucket size of `viewsPerDay`, only included when `withStats` is true',
      }),
    ),
    totalViews: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'lifetime views of all the channel videos, only included when `withStats` is true',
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

export type VideoChannel = Schema.Schema.Type<typeof VideoChannelSchema>

export const VideoDetailsSchema = (() => {
  const M0 = VideoSchema
  const M1 = Schema.Struct({
    viewers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'If the video is a live, you have the amount of current viewers',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description: 'full description of the video, written in Markdown.\n',
        jsonSchemaExamples: [
          '"**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network,\nbased on free/libre software!*\\r\\n\\r\\n**Animation Produced by:** [LILA](https://libreart.info) - [ZeMarmot Team](https://film.zemarmot.net)\\r\\n\n*Directed by* Aryeom\\r\\n*Assistant* Jehan\\r\\n**Licence**: [CC-By-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)\\r\\n\\r\\n\n**Sponsored by** [Framasoft](https://framasoft.org)\\r\\n\\r\\n**Music**: [Red Step Forward](http://play.dogmazic.net/song.php?song_id=52491) - CC-By Ken Bushima\\r\\n\\r\\n\n**Movie Clip**: [Caminades 3: Llamigos](http://www.caminandes.com/) CC-By Blender Institute\\r\\n\\r\\n**Video sources**: https://gitlab.gnome.org/Jehan/what-is-peertube/"\n',
        ],
      }),
    ),
    support: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description: 'A text tell the audience how to support the video creator',
        jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
    channel: Schema.optionalKey(VideoChannelSchema),
    account: Schema.optionalKey(AccountSchema),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(5))
        .annotate({ jsonSchemaExamples: [['flowers', 'gardening']] }),
    ),
    commentsPolicy: Schema.optionalKey(VideoCommentsPolicyConstantSchema),
    downloadEnabled: Schema.optionalKey(Schema.Boolean),
    inputFileUpdatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Latest input file update. Null if the file has never been replaced since the original upload',
      }),
    ),
    trackerUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate(
        {
          description:
            'WebTorrent (`ws://` or `wss://`) and BitTorrent (`http://` or `https://`) trackers of the video\n',
          jsonSchemaExamples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        },
      ),
    ),
    files: Schema.optionalKey(
      Schema.Array(VideoFileSchema).annotate({
        description:
          'Web compatible video files. If Web Video is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
      }),
    ),
    streamingPlaylists: Schema.optionalKey(
      Schema.Array(VideoStreamingPlaylistsSchema).annotate({
        description:
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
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

export type VideoDetails = Schema.Schema.Type<typeof VideoDetailsSchema>

export const FileRedundancyInformationSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  fileUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  strategy: Schema.optionalKey(
    Schema.Literals(['manual', 'most-views', 'trending', 'recently-added']),
  ),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type FileRedundancyInformation = Schema.Schema.Type<typeof FileRedundancyInformationSchema>

export const VideoRedundancySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  uuid: Schema.optionalKey(UUIDv4Schema),
  redundancies: Schema.optionalKey(
    Schema.Struct({
      streamingPlaylists: Schema.optionalKey(Schema.Array(FileRedundancyInformationSchema)),
    }),
  ),
})

export type VideoRedundancy = Schema.Schema.Type<typeof VideoRedundancySchema>

export const BlocklistSubscriptionSummarySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type BlocklistSubscriptionSummary = Schema.Schema.Type<
  typeof BlocklistSubscriptionSummarySchema
>

export const AccountBlockSchema = Schema.Struct({
  byAccount: Schema.optionalKey(AccountSchema),
  blockedAccount: Schema.optionalKey(AccountSchema),
  blocklistSubscription: Schema.optionalKey(Schema.NullOr(BlocklistSubscriptionSummarySchema)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AccountBlock = Schema.Schema.Type<typeof AccountBlockSchema>

export const ServerBlockSchema = Schema.Struct({
  byAccount: Schema.optionalKey(AccountSchema),
  blockedServer: Schema.optionalKey(
    Schema.Struct({
      host: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      ),
    }),
  ),
  blocklistSubscription: Schema.optionalKey(Schema.NullOr(BlocklistSubscriptionSummarySchema)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ServerBlock = Schema.Schema.Type<typeof ServerBlockSchema>

export const BlocklistSubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  mutedAccountsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  mutedServersCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  lastSyncAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type BlocklistSubscription = Schema.Schema.Type<typeof BlocklistSubscriptionSchema>

export const BlocklistLogSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  action: Schema.optionalKey(Schema.Literals(['add', 'delete'])),
  target: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type BlocklistLog = Schema.Schema.Type<typeof BlocklistLogSchema>

export const AutoMuteListSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  actions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literals(['block', 'unblock'])),
        target: Schema.optionalKey(Schema.String),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  ),
})

export type AutoMuteList = Schema.Schema.Type<typeof AutoMuteListSchema>

export const CommentAutoTagPoliciesSchema = Schema.Struct({
  review: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Auto tags that automatically set the comment in review state',
    }),
  ),
})

export type CommentAutoTagPolicies = Schema.Schema.Type<typeof CommentAutoTagPoliciesSchema>

export const VideoAutoTagPoliciesSchema = Schema.Struct({
  autoBlock: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Auto tags that will automatically block videos matching these tags',
    }),
  ),
})

export type VideoAutoTagPolicies = Schema.Schema.Type<typeof VideoAutoTagPoliciesSchema>

export const AutomaticTagAvailableSchema = Schema.Struct({
  available: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ description: 'tag name' })),
        type: Schema.optionalKey(Schema.Literals(['core', 'watched-words-list'])),
      }),
    ).annotate({
      description:
        'Available auto tags that can be used to filter objects or set a comment in review state',
    }),
  ),
})

export type AutomaticTagAvailable = Schema.Schema.Type<typeof AutomaticTagAvailableSchema>

export const VideoImportStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4, 5, 6]).annotate({
      description:
        'The video import state (Pending = `1`, Success = `2`, Failed = `3`, Rejected = `4`, Cancelled = `5`, Processing = `6`)\n',
    }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Pending'] })),
})

export type VideoImportStateConstant = Schema.Schema.Type<typeof VideoImportStateConstantSchema>

export const AddVideoPasswordsSchema = Schema.Array(Schema.Unknown).check(
  Schema.isMaxLength(100),
  Schema.isUnique(),
)

export type AddVideoPasswords = Schema.Schema.Type<typeof AddVideoPasswordsSchema>

export const VideoUploadRequestCommonSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 120, {
      expected: 'a string of at most 120 characters',
    }),
  ).annotate({ description: 'Video name', jsonSchemaExamples: ['What is PeerTube?'] }),
  channelId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Channel id that will contain this video',
    jsonSchemaExamples: [3],
  }),
  privacy: Schema.optionalKey(VideoPrivacySetSchema),
  category: Schema.optionalKey(VideoCategorySetSchema),
  licence: Schema.optionalKey(VideoLicenceSetSchema),
  language: Schema.optionalKey(VideoLanguageSetSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video description',
      jsonSchemaExamples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
      ],
    }),
  ),
  waitTranscoding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not we wait transcoding before publish the video',
    }),
  ),
  generateTranscription: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
    }),
  ),
  support: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({
      description: 'A text tell the audience how to support the video creator',
      jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
    }),
  ),
  nsfw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this video contains sensitive content',
    }),
  ),
  nsfwSummary: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'More information about the sensitive content of the video',
    }),
  ),
  nsfwFlags: Schema.optionalKey(NSFWFlagSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique())
      .annotate({
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
        jsonSchemaExamples: [['framasoft', 'peertube']],
      }),
  ),
  commentsPolicy: Schema.optionalKey(VideoCommentsPolicySetSchema),
  recommendationScope: Schema.optionalKey(VideoRecommendationScopeSetSchema),
  aiUsage: Schema.optionalKey(VideoAIUsageSetSchema),
  commercialContent: Schema.optionalKey(VideoCommercialContentSetSchema),
  downloadEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable downloading for this video' }),
  ),
  originallyPublishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the content was originally published' }),
  ),
  scheduleUpdate: Schema.optionalKey(VideoScheduledUpdateSchema),
  thumbnailfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
  ),
  previewfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  videoPasswords: Schema.optionalKey(AddVideoPasswordsSchema),
})

export type VideoUploadRequestCommon = Schema.Schema.Type<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = (() => {
  const M0 = Schema.Union([
    Schema.Struct({ targetUrl: Schema.Unknown }),
    Schema.Struct({ magnetUri: Schema.Unknown }),
    Schema.Struct({ torrentfile: Schema.Unknown }),
  ])
  const M1 = VideoUploadRequestCommonSchema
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

export type VideoCreateImport = Schema.Schema.Type<typeof VideoCreateImportSchema>

export const VideoImportSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  targetUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "remote URL where to find the import's source video",
      jsonSchemaExamples: [
        'https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d',
      ],
    }),
  ),
  magnetUri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/),
    ).annotate({ description: "magnet URI allowing to resolve the import's source video" }),
  ),
  torrentfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Torrent file containing only the video file',
    }),
  ),
  torrentName: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(VideoImportStateConstantSchema),
  error: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  video: Schema.optionalKey(Schema.NullOr(VideoSchema)),
})

export type VideoImport = Schema.Schema.Type<typeof VideoImportSchema>

export const VideoImportsListSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(VideoImportSchema).check(Schema.isMaxLength(100))),
})

export type VideoImportsList = Schema.Schema.Type<typeof VideoImportsListSchema>

export const AbuseSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['The video is a spam'] }),
  ),
  predefinedReasons: Schema.optionalKey(AbusePredefinedReasonsSchema),
  reporterAccount: Schema.optionalKey(AccountSchema),
  state: Schema.optionalKey(AbuseStateConstantSchema),
  moderationComment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Decided to ban the server since it spams us regularly'] }),
  ),
  video: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      uuid: Schema.optionalKey(UUIDv4Schema),
      shortUUID: Schema.optionalKey(ShortUUIDSchema),
      name: Schema.optionalKey(Schema.String),
      nsfw: Schema.optionalKey(Schema.Boolean),
      startAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      deleted: Schema.optionalKey(Schema.Boolean),
      blacklisted: Schema.optionalKey(Schema.Boolean),
      thumbnailPath: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      thumbnails: Schema.optionalKey(
        Schema.Array(ThumbnailSchema).annotate({
          description: '**PeerTube >= 8.1** Array of thumbnails for the video',
        }),
      ),
      channel: Schema.optionalKey(VideoChannelSchema),
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Abuse = Schema.Schema.Type<typeof AbuseSchema>

export const AbuseMessageSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ),
  ),
  byModerator: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  account: Schema.optionalKey(AccountSummarySchema),
})

export type AbuseMessage = Schema.Schema.Type<typeof AbuseMessageSchema>

export const VideoBlacklistSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for the block (public)' }),
  ),
  internalNote: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note for moderators/admins' }),
  ),
  unfederated: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '- `1`: manual block - `2`: automatic block by instance policy - `3`: automatic block by auto-tag policy\n',
    }),
  ),
  video: Schema.optionalKey(VideoSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type VideoBlacklist = Schema.Schema.Type<typeof VideoBlacklistSchema>

export const VideoBlacklistCreateSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for the block (public)' }),
  ),
  unfederate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to unfederate the video' }),
  ),
  internalNote: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note for moderators/admins' }),
  ),
})

export type VideoBlacklistCreate = Schema.Schema.Type<typeof VideoBlacklistCreateSchema>

export const VideoBlacklistUpdateSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for the block (displayed publicly)' }),
  ),
  internalNote: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note for moderators/admins' }),
  ),
})

export type VideoBlacklistUpdate = Schema.Schema.Type<typeof VideoBlacklistUpdateSchema>

export const ChangeOwnershipStateSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
})

export type ChangeOwnershipState = Schema.Schema.Type<typeof ChangeOwnershipStateSchema>

export const ChangeOwnershipSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(ChangeOwnershipStateSchema),
      label: Schema.optionalKey(Schema.String),
    }),
  ),
  initiatorAccount: Schema.optionalKey(AccountSchema),
  nextOwnerAccount: Schema.optionalKey(AccountSchema),
  video: Schema.optionalKey(VideoSummarySchema),
  videoChannel: Schema.optionalKey(VideoChannelSummarySchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Representation of a ownership change' })

export type ChangeOwnership = Schema.Schema.Type<typeof ChangeOwnershipSchema>

export const VideoPlaylistSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  uuid: Schema.optionalKey(UUIDv4Schema),
  shortUUID: Schema.optionalKey(ShortUUIDSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ),
  ),
  isLocal: Schema.optionalKey(Schema.Boolean),
  videosLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  thumbnailPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  thumbnails: Schema.optionalKey(
    Schema.Array(ThumbnailSchema).annotate({
      description: '**PeerTube >= 8.1** Array of thumbnails for the playlist',
    }),
  ),
  privacy: Schema.optionalKey(VideoPlaylistPrivacyConstantSchema),
  type: Schema.optionalKey(VideoPlaylistTypeConstantSchema),
  ownerAccount: Schema.optionalKey(AccountSummarySchema),
  videoChannel: Schema.optionalKey(VideoChannelSummarySchema),
  videoChannelPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Position of the playlist in the channel',
    }),
  ),
})

export type VideoPlaylist = Schema.Schema.Type<typeof VideoPlaylistSchema>

export const VideoCommentSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Text of the comment',
      jsonSchemaExamples: ['This video is wonderful!'],
    }),
  ),
  threadId: Schema.optionalKey(IdSchema),
  inReplyToCommentId: Schema.optionalKey(Schema.NullOr(IdSchema)),
  videoId: Schema.optionalKey(Schema.Unknown),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  isDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  heldForReview: Schema.optionalKey(Schema.Boolean),
  totalRepliesFromVideoAuthor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  totalReplies: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  account: Schema.optionalKey(AccountSchema),
})

export type VideoComment = Schema.Schema.Type<typeof VideoCommentSchema>

type VideoCommentThreadTreeType = {
  comment?: Schema.Schema.Type<typeof VideoCommentSchema>
  children?: readonly VideoCommentThreadTreeType[]
  totalChildren?: number
}

export const VideoCommentThreadTreeSchema: Schema.Codec<VideoCommentThreadTreeType, unknown> =
  Schema.Struct({
    comment: Schema.optionalKey(VideoCommentSchema),
    children: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => VideoCommentThreadTreeSchema)).annotate({
        description:
          'Direct replies of `comment`. The server truncates the tree in depth (see the `maxDepth` parameter) and in width, so this array may contain less elements than `totalChildren`. Missing replies can be fetched using `GET /api/v1/videos/{id}/comments/{commentId}/replies`\n',
      }),
    ),
    totalChildren: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Total number of direct replies of `comment` the current user can see',
      }),
    ),
  })

export type VideoCommentThreadTree = Schema.Schema.Type<typeof VideoCommentThreadTreeSchema>

export const VideoCommentForOwnerOrAdminSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  url: Schema.optionalKey(Schema.Unknown),
  text: Schema.optionalKey(Schema.Unknown),
  heldForReview: Schema.optionalKey(Schema.Unknown),
  threadId: Schema.optionalKey(IdSchema),
  inReplyToCommentId: Schema.optionalKey(Schema.Unknown),
  createdAt: Schema.optionalKey(Schema.Unknown),
  updatedAt: Schema.optionalKey(Schema.Unknown),
  account: Schema.optionalKey(AccountSchema),
  video: Schema.optionalKey(VideoInfoSchema),
  automaticTags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type VideoCommentForOwnerOrAdmin = Schema.Schema.Type<
  typeof VideoCommentForOwnerOrAdminSchema
>

export const StoryboardSchema = Schema.Struct({
  storyboardPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  fileUrl: Schema.optionalKey(Schema.String.annotate({ description: '**PeerTube >= 7.1**' })),
  totalHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  spriteHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  spriteWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  spriteDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Storyboard = Schema.Schema.Type<typeof StoryboardSchema>

export const VideoCaptionSchema = Schema.Struct({
  language: Schema.optionalKey(VideoConstantStringLanguageSchema),
  automaticallyGenerated: Schema.optionalKey(Schema.Boolean),
  captionPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  fileUrl: Schema.optionalKey(Schema.String.annotate({ description: '**PeerTube >= 7.1**' })),
  m3u8Url: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type VideoCaption = Schema.Schema.Type<typeof VideoCaptionSchema>

export const VideoChaptersSchema = Schema.Struct({
  chapters: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String),
      timecode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export type VideoChapters = Schema.Schema.Type<typeof VideoChaptersSchema>

export const PodcastChaptersSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.2.0'] })),
  chapters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        startTime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the chapter, in seconds',
          }),
        ),
        title: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({
  description:
    'Podcasting 2.0 JSON chapters, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/examples/chapters/jsonChapters.md',
})

export type PodcastChapters = Schema.Schema.Type<typeof PodcastChaptersSchema>

export const VideoSourceSchema = Schema.Struct({
  inputFilename: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uploaded/imported filename' }),
  ),
  fileDownloadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**PeerTube >= 6.1** If enabled by the admin, the video source file is kept on the server and can be downloaded by the owner',
    }),
  ),
  resolution: Schema.optionalKey(
    VideoResolutionConstantSchema.annotate({ description: '**PeerTube >= 6.1**' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**PeerTube >= 6.1** Video file size in bytes',
    }),
  ),
  fps: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Frames per second of the video file',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**PeerTube >= 6.1** Video stream width',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**PeerTube >= 6.1** Video stream height',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type VideoSource = Schema.Schema.Type<typeof VideoSourceSchema>

export const ActorInfoSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
})

export type ActorInfo = Schema.Schema.Type<typeof ActorInfoSchema>

export const VideoStatsUserAgentDeviceSchema = Schema.Literals([
  'console',
  'embedded',
  'mobile',
  'smarttv',
  'tablet',
  'wearable',
  'xr',
  'desktop',
])

export type VideoStatsUserAgentDevice = Schema.Schema.Type<typeof VideoStatsUserAgentDeviceSchema>

export const UserViewingVideoSchema = Schema.Struct({
  currentTime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'timestamp within the video, in seconds',
    jsonSchemaExamples: [5],
  }),
  viewEvent: Schema.optionalKey(
    Schema.Literal('seek').annotate({
      description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
    }),
  ),
  device: Schema.optionalKey(
    VideoStatsUserAgentDeviceSchema.annotate({
      description:
        'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
    }),
  ),
  operatingSystem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
    }),
  ),
})

export type UserViewingVideo = Schema.Schema.Type<typeof UserViewingVideoSchema>

export const VideoStatsOverallSchema = Schema.Struct({
  averageWatchTime: Schema.optionalKey(Schema.Number),
  totalWatchTime: Schema.optionalKey(Schema.Number),
  viewersPeak: Schema.optionalKey(Schema.Number),
  totalViewers: Schema.optionalKey(Schema.Number),
  viewersPeakDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  countries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        isoCode: Schema.optionalKey(Schema.String),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  subdivisions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type VideoStatsOverall = Schema.Schema.Type<typeof VideoStatsOverallSchema>

export const VideoStatsUserAgentSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  devices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(VideoStatsUserAgentDeviceSchema),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  operatingSystem: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type VideoStatsUserAgent = Schema.Schema.Type<typeof VideoStatsUserAgentSchema>

export const VideoStatsRetentionSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        second: Schema.optionalKey(Schema.Number),
        retentionPercent: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type VideoStatsRetention = Schema.Schema.Type<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type VideoStatsTimeserie = Schema.Schema.Type<typeof VideoStatsTimeserieSchema>

export const ServerConfigSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
      defaultClientRoute: Schema.optionalKey(Schema.String),
      isNSFW: Schema.optionalKey(Schema.Boolean),
      defaultNSFWPolicy: Schema.optionalKey(Schema.String),
      serverCountry: Schema.optionalKey(Schema.String),
      defaultLanguage: Schema.optionalKey(Schema.String),
      support: Schema.optionalKey(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
      social: Schema.optionalKey(
        Schema.Struct({
          externalLink: Schema.optionalKey(Schema.String),
          mastodonLink: Schema.optionalKey(Schema.String),
          blueskyLink: Schema.optionalKey(Schema.String),
          xLink: Schema.optionalKey(Schema.String),
        }),
      ),
      customizations: Schema.optionalKey(
        Schema.Struct({
          javascript: Schema.optionalKey(Schema.String),
          css: Schema.optionalKey(Schema.String),
        }),
      ),
      avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
      banners: Schema.optionalKey(Schema.Array(ActorImageSchema)),
    }),
  ),
  search: Schema.optionalKey(
    Schema.Struct({
      remoteUri: Schema.optionalKey(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Boolean),
          anonymous: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  plugin: Schema.optionalKey(
    Schema.Struct({ registered: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  theme: Schema.optionalKey(
    Schema.Struct({ registered: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  email: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  contactForm: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  serverVersion: Schema.optionalKey(Schema.String),
  serverCommit: Schema.optionalKey(Schema.String),
  signup: Schema.optionalKey(
    Schema.Struct({
      allowed: Schema.optionalKey(Schema.Boolean),
      allowedForCurrentIP: Schema.optionalKey(Schema.Boolean),
      requiresEmailVerification: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  transcoding: Schema.optionalKey(
    Schema.Struct({
      hls: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
      web_videos: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
      enabledResolutions: Schema.optionalKey(Schema.Array(VideoResolutionSetSchema)),
    }),
  ),
  live: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      allowReplay: Schema.optionalKey(Schema.Boolean),
      dvr: Schema.optionalKey(
        Schema.Struct({
          maxWindow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                '**PeerTube >= 8.2** Max DVR window of a live, in seconds. `0` means DVR is disabled on the instance\n',
            }),
          ),
        }),
      ),
      latencySetting: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
      maxDuration: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Max duration of a live, in milliseconds. `-1` means no limit',
        }),
      ),
      maxInstanceLives: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Max number of concurrent lives on the instance. `-1` means no limit',
        }),
      ),
      maxUserLives: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Max number of concurrent lives per user. `-1` means no limit',
        }),
      ),
      transcoding: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          enabledResolutions: Schema.optionalKey(Schema.Array(VideoResolutionSetSchema)),
        }),
      ),
      rtmp: Schema.optionalKey(
        Schema.Struct({ port: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  import: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          http: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
          torrent: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
      videoChannelSynchronization: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
      users: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          resumableUpload: Schema.optionalKey(
            Schema.Struct({
              minChunkSize: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'In bytes. Minimum size of a user archive import chunk (except the last one), `0` if there is no minimum',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  export: Schema.optionalKey(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          exportExpiration: Schema.optionalKey(
            Schema.Number.annotate({ description: 'In milliseconds' }),
          ),
          maxUserVideoQuota: Schema.optionalKey(
            Schema.Number.annotate({ description: 'In bytes' }),
          ),
        }),
      ),
    }),
  ),
  autoBlacklist: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          ofUsers: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  blocklist: Schema.optionalKey(
    Schema.Struct({
      publicLog: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
      extensions: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  video: Schema.optionalKey(
    Schema.Struct({
      image: Schema.optionalKey(
        Schema.Struct({
          extensions: Schema.optionalKey(Schema.Array(Schema.String)),
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
      file: Schema.optionalKey(
        Schema.Struct({ extensions: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    }),
  ),
  videoCaption: Schema.optionalKey(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          extensions: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      videoQuota: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'In bytes',
          jsonSchemaExamples: [16810141515],
        }),
      ),
      videoQuotaDaily: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'In bytes',
          jsonSchemaExamples: [1681014151],
        }),
      ),
    }),
  ),
  trending: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({ intervalDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  tracker: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  followings: Schema.optionalKey(
    Schema.Struct({
      instance: Schema.optionalKey(
        Schema.Struct({
          autoFollowIndex: Schema.optionalKey(
            Schema.Struct({
              indexUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  federation: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  homepage: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  openTelemetry: Schema.optionalKey(
    Schema.Struct({
      metrics: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          playbackStatsInterval: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Milliseconds' }),
          ),
        }),
      ),
    }).annotate({ description: 'PeerTube >= 6.1' }),
  ),
  views: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          countViewAfter: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Milliseconds' }),
          ),
          watchingInterval: Schema.optionalKey(
            Schema.Struct({
              anonymous: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Milliseconds' }),
              ),
              users: Schema.optionalKey(Schema.Number.annotate({ description: 'Milliseconds' })),
            }),
          ),
        }),
      ),
    }).annotate({ description: 'PeerTube >= 6.1' }),
  ),
})

export type ServerConfig = Schema.Schema.Type<typeof ServerConfigSchema>

export const SendClientLogSchema = Schema.Struct({
  message: Schema.String,
  url: Schema.String.annotate({ description: 'URL of the current user page' }),
  level: Schema.Literals(['error', 'warn']),
  stackTrace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stack trace of the error if there is one' }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'User agent of the web browser that sends the message' }),
  ),
  meta: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information regarding this log' }),
  ),
})

export type SendClientLog = Schema.Schema.Type<typeof SendClientLogSchema>

export const ServerStatsSchema = Schema.Struct({
  totalUsers: Schema.optionalKey(Schema.Number),
  totalDailyActiveUsers: Schema.optionalKey(Schema.Number),
  totalWeeklyActiveUsers: Schema.optionalKey(Schema.Number),
  totalMonthlyActiveUsers: Schema.optionalKey(Schema.Number),
  totalModerators: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled total moderators stats',
    }),
  ),
  totalAdmins: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled total admins stats',
    }),
  ),
  totalLocalVideos: Schema.optionalKey(Schema.Number),
  totalLocalVideoViews: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total video views made on the instance' }),
  ),
  totalLocalVideoDownloads: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total video downloads made on the instance' }),
  ),
  totalLocalVideoComments: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total comments made by local users' }),
  ),
  totalLocalVideoFilesSize: Schema.optionalKey(Schema.Number),
  totalVideos: Schema.optionalKey(Schema.Number),
  totalVideoComments: Schema.optionalKey(Schema.Number),
  totalLocalVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalDailyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalWeeklyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalMonthlyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalPlaylists: Schema.optionalKey(Schema.Number),
  totalInstanceFollowers: Schema.optionalKey(Schema.Number),
  totalInstanceFollowing: Schema.optionalKey(Schema.Number),
  videosRedundancy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        strategy: Schema.optionalKey(Schema.String),
        totalSize: Schema.optionalKey(Schema.Number),
        totalUsed: Schema.optionalKey(Schema.Number),
        totalVideoFiles: Schema.optionalKey(Schema.Number),
        totalVideos: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  totalActivityPubMessagesProcessed: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesSuccesses: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesErrors: Schema.optionalKey(Schema.Number),
  activityPubMessagesProcessedPerSecond: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesWaiting: Schema.optionalKey(Schema.Number),
  averageRegistrationRequestResponseTimeMs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    }),
  ),
  totalRegistrationRequestsProcessed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    }),
  ),
  totalRegistrationRequests: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    }),
  ),
  averageAbuseResponseTimeMs: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
    }),
  ),
  totalAbusesProcessed: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
    }),
  ),
  totalAbuses: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
    }),
  ),
})

export type ServerStats = Schema.Schema.Type<typeof ServerStatsSchema>

export const ServerConfigAboutSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
      codeOfConduct: Schema.optionalKey(Schema.String),
      hardwareInformation: Schema.optionalKey(Schema.String),
      creationReason: Schema.optionalKey(Schema.String),
      moderationInformation: Schema.optionalKey(Schema.String),
      administrator: Schema.optionalKey(Schema.String),
      maintenanceLifetime: Schema.optionalKey(Schema.String),
      businessModel: Schema.optionalKey(Schema.String),
      support: Schema.optionalKey(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
      languages: Schema.optionalKey(Schema.Array(Schema.String)),
      categories: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
      banners: Schema.optionalKey(Schema.Array(ActorImageSchema)),
    }),
  ),
})

export type ServerConfigAbout = Schema.Schema.Type<typeof ServerConfigAboutSchema>

export const InstanceTranslationSchema = Schema.Struct({
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Locale of the web interface',
      jsonSchemaExamples: ['fr-FR'],
    }),
  ),
  shortDescription: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  terms: Schema.optionalKey(Schema.String),
  codeOfConduct: Schema.optionalKey(Schema.String),
  moderationInformation: Schema.optionalKey(Schema.String),
  administrator: Schema.optionalKey(Schema.String),
  creationReason: Schema.optionalKey(Schema.String),
  maintenanceLifetime: Schema.optionalKey(Schema.String),
  businessModel: Schema.optionalKey(Schema.String),
  hardwareInformation: Schema.optionalKey(Schema.String),
  supportText: Schema.optionalKey(Schema.String),
})

export type InstanceTranslation = Schema.Schema.Type<typeof InstanceTranslationSchema>

export const ServerConfigCustomSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
      codeOfConduct: Schema.optionalKey(Schema.String),
      creationReason: Schema.optionalKey(Schema.String),
      moderationInformation: Schema.optionalKey(Schema.String),
      administrator: Schema.optionalKey(Schema.String),
      maintenanceLifetime: Schema.optionalKey(Schema.String),
      businessModel: Schema.optionalKey(Schema.String),
      hardwareInformation: Schema.optionalKey(Schema.String),
      translations: Schema.optionalKey(
        Schema.Array(InstanceTranslationSchema).annotate({
          description:
            'Translations of the instance information. Empty fields fall back to the default instance information',
        }),
      ),
      languages: Schema.optionalKey(Schema.Array(Schema.String)),
      categories: Schema.optionalKey(Schema.Array(Schema.Number)),
      isNSFW: Schema.optionalKey(Schema.Boolean),
      defaultNSFWPolicy: Schema.optionalKey(Schema.String),
      serverCountry: Schema.optionalKey(Schema.String),
      support: Schema.optionalKey(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
      social: Schema.optionalKey(
        Schema.Struct({
          externalLink: Schema.optionalKey(Schema.String),
          mastodonLink: Schema.optionalKey(Schema.String),
          blueskyLink: Schema.optionalKey(Schema.String),
          xLink: Schema.optionalKey(Schema.String),
        }),
      ),
      defaultClientRoute: Schema.optionalKey(Schema.String),
      customizations: Schema.optionalKey(
        Schema.Struct({
          javascript: Schema.optionalKey(Schema.String),
          css: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  theme: Schema.optionalKey(Schema.Struct({ default: Schema.optionalKey(Schema.String) })),
  services: Schema.optionalKey(
    Schema.Struct({
      twitter: Schema.optionalKey(Schema.Struct({ username: Schema.optionalKey(Schema.String) })),
    }),
  ),
  cache: Schema.optionalKey(
    Schema.Struct({
      previews: Schema.optionalKey(
        Schema.Struct({ size: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      captions: Schema.optionalKey(
        Schema.Struct({ size: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  signup: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      requiresEmailVerification: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    }),
  ),
  contactForm: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  user: Schema.optionalKey(
    Schema.Struct({
      videoQuota: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [16810141515] }),
      ),
      videoQuotaDaily: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1681014151] }),
      ),
    }).annotate({ description: 'Settings that apply to new users, if registration is enabled' }),
  ),
  transcoding: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      originalFile: Schema.optionalKey(Schema.Struct({ keep: Schema.optionalKey(Schema.Boolean) })),
      allowAdditionalExtensions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
        }),
      ),
      allowAudioFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
        }),
      ),
      threads: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Amount of threads used by ffmpeg for 1 transcoding job',
        }),
      ),
      concurrency: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Amount of transcoding jobs to execute in parallel',
        }),
      ),
      profile: Schema.optionalKey(
        Schema.Literal('default').annotate({
          description:
            "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
        }),
      ),
      resolutions: Schema.optionalKey(
        Schema.Struct({
          '0p': Schema.optionalKey(Schema.Boolean),
          '144p': Schema.optionalKey(Schema.Boolean),
          '240p': Schema.optionalKey(Schema.Boolean),
          '360p': Schema.optionalKey(Schema.Boolean),
          '480p': Schema.optionalKey(Schema.Boolean),
          '720p': Schema.optionalKey(Schema.Boolean),
          '1080p': Schema.optionalKey(Schema.Boolean),
          '1440p': Schema.optionalKey(Schema.Boolean),
          '2160p': Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'Resolutions to transcode _new videos_ to' }),
      ),
      web_videos: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'Web Video specific settings',
        }),
      ),
      hls: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          splitAudioAndVideo: Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'HLS specific settings' }),
      ),
    }).annotate({ description: 'Settings pertaining to transcoding jobs' }),
  ),
  import: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          http: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
          torrent: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
      video_channel_synchronization: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
    }),
  ),
  autoBlacklist: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          ofUsers: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  blocklist: Schema.optionalKey(
    Schema.Struct({
      publicLog: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
    }),
  ),
  followers: Schema.optionalKey(
    Schema.Struct({
      instance: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          manualApproval: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  storyboard: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  defaults: Schema.optionalKey(
    Schema.Struct({
      publish: Schema.optionalKey(
        Schema.Struct({
          downloadEnabled: Schema.optionalKey(Schema.Boolean),
          commentsPolicy: Schema.optionalKey(VideoCommentsPolicySetSchema),
          recommendationScope: Schema.optionalKey(VideoRecommendationScopeSetSchema),
          privacy: Schema.optionalKey(VideoPrivacySetSchema),
          licence: Schema.optionalKey(VideoLicenceSetSchema),
        }),
      ),
      p2p: Schema.optionalKey(
        Schema.Struct({
          webapp: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
          embed: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
        }),
      ),
      player: Schema.optionalKey(Schema.Struct({ autoPlay: Schema.optionalKey(Schema.Boolean) })),
    }),
  ),
})

export type ServerConfigCustom = Schema.Schema.Type<typeof ServerConfigCustomSchema>

export const CustomHomepageSchema = Schema.Struct({ content: Schema.optionalKey(Schema.String) })

export type CustomHomepage = Schema.Schema.Type<typeof CustomHomepageSchema>

export const FollowSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  follower: Schema.optionalKey(ActorSchema),
  following: Schema.optionalKey(ActorSchema),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
    }),
  ),
  state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Follow = Schema.Schema.Type<typeof FollowSchema>

export const PredefinedAbuseReasonsSchema = Schema.Array(
  Schema.Literals([
    'violentOrAbusive',
    'hatefulOrAbusive',
    'spamOrMisleading',
    'privacy',
    'rights',
    'serverRules',
    'thumbnails',
    'captions',
  ]),
)
  .check(Schema.isMaxLength(8))
  .annotate({ description: 'Reason categories that help triage reports' })

export type PredefinedAbuseReasons = Schema.Schema.Type<typeof PredefinedAbuseReasonsSchema>

export const JobTypeSchema = Schema.Literals([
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

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const JobSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'completed', 'failed', 'waiting', 'delayed']),
  ),
  type: Schema.optionalKey(JobTypeSchema),
  data: Schema.optionalKey(Schema.Unknown),
  error: Schema.optionalKey(Schema.Unknown),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  processedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  canCancel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this job is currently running and supports cancellation',
    }),
  ),
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const AddUserResponseSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(IdSchema),
      account: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
    }),
  ),
})

export type AddUserResponse = Schema.Schema.Type<typeof AddUserResponseSchema>

export const VideoUploadRequestLegacySchema = (() => {
  const M0 = VideoUploadRequestCommonSchema
  const M1 = Schema.Struct({
    videofile: Schema.instanceOf(File).annotate({ description: 'Video file' }),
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

export type VideoUploadRequestLegacy = Schema.Schema.Type<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = (() => {
  const M0 = VideoUploadRequestCommonSchema
  const M1 = Schema.Struct({
    filename: Schema.String.annotate({
      description: 'Video filename including extension',
      jsonSchemaExamples: ['what_is_peertube.mp4'],
    }),
    thumbnailfile: Schema.optionalKey(
      Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
    ),
    previewfile: Schema.optionalKey(
      Schema.instanceOf(File).annotate({
        description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        jsonSchemaDeprecated: true,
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

export type VideoUploadRequestResumable = Schema.Schema.Type<
  typeof VideoUploadRequestResumableSchema
>

export const VideoUploadResponseSchema = Schema.Struct({
  video: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Unknown),
      uuid: Schema.optionalKey(Schema.Unknown),
      shortUUID: Schema.optionalKey(Schema.Unknown),
    }),
  ),
})

export type VideoUploadResponse = Schema.Schema.Type<typeof VideoUploadResponseSchema>

export const VideoReplaceSourceRequestResumableSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video filename including extension',
      jsonSchemaExamples: ['what_is_peertube.mp4'],
    }),
  ),
})

export type VideoReplaceSourceRequestResumable = Schema.Schema.Type<
  typeof VideoReplaceSourceRequestResumableSchema
>

export const UserImportResumableSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Archive filename including extension',
      jsonSchemaExamples: ['user-export-6-2024-02-09T10_12_11.682Z'],
    }),
  ),
})

export type UserImportResumable = Schema.Schema.Type<typeof UserImportResumableSchema>

export const CommentThreadResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total threads (included deleted ones) on this video',
    }),
  ),
  totalNotDeletedComments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total not-deleted threads (included deleted ones) on this video',
    }),
  ),
  data: Schema.optionalKey(Schema.Array(VideoCommentSchema).check(Schema.isMaxLength(100))),
})

export type CommentThreadResponse = Schema.Schema.Type<typeof CommentThreadResponseSchema>

export const CommentThreadPostResponseSchema = Schema.Struct({
  comment: Schema.optionalKey(VideoCommentSchema),
})

export type CommentThreadPostResponse = Schema.Schema.Type<typeof CommentThreadPostResponseSchema>

export const VideoTokenResponseSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      expires: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export type VideoTokenResponse = Schema.Schema.Type<typeof VideoTokenResponseSchema>

export const VideoListResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(VideoSchema).check(Schema.isMaxLength(100))),
})

export type VideoListResponse = Schema.Schema.Type<typeof VideoListResponseSchema>

export const ChannelActivityListResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        account: Schema.optionalKey(
          Schema.NullOr(AccountSummarySchema).annotate({
            description: 'The account may have been deleted',
          }),
        ),
        action: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(VideoChannelActivityActionSchema),
            label: Schema.optionalKey(Schema.String),
          }),
        ),
        targetType: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(VideoChannelActivityTargetSchema),
            label: Schema.optionalKey(Schema.String),
          }),
        ),
        details: Schema.optionalKey(Schema.Unknown),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        channel: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(IdSchema),
            name: Schema.optionalKey(Schema.String),
            displayName: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ),
          }),
        ),
        video: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              name: Schema.optionalKey(Schema.String),
              uuid: Schema.optionalKey(UUIDv4Schema),
              shortUUID: Schema.optionalKey(ShortUUIDSchema),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              isLive: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        ),
        videoImport: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              name: Schema.optionalKey(Schema.String),
              uuid: Schema.optionalKey(UUIDv4Schema),
              shortUUID: Schema.optionalKey(ShortUUIDSchema),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              targetUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        ),
        playlist: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              name: Schema.optionalKey(Schema.String),
              uuid: Schema.optionalKey(UUIDv4Schema),
              shortUUID: Schema.optionalKey(ShortUUIDSchema),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        ),
        channelSync: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              externalChannelUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        ),
      }),
    ),
  ),
})

export type ChannelActivityListResponse = Schema.Schema.Type<
  typeof ChannelActivityListResponseSchema
>

export const NotificationSettingValueSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
})

export type NotificationSettingValue = Schema.Schema.Type<typeof NotificationSettingValueSchema>

export const UserNotificationSettingsSchema = Schema.Struct({
  abuseAsModerator: Schema.optionalKey(NotificationSettingValueSchema),
  videoAutoBlacklistAsModerator: Schema.optionalKey(NotificationSettingValueSchema),
  newUserRegistration: Schema.optionalKey(NotificationSettingValueSchema),
  newVideoFromSubscription: Schema.optionalKey(NotificationSettingValueSchema),
  blacklistOnMyVideo: Schema.optionalKey(NotificationSettingValueSchema),
  myVideoPublished: Schema.optionalKey(NotificationSettingValueSchema),
  myVideoImportFinished: Schema.optionalKey(NotificationSettingValueSchema),
  commentMention: Schema.optionalKey(NotificationSettingValueSchema),
  newCommentOnMyVideo: Schema.optionalKey(NotificationSettingValueSchema),
  newFollow: Schema.optionalKey(NotificationSettingValueSchema),
  newInstanceFollower: Schema.optionalKey(NotificationSettingValueSchema),
  autoInstanceFollowing: Schema.optionalKey(NotificationSettingValueSchema),
  abuseStateChange: Schema.optionalKey(NotificationSettingValueSchema),
  abuseNewMessage: Schema.optionalKey(NotificationSettingValueSchema),
  newPeerTubeVersion: Schema.optionalKey(NotificationSettingValueSchema),
  newPluginVersion: Schema.optionalKey(NotificationSettingValueSchema),
  myVideoStudioEditionFinished: Schema.optionalKey(NotificationSettingValueSchema),
  myVideoTranscriptionGenerated: Schema.optionalKey(NotificationSettingValueSchema),
})

export type UserNotificationSettings = Schema.Schema.Type<typeof UserNotificationSettingsSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  username: Schema.optionalKey(UsernameSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The user email' }),
  ),
  emailVerified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Has the user confirmed their email address?' }),
  ),
  nsfwPolicy: Schema.optionalKey(NSFWPolicySchema),
  nsfwFlagsDisplayed: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsHidden: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsWarned: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsBlurred: Schema.optionalKey(NSFWFlagSchema),
  aiUsagesHidden: Schema.optionalKey(
    Schema.Array(VideoAIUsageSetSchema).annotate({
      description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
    }),
  ),
  adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
  autoPlayNextVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Automatically start playing the upcoming video after the currently playing video',
    }),
  ),
  autoPlayNextVideoPlaylist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Automatically start playing the video on the playlist after the currently playing video',
    }),
  ),
  autoPlayVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically start playing the video on the watch page',
    }),
  ),
  p2pEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to enable P2P in the player or not' }),
  ),
  videosHistoryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to keep track of watched history or not' }),
  ),
  videoLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of languages to filter videos down to',
    }),
  ),
  videoCategories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description: 'list of categories to filter videos down to (`null` means all categories)',
    }),
  ),
  videoLive: Schema.optionalKey(
    Schema.Literals(['true', 'false', 'both']).annotate({
      description: 'filter videos down to lives (`true`), VODs (`false`) or display both',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'default language for this user' }),
  ),
  videoQuota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
  videoQuotaDaily: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user daily video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(UserRoleSchema),
      label: Schema.optionalKey(Schema.Literals(['User', 'Moderator', 'Administrator'])),
    }),
  ),
  theme: Schema.optionalKey(Schema.String.annotate({ description: 'Theme enabled by this user' })),
  account: Schema.optionalKey(AccountSchema),
  notificationSettings: Schema.optionalKey(UserNotificationSettingsSchema),
  videoChannels: Schema.optionalKey(Schema.Array(VideoChannelSchema)),
  blocked: Schema.optionalKey(Schema.Boolean),
  blockedReason: Schema.optionalKey(Schema.String),
  noInstanceConfigWarningModal: Schema.optionalKey(Schema.Boolean),
  noAccountSetupWarningModal: Schema.optionalKey(Schema.Boolean),
  noWelcomeModal: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.optionalKey(Schema.String),
  pluginAuth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auth plugin to use to authenticate the user' }),
  ),
  lastLoginDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  twoFactorEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has enabled two-factor authentication or not',
    }),
  ),
  newFeaturesInfoRead: Schema.optionalKey(
    Schema.Number.annotate({ description: 'New features information the user has read' }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserWithStatsSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    videosCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of videos published' }),
    ),
    abusesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Count of reports/abuses of which the user is a target',
      }),
    ),
    abusesAcceptedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
      }),
    ),
    abusesCreatedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Count of reports/abuses created by the user',
      }),
    ),
    videoCommentsCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of comments published' }),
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

export type UserWithStats = Schema.Schema.Type<typeof UserWithStatsSchema>

export const AddUserSchema = Schema.Struct({
  username: UsernameSchema,
  password: PasswordSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The user email' }),
  videoQuota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
  videoQuotaDaily: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user daily video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
  channelName: Schema.optionalKey(UsernameChannelSchema),
  role: UserRoleSchema,
  adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
  currentPassword: Schema.optionalKey(
    CurrentPasswordSchema.annotate({
      description:
        'Required to create an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)',
    }),
  ),
})

export type AddUser = Schema.Schema.Type<typeof AddUserSchema>

export const UpdateUserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The updated email of the user' }),
  ),
  emailVerified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set the email as verified' }),
  ),
  videoQuota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The updated video quota of the user in bytes',
    }),
  ),
  videoQuotaDaily: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The updated daily video quota of the user in bytes',
    }),
  ),
  pluginAuth: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The auth plugin to use to authenticate the user',
      jsonSchemaExamples: ['peertube-plugin-auth-saml2'],
    }),
  ),
  role: Schema.optionalKey(UserRoleSchema),
  adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
  password: Schema.optionalKey(PasswordSchema),
  currentPassword: Schema.optionalKey(
    CurrentPasswordSchema.annotate({
      description:
        'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
    }),
  ),
})

export type UpdateUser = Schema.Schema.Type<typeof UpdateUserSchema>

export const UpdateMeSchema = Schema.Struct({
  password: Schema.optionalKey(PasswordSchema),
  currentPassword: Schema.optionalKey(PasswordSchema),
  email: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'new email used for login and service communications' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'new name of the user in its representations' }),
  ),
  nsfwPolicy: Schema.optionalKey(
    Schema.Literals(['true', 'false', 'both']).annotate({ description: 'new NSFW display policy' }),
  ),
  nsfwFlagsDisplayed: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsHidden: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsWarned: Schema.optionalKey(NSFWFlagSchema),
  nsfwFlagsBlurred: Schema.optionalKey(NSFWFlagSchema),
  aiUsagesHidden: Schema.optionalKey(
    Schema.Array(VideoAIUsageSetSchema).annotate({
      description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
    }),
  ),
  p2pEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to enable P2P in the player or not' }),
  ),
  autoPlayVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing videos automatically',
    }),
  ),
  autoPlayNextVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing following videos automatically',
    }),
  ),
  autoPlayNextVideoPlaylist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing following playlist videos automatically',
    }),
  ),
  videosHistoryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to keep track of watched history or not' }),
  ),
  videoLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of languages to filter videos down to',
    }),
  ),
  videoCategories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description: 'list of categories to filter videos down to (`null` means all categories)',
    }),
  ),
  videoLive: Schema.optionalKey(
    Schema.Literals(['true', 'false', 'both']).annotate({
      description: 'filter videos down to lives (`true`), VODs (`false`) or display both',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'default language for this user' }),
  ),
  theme: Schema.optionalKey(Schema.String),
  noInstanceConfigWarningModal: Schema.optionalKey(Schema.Boolean),
  noAccountSetupWarningModal: Schema.optionalKey(Schema.Boolean),
  noWelcomeModal: Schema.optionalKey(Schema.Boolean),
})

export type UpdateMe = Schema.Schema.Type<typeof UpdateMeSchema>

export const GetMeVideoRatingSchema = Schema.Struct({
  id: IdSchema,
  rating: Schema.Literals(['like', 'dislike', 'none']).annotate({
    description: 'Rating of the video',
  }),
})

export type GetMeVideoRating = Schema.Schema.Type<typeof GetMeVideoRatingSchema>

export const VideoRatingSchema = Schema.Struct({
  video: VideoSchema,
  rating: Schema.Literals(['like', 'dislike', 'none']).annotate({
    description: 'Rating of the video',
  }),
})

export type VideoRating = Schema.Schema.Type<typeof VideoRatingSchema>

export const RegisterUserSchema = Schema.Struct({
  username: UsernameSchema.annotate({
    description: 'immutable name of the user, used to find or mention its actor',
  }),
  password: PasswordSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'email of the user, used for login or service communications' }),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'editable name of the user, displayed in its representations' }),
  ),
  channel: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(UsernameChannelSchema),
      displayName: Schema.optionalKey(Schema.String),
    }).annotate({
      description: 'channel base information used to create the first channel of the user',
    }),
  ),
  signupClient: Schema.optionalKey(
    Schema.Literal('peertube-app').annotate({
      description:
        '**PeerTube >= 9.0** Client used to sign up. If set, links of the verification and registration accepted emails\nmake the web client propose to open this client\n',
    }),
  ),
})

export type RegisterUser = Schema.Schema.Type<typeof RegisterUserSchema>

export const UserRegistrationRequestSchema = (() => {
  const M0 = RegisterUserSchema
  const M1 = Schema.Struct({
    registrationReason: Schema.String.annotate({
      description: 'reason for the user to register on the instance',
    }),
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

export type UserRegistrationRequest = Schema.Schema.Type<typeof UserRegistrationRequestSchema>

export const UserRegistrationAcceptOrRejectSchema = Schema.Struct({
  moderationResponse: Schema.String.annotate({
    description: 'Moderation response to send to the user',
  }),
  preventEmailDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set it to true if you don't want PeerTube to send an email to the user",
    }),
  ),
})

export type UserRegistrationAcceptOrReject = Schema.Schema.Type<
  typeof UserRegistrationAcceptOrRejectSchema
>

export const AuditLogActionSchema = Schema.Literals(['create', 'update', 'delete'])

export type AuditLogAction = Schema.Schema.Type<typeof AuditLogActionSchema>

export const AuditLogEntityTypeSchema = Schema.Literals([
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

export type AuditLogEntityType = Schema.Schema.Type<typeof AuditLogEntityTypeSchema>

export const AuditLogSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  action: Schema.optionalKey(AuditLogActionSchema),
  entityType: Schema.optionalKey(AuditLogEntityTypeSchema),
  entityId: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Id of the audited entity, `null` for the instance configuration',
    }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            '`null` if the user has been deleted, for remote actors or for entries imported from the legacy audit log files',
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Username at the time of the action, or the actor handle for remote actors',
        }),
      ),
    }),
  ),
  ip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'IP address of the request, anonymized if `log.anonymize_ip` is enabled',
    }),
  ),
  entity: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Snapshot of the entity after the action (before the action for deletions)',
    }),
  ),
  changes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Struct({
          old: Schema.optionalKey(Schema.Unknown),
          new: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ).annotate({
      description:
        'Only for updates. Keys are dot-separated paths of the changed entity attributes',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Same as `createdAt`. Field of the format used before audit logs were stored in the database',
      jsonSchemaDeprecated: true,
    }),
  ),
  level: Schema.optionalKey(
    Schema.Literal('audit').annotate({
      description: 'Field of the format used before audit logs were stored in the database',
      jsonSchemaDeprecated: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON string containing the `user`, `domain` (entity type), `action`, `entityId`, `ip` and `changes` of the entry, and the properties of the audited entity.\nField of the format used before audit logs were stored in the database\n',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const UserRegistrationStateSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
})

export type UserRegistrationState = Schema.Schema.Type<typeof UserRegistrationStateSchema>

export const UserRegistrationSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(UserRegistrationStateSchema),
      label: Schema.optionalKey(Schema.String),
    }),
  ),
  registrationReason: Schema.optionalKey(Schema.String),
  moderationResponse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  username: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  emailVerified: Schema.optionalKey(Schema.Boolean),
  accountDisplayName: Schema.optionalKey(Schema.String),
  channelHandle: Schema.optionalKey(Schema.String),
  channelDisplayName: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ id: Schema.optionalKey(IdSchema) })).annotate({
      description:
        'If the registration has been accepted, this is a partial user object created by the registration',
    }),
  ),
})

export type UserRegistration = Schema.Schema.Type<typeof UserRegistrationSchema>

export const OAuthClientSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/\/^[a-z0-9]$\//),
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/\/^[a-zA-Z0-9]$\//),
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] }),
  ),
})

export type OAuthClient = Schema.Schema.Type<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = (() => {
  const M0 = OAuthClientSchema
  const M1 = Schema.Struct({
    grant_type: Schema.optionalKey(Schema.Literal('password')),
    username: Schema.optionalKey(UsernameSchema),
    password: Schema.optionalKey(PasswordSchema),
    externalAuthToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If you want to authenticate using an external authentication token you got from an auth plugin (like `peertube-plugin-auth-openid-connect` for example) instead of a password or a refresh token, provide it here.',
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

export type OAuthTokenPassword = Schema.Schema.Type<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = (() => {
  const M0 = OAuthClientSchema
  const M1 = Schema.Struct({
    grant_type: Schema.optionalKey(Schema.Literal('refresh_token')),
    refresh_token: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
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

export type OAuthTokenRefreshToken = Schema.Schema.Type<typeof OAuthTokenRefreshTokenSchema>

export const VideoChannelEditSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'Channel display name' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Channel description' }),
  ),
  support: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'How to support/fund the channel' }),
  ),
  publicEmail: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'Public email visible in podcast RSS feeds' }),
  ),
})

export type VideoChannelEdit = Schema.Schema.Type<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = (() => {
  const M0 = VideoChannelEditSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      UsernameChannelSchema.annotate({ description: 'username of the channel to create' }),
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

export type VideoChannelCreate = Schema.Schema.Type<typeof VideoChannelCreateSchema>

export const VideoChannelUpdateSchema = (() => {
  const M0 = VideoChannelEditSchema
  const M1 = Schema.Struct({
    bulkVideosSupportUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Update the support field for all videos of this channel',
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

export type VideoChannelUpdate = Schema.Schema.Type<typeof VideoChannelUpdateSchema>

export const VideoChannelListSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = VideoChannelSchema
        const M1 = ActorSchema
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
      })(),
    ),
  ),
})

export type VideoChannelList = Schema.Schema.Type<typeof VideoChannelListSchema>

export const ImportVideosInChannelCreateSchema = Schema.Struct({
  externalChannelUrl: Schema.String.annotate({
    jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'],
  }),
  videoChannelSyncId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
    }),
  ),
})

export type ImportVideosInChannelCreate = Schema.Schema.Type<
  typeof ImportVideosInChannelCreateSchema
>

export const VideoChannelSyncSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ),
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PROCESSING'] })),
    }),
  ),
  externalChannelUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastSyncAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  channel: Schema.optionalKey(VideoChannelSchema),
  videoPrivacy: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Default privacy of videos imported by this synchronization',
    }),
  ),
})

export type VideoChannelSync = Schema.Schema.Type<typeof VideoChannelSyncSchema>

export const VideoChannelSyncListSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(VideoChannelSyncSchema)),
})

export type VideoChannelSyncList = Schema.Schema.Type<typeof VideoChannelSyncListSchema>

export const VideoChannelSyncCreateSchema = Schema.Struct({
  externalChannelUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  videoChannelId: Schema.optionalKey(IdSchema),
  videoPrivacy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Privacy of imported videos (1 = PUBLIC, 2 = UNLISTED, 3 = PRIVATE, 4 = INTERNAL).\nPassword protected privacy is not supported\n',
    }),
  ),
})

export type VideoChannelSyncCreate = Schema.Schema.Type<typeof VideoChannelSyncCreateSchema>

export const MRSSPeerLinkSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('application/x-bittorrent')),
})

export type MRSSPeerLink = Schema.Schema.Type<typeof MRSSPeerLinkSchema>

export const MRSSGroupContentSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
  framerate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lang: Schema.optionalKey(Schema.String),
})

export type MRSSGroupContent = Schema.Schema.Type<typeof MRSSGroupContentSchema>

export const VideoCommentsForXMLSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    guid: Schema.optionalKey(Schema.String),
    pubDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'content:encoded': Schema.optionalKey(Schema.String),
    'dc:creator': Schema.optionalKey(Schema.String),
  }),
)

export type VideoCommentsForXML = Schema.Schema.Type<typeof VideoCommentsForXMLSchema>

export const VideosForXMLSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'video watch page URL',
      }),
    ),
    guid: Schema.optionalKey(Schema.String.annotate({ description: 'video canonical URL' })),
    pubDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'video publication date' }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'video description' })),
    'content:encoded': Schema.optionalKey(
      Schema.String.annotate({ description: 'video description' }),
    ),
    'dc:creator': Schema.optionalKey(
      Schema.String.annotate({ description: 'publisher user name' }),
    ),
    'media:category': Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'video category (MRSS)' }),
    ),
    'media:community': Schema.optionalKey(
      Schema.Struct({
        'media:statistics': Schema.optionalKey(
          Schema.Struct({ views: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
        ),
      }).annotate({
        description:
          'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
      }),
    ),
    'media:embed': Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'video embed path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:player': Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'video watch path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:thumbnail': Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    'media:title': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      }),
    ),
    'media:description': Schema.optionalKey(Schema.String),
    'media:rating': Schema.optionalKey(
      Schema.Literals(['nonadult', 'adult']).annotate({
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
      }),
    ),
    enclosure: Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        type: Schema.optionalKey(Schema.Literal('application/x-bittorrent')),
        length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }).annotate({ description: 'main streamable file for the video' }),
    ),
    'media:group': Schema.optionalKey(
      Schema.Array(Schema.Union([MRSSPeerLinkSchema, MRSSGroupContentSchema])).annotate({
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      }),
    ),
  }),
)

export type VideosForXML = Schema.Schema.Type<typeof VideosForXMLSchema>

export const NotificationTypeSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, 32, 33, 34,
]).annotate({
  description:
    'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
})

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const NewFeatureInfoTypeSchema = Schema.Literal(1).annotate({
  description:
    'Represent a new feature that can be displayed to inform users. One of the following values:\n\n  - `1` CHANNEL_COLLABORATION\n',
})

export type NewFeatureInfoType = Schema.Schema.Type<typeof NewFeatureInfoTypeSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  type: Schema.optionalKey(NotificationTypeSchema),
  read: Schema.optionalKey(Schema.Boolean),
  video: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = VideoInfoSchema
        const M1 = Schema.Struct({ channel: Schema.optionalKey(ActorInfoSchema) })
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
      })(),
    ),
  ),
  videoImport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        video: Schema.optionalKey(Schema.NullOr(VideoInfoSchema)),
        torrentName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        magnetUri: Schema.optionalKey(Schema.Unknown),
        targetUri: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
        ),
      }),
    ),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        threadId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        video: Schema.optionalKey(VideoInfoSchema),
        account: Schema.optionalKey(ActorInfoSchema),
        heldForReview: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  videoAbuse: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        video: Schema.optionalKey(VideoInfoSchema),
      }),
    ),
  ),
  videoBlacklist: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        video: Schema.optionalKey(VideoInfoSchema),
      }),
    ),
  ),
  account: Schema.optionalKey(Schema.NullOr(ActorInfoSchema)),
  actorFollow: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        follower: Schema.optionalKey(ActorInfoSchema),
        state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
        following: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(Schema.Literals(['account', 'channel', 'instance'])),
            name: Schema.optionalKey(Schema.String),
            displayName: Schema.optionalKey(Schema.String),
            host: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationListResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(NotificationSchema).check(Schema.isMaxLength(100))),
})

export type NotificationListResponse = Schema.Schema.Type<typeof NotificationListResponseSchema>

export const PluginSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([1, 2]).annotate({ description: '- `1`: PLUGIN\n- `2`: THEME\n' }),
  ),
  latestVersion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0.3'] })),
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0.1'] })),
  enabled: Schema.optionalKey(Schema.Boolean),
  uninstalled: Schema.optionalKey(Schema.Boolean),
  peertubeEngine: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.2.0'] })),
  description: Schema.optionalKey(Schema.String),
  homepage: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
      ],
    }),
  ),
  settings: Schema.optionalKey(Schema.Unknown),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const PluginResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(PluginSchema).check(Schema.isMaxLength(100))),
})

export type PluginResponse = Schema.Schema.Type<typeof PluginResponseSchema>

export const LiveVideoDVRWindowSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({
  description:
    '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
})

export type LiveVideoDVRWindow = Schema.Schema.Type<typeof LiveVideoDVRWindowSchema>

export const LiveVideoUpdateSchema = Schema.Struct({
  saveReplay: Schema.optionalKey(Schema.Boolean),
  replaySettings: Schema.optionalKey(LiveVideoReplaySettingsSchema),
  permanentLive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'User can stream multiple times in a permanent live' }),
  ),
  latencyMode: Schema.optionalKey(
    LiveVideoLatencyModeSchema.annotate({
      description: 'User can select live latency mode if enabled by the instance',
    }),
  ),
  dvrWindow: Schema.optionalKey(LiveVideoDVRWindowSchema),
  schedules: Schema.optionalKey(Schema.Array(LiveScheduleSchema).check(Schema.isMaxLength(10))),
})

export type LiveVideoUpdate = Schema.Schema.Type<typeof LiveVideoUpdateSchema>

export const LiveVideoResponseSchema = Schema.Struct({
  rtmpUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Included in the response if an appropriate token is provided',
    }),
  ),
  rtmpsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Included in the response if an appropriate token is provided',
    }),
  ),
  streamKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
    }),
  ),
  saveReplay: Schema.optionalKey(Schema.Boolean),
  replaySettings: Schema.optionalKey(LiveVideoReplaySettingsSchema),
  permanentLive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'User can stream multiple times in a permanent live' }),
  ),
  latencyMode: Schema.optionalKey(
    LiveVideoLatencyModeSchema.annotate({
      description: 'User can select live latency mode if enabled by the instance',
    }),
  ),
  dvrWindow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` means DVR is disabled.\n',
    }),
  ),
  schedules: Schema.optionalKey(Schema.Array(LiveScheduleSchema).check(Schema.isMaxLength(10))),
})

export type LiveVideoResponse = Schema.Schema.Type<typeof LiveVideoResponseSchema>

export const TokenSessionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  currentSession: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this session the current one?' }),
  ),
  loginDevice: Schema.optionalKey(Schema.String.annotate({ description: 'Device used to login' })),
  loginIP: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'IP address used to login' }),
  ),
  loginDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the login' }),
  ),
  lastActivityDevice: Schema.optionalKey(Schema.String),
  lastActivityIP: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ),
  ),
  lastActivityDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TokenSession = Schema.Schema.Type<typeof TokenSessionSchema>

export const RequestTwoFactorResponseSchema = Schema.Struct({
  otpRequest: Schema.optionalKey(
    Schema.Struct({
      requestToken: Schema.optionalKey(
        Schema.String.annotate({ description: 'The token to send to confirm this request' }),
      ),
      secret: Schema.optionalKey(Schema.String.annotate({ description: 'The OTP secret' })),
      uri: Schema.optionalKey(Schema.String.annotate({ description: 'The OTP URI' })),
    }),
  ),
})

export type RequestTwoFactorResponse = Schema.Schema.Type<typeof RequestTwoFactorResponseSchema>

export const VideoStudioCreateTaskSchema = Schema.Array(
  Schema.Union([
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('cut')),
      options: Schema.optionalKey(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-intro')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-outro')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-watermark')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('remove-segments')),
      options: Schema.optionalKey(
        Schema.Struct({
          segments: Schema.Array(
            Schema.Struct({
              start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    }),
  ]),
)

export type VideoStudioCreateTask = Schema.Schema.Type<typeof VideoStudioCreateTaskSchema>

export const LiveVideoSessionResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start date of the live session' }),
  ),
  endDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'End date of the live session' }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([1, 2, 3, 4, 5])).annotate({
      description:
        'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
    }),
  ),
  replayVideo: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number),
      uuid: Schema.optionalKey(UUIDv4Schema),
      shortUUID: Schema.optionalKey(ShortUUIDSchema),
    }).annotate({ description: 'Video replay information' }),
  ),
})

export type LiveVideoSessionResponse = Schema.Schema.Type<typeof LiveVideoSessionResponseSchema>

export const PlaybackMetricCreateSchema = Schema.Struct({
  playerMode: Schema.Literals(['p2p-media-loader', 'web-video']),
  resolution: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current player video resolution' }),
  ),
  fps: Schema.optionalKey(Schema.Number.annotate({ description: 'Current player video fps' })),
  p2pEnabled: Schema.Boolean,
  p2pPeers: Schema.optionalKey(
    Schema.Number.annotate({ description: "P2P peers connected (doesn't include WebSeed peers)" }),
  ),
  resolutionChanges: Schema.Number.annotate({
    description: 'How many resolution changes occurred since the last metric creation',
  }),
  bufferStalled: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How many times buffer has been stalled since the last metric creation',
    }),
  ),
  errors: Schema.Number.annotate({
    description: 'How many errors occurred since the last metric creation',
  }),
  downloadedBytesP2P: Schema.Number.annotate({
    description: 'How many bytes were downloaded with P2P since the last metric creation',
  }),
  downloadedBytesHTTP: Schema.Number.annotate({
    description: 'How many bytes were downloaded with HTTP since the last metric creation',
  }),
  uploadedBytesP2P: Schema.Number.annotate({
    description: 'How many bytes were uploaded with P2P since the last metric creation',
  }),
  videoId: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
})

export type PlaybackMetricCreate = Schema.Schema.Type<typeof PlaybackMetricCreateSchema>

export const RunnerRegistrationTokenSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  registrationToken: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  registeredRunnersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type RunnerRegistrationToken = Schema.Schema.Type<typeof RunnerRegistrationTokenSchema>

export const RunnerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastContact: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Version of the runner, sent when it registers or requests jobs. `null` if the runner never sent its version',
      jsonSchemaExamples: ['0.4.0'],
    }),
  ),
})

export type Runner = Schema.Schema.Type<typeof RunnerSchema>

export const RunnerVersionSchema = Schema.String.check(
  Schema.isPattern(/^\d+\.\d+\.\d+(-(rc|alpha|beta)\.\d+)?$/),
).annotate({
  description: 'Version of the runner, updated on the runner model if provided',
  jsonSchemaExamples: ['0.4.0'],
})

export type RunnerVersion = Schema.Schema.Type<typeof RunnerVersionSchema>

export const RunnerJobTypeSchema = Schema.Literals([
  'vod-web-video-transcoding',
  'vod-hls-transcoding',
  'vod-audio-merge-transcoding',
  'live-rtmp-hls-transcoding',
])

export type RunnerJobType = Schema.Schema.Type<typeof RunnerJobTypeSchema>

export const RunnerJobStateSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8]).annotate({
  description:
    'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
})

export type RunnerJobState = Schema.Schema.Type<typeof RunnerJobStateSchema>

export const RunnerJobStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(RunnerJobStateSchema),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Processing'] })),
})

export type RunnerJobStateConstant = Schema.Schema.Type<typeof RunnerJobStateConstantSchema>

export const RunnerJobPayloadSchema = Schema.Union([
  Schema.Struct({
    input: Schema.optionalKey(Schema.Struct({ videoFileUrl: Schema.optionalKey(Schema.String) })),
    output: Schema.optionalKey(
      Schema.Struct({
        resolution: Schema.optionalKey(Schema.Number),
        fps: Schema.optionalKey(Schema.Number),
      }),
    ),
  }),
  Schema.Struct({
    input: Schema.optionalKey(Schema.Struct({ videoFileUrl: Schema.optionalKey(Schema.String) })),
    output: Schema.optionalKey(
      Schema.Struct({
        resolution: Schema.optionalKey(Schema.Number),
        fps: Schema.optionalKey(Schema.Number),
      }),
    ),
  }),
  Schema.Struct({
    input: Schema.optionalKey(
      Schema.Struct({
        audioFileUrl: Schema.optionalKey(Schema.String),
        previewFileUrl: Schema.optionalKey(Schema.String),
      }),
    ),
    output: Schema.optionalKey(
      Schema.Struct({
        resolution: Schema.optionalKey(Schema.Number),
        fps: Schema.optionalKey(Schema.Number),
      }),
    ),
  }),
])

export type RunnerJobPayload = Schema.Schema.Type<typeof RunnerJobPayloadSchema>

export const RunnerJobSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDv4Schema),
  type: Schema.optionalKey(RunnerJobTypeSchema),
  state: Schema.optionalKey(RunnerJobStateConstantSchema),
  payload: Schema.optionalKey(RunnerJobPayloadSchema),
  failures: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of times a remote runner failed to process this job. After too many failures, the job in "error" state',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Error message if the job is errored' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Percentage progress' }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Job priority (less has more priority)',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(RunnerJobTypeSchema),
        state: Schema.optionalKey(RunnerJobStateConstantSchema),
        uuid: Schema.optionalKey(UUIDv4Schema),
      }),
    ).annotate({ description: 'If job has a parent job' }),
  ),
  runner: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'If job is associated to a runner' }),
  ),
})

export type RunnerJob = Schema.Schema.Type<typeof RunnerJobSchema>

export const RunnerJobAdminSchema = (() => {
  const M0 = RunnerJobSchema
  const M1 = Schema.Struct({ privatePayload: Schema.optionalKey(Schema.Struct({})) })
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

export type RunnerJobAdmin = Schema.Schema.Type<typeof RunnerJobAdminSchema>

export const WatchedWordsListsSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  listName: Schema.optionalKey(Schema.String),
  words: Schema.optionalKey(Schema.Array(Schema.String)),
  subscriptionUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'] }),
  ),
})

export type WatchedWordsLists = Schema.Schema.Type<typeof WatchedWordsListsSchema>

export const WatchedWordsSubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  importedWordsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  lastSyncAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'] }),
  ),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Literals([1, 2, 3, 4])),
      label: Schema.optionalKey(Schema.String),
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'] }),
  ),
})

export type WatchedWordsSubscription = Schema.Schema.Type<typeof WatchedWordsSubscriptionSchema>

export const VideoPasswordSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
    ),
  ),
  videoId: Schema.optionalKey(IdSchema),
})

export type VideoPassword = Schema.Schema.Type<typeof VideoPasswordSchema>

export const VideoPasswordListSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  data: Schema.optionalKey(Schema.Array(VideoPasswordSchema)),
})

export type VideoPasswordList = Schema.Schema.Type<typeof VideoPasswordListSchema>

export const VideoEmbedPrivacySchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'The video embed privacy level:\n  - `1` All allowed: anyone can embed the video\n  - `2` Allowlist: only the domains in the allowlist can embed the video\n  - `3` Remote restrictions: the remote instance has restrictions on where the video can be embedded\n  - `4` Nobody can embed this video\n',
})

export type VideoEmbedPrivacy = Schema.Schema.Type<typeof VideoEmbedPrivacySchema>

export const PlayerThemeSchema = Schema.Literals(['galaxy', 'lucide']).annotate({
  description: 'The player theme to use',
})

export type PlayerTheme = Schema.Schema.Type<typeof PlayerThemeSchema>

export const PlayerThemeChannelSettingSchema = Schema.Literals([
  'instance-default',
  'galaxy',
  'lucide',
]).annotate({
  description:
    'Player theme setting for a channel:\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
})

export type PlayerThemeChannelSetting = Schema.Schema.Type<typeof PlayerThemeChannelSettingSchema>

export const PlayerThemeVideoSettingSchema = Schema.Literals([
  'channel-default',
  'instance-default',
  'galaxy',
  'lucide',
]).annotate({
  description:
    'Player theme setting for a video:\n  - `channel-default` Use the channel default theme\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
})

export type PlayerThemeVideoSetting = Schema.Schema.Type<typeof PlayerThemeVideoSettingSchema>

export const PlayerVideoSettingsSchema = Schema.Struct({
  theme: Schema.optionalKey(PlayerThemeVideoSettingSchema),
}).annotate({ description: 'Player settings for a video' })

export type PlayerVideoSettings = Schema.Schema.Type<typeof PlayerVideoSettingsSchema>

export const PlayerChannelSettingsSchema = Schema.Struct({
  theme: Schema.optionalKey(PlayerThemeChannelSettingSchema),
}).annotate({ description: 'Player settings for a channel' })

export type PlayerChannelSettings = Schema.Schema.Type<typeof PlayerChannelSettingsSchema>

export const PlayerVideoSettingsUpdateSchema = Schema.Struct({
  theme: PlayerThemeVideoSettingSchema,
}).annotate({ description: 'Player settings update for a video' })

export type PlayerVideoSettingsUpdate = Schema.Schema.Type<typeof PlayerVideoSettingsUpdateSchema>

export const PlayerChannelSettingsUpdateSchema = Schema.Struct({
  theme: PlayerThemeChannelSettingSchema,
}).annotate({ description: 'Player settings update for a channel' })

export type PlayerChannelSettingsUpdate = Schema.Schema.Type<
  typeof PlayerChannelSettingsUpdateSchema
>

export const VideoChannelCollaboratorStateSchema = Schema.Literals([1, 2]).annotate({
  description: 'The user import state:\n  - `1`: Pending\n  - `2`: Accepted\n',
})

export type VideoChannelCollaboratorState = Schema.Schema.Type<
  typeof VideoChannelCollaboratorStateSchema
>

export const VideoChannelCollaboratorSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  account: Schema.optionalKey(AccountSummarySchema),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(VideoChannelCollaboratorStateSchema),
      label: Schema.optionalKey(Schema.String),
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Representation of a channel collaboration' })

export type VideoChannelCollaborator = Schema.Schema.Type<typeof VideoChannelCollaboratorSchema>

export const StartParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(15)))
export const SortParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })
export const SearchParamsSchema = Schema.String
export const SearchTargetParamsSchema = Schema.Literals(['local', 'search-index'])
export const MySubscriptionSortParamsSchema = Schema.Literals([
  '-id',
  '-createdAt',
  '-channelUpdatedAt',
])
export const VideosSortParamsSchema = Schema.Literals([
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
]).annotate({
  description:
    'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
})
export const VideosSearchSortParamsSchema = Schema.Literals([
  'name',
  '-duration',
  '-createdAt',
  '-publishedAt',
  '-views',
  '-likes',
  '-match',
])
export const CommentsSortParamsSchema = Schema.Literals(['-createdAt', '-totalReplies'])
export const BlacklistsSortParamsSchema = Schema.Literals([
  '-id',
  'name',
  '-duration',
  '-views',
  '-likes',
  '-dislikes',
  '-uuid',
  '-createdAt',
])
export const UsersSearchParamsSchema = Schema.String
export const UsersBlockedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const UsersRoleParamsSchema = UserRoleSchema
export const UsersSortParamsSchema = Schema.Literals(['-id', '-username', '-createdAt'])
export const AbusesSortParamsSchema = Schema.Literals(['-id', '-createdAt', '-state'])
export const VideoRedundanciesSortParamsSchema = Schema.Literal('name')
export const FollowersSortParamsSchema = Schema.Literal('createdAt')
export const RegistrationTokenSortParamsSchema = Schema.Literal('createdAt')
export const RunnerSortParamsSchema = Schema.Literal('createdAt')
export const RunnerJobSortParamsSchema = Schema.Literals([
  'updatedAt',
  'createdAt',
  'priority',
  'state',
  'progress',
])
export const NameParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
})
export const IdParamsSchema = IdSchema
export const TokenSessionIdParamsSchema = IdSchema
export const UserIdParamsSchema = IdSchema
export const RegistrationIdParamsSchema = IdSchema
export const IdOrUUIDParamsSchema = Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistIdParamsSchema = IdSchema
export const VideoIdOrUUIDParamsSchema = Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistElementIdParamsSchema = IdSchema
export const AbuseIdParamsSchema = IdSchema
export const AbuseMessageIdParamsSchema = IdSchema
export const CaptionLanguageParamsSchema = VideoLanguageSetSchema
export const ChannelHandleParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['my_username | my_username@example.com'],
})
export const ChannelSyncIdParamsSchema = IdSchema
export const SubscriptionHandleParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['my_username | my_username@example.com'],
})
export const ThreadIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const CommentIdParamsSchema = IdSchema
export const CommentMaxDepthParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
export const CommentRepliesPerLevelParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const CommentRepliesSortParamsSchema = Schema.Literals(['createdAt', '-createdAt']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
)
export const IsLiveParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const IncludeScheduledLiveParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const CategoryOneOfParamsSchema = Schema.Union([
  VideoCategorySetSchema,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(VideoCategorySetSchema)),
  ),
])
export const TagsOneOfParamsSchema = Schema.Union([
  Schema.String,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
  ),
])
export const TagsAllOfParamsSchema = Schema.Union([
  Schema.String,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.String)),
  ),
])
export const LanguageOneOfParamsSchema = Schema.Union([
  VideoLanguageSetSchema,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
  ),
])
export const AutoTagOneOfVideoParamsSchema = Schema.Union([
  Schema.String,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.String)),
  ),
])
export const StateOneOfVideoParamsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.Unknown)),
  ),
])
export const ChannelNameOneOfParamsSchema = Schema.Union([
  Schema.String,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.String)),
  ),
])
export const AutoTagOneOfCommentParamsSchema = Schema.Union([
  Schema.String,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(Schema.String)),
  ),
])
export const IsHeldForReviewParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const LicenceOneOfParamsSchema = Schema.Union([
  VideoLicenceSetSchema,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(VideoLicenceSetSchema)),
  ),
])
export const SkipCountParamsSchema = Schema.Literals(['true', 'false']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('false')),
)
export const NsfwParamsSchema = Schema.Literals(['true', 'false'])
export const NsfwFlagsIncludedParamsSchema = NSFWFlagSchema
export const NsfwFlagsExcludedParamsSchema = NSFWFlagSchema
export const AiUsageOneOfParamsSchema = Schema.Union([
  VideoAIUsageSetSchema,
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(Schema.Array(VideoAIUsageSetSchema)),
  ),
])
export const IsLocalParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const HasHLSFilesParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const HasWebVideoFilesParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema
export const ExcludeAlreadyWatchedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const UuidsParamsSchema = Schema.Unknown
export const HostParamsSchema = Schema.String
export const HandlesParamsSchema = Schema.Unknown
export const IncludeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32])))
export const SubscriptionsUrisParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
)
export const NpmNameParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
})
export const JobTypeParamsSchema = JobTypeSchema
export const FollowStateParamsSchema = Schema.Literals(['pending', 'accepted'])
export const ActorTypeParamsSchema = Schema.Literals([
  'Person',
  'Application',
  'Group',
  'Service',
  'Organization',
])
export const StaticFilenameParamsSchema = Schema.String
export const VideoFileTokenParamsSchema = Schema.String
export const ReinjectVideoFileTokenParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema
export const RegistrationTokenIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
export const RunnerIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const JobUUIDParamsSchema = UUIDv4Schema
export const PasswordIdParamsSchema = IdSchema
export const OnLocalVideoParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const IncludeMutedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const VideoChannelIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
export const VideoIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const SearchVideoForCommentsParamsSchema = Schema.String
export const SearchAccountForCommentsParamsSchema = Schema.String
export const VideoPasswordHeaderParamsSchema = Schema.String
export const ResumableUploadInitContentLengthHeaderParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [2469036] })
export const ResumableUploadInitContentTypeHeaderParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['video/mp4'],
})
export const ResumableUploadChunkContentRangeHeaderParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['bytes 0-262143/2469036'],
})
export const ResumableUploadChunkContentLengthHeaderParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [262144] })
export const ResumableUploadIdParamsSchema = Schema.String
export const LogoTypeParamParamsSchema = Schema.Literals([
  'favicon',
  'header-wide',
  'header-square',
  'opengraph',
])
export const IncludeCollaborationsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getStaticWebVideosPrivateFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ videoFileToken: Schema.optionalKey(Schema.String) }),
  ),
})

export const getStaticStreamingPlaylistsHlsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getStaticStreamingPlaylistsHlsPrivateFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoFileToken: Schema.optionalKey(Schema.String),
      reinjectVideoFileToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getDownloadVideosGenerateVideoIdOrUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoFileIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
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
              .check(Schema.isInt()),
          ),
        ),
      ),
      videoFileToken: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFeedsVideoCommentsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoId: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
      accountName: Schema.optionalKey(Schema.String),
      videoChannelId: Schema.optionalKey(Schema.String),
      videoChannelName: Schema.optionalKey(Schema.String),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onLocalVideo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeedsVideosFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      accountName: Schema.optionalKey(Schema.String),
      videoChannelId: Schema.optionalKey(Schema.String),
      videoChannelName: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeedsSubscriptionsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      token: Schema.String,
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeedsPodcastVideosXmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoChannelId: Schema.optionalKey(Schema.String),
      playlistId: Schema.optionalKey(Schema.String),
      enclosurePreference: Schema.optionalKey(Schema.Literals(['video-only', 'audio-only'])),
    }),
  ),
})

export const getFeedsPodcastVideoChaptersJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  response: Schema.toStandardSchemaV1(PodcastChaptersSchema),
})

export const getApiV1AccountsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getApiV1AccountsNameVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1AccountsNameFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literal('createdAt')),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(FollowSchema)),
    }),
  ),
})

export const getApiV1AccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AccountSchema)),
    }),
  ),
})

export const getApiV1ConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerConfigSchema),
})

export const getApiV1ConfigAboutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-language': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ServerConfigAboutSchema),
})

export const getApiV1ConfigCustomHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerConfigCustomSchema),
})

export const putApiV1ConfigCustomHandler = defineHandler({})

export const deleteApiV1ConfigCustomHandler = defineHandler({})

export const postApiV1ConfigInstanceBannerPickHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bannerfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
})

export const deleteApiV1ConfigInstanceBannerHandler = defineHandler({})

export const postApiV1ConfigInstanceAvatarPickHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatarfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
})

export const deleteApiV1ConfigInstanceAvatarHandler = defineHandler({})

export const postApiV1ConfigInstanceLogoLogoTypePickHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      logoType: Schema.Literals(['favicon', 'header-wide', 'header-square', 'opengraph']),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      logofile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
})

export const deleteApiV1ConfigInstanceLogoLogoTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      logoType: Schema.Literals(['favicon', 'header-wide', 'header-square', 'opengraph']),
    }),
  ),
})

export const getApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CustomHomepageSchema),
})

export const putApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.String.annotate({
          description: 'content of the homepage, that will be injected in the client',
        }),
      ),
    }),
  ),
})

export const postApiV1JobsPauseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      processRoles: Schema.optionalKey(
        Schema.Array(Schema.Literals(['primary', 'secondary']))
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          }),
      ),
    }),
  ),
})

export const postApiV1JobsResumeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      processRoles: Schema.optionalKey(
        Schema.Array(Schema.Literals(['primary', 'secondary']))
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          }),
      ),
    }),
  ),
})

export const getApiV1JobsStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobType: Schema.optionalKey(JobTypeSchema),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(JobSchema).check(Schema.isMaxLength(100))),
    }),
  ),
})

export const postApiV1JobsJobTypeJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobType: JobTypeSchema, jobId: Schema.String })),
})

export const getApiV1ServerFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
      actorType: Schema.optionalKey(
        Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(FollowSchema)),
    }),
  ),
})

export const deleteApiV1ServerFollowersHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      handle: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const postApiV1ServerFollowersHandleRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      handle: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const postApiV1ServerFollowersHandleAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      handle: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
    }),
  ),
})

export const getApiV1ServerFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
      actorType: Schema.optionalKey(
        Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(FollowSchema)),
    }),
  ),
})

export const postApiV1ServerFollowingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hosts: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ).check(Schema.isUnique()),
      ),
      handles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    }),
  ),
})

export const deleteApiV1ServerFollowingHostOrHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hostOrHandle: Schema.String })),
})

export const getApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      blocked: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      role: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
          .annotate({
            description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
            jsonSchemaExamples: [2],
          }),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-id', '-username', '-createdAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postApiV1UsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddUserSchema),
  response: Schema.toStandardSchemaV1(AddUserResponseSchema),
})

export const getApiV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withStats: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([UserSchema, UserWithStatsSchema])),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserSchema),
})

export const deleteApiV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1UsersIdBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ).annotate({ description: 'Optional reason for blocking the user' }),
      ),
    }),
  ),
})

export const postApiV1UsersIdUnblockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1OauthClientsLocalHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OAuthClientSchema),
})

export const postApiV1UsersTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-otp': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = OAuthTokenPasswordSchema
        const M1 = Schema.Struct({ grant_type: Schema.Literal('password') })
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
      })(),
      (() => {
        const M0 = OAuthTokenRefreshTokenSchema
        const M1 = Schema.Struct({ grant_type: Schema.Literal('refresh_token') })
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
      })(),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] })),
      access_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'valid for 1 day',
          jsonSchemaExamples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'valid for 2 weeks',
          jsonSchemaExamples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
        }),
      ),
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [14399],
        }),
      ),
      refresh_token_expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [1209600],
        }),
      ),
    }),
  ),
})

export const postApiV1UsersRevokeTokenHandler = defineHandler({})

export const getApiV1UsersIdTokenSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(TokenSessionSchema)),
    }),
  ),
})

export const postApiV1UsersIdTokenSessionsTokenSessionIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
      tokenSessionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1UsersAskSendVerifyEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email: Schema.String.annotate({ description: 'User email' }) }),
  ),
})

export const postApiV1UsersRegistrationsAskSendVerifyEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email: Schema.String.annotate({ description: 'Registration email' }) }),
  ),
})

export const postApiV1UsersIdVerifyEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      verificationString: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      isPendingEmail: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      verificationString: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    }),
  ),
})

export const postApiV1UsersAskResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email: Schema.String.annotate({ description: 'User email' }) }),
  ),
})

export const postApiV1UsersIdResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      verificationString: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      password: Schema.String,
    }),
  ),
})

export const postApiV1UsersIdTwoFactorRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'Password of the currently authenticated user' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RequestTwoFactorResponseSchema)),
})

export const postApiV1UsersIdTwoFactorConfirmRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      requestToken: Schema.String.annotate({
        description: 'Token to identify the two factor request',
      }),
      otpToken: Schema.String.annotate({ description: 'OTP token generated by the app' }),
    }),
  ),
})

export const postApiV1UsersIdTwoFactorDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPassword: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
        }),
      ),
    }),
  ),
})

export const putApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.String.annotate({ jsonSchemaExamples: ['bytes 0-262143/2469036'] }),
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [262144] }),
    }),
  ),
})

export const postApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-upload-content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [2469036] }),
      'x-upload-content-type': Schema.String.annotate({ jsonSchemaExamples: ['video/mp4'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserImportResumableSchema),
})

export const deleteApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
})

export const getApiV1UsersUserIdImportsLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      state: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserImportStateSchema),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const postApiV1UsersUserIdExportsRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      withVideoFiles: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether to include video files in the archive' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      export: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
})

export const getApiV1UsersUserIdExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      state: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserExportStateSchema),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
      size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Size of the archive file in bytes',
        }),
      ),
      privateDownloadUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This URL already contains the JWT token, so no additional authentication credentials are required',
        }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expiresOn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const deleteApiV1UsersUserIdExportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1UsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putApiV1UsersMeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateMeSchema),
})

export const deleteApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersMeVideosCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      searchAccount: Schema.optionalKey(Schema.String),
      searchVideo: Schema.optionalKey(Schema.String),
      videoId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      videoChannelId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isHeldForReview: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoCommentForOwnerOrAdminSchema)),
    }),
  ),
})

export const getApiV1UsersMeVideosImportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      videoId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      targetUrl: Schema.optionalKey(Schema.String),
      videoChannelSyncId: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      stateOneOf: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                .annotate({ jsonSchemaExamples: [42] }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoImportsListSchema),
})

export const getApiV1UsersMeVideoQuotaUsedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoQuotaUsed: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The user video quota used so far in bytes',
          jsonSchemaExamples: [16810141515],
        }),
      ),
      videoQuotaUsedDaily: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The user video quota used today in bytes',
          jsonSchemaExamples: [1681014151],
        }),
      ),
    }),
  ),
})

export const getApiV1UsersMeVideosVideoIdOrUUIDRatingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetMeVideoRatingSchema),
})

export const getApiV1UsersMeVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelNameOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1UsersMeSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-channelUpdatedAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelListSchema),
})

export const postApiV1UsersMeSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'uri of the video channels to subscribe to',
      }),
    }),
  ),
})

export const getApiV1UsersMeSubscriptionsExistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1UsersMeSubscriptionsVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelSchema),
})

export const deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
})

export const getApiV1UsersMeNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeOneOf: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .pipe(
                  Schema.decodeTo(
                    Schema.Literals([
                      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
                      23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
                    ]),
                  ),
                )
                .annotate({
                  description:
                    'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
                }),
            ),
          ),
        ),
      ),
      unread: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationListResponseSchema),
})

export const postApiV1UsersMeNotificationsReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description: 'ids of the notifications to mark as read',
      }),
    }),
  ),
})

export const postApiV1UsersMeNotificationsReadAllHandler = defineHandler({})

export const putApiV1UsersMeNotificationSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserNotificationSettingsSchema),
})

export const postApiV1UsersMeNewFeatureInfoReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ feature: NewFeatureInfoTypeSchema })),
})

export const getApiV1UsersMeHistoryVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const postApiV1UsersMeHistoryVideosRemoveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      beforeDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'history before this date will be deleted' }),
      ),
    }),
  ),
})

export const postApiV1UsersMeAvatarPickHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatarfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
  ),
})

export const deleteApiV1UsersMeAvatarHandler = defineHandler({})

export const postApiV1UsersRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = RegisterUserSchema
      const M1 = Schema.Struct({
        registrationReason: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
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
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserRegistrationStateSchema),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postApiV1UsersRegistrationsRequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(UserRegistrationStateSchema),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postApiV1UsersRegistrationsRegistrationIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRegistrationAcceptOrRejectSchema),
})

export const postApiV1UsersRegistrationsRegistrationIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRegistrationAcceptOrRejectSchema),
})

export const deleteApiV1UsersRegistrationsRegistrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1UsersRegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt', 'state', '-state'])),
      stateOneOf: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                .annotate({
                  description:
                    'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
                }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(UserRegistrationSchema)),
    }),
  ),
})

export const getApiV1VideosOwnershipHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
    }),
  ),
})

export const postApiV1VideosOwnershipIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Target channel id owned by the authenticated user',
      }),
    }),
  ),
})

export const postApiV1VideosOwnershipIdRefuseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const deleteApiV1VideosOwnershipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const getApiV1VideosVideoIdOrUUIDOwnershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          }),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
    }),
  ),
})

export const postApiV1VideosVideoIdOrUUIDGiveOwnershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const getApiV1VideoChannelsOwnershipHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
    }),
  ),
})

export const postApiV1VideoChannelsOwnershipIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const postApiV1VideoChannelsOwnershipIdRefuseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const deleteApiV1VideoChannelsOwnershipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleOwnershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          }),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleGiveOwnershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const postApiV1VideosIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoTokenResponseSchema),
})

export const postApiV1VideosIdStudioEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      tasks: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Union([
              Schema.Struct({
                name: Schema.optionalKey(Schema.Literal('cut')),
                options: Schema.optionalKey(
                  Schema.Struct({
                    start: Schema.optionalKey(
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
                        .check(Schema.isInt()),
                    ),
                    end: Schema.optionalKey(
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
                        .check(Schema.isInt()),
                    ),
                  }),
                ),
              }),
              Schema.Struct({
                name: Schema.optionalKey(Schema.Literal('add-intro')),
                options: Schema.optionalKey(
                  Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
                ),
              }),
              Schema.Struct({
                name: Schema.optionalKey(Schema.Literal('add-outro')),
                options: Schema.optionalKey(
                  Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
                ),
              }),
              Schema.Struct({
                name: Schema.optionalKey(Schema.Literal('add-watermark')),
                options: Schema.optionalKey(
                  Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
                ),
              }),
              Schema.Struct({
                name: Schema.optionalKey(Schema.Literal('remove-segments')),
                options: Schema.optionalKey(
                  Schema.Struct({
                    segments: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Struct({
                            start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                          }),
                        ).check(Schema.isMinLength(1)),
                      ),
                    ),
                  }),
                ),
              }),
            ]),
          ),
        ),
      ),
      saveAsNewVideo: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Keep the source video untouched: duplicate it, and edit the duplicate. The duplicate is created private, in the same channel as the source video, with the source video metadata. The size of the source video counts towards the user quota.\n',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const postApiV1VideosIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 120, {
            expected: 'a string of at most 120 characters',
          }),
        ).annotate({
          description:
            'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const getApiV1VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1RecommendationsVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
          .annotate({
            description:
              'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          }),
      ),
      videoId: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      excludeVideoIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                .annotate({ jsonSchemaExamples: [42] }),
            ).check(Schema.isMaxLength(50)),
          ),
        ),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1VideosCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1VideosLicencesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1VideosLanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ scope: Schema.optionalKey(Schema.Literal('subtitle')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1VideosPrivaciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1VideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoDetailsSchema),
})

export const putApiV1VideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.optionalKey(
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
              'New channel of the video. The channel must be owned by the same account as the previous one. Use the "change ownership" endpoints to give a video to a channel owned by another account on the local PeerTube instance.',
          }),
      ),
      thumbnailfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
      ),
      previewfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          jsonSchemaDeprecated: true,
        }),
      ),
      category: Schema.optionalKey(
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
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            jsonSchemaExamples: [15],
          }),
      ),
      licence: Schema.optionalKey(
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
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            jsonSchemaExamples: [2],
          }),
      ),
      language: Schema.optionalKey(VideoLanguageSetSchema),
      privacy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      description: Schema.optionalKey(Schema.String.annotate({ description: 'Video description' })),
      waitTranscoding: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Whether or not we wait transcoding before publish the video',
        }),
      ),
      support: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        ).annotate({
          description: 'A text tell the audience how to support the video creator',
          jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      nsfw: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Whether or not this video contains sensitive content' }),
      ),
      nsfwSummary: Schema.optionalKey(
        Schema.Unknown.annotate({
          description: 'More information about the sensitive content of the video',
        }),
      ),
      nsfwFlags: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 120, {
            expected: 'a string of at most 120 characters',
          }),
        ).annotate({ description: 'Video name' }),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
        ).annotate({ description: 'Video tags (maximum 5 tags each between 2 and 30 characters)' }),
      ),
      commentsPolicy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          }),
      ),
      recommendationScope: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
          .annotate({
            description:
              'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          }),
      ),
      aiUsage: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
          .annotate({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
      ),
      commercialContent: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          }),
      ),
      downloadEnabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Enable or disable downloading for this video' }),
      ),
      originallyPublishedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Date when the content was originally published' }),
      ),
      scheduleUpdate: Schema.optionalKey(
        Schema.Struct({
          privacy: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              }),
          ),
          updateAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When to update the video' }),
        }),
      ),
      videoPasswords: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Unknown).check(Schema.isMaxLength(100), Schema.isUnique()),
          ),
        ),
      ),
    }),
  ),
})

export const deleteApiV1VideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const postApiV1VideosIdViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserViewingVideoSchema),
})

export const getApiV1VideosIdStatsOverallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoStatsOverallSchema),
})

export const getApiV1VideosIdStatsUserAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoStatsUserAgentSchema),
})

export const getApiV1VideosIdStatsRetentionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoStatsRetentionSchema),
})

export const getApiV1VideosIdStatsTimeseriesMetricHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      metric: Schema.Literals(['viewers', 'aggregateWatchTime']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoStatsTimeserieSchema),
})

export const postApiV1VideosUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 120, {
            expected: 'a string of at most 120 characters',
          }),
        ).annotate({ description: 'Video name', jsonSchemaExamples: ['What is PeerTube?'] }),
        channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({
            description: 'Channel id that will contain this video',
            jsonSchemaExamples: [3],
          }),
        privacy: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
            .annotate({
              description:
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            }),
        ),
        category: Schema.optionalKey(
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
        ),
        licence: Schema.optionalKey(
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
        ),
        language: Schema.optionalKey(VideoLanguageSetSchema),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Video description',
            jsonSchemaExamples: [
              '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
            ],
          }),
        ),
        waitTranscoding: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Whether or not we wait transcoding before publish the video',
            }),
        ),
        generateTranscription: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
            }),
        ),
        support: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'A text tell the audience how to support the video creator',
            jsonSchemaExamples: [
              'Please support our work on https://soutenir.framasoft.org/en/ <3',
            ],
          }),
        ),
        nsfw: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Whether or not this video contains sensitive content' }),
        ),
        nsfwSummary: Schema.optionalKey(
          Schema.Unknown.annotate({
            description: 'More information about the sensitive content of the video',
          }),
        ),
        nsfwFlags: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
            .annotate({
              description:
                '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
            }),
        ),
        tags: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 2, {
                    expected: 'a string of at least 2 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 30, {
                    expected: 'a string of at most 30 characters',
                  }),
                ),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
            ),
          ).annotate({
            description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
            jsonSchemaExamples: [['framasoft', 'peertube']],
          }),
        ),
        commentsPolicy: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
            }),
        ),
        recommendationScope: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
            }),
        ),
        aiUsage: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
        ),
        commercialContent: Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
            }),
        ),
        downloadEnabled: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Enable or disable downloading for this video' }),
        ),
        originallyPublishedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date when the content was originally published' }),
        ),
        scheduleUpdate: Schema.optionalKey(
          Schema.Struct({
            privacy: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
                .annotate({
                  description:
                    'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
                }),
            ),
            updateAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When to update the video' }),
          }),
        ),
        thumbnailfile: Schema.optionalKey(
          Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
        ),
        previewfile: Schema.optionalKey(
          Schema.instanceOf(File).annotate({
            description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
            jsonSchemaDeprecated: true,
          }),
        ),
        videoPasswords: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Unknown).check(Schema.isMaxLength(100), Schema.isUnique()),
            ),
          ),
        ),
      }).fields,
      ...Schema.Struct({
        videofile: Schema.instanceOf(File).annotate({ description: 'Video file' }),
      }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const putApiV1VideosUploadResumableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.String.annotate({ jsonSchemaExamples: ['bytes 0-262143/2469036'] }),
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [262144] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const postApiV1VideosUploadResumableHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-upload-content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [2469036] }),
      'x-upload-content-type': Schema.String.annotate({ jsonSchemaExamples: ['video/mp4'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoUploadRequestResumableSchema),
})

export const deleteApiV1VideosUploadResumableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
})

export const postApiV1VideosImportsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ targetUrl: Schema.Unknown }),
      Schema.Struct({ magnetUri: Schema.Unknown }),
      Schema.Struct({ torrentfile: Schema.Unknown }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({ description: 'Video name', jsonSchemaExamples: ['What is PeerTube?'] }),
            channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({
                description: 'Channel id that will contain this video',
                jsonSchemaExamples: [3],
              }),
            privacy: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
                .annotate({
                  description:
                    'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
                }),
            ),
            category: Schema.optionalKey(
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  jsonSchemaExamples: [15],
                }),
            ),
            licence: Schema.optionalKey(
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                  jsonSchemaExamples: [2],
                }),
            ),
            language: Schema.optionalKey(VideoLanguageSetSchema),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Video description',
                jsonSchemaExamples: [
                  '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                ],
              }),
            ),
            waitTranscoding: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description: 'Whether or not we wait transcoding before publish the video',
                }),
            ),
            generateTranscription: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
                }),
            ),
            support: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 3, {
                    expected: 'a string of at least 3 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ),
              ).annotate({
                description: 'A text tell the audience how to support the video creator',
                jsonSchemaExamples: [
                  'Please support our work on https://soutenir.framasoft.org/en/ <3',
                ],
              }),
            ),
            nsfw: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Whether or not this video contains sensitive content' }),
            ),
            nsfwSummary: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: 'More information about the sensitive content of the video',
              }),
            ),
            nsfwFlags: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
                .annotate({
                  description:
                    '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
                }),
            ),
            tags: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 2, {
                        expected: 'a string of at least 2 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 30, {
                        expected: 'a string of at most 30 characters',
                      }),
                    ),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
                ),
              ).annotate({
                description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
                jsonSchemaExamples: [['framasoft', 'peertube']],
              }),
            ),
            commentsPolicy: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                .annotate({
                  description:
                    'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
                }),
            ),
            recommendationScope: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                .annotate({
                  description:
                    'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
                }),
            ),
            aiUsage: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                .annotate({
                  description:
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                }),
            ),
            commercialContent: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                .annotate({
                  description:
                    '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
                }),
            ),
            downloadEnabled: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Enable or disable downloading for this video' }),
            ),
            originallyPublishedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Date when the content was originally published' }),
            ),
            scheduleUpdate: Schema.optionalKey(
              Schema.Struct({
                privacy: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
                    .annotate({
                      description:
                        'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
                    }),
                ),
                updateAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When to update the video' }),
              }),
            ),
            thumbnailfile: Schema.optionalKey(
              Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
            ),
            previewfile: Schema.optionalKey(
              Schema.instanceOf(File).annotate({
                description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
                jsonSchemaDeprecated: true,
              }),
            ),
            videoPasswords: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Unknown).check(Schema.isMaxLength(100), Schema.isUnique()),
                ),
              ),
            ),
          }),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const postApiV1VideosImportsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1VideosImportsIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1VideosIdImportRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const deleteApiV1VideosImportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1VideosLiveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ description: 'Channel id that will contain this live video' }),
      saveReplay: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      replaySettings: Schema.optionalKey(
        Schema.Struct({
          privacy: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              }),
          ),
        }),
      ),
      permanentLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'User can stream multiple times in a permanent live' }),
      ),
      latencyMode: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
          })
          .annotate({
            description: 'User can select live latency mode if enabled by the instance',
          }),
      ),
      dvrWindow: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
          })
          .annotate({
            description:
              'Defaults to the max DVR window of the instance (`live.dvr.maxWindow` in `GET /api/v1/config`), so DVR is enabled by default if the instance allows it',
          }),
      ),
      thumbnailfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Live video/replay thumbnail file' }),
      ),
      previewfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          jsonSchemaDeprecated: true,
        }),
      ),
      privacy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      category: Schema.optionalKey(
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
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            jsonSchemaExamples: [15],
          }),
      ),
      licence: Schema.optionalKey(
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
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            jsonSchemaExamples: [2],
          }),
      ),
      language: Schema.optionalKey(VideoLanguageSetSchema),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Live video/replay description' }),
      ),
      support: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        ).annotate({
          description: 'A text tell the audience how to support the creator',
          jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      nsfw: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Whether or not this live video/replay contains sensitive content',
          }),
      ),
      nsfwSummary: Schema.optionalKey(
        Schema.Unknown.annotate({
          description: 'More information about the sensitive content of the video',
        }),
      ),
      nsfwFlags: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({ description: 'Live video/replay name' }),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
        ).annotate({
          description: 'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
        }),
      ),
      commentsPolicy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          }),
      ),
      recommendationScope: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
          .annotate({
            description:
              'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          }),
      ),
      aiUsage: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
          .annotate({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
      ),
      commercialContent: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          }),
      ),
      downloadEnabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Enable or disable downloading for the replay of this live video',
          }),
      ),
      schedules: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(LiveScheduleSchema).check(Schema.isMaxLength(10))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoUploadResponseSchema),
})

export const getApiV1VideosLiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveVideoResponseSchema),
})

export const putApiV1VideosLiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveVideoUpdateSchema),
})

export const getApiV1VideosLiveIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(LiveVideoSessionResponseSchema)),
    }),
  ),
})

export const getApiV1VideosIdLiveSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LiveVideoSessionResponseSchema),
})

export const getApiV1VideosIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSourceSchema),
})

export const deleteApiV1VideosIdSourceFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const putApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.String.annotate({ jsonSchemaExamples: ['bytes 0-262143/2469036'] }),
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [262144] }),
    }),
  ),
})

export const postApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-upload-content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [2469036] }),
      'x-upload-content-type': Schema.String.annotate({ jsonSchemaExamples: ['video/mp4'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoReplaceSourceRequestResumableSchema),
})

export const deleteApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-length': Schema.String.check(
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
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
})

export const getApiV1UsersMeAbusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      state: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AbuseSchema)),
    }),
  ),
})

export const getApiV1AbusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      predefinedReason: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'violentOrAbusive',
                'hatefulOrAbusive',
                'spamOrMisleading',
                'privacy',
                'rights',
                'serverRules',
                'thumbnails',
                'captions',
              ]),
            ).check(Schema.isMaxLength(8)),
          ),
        ).annotate({ description: 'Reason categories that help triage reports' }),
      ),
      search: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          }),
      ),
      searchReporter: Schema.optionalKey(Schema.String),
      searchReportee: Schema.optionalKey(Schema.String),
      searchVideo: Schema.optionalKey(Schema.String),
      searchVideoChannel: Schema.optionalKey(Schema.String),
      videoIs: Schema.optionalKey(Schema.Literals(['deleted', 'blacklisted'])),
      filter: Schema.optionalKey(Schema.Literals(['video', 'comment', 'account'])),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AbuseSchema)),
    }),
  ),
})

export const postApiV1AbusesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 3000, {
          expected: 'a string of at most 3000 characters',
        }),
      ).annotate({ description: 'Reason why the user reports this video' }),
      predefinedReasons: Schema.optionalKey(PredefinedAbuseReasonsSchema),
      video: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Video id to report' })),
          startAt: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Timestamp in the video that marks the beginning of the report',
            }),
          ),
          endAt: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Timestamp in the video that marks the ending of the report',
            }),
          ),
        }),
      ),
      comment: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema.annotate({ description: 'Comment id to report' })),
          videoUUID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'UUID of the video of the comment, required to report a comment of an unlisted video',
            }),
          ),
        }),
      ),
      account: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Account id to report' }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuse: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
    }),
  ),
})

export const putApiV1AbusesAbuseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(AbuseStateSetSchema),
      moderationComment: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 3000, {
            expected: 'a string of at most 3000 characters',
          }),
        ).annotate({
          description: 'Update the report comment visible only to the moderation team',
        }),
      ),
    }),
  ),
})

export const deleteApiV1AbusesAbuseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AbuseMessageSchema)),
    }),
  ),
})

export const postApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 3000, {
          expected: 'a string of at most 3000 characters',
        }),
      ).annotate({ description: 'Message to send' }),
    }),
  ),
})

export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      abuseId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
      abuseMessageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const putApiV1VideosIdBlacklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoBlacklistUpdateSchema),
})

export const postApiV1VideosIdBlacklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoBlacklistCreateSchema),
})

export const deleteApiV1VideosIdBlacklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const getApiV1VideosBlacklistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
      ),
      search: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(
        Schema.Literals([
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
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoBlacklistSchema)),
    }),
  ),
})

export const getApiV1VideosIdStoryboardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ storyboards: Schema.optionalKey(Schema.Array(StoryboardSchema)) }),
  ),
})

export const getApiV1VideosIdCaptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoCaptionSchema)),
    }),
  ),
})

export const postApiV1VideosIdCaptionsGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTranscription: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    }),
  ),
})

export const putApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      captionLanguage: VideoLanguageSetSchema,
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      captionfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
})

export const deleteApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      captionLanguage: VideoLanguageSetSchema,
    }),
  ),
})

export const getApiV1VideosIdChaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoChaptersSchema),
})

export const putApiV1VideosIdChaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapters: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String),
            timecode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ).check(Schema.isMaxLength(500)),
      ),
    }),
  ),
})

export const getApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      policy: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(VideoEmbedPrivacySchema),
          label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Allowlist'] })),
        }),
      ),
      domains: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })),
      ),
    }),
  ),
})

export const putApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      policy: Schema.optionalKey(VideoEmbedPrivacySchema),
      domains: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })).check(
          Schema.isMaxLength(500),
        ),
      ),
    }),
  ),
})

export const getApiV1VideosIdEmbedPrivacyAllowedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      domainAllowed: Schema.optionalKey(Schema.Boolean),
      userBypassAllowed: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
        }),
      ),
    }),
  ),
})

export const getApiV1VideosIdPasswordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoPasswordListSchema),
})

export const putApiV1VideosIdPasswordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ passwords: Schema.optionalKey(AddVideoPasswordsSchema) }),
  ),
})

export const postApiV1VideosIdPasswordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.optionalKey(Schema.String) })),
})

export const deleteApiV1VideosIdPasswordsPasswordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      passwordId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1VideoChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelListSchema),
})

export const postApiV1VideoChannelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VideoChannelCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoChannel: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelSchema),
})

export const putApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoChannelUpdateSchema),
})

export const deleteApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1VideoChannelsChannelHandleActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelActivityListResponseSchema),
})

export const getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      playlistType: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
          .annotate({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleVideoPlaylistsReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      startPosition: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate(
        { description: 'Start position of the element to reorder' },
      ),
      insertAfterPosition: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({
        description:
          'New position for the block to reorder, to add the block before the first element',
      }),
      reorderLength: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'How many element from `startPosition` to reorder',
        }),
      ),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literal('createdAt')),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(FollowSchema)),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleAvatarPickHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatarfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
  ),
})

export const deleteApiV1VideoChannelsChannelHandleAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleBannerPickHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bannerfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ banners: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
  ),
})

export const deleteApiV1VideoChannelsChannelHandleBannerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleImportVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportVideosInChannelCreateSchema),
})

export const postApiV1VideoChannelSyncsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VideoChannelSyncCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ videoChannelSync: Schema.optionalKey(VideoChannelSyncSchema) }),
  ),
})

export const deleteApiV1VideoChannelSyncsChannelSyncIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelSyncId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1VideoChannelSyncsChannelSyncIdSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelSyncId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerVideoSettingsSchema),
})

export const putApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlayerVideoSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(PlayerVideoSettingsSchema),
})

export const getApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerChannelSettingsSchema),
})

export const putApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlayerChannelSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(PlayerChannelSettingsSchema),
})

export const getApiV1VideoPlaylistsPrivaciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1VideoPlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      playlistType: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
          .annotate({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
    }),
  ),
})

export const postApiV1VideoPlaylistsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({ description: 'Video playlist display name' }),
      thumbnailfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Video playlist thumbnail file' }),
      ),
      privacy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
          }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Video playlist description' }),
      ),
      videoChannelId: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] })
          .annotate({ description: 'Video channel in which the playlist will be published' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoPlaylist: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema),
          uuid: Schema.optionalKey(UUIDv4Schema),
          shortUUID: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    }),
  ),
})

export const getApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoPlaylistSchema),
})

export const putApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 120, {
            expected: 'a string of at most 120 characters',
          }),
        ).annotate({ description: 'Video playlist display name' }),
      ),
      thumbnailfile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Video playlist thumbnail file' }),
      ),
      privacy: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
          .annotate({
            description:
              'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
          }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Video playlist description' }),
      ),
      videoChannelId: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] })
          .annotate({ description: 'Video channel in which the playlist will be published' }),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(IdSchema.annotate({ description: 'Playlist element id' })),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
            ),
            startTimestamp: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                jsonSchemaExamples: [10],
              }),
            ),
            stopTimestamp: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                jsonSchemaExamples: [41],
              }),
            ),
            video: Schema.optionalKey(VideoSchema),
          }),
        ).check(Schema.isMaxLength(100)),
      ),
    }),
  ),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoId: Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
        description: 'Video to add in the playlist',
      }),
      startTimestamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Start the video at this specific timestamp',
        }),
      ),
      stopTimestamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Stop the video at this specific timestamp',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoPlaylistElement: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
        }),
      ),
    }),
  ),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      startPosition: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate(
        { description: 'Start position of the element to reorder' },
      ),
      insertAfterPosition: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({
        description:
          'New position for the block to reorder, to add the block before the first element',
      }),
      reorderLength: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'How many element from `startPosition` to reorder',
        }),
      ),
    }),
  ),
})

export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
      playlistElementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTimestamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Start the video at this specific timestamp',
        }),
      ),
      stopTimestamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Stop the video at this specific timestamp',
        }),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
      playlistElementId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const getApiV1UsersMeVideoPlaylistsVideosExistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({ jsonSchemaExamples: [42] }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      videoId: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            playlistElementId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            playlistId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            startTimestamp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            stopTimestamp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1AccountsNameVideoPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
      playlistType: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
          .annotate({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' }),
      ),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      channelNameOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
    }),
  ),
})

export const getApiV1AccountsNameVideoChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withStats: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      statsDays: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([30, 90, 365, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelListSchema),
})

export const getApiV1AccountsNameVideoChannelSyncsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      includeCollaborations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelSyncListSchema),
})

export const getApiV1AccountsNameRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      rating: Schema.optionalKey(Schema.Literals(['like', 'dislike'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoRatingSchema)),
})

export const getApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', '-totalReplies'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CommentThreadResponseSchema),
})

export const postApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.Unknown })),
  response: Schema.toStandardSchemaV1(CommentThreadPostResponseSchema),
})

export const getApiV1VideosIdCommentThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      threadId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxDepth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
      repliesPerLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoCommentThreadTreeSchema),
})

export const getApiV1VideosIdCommentsCommentIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.Literals(['createdAt', '-createdAt']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
      ),
      maxDepth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
      repliesPerLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of direct replies of the comment',
          jsonSchemaExamples: [13],
        }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoCommentThreadTreeSchema)),
    }),
  ),
})

export const getApiV1VideosCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      searchAccount: Schema.optionalKey(Schema.String),
      searchVideo: Schema.optionalKey(Schema.String),
      videoId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      videoChannelId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onLocalVideo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeMuted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoCommentForOwnerOrAdminSchema)),
    }),
  ),
})

export const postApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.Unknown })),
  response: Schema.toStandardSchemaV1(CommentThreadPostResponseSchema),
})

export const deleteApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const postApiV1VideosIdCommentsCommentIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [42] }),
    }),
  ),
})

export const putApiV1VideosIdRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-peertube-video-password': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ rating: Schema.Literals(['like', 'dislike']) })),
})

export const deleteApiV1VideosIdHlsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const deleteApiV1VideosIdWebVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
})

export const postApiV1VideosIdTranscodingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      transcodingType: Schema.Literals(['hls', 'web-video']),
      forceTranscoding: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'If the video is stuck in transcoding state, do it anyway' }),
    }),
  ),
})

export const getApiV1SearchVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      uuids: Schema.optionalKey(Schema.Unknown),
      searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      skipCount: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        }),
      ),
      nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      nsfwFlagsIncluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      nsfwFlagsExcluded: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4])))
          .annotate({
            description:
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          }),
      ),
      aiUsageOneOf: Schema.optionalKey(
        Schema.Union([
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
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
            .annotate({
              description:
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
                  .annotate({
                    description:
                      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
                  }),
              ),
            ),
          ),
        ]),
      ),
      isLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeScheduledLive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      categoryOneOf: Schema.optionalKey(
        Schema.Union([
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
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
              jsonSchemaExamples: [15],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                    jsonSchemaExamples: [15],
                  }),
              ),
            ),
          ),
        ]),
      ),
      licenceOneOf: Schema.optionalKey(
        Schema.Union([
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
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
              jsonSchemaExamples: [2],
            }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                    jsonSchemaExamples: [2],
                  }),
              ),
            ),
          ),
        ]),
      ),
      languageOneOf: Schema.optionalKey(
        Schema.Union([
          VideoLanguageSetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
          ),
        ]),
      ),
      tagsOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
          ),
        ]),
      ),
      tagsAllOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      isLocal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
      ),
      hasHLSFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      hasWebVideoFiles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      host: Schema.optionalKey(Schema.String),
      autoTagOneOf: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      stateOneOf: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({ jsonSchemaExamples: [42] }),
              ),
            ),
          ),
        ]),
      ),
      privacyOneOf: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
          .annotate({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          }),
      ),
      excludeAlreadyWatched: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      originallyPublishedStartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      originallyPublishedEndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      durationMin: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      durationMax: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const getApiV1SearchVideoChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      host: Schema.optionalKey(Schema.String),
      handles: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoChannelListSchema),
})

export const getApiV1SearchVideoPlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String,
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      host: Schema.optionalKey(Schema.String),
      uuids: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
    }),
  ),
})

export const getApiV1BlocklistStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounts: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      hosts: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockStatusSchema),
})

export const getApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AccountBlockSchema)),
    }),
  ),
})

export const postApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.annotate({
        description: 'Account name to block (format: name@host)',
        jsonSchemaExamples: ['user@example.com'],
      }),
    }),
  ),
})

export const deleteApiV1UsersMeBlocklistAccountsAccountNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.annotate({ jsonSchemaExamples: ['user@example.com'] }),
    }),
  ),
})

export const getApiV1UsersMeBlocklistServersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ServerBlockSchema)),
    }),
  ),
})

export const postApiV1UsersMeBlocklistServersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String.annotate({
        description: 'Server host to block',
        jsonSchemaExamples: ['example.com'],
      }),
    }),
  ),
})

export const deleteApiV1UsersMeBlocklistServersHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ host: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
})

export const getApiV1ServerBlocklistAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      subscriptionName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(AccountBlockSchema)),
    }),
  ),
})

export const postApiV1ServerBlocklistAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.annotate({
        description: 'account to block, in the form `username@domain`',
        jsonSchemaExamples: ['chocobozzz@example.org'],
      }),
    }),
  ),
})

export const deleteApiV1ServerBlocklistAccountsAccountNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
})

export const getApiV1ServerBlocklistServersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      subscriptionName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(ServerBlockSchema)),
    }),
  ),
})

export const postApiV1ServerBlocklistServersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({ description: 'server domain to block' }),
    }),
  ),
})

export const deleteApiV1ServerBlocklistServersHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    }),
  ),
})

export const getApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(BlocklistSubscriptionSchema)),
    }),
  ),
})

export const postApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
  response: Schema.toStandardSchemaV1(BlocklistSubscriptionSchema),
})

export const deleteApiV1ServerBlocklistSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiV1ServerBlocklistPublicLogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutoMuteListSchema),
})

export const putApiV1ServerRedundancyHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      redundancyAllowed: Schema.Boolean.annotate({
        description: "allow mirroring of the host's local videos",
      }),
    }),
  ),
})

export const getApiV1ServerRedundancyVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      target: Schema.Literals(['my-videos', 'remote-videos']),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literal('name')),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoRedundancySchema)),
})

export const postApiV1ServerRedundancyVideosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.Unknown })),
})

export const deleteApiV1ServerRedundancyVideosRedundancyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redundancyId: Schema.String })),
})

export const getApiV1ServerStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerStatsSchema),
})

export const postApiV1ServerContactHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromName: Schema.String.annotate({ description: 'Display name of the sender' }),
      fromEmail: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'Email address of the sender' }),
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'Subject of the message' }),
      ),
      body: Schema.String.annotate({ description: 'Message body' }),
    }),
  ),
})

export const getApiV1ServerDebugHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.optionalKey(Schema.String),
      activityPubMessagesWaiting: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      secondariesUp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of secondary processes that recently sent a heartbeat',
        }),
      ),
      processes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            role: Schema.optionalKey(Schema.Literals(['primary', 'secondary'])),
            hostname: Schema.optionalKey(Schema.String),
            pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            version: Schema.optionalKey(Schema.String),
            startedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the process started to serve requests' }),
            ),
            lastSeenAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ).annotate({
          description:
            'Processes of the platform that recently sent a heartbeat, the primary first',
        }),
      ),
    }),
  ),
})

export const postApiV1ServerDebugRunCommandHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        command: Schema.Literals([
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
      Schema.Struct({
        command: Schema.Literal('test-emails'),
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
      }),
    ]),
  ),
})

export const postApiV1ServerLogsClientHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendClientLogSchema),
})

export const getApiV1ServerLogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1ServerAuditLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['array', 'list']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('array')),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
      search: Schema.optionalKey(Schema.String),
      entityType: Schema.optionalKey(AuditLogEntityTypeSchema),
      entityId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      action: Schema.optionalKey(AuditLogActionSchema),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(AuditLogSchema).annotate({ description: 'Default `array` format' }),
      Schema.Struct({
        total: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        ),
        data: Schema.optionalKey(Schema.Array(AuditLogSchema)),
      }).annotate({ description: '`list` format' }),
    ]),
  ),
})

export const getApiV1PluginsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pluginType: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      uninstalled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginResponseSchema),
})

export const getApiV1PluginsAvailableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      pluginType: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      currentPeerTubeEngine: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginResponseSchema),
})

export const postApiV1PluginsInstallHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
          currentPassword: Schema.optionalKey(CurrentPasswordSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['npmName', 'currentPassword'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          path: Schema.String,
          currentPassword: Schema.optionalKey(CurrentPasswordSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['path', 'currentPassword'].includes(key)),
        ),
      ),
    ]),
  ),
})

export const postApiV1PluginsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
          currentPassword: Schema.optionalKey(CurrentPasswordSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['npmName', 'currentPassword'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          path: Schema.String,
          currentPassword: Schema.optionalKey(CurrentPasswordSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['path', 'currentPassword'].includes(key)),
        ),
      ),
    ]),
  ),
})

export const postApiV1PluginsUninstallHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      npmName: Schema.String.annotate({
        description: 'name of the plugin/theme in its package.json',
        jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
      }),
    }),
  ),
})

export const getApiV1PluginsNpmNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginSchema),
})

export const putApiV1PluginsNpmNameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ settings: Schema.optionalKey(Schema.Unknown) })),
})

export const getApiV1PluginsNpmNamePublicSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiV1PluginsNpmNameRegisteredSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postApiV1MetricsPlaybackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlaybackMetricCreateSchema),
})

export const postApiV1RunnersRegistrationTokensGenerateHandler = defineHandler({})

export const deleteApiV1RunnersRegistrationTokensRegistrationTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationTokenId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiV1RunnersRegistrationTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literal('createdAt')),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(RunnerRegistrationTokenSchema)),
    }),
  ),
})

export const postApiV1RunnersRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      registrationToken: Schema.String,
      name: Schema.String,
      description: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(RunnerVersionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Runner id' }),
      ),
      runnerToken: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiV1RunnersUnregisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ runnerToken: Schema.String })),
})

export const deleteApiV1RunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ runnerToken: Schema.String })),
})

export const getApiV1RunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.Literal('createdAt')),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(RunnerSchema)),
    }),
  ),
})

export const postApiV1RunnersJobsRequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerToken: Schema.String,
      jobTypes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Filter jobs depending on their types',
        }),
      ),
      version: Schema.optionalKey(RunnerVersionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      availableJobs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            uuid: Schema.optionalKey(UUIDv4Schema),
            type: Schema.optionalKey(RunnerJobTypeSchema),
            payload: Schema.optionalKey(RunnerJobPayloadSchema),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ runnerToken: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      job: Schema.optionalKey(
        (() => {
          const M0 = RunnerJobSchema
          const M1 = Schema.Struct({ jobToken: Schema.optionalKey(Schema.String) })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDAbortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerToken: Schema.String,
      jobToken: Schema.String,
      reason: Schema.String.annotate({ description: 'Why the runner aborts this job' }),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerToken: Schema.String,
      jobToken: Schema.String,
      progress: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Update job progression percentage (optional)',
        }),
      ),
      payload: Schema.optionalKey(
        Schema.Union([
          Schema.Struct({
            type: Schema.optionalKey(Schema.Literals(['add-chunk', 'remove-chunk'])),
            masterPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
            resolutionPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
            resolutionPlaylistFilename: Schema.optionalKey(Schema.String),
            videoChunkFile: Schema.optionalKey(Schema.instanceOf(File)),
            videoChunkFilename: Schema.optionalKey(Schema.String),
          }).annotate({ description: 'Provide live transcoding chunks update' }),
        ]),
      ),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDErrorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerToken: Schema.String,
      jobToken: Schema.String,
      message: Schema.String.annotate({ description: 'Why the runner failed to process this job' }),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDSuccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerToken: Schema.String,
      jobToken: Schema.String,
      payload: Schema.Union([
        Schema.Struct({ videoFile: Schema.optionalKey(Schema.instanceOf(File)) }),
        Schema.Struct({
          videoFile: Schema.optionalKey(Schema.instanceOf(File)),
          resolutionPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
        }),
        Schema.Struct({ videoFile: Schema.optionalKey(Schema.instanceOf(File)) }),
        Schema.Struct({}),
      ]),
    }),
  ),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({ runnerToken: Schema.String, jobToken: Schema.String }),
    ),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: Schema.Union([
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerToken: Schema.String, jobToken: Schema.String }),
  ),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({ runnerToken: Schema.String, jobToken: Schema.String }),
    ),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({ runnerToken: Schema.String, jobToken: Schema.String }),
    ),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        filename: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({ runnerToken: Schema.String, jobToken: Schema.String }),
    ),
  })

export const postApiV1RunnersJobsJobUUIDCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
})

export const deleteApiV1RunnersJobsJobUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })),
})

export const getApiV1RunnersJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(
        Schema.Literals(['updatedAt', 'createdAt', 'priority', 'state', 'progress']),
      ),
      search: Schema.optionalKey(Schema.String),
      stateOneOf: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8])))
                .annotate({
                  description:
                    'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
                }),
            ),
          ),
        ),
      ),
      typeOneOf: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RunnerJobTypeSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(RunnerJobAdminSchema)),
    }),
  ),
})

export const getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  response: Schema.toStandardSchemaV1(CommentAutoTagPoliciesSchema),
})

export const putApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      review: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Auto tags that automatically set the comment in review state',
        }),
      ),
    }),
  ),
})

export const getApiV1AutomaticTagsAccountsAccountNameAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  response: Schema.toStandardSchemaV1(AutomaticTagAvailableSchema),
})

export const getApiV1AutomaticTagsServerAvailableHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AutomaticTagAvailableSchema),
})

export const getApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VideoAutoTagPoliciesSchema),
})

export const putApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      autoBlock: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Auto tags that will automatically block videos matching these tags',
        }),
      ),
    }),
  ),
})

export const getApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(WatchedWordsListsSchema)),
    }),
  ),
})

export const postApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      listName: Schema.optionalKey(Schema.String),
      words: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      watchedWordsList: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
})

export const putApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountName: Schema.String, listId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      listName: Schema.optionalKey(Schema.String),
      words: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export const deleteApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountName: Schema.String, listId: Schema.String }),
  ),
})

export const getApiV1WatchedWordsServerListsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(WatchedWordsListsSchema)),
    }),
  ),
})

export const postApiV1WatchedWordsServerListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      listName: Schema.optionalKey(Schema.String),
      words: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      watchedWordsList: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
})

export const putApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      listName: Schema.optionalKey(Schema.String),
      words: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export const deleteApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: Schema.String })),
})

export const getApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(WatchedWordsSubscriptionSchema)),
    }),
  ),
})

export const postApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
  response: Schema.toStandardSchemaV1(WatchedWordsSubscriptionSchema),
})

export const deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(WatchedWordsSubscriptionSchema)),
    }),
  ),
})

export const postApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
  response: Schema.toStandardSchemaV1(WatchedWordsSubscriptionSchema),
})

export const deleteApiV1WatchedWordsServerSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const postApiV1ClientConfigUpdateLanguageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.NullOr(Schema.String).annotate({
        description: 'Language code to set',
        jsonSchemaExamples: ['en-US'],
      }),
    }),
  ),
})

export const postApiV1ClientConfigUpdateInterfaceLanguageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.NullOr(Schema.String).annotate({
        description: 'Language code to set, or `null` to clear the preference',
        jsonSchemaExamples: ['en-US'],
      }),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      data: Schema.optionalKey(Schema.Array(VideoChannelCollaboratorSchema)),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelHandle: Schema.String.annotate({
        jsonSchemaExamples: ['my_username | my_username@example.com'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountHandle: Schema.optionalKey(
        Schema.String.annotate({ description: 'Local user username to invite' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ collaborator: Schema.optionalKey(VideoChannelCollaboratorSchema) }),
  ),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelHandle: Schema.String.annotate({
          jsonSchemaExamples: ['my_username | my_username@example.com'],
        }),
        collaboratorId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [42] }),
      }),
    ),
  })

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelHandle: Schema.String.annotate({
          jsonSchemaExamples: ['my_username | my_username@example.com'],
        }),
        collaboratorId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [42] }),
      }),
    ),
  })

export const deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelHandle: Schema.String.annotate({
          jsonSchemaExamples: ['my_username | my_username@example.com'],
        }),
        collaboratorId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [42] }),
      }),
    ),
  })
