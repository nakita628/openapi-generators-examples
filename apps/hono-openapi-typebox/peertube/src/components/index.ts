import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const IdSchema = Type.Integer({ ref: 'id', minimum: 1, examples: [42] })

export type Id = Static<typeof IdSchema>

export const UUIDv4Schema = Type.String({
  ref: 'UUIDv4',
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
  examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'],
})

export type UUIDv4 = Static<typeof UUIDv4Schema>

export const ShortUUIDSchema = Type.String({
  ref: 'shortUUID',
  description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
  examples: ['2y84q2MQUMWPbiEcxNXMgC'],
})

export type ShortUUID = Static<typeof ShortUUIDSchema>

export const UsernameSchema = Type.String({
  ref: 'username',
  pattern: '/^[a-z0-9._]+$/',
  minLength: 1,
  maxLength: 50,
  description: 'immutable name of the user, used to find or mention its actor',
  examples: ['chocobozzz'],
})

export type Username = Static<typeof UsernameSchema>

export const UsernameChannelSchema = Type.String({
  ref: 'usernameChannel',
  pattern: '/^[a-zA-Z0-9\\\\-_.:]+$/',
  minLength: 1,
  maxLength: 50,
  description: 'immutable name of the channel, used to interact with its actor',
  examples: ['framasoft_videos'],
})

export type UsernameChannel = Static<typeof UsernameChannelSchema>

export const PasswordSchema = Type.String({ ref: 'password', minLength: 6, maxLength: 50 })

export type Password = Static<typeof PasswordSchema>

export const CurrentPasswordSchema = Type.String({
  ref: 'currentPassword',
  description:
    'Password of the authenticated user, required if [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation) is enabled',
})

export type CurrentPassword = Static<typeof CurrentPasswordSchema>

export const VideoCategorySetSchema = Type.Integer({
  ref: 'VideoCategorySet',
  description:
    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
  examples: [15],
})

export type VideoCategorySet = Static<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = Type.Object(
  {
    id: Type.Optional(VideoCategorySetSchema),
    label: Type.Optional(Type.String({ examples: ['Science & Technology'] })),
  },
  { ref: 'VideoConstantNumber-Category' },
)

export type VideoConstantNumberCategory = Static<typeof VideoConstantNumberCategorySchema>

export const VideoLicenceSetSchema = Type.Integer({
  ref: 'VideoLicenceSet',
  description:
    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
  examples: [2],
})

export type VideoLicenceSet = Static<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = Type.Object(
  {
    id: Type.Optional(VideoLicenceSetSchema),
    label: Type.Optional(Type.String({ examples: ['Attribution - Share Alike'] })),
  },
  { ref: 'VideoConstantNumber-Licence' },
)

export type VideoConstantNumberLicence = Static<typeof VideoConstantNumberLicenceSchema>

export const VideoLanguageSetSchema = Type.String({
  ref: 'VideoLanguageSet',
  description:
    'language id of the video (see [/videos/languages](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlanguages.html))',
  examples: ['en'],
})

export type VideoLanguageSet = Static<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = Type.Object(
  {
    id: Type.Optional(VideoLanguageSetSchema),
    label: Type.Optional(Type.String({ examples: ['English'] })),
  },
  { ref: 'VideoConstantString-Language' },
)

export type VideoConstantStringLanguage = Static<typeof VideoConstantStringLanguageSchema>

export const VideoPlaylistPrivacySetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'VideoPlaylistPrivacySet',
    description:
      'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
  },
)

export type VideoPlaylistPrivacySet = Static<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = Type.Object(
  { id: Type.Optional(VideoPlaylistPrivacySetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPlaylistPrivacyConstant' },
)

export type VideoPlaylistPrivacyConstant = Static<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'VideoPlaylistTypeSet',
  description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
})

export type VideoPlaylistTypeSet = Static<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = Type.Object(
  { id: Type.Optional(VideoPlaylistTypeSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPlaylistTypeConstant' },
)

export type VideoPlaylistTypeConstant = Static<typeof VideoPlaylistTypeConstantSchema>

export const VideoPrivacySetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'VideoPrivacySet',
    description:
      'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
  },
)

export type VideoPrivacySet = Static<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = Type.Object(
  { id: Type.Optional(VideoPrivacySetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPrivacyConstant' },
)

export type VideoPrivacyConstant = Static<typeof VideoPrivacyConstantSchema>

export const VideoCommentsPolicySetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'VideoCommentsPolicySet',
    description:
      'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
  },
)

export type VideoCommentsPolicySet = Static<typeof VideoCommentsPolicySetSchema>

export const VideoCommentsPolicyConstantSchema = Type.Object(
  { id: Type.Optional(VideoCommentsPolicySetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoCommentsPolicyConstant' },
)

export type VideoCommentsPolicyConstant = Static<typeof VideoCommentsPolicyConstantSchema>

export const VideoRecommendationScopeSetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'VideoRecommendationScopeSet',
    description:
      'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
  },
)

export type VideoRecommendationScopeSet = Static<typeof VideoRecommendationScopeSetSchema>

export const VideoRecommendationScopeConstantSchema = Type.Object(
  { id: Type.Optional(VideoRecommendationScopeSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoRecommendationScopeConstant' },
)

export type VideoRecommendationScopeConstant = Static<typeof VideoRecommendationScopeConstantSchema>

export const VideoAIUsageSetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'VideoAIUsageSet',
    description:
      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
  },
)

export type VideoAIUsageSet = Static<typeof VideoAIUsageSetSchema>

export const VideoAIUsageConstantSchema = Type.Object(
  { id: Type.Optional(VideoAIUsageSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoAIUsageConstant' },
)

export type VideoAIUsageConstant = Static<typeof VideoAIUsageConstantSchema>

export const VideoCommercialContentSetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'VideoCommercialContentSet',
    description:
      '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
  },
)

export type VideoCommercialContentSet = Static<typeof VideoCommercialContentSetSchema>

export const VideoCommercialContentConstantSchema = Type.Object(
  { id: Type.Optional(VideoCommercialContentSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoCommercialContentConstant' },
)

export type VideoCommercialContentConstant = Static<typeof VideoCommercialContentConstantSchema>

export const BlockStatusSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          blockedByServer: Type.Optional(Type.Boolean()),
          blockedByServerSubscription: Type.Optional(Type.String()),
          blockedByUser: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    hosts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          blockedByServer: Type.Optional(Type.Boolean()),
          blockedByServerSubscription: Type.Optional(Type.String()),
          blockedByUser: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
  },
  { ref: 'BlockStatus' },
)

export type BlockStatus = Static<typeof BlockStatusSchema>

export const NSFWPolicySchema = Type.Union(
  [Type.Literal('display'), Type.Literal('warn'), Type.Literal('do_not_list')],
  { ref: 'NSFWPolicy' },
)

export type NSFWPolicy = Static<typeof NSFWPolicySchema>

export const NSFWFlagSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(4)],
  {
    ref: 'NSFWFlag',
    description:
      '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
  },
)

export type NSFWFlag = Static<typeof NSFWFlagSchema>

export const UserRoleSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'UserRole',
  description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
  examples: [2],
})

export type UserRole = Static<typeof UserRoleSchema>

export const UserAdminFlagsSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'UserAdminFlags',
  description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
  examples: [1],
})

export type UserAdminFlags = Static<typeof UserAdminFlagsSchema>

export const LiveVideoLatencyModeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'LiveVideoLatencyMode',
    description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  },
)

export type LiveVideoLatencyMode = Static<typeof LiveVideoLatencyModeSchema>

export const LiveVideoReplaySettingsSchema = Type.Object(
  { privacy: Type.Optional(VideoPrivacySetSchema) },
  { ref: 'LiveVideoReplaySettings' },
)

export type LiveVideoReplaySettings = Static<typeof LiveVideoReplaySettingsSchema>

export const VideoChannelActivityActionSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
  ],
  {
    ref: 'VideoChannelActivityAction',
    description:
      'The activity action:\n  - CREATE: 1\n  - UPDATE: 2\n  - DELETE: 3\n  - UPDATE_CAPTIONS: 4\n  - UPDATE_CHAPTERS: 5\n  - UPDATE_PASSWORDS: 6\n  - CREATE_STUDIO_TASKS: 7\n  - UPDATE_SOURCE_FILE: 8\n  - UPDATE_ELEMENTS: 9\n  - REMOVE_CHANNEL_OWNERSHIP: 10\n  - CREATE_CHANNEL_OWNERSHIP: 11\n',
  },
)

export type VideoChannelActivityAction = Static<typeof VideoChannelActivityActionSchema>

export const VideoChannelActivityTargetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'VideoChannelActivityTarget',
    description:
      'The activity target:\n  - VIDEO: 1,\n  - PLAYLIST: 2,\n  - CHANNEL: 3,\n  - CHANNEL_SYNC: 4,\n  - VIDEO_IMPORT: 5\n',
  },
)

export type VideoChannelActivityTarget = Static<typeof VideoChannelActivityTargetSchema>

export const VideoStateConstantSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
          Type.Literal(9),
          Type.Literal(10),
          Type.Literal(11),
          Type.Literal(12),
          Type.Literal(13),
          Type.Literal(14),
          Type.Literal(15),
        ],
        {
          description:
            'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n- `10`: To move to the file system\n- `11`: Moving to the file system failed\n- `12`: Import failed\n- `13`: To duplicate, the files of another video are being copied\n- `14`: Duplication failed, the files of the other video could not be copied\n- `15`: The studio edition of a video saved as a new video failed\n',
        },
      ),
    ),
    label: Type.Optional(Type.String()),
  },
  { ref: 'VideoStateConstant' },
)

export type VideoStateConstant = Static<typeof VideoStateConstantSchema>

export const UserExportStateSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'UserExportState',
    description:
      'The user export state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  },
)

export type UserExportState = Static<typeof UserExportStateSchema>

export const UserImportStateSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'UserImportState',
    description:
      'The user import state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  },
)

export type UserImportState = Static<typeof UserImportStateSchema>

export const AbuseStateSetSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'AbuseStateSet',
  description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
})

export type AbuseStateSet = Static<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = Type.Object(
  { id: Type.Optional(AbuseStateSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'AbuseStateConstant' },
)

export type AbuseStateConstant = Static<typeof AbuseStateConstantSchema>

export const AbusePredefinedReasonsSchema = Type.Array(
  Type.Union([
    Type.Literal('violentOrAbusive'),
    Type.Literal('hatefulOrAbusive'),
    Type.Literal('spamOrMisleading'),
    Type.Literal('privacy'),
    Type.Literal('rights'),
    Type.Literal('serverRules'),
    Type.Literal('thumbnails'),
    Type.Literal('captions'),
  ]),
  { ref: 'AbusePredefinedReasons', examples: [['spamOrMisleading']] },
)

export type AbusePredefinedReasons = Static<typeof AbusePredefinedReasonsSchema>

export const VideoResolutionSetSchema = Type.Integer({
  ref: 'VideoResolutionSet',
  description:
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  examples: [240],
})

export type VideoResolutionSet = Static<typeof VideoResolutionSetSchema>

export const VideoResolutionConstantSchema = Type.Object(
  {
    id: Type.Optional(VideoResolutionSetSchema),
    label: Type.Optional(Type.String({ examples: ['240p'] })),
  },
  { ref: 'VideoResolutionConstant', description: 'resolutions and their labels for the video' },
)

export type VideoResolutionConstant = Static<typeof VideoResolutionConstantSchema>

export const VideoScheduledUpdateSchema = Type.Object(
  {
    privacy: Type.Optional(VideoPrivacySetSchema),
    updateAt: Type.String({ format: 'date-time', description: 'When to update the video' }),
  },
  { ref: 'VideoScheduledUpdate' },
)

export type VideoScheduledUpdate = Static<typeof VideoScheduledUpdateSchema>

export const ActorImageSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    fileUrl: Type.Optional(Type.String({ description: '**PeerTube >= 7.1**' })),
    width: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer({ description: '**PeerTube >= 7.3**' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ActorImage' },
)

export type ActorImage = Static<typeof ActorImageSchema>

export const AccountSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
  },
  { ref: 'AccountSummary' },
)

export type AccountSummary = Static<typeof AccountSummarySchema>

export const ThumbnailSchema = Type.Object(
  {
    fileUrl: Type.Optional(Type.String()),
    width: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    aspectRatio: Type.Optional(Type.String({ examples: ['16:9'] })),
  },
  { ref: 'Thumbnail' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const VideoChannelSummarySchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
  },
  { ref: 'VideoChannelSummary' },
)

export type VideoChannelSummary = Static<typeof VideoChannelSummarySchema>

export const VideoSummarySchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    uuid: Type.Optional(UUIDv4Schema),
    shortUUID: Type.Optional(ShortUUIDSchema),
    name: Type.Optional(Type.String()),
    isLive: Type.Optional(Type.Boolean()),
    nsfw: Type.Optional(Type.Boolean()),
    publishedAt: Type.Optional(Type.String({ format: 'date-time' })),
    thumbnails: Type.Optional(
      Type.Array(ThumbnailSchema, {
        description: '**PeerTube >= 8.1** Array of thumbnails for the video',
      }),
    ),
    channel: Type.Optional(VideoChannelSummarySchema),
  },
  { ref: 'VideoSummary' },
)

export type VideoSummary = Static<typeof VideoSummarySchema>

export const LiveScheduleSchema = Type.Object(
  {
    startAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the stream is scheduled to air at',
      }),
    ),
  },
  { ref: 'LiveSchedule' },
)

export type LiveSchedule = Static<typeof LiveScheduleSchema>

export const VideoSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    uuid: Type.Optional(UUIDv4Schema),
    shortUUID: Type.Optional(ShortUUIDSchema),
    isLive: Type.Optional(Type.Boolean()),
    liveSchedules: Type.Optional(Type.Array(LiveScheduleSchema)),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'time at which the video object was first drafted',
        examples: ['2017-10-01T10:52:46.396Z'],
      }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
        examples: ['2018-10-01T10:52:46.396Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "last time the video's metadata was modified",
        examples: ['2021-05-04T08:01:01.502Z'],
      }),
    ),
    originallyPublishedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
          examples: ['2010-10-01T10:52:46.396Z'],
        }),
        Type.Null(),
      ]),
    ),
    category: Type.Optional(VideoConstantNumberCategorySchema),
    licence: Type.Optional(VideoConstantNumberLicenceSchema),
    language: Type.Optional(VideoConstantStringLanguageSchema),
    privacy: Type.Optional(VideoPrivacyConstantSchema),
    truncatedDescription: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 3,
          maxLength: 250,
          description: 'truncated description of the video, written in Markdown.\n',
          examples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
          ],
        }),
        Type.Null(),
      ]),
    ),
    duration: Type.Optional(
      Type.Integer({ description: 'duration of the video in seconds', examples: [1419] }),
    ),
    aspectRatio: Type.Optional(
      Type.Union([
        Type.Number({
          description: '**PeerTube >= 6.1** Aspect ratio of the video stream',
          examples: [1.778],
        }),
        Type.Null(),
      ]),
    ),
    isLocal: Type.Optional(Type.Boolean()),
    name: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 120,
        description: 'title of the video',
        examples: ['What is PeerTube?'],
      }),
    ),
    thumbnailPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    previewPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    thumbnails: Type.Optional(
      Type.Array(ThumbnailSchema, {
        description: '**PeerTube >= 8.1** Array of thumbnails for the video',
      }),
    ),
    embedPath: Type.Optional(
      Type.String({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] }),
    ),
    views: Type.Optional(Type.Integer({ examples: [1337] })),
    likes: Type.Optional(Type.Integer({ examples: [42] })),
    dislikes: Type.Optional(Type.Integer({ examples: [7] })),
    comments: Type.Optional(
      Type.Integer({ description: '**PeerTube >= 7.2** Number of comments on the video' }),
    ),
    nsfw: Type.Optional(Type.Boolean()),
    nsfwFlags: Type.Optional(NSFWFlagSchema),
    nsfwSummary: Type.Optional(
      Type.String({
        description:
          '**PeerTube >= 7.2** More information about the sensitive content of the video',
      }),
    ),
    aiUsage: Type.Optional(VideoAIUsageConstantSchema),
    commercialContent: Type.Optional(VideoCommercialContentConstantSchema),
    recommendationScope: Type.Optional(VideoRecommendationScopeConstantSchema),
    waitTranscoding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    state: Type.Optional(VideoStateConstantSchema),
    scheduledUpdate: Type.Optional(Type.Union([VideoScheduledUpdateSchema, Type.Null()])),
    blacklisted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    blacklistedReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    account: Type.Optional(AccountSummarySchema),
    channel: Type.Optional(VideoChannelSummarySchema),
    userHistory: Type.Optional(
      Type.Union([Type.Object({ currentTime: Type.Optional(Type.Integer()) }), Type.Null()]),
    ),
    captionLanguages: Type.Optional(
      Type.Array(Type.String({ examples: ['fr'] }), {
        description:
          '**PeerTube >= 9.0** Languages of the video captions. Only returned by video lists',
      }),
    ),
  },
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const PlaylistElementSchema = Type.Object(
  {
    position: Type.Optional(Type.Integer()),
    startTimestamp: Type.Optional(Type.Integer()),
    stopTimestamp: Type.Optional(Type.Integer()),
    video: Type.Optional(Type.Union([VideoSchema, Type.Null()])),
  },
  { ref: 'PlaylistElement' },
)

export type PlaylistElement = Static<typeof PlaylistElementSchema>

export const FileStorageSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'FileStorage',
  description: 'The file storage type:\n  - `0` File system\n  - `1` Object storage\n',
})

export type FileStorage = Static<typeof FileStorageSchema>

export const VideoFileSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    magnetUri: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
        description:
          'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
      }),
    ),
    resolution: Type.Optional(VideoResolutionConstantSchema),
    size: Type.Optional(Type.Integer({ description: 'Video file size in bytes' })),
    torrentUrl: Type.Optional(Type.String({ description: 'Direct URL of the torrent file' })),
    torrentDownloadUrl: Type.Optional(
      Type.String({
        description:
          'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    fileUrl: Type.Optional(Type.String({ description: 'Direct URL of the video' })),
    playlistUrl: Type.Optional(
      Type.String({ description: 'Playlist URL of the file if it is owned by a playlist' }),
    ),
    fileDownloadUrl: Type.Optional(
      Type.String({
        description:
          'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    fps: Type.Optional(Type.Number({ description: 'Frames per second of the video file' })),
    width: Type.Optional(Type.Number({ description: '**PeerTube >= 6.1** Video stream width' })),
    height: Type.Optional(Type.Number({ description: '**PeerTube >= 6.1** Video stream height' })),
    metadataUrl: Type.Optional(
      Type.String({ description: 'URL dereferencing the output of ffprobe on the file' }),
    ),
    hasAudio: Type.Optional(
      Type.Boolean({ description: '**PeerTube >= 6.2** The file container has an audio stream' }),
    ),
    hasVideo: Type.Optional(
      Type.Boolean({ description: '**PeerTube >= 6.2** The file container has a video stream' }),
    ),
    storage: Type.Optional(FileStorageSchema),
  },
  { ref: 'VideoFile' },
)

export type VideoFile = Static<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = Type.Object(
  {
    playlistUrl: Type.Optional(Type.String()),
    segmentsSha256Url: Type.Optional(Type.String()),
    files: Type.Optional(
      Type.Array(VideoFileSchema, {
        description:
          'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
      }),
    ),
    redundancies: Type.Optional(Type.Array(Type.Object({ baseUrl: Type.Optional(Type.String()) }))),
  },
  { ref: 'VideoStreamingPlaylists-HLS' },
)

export type VideoStreamingPlaylistsHLS = Static<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(IdSchema),
      type: Type.Optional(Type.Literal(1, { description: 'Playlist type:\n- `1`: HLS\n' })),
    }),
    VideoStreamingPlaylistsHLSSchema,
  ],
  { ref: 'VideoStreamingPlaylists' },
)

export type VideoStreamingPlaylists = Static<typeof VideoStreamingPlaylistsSchema>

export const VideoInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Unknown()),
    uuid: Type.Optional(Type.Unknown()),
    name: Type.Optional(Type.Unknown()),
    state: Type.Optional(Type.Unknown()),
  },
  { ref: 'VideoInfo' },
)

export type VideoInfo = Static<typeof VideoInfoSchema>

export const ServerErrorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'URI identifying the error type. `about:blank` when the error has no specific type. Otherwise it links to the corresponding section of the [Errors](https://docs.joinpeertube.org/api-rest-reference/api.html#errors) documentation; the type name itself is also available in `code`.\n',
        examples: [
          'https://docs.joinpeertube.org/api-rest-reference/api.html#video-requires-password',
        ],
      }),
    ),
    detail: Type.Optional(
      Type.String({
        examples: ['Please provide a password to access this password protected video'],
      }),
    ),
    status: Type.Optional(Type.Integer({ examples: [403] })),
    code: Type.Optional(Type.String({ examples: ['video_requires_password'] })),
  },
  { ref: 'ServerError' },
)

export type ServerError = Static<typeof ServerErrorSchema>

export const ActorSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    url: Type.Optional(Type.String()),
    name: Type.Optional(UsernameSchema),
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
    host: Type.Optional(Type.String({ description: 'server on which the actor is resident' })),
    hostRedundancyAllowed: Type.Optional(
      Type.Union([
        Type.Boolean({ description: "whether this actor's host allows redundancy of its videos" }),
        Type.Null(),
      ]),
    ),
    followingCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'number of actors subscribed to by this actor, as seen by this instance',
      }),
    ),
    followersCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'number of followers of this actor, as seen by this instance',
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Actor' },
)

export type Actor = Static<typeof ActorSchema>

export const AccountSchema = Type.Intersect(
  [
    ActorSchema,
    Type.Object({
      userId: Type.Optional(Type.Union([IdSchema, Type.Null()])),
      displayName: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 120,
          description: 'editable name of the account, displayed in its representations',
        }),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: "text or bio displayed on the account's profile" }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const VideoChannelSchema = Type.Intersect(
  [
    ActorSchema,
    Type.Object({
      displayName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 120,
          description: 'editable name of the channel, displayed in its representations',
          examples: ['Videos of Framasoft'],
        }),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 3,
            maxLength: 1000,
            examples: ['Videos made with <3 by Framasoft'],
          }),
          Type.Null(),
        ]),
      ),
      support: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 3,
            maxLength: 1000,
            description:
              'text shown by default on all videos of this channel, to tell the audience how to support it',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
          Type.Null(),
        ]),
      ),
      publicEmail: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'Public email visible in podcast RSS feeds',
          }),
          Type.Null(),
        ]),
      ),
      isLocal: Type.Optional(Type.Boolean()),
      updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
      banners: Type.Optional(Type.Array(ActorImageSchema)),
      ownerAccount: Type.Optional(AccountSchema),
      videosCount: Type.Optional(
        Type.Integer({ description: 'only included when `withStats` is true' }),
      ),
      viewsPerDay: Type.Optional(
        Type.Array(
          Type.Object({
            date: Type.Optional(Type.String({ format: 'date-time' })),
            views: Type.Optional(Type.Integer()),
          }),
          {
            description:
              'only included when `withStats` is true. Chronologically ordered, spans the whole `statsDays` range. Each point aggregates `viewsGroupInterval` worth of views, starting at `date`\n',
          },
        ),
      ),
      viewsGroupInterval: Type.Optional(
        Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')], {
          description: 'bucket size of `viewsPerDay`, only included when `withStats` is true',
        }),
      ),
      totalViews: Type.Optional(
        Type.Integer({
          description:
            'lifetime views of all the channel videos, only included when `withStats` is true',
        }),
      ),
    }),
  ],
  { ref: 'VideoChannel' },
)

export type VideoChannel = Static<typeof VideoChannelSchema>

export const VideoDetailsSchema = Type.Intersect(
  [
    VideoSchema,
    Type.Object({
      viewers: Type.Optional(
        Type.Integer({
          description: 'If the video is a live, you have the amount of current viewers',
        }),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 3,
            maxLength: 1000,
            description: 'full description of the video, written in Markdown.\n',
            examples: [
              '"**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network,\nbased on free/libre software!*\\r\\n\\r\\n**Animation Produced by:** [LILA](https://libreart.info) - [ZeMarmot Team](https://film.zemarmot.net)\\r\\n\n*Directed by* Aryeom\\r\\n*Assistant* Jehan\\r\\n**Licence**: [CC-By-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)\\r\\n\\r\\n\n**Sponsored by** [Framasoft](https://framasoft.org)\\r\\n\\r\\n**Music**: [Red Step Forward](http://play.dogmazic.net/song.php?song_id=52491) - CC-By Ken Bushima\\r\\n\\r\\n\n**Movie Clip**: [Caminades 3: Llamigos](http://www.caminandes.com/) CC-By Blender Institute\\r\\n\\r\\n**Video sources**: https://gitlab.gnome.org/Jehan/what-is-peertube/"\n',
            ],
          }),
          Type.Null(),
        ]),
      ),
      support: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 3,
            maxLength: 1000,
            description: 'A text tell the audience how to support the video creator',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
          Type.Null(),
        ]),
      ),
      channel: Type.Optional(VideoChannelSchema),
      account: Type.Optional(AccountSchema),
      tags: Type.Optional(
        Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
          minItems: 1,
          maxItems: 5,
          examples: [['flowers', 'gardening']],
        }),
      ),
      commentsPolicy: Type.Optional(VideoCommentsPolicyConstantSchema),
      downloadEnabled: Type.Optional(Type.Boolean()),
      inputFileUpdatedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'Latest input file update. Null if the file has never been replaced since the original upload',
          }),
          Type.Null(),
        ]),
      ),
      trackerUrls: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'WebTorrent (`ws://` or `wss://`) and BitTorrent (`http://` or `https://`) trackers of the video\n',
          examples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        }),
      ),
      files: Type.Optional(
        Type.Array(VideoFileSchema, {
          description:
            'Web compatible video files. If Web Video is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        }),
      ),
      streamingPlaylists: Type.Optional(
        Type.Array(VideoStreamingPlaylistsSchema, {
          description:
            'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        }),
      ),
    }),
  ],
  { ref: 'VideoDetails' },
)

export type VideoDetails = Static<typeof VideoDetailsSchema>

export const FileRedundancyInformationSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    fileUrl: Type.Optional(Type.String()),
    strategy: Type.Optional(
      Type.Union([
        Type.Literal('manual'),
        Type.Literal('most-views'),
        Type.Literal('trending'),
        Type.Literal('recently-added'),
      ]),
    ),
    size: Type.Optional(Type.Integer()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    expiresOn: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'FileRedundancyInformation' },
)

export type FileRedundancyInformation = Static<typeof FileRedundancyInformationSchema>

export const VideoRedundancySchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    uuid: Type.Optional(UUIDv4Schema),
    redundancies: Type.Optional(
      Type.Object({
        streamingPlaylists: Type.Optional(Type.Array(FileRedundancyInformationSchema)),
      }),
    ),
  },
  { ref: 'VideoRedundancy' },
)

export type VideoRedundancy = Static<typeof VideoRedundancySchema>

export const BlocklistSubscriptionSummarySchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'BlocklistSubscriptionSummary' },
)

export type BlocklistSubscriptionSummary = Static<typeof BlocklistSubscriptionSummarySchema>

export const AccountBlockSchema = Type.Object(
  {
    byAccount: Type.Optional(AccountSchema),
    blockedAccount: Type.Optional(AccountSchema),
    blocklistSubscription: Type.Optional(
      Type.Union([BlocklistSubscriptionSummarySchema, Type.Null()]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AccountBlock' },
)

export type AccountBlock = Static<typeof AccountBlockSchema>

export const ServerBlockSchema = Type.Object(
  {
    byAccount: Type.Optional(AccountSchema),
    blockedServer: Type.Optional(Type.Object({ host: Type.Optional(Type.String()) })),
    blocklistSubscription: Type.Optional(
      Type.Union([BlocklistSubscriptionSummarySchema, Type.Null()]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ServerBlock' },
)

export type ServerBlock = Static<typeof ServerBlockSchema>

export const BlocklistSubscriptionSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    mutedAccountsCount: Type.Optional(Type.Integer({ minimum: 0 })),
    mutedServersCount: Type.Optional(Type.Integer({ minimum: 0 })),
    lastSyncAt: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BlocklistSubscription' },
)

export type BlocklistSubscription = Static<typeof BlocklistSubscriptionSchema>

export const BlocklistLogSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    action: Type.Optional(Type.Union([Type.Literal('add'), Type.Literal('delete')])),
    target: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BlocklistLog' },
)

export type BlocklistLog = Static<typeof BlocklistLogSchema>

export const AutoMuteListSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    actions: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('block'), Type.Literal('unblock')])),
          target: Type.Optional(Type.String()),
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
  },
  { ref: 'AutoMuteList' },
)

export type AutoMuteList = Static<typeof AutoMuteListSchema>

export const CommentAutoTagPoliciesSchema = Type.Object(
  {
    review: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Auto tags that automatically set the comment in review state',
      }),
    ),
  },
  { ref: 'CommentAutoTagPolicies' },
)

export type CommentAutoTagPolicies = Static<typeof CommentAutoTagPoliciesSchema>

export const VideoAutoTagPoliciesSchema = Type.Object(
  {
    autoBlock: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Auto tags that will automatically block videos matching these tags',
      }),
    ),
  },
  { ref: 'VideoAutoTagPolicies' },
)

export type VideoAutoTagPolicies = Static<typeof VideoAutoTagPoliciesSchema>

export const AutomaticTagAvailableSchema = Type.Object(
  {
    available: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'tag name' })),
          type: Type.Optional(
            Type.Union([Type.Literal('core'), Type.Literal('watched-words-list')]),
          ),
        }),
        {
          description:
            'Available auto tags that can be used to filter objects or set a comment in review state',
        },
      ),
    ),
  },
  { ref: 'AutomaticTagAvailable' },
)

export type AutomaticTagAvailable = Static<typeof AutomaticTagAvailableSchema>

export const VideoImportStateConstantSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
        ],
        {
          description:
            'The video import state (Pending = `1`, Success = `2`, Failed = `3`, Rejected = `4`, Cancelled = `5`, Processing = `6`)\n',
        },
      ),
    ),
    label: Type.Optional(Type.String({ examples: ['Pending'] })),
  },
  { ref: 'VideoImportStateConstant' },
)

export type VideoImportStateConstant = Static<typeof VideoImportStateConstantSchema>

export const AddVideoPasswordsSchema = Type.Array(Type.Unknown(), {
  ref: 'AddVideoPasswords',
  maxItems: 100,
  uniqueItems: true,
})

export type AddVideoPasswords = Static<typeof AddVideoPasswordsSchema>

export const VideoUploadRequestCommonSchema = Type.Object(
  {
    name: Type.String({
      minLength: 3,
      maxLength: 120,
      description: 'Video name',
      examples: ['What is PeerTube?'],
    }),
    channelId: Type.Integer({
      minimum: 1,
      description: 'Channel id that will contain this video',
      examples: [3],
    }),
    privacy: Type.Optional(VideoPrivacySetSchema),
    category: Type.Optional(VideoCategorySetSchema),
    licence: Type.Optional(VideoLicenceSetSchema),
    language: Type.Optional(VideoLanguageSetSchema),
    description: Type.Optional(
      Type.String({
        description: 'Video description',
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
        ],
      }),
    ),
    waitTranscoding: Type.Optional(
      Type.Boolean({ description: 'Whether or not we wait transcoding before publish the video' }),
    ),
    generateTranscription: Type.Optional(
      Type.Boolean({
        description:
          '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
      }),
    ),
    support: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 3,
          maxLength: 1000,
          description: 'A text tell the audience how to support the video creator',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
        Type.Null(),
      ]),
    ),
    nsfw: Type.Optional(
      Type.Boolean({ description: 'Whether or not this video contains sensitive content' }),
    ),
    nsfwSummary: Type.Optional(
      Type.Any({ description: 'More information about the sensitive content of the video' }),
    ),
    nsfwFlags: Type.Optional(NSFWFlagSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
        minItems: 1,
        maxItems: 5,
        uniqueItems: true,
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
        examples: [['framasoft', 'peertube']],
      }),
    ),
    commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
    recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
    aiUsage: Type.Optional(VideoAIUsageSetSchema),
    commercialContent: Type.Optional(VideoCommercialContentSetSchema),
    downloadEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable downloading for this video' }),
    ),
    originallyPublishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the content was originally published',
      }),
    ),
    scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
    thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
    previewfile: Type.Optional(
      Type.String({
        description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        deprecated: true,
      }),
    ),
    videoPasswords: Type.Optional(AddVideoPasswordsSchema),
  },
  { ref: 'VideoUploadRequestCommon' },
)

export type VideoUploadRequestCommon = Static<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = Type.Intersect(
  [
    Type.Union([
      Type.Object({ targetUrl: Type.Unknown() }),
      Type.Object({ magnetUri: Type.Unknown() }),
      Type.Object({ torrentfile: Type.Unknown() }),
    ]),
    VideoUploadRequestCommonSchema,
  ],
  { ref: 'VideoCreateImport' },
)

export type VideoCreateImport = Static<typeof VideoCreateImportSchema>

export const VideoImportSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    targetUrl: Type.Optional(
      Type.String({
        description: "remote URL where to find the import's source video",
        examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
      }),
    ),
    magnetUri: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
        description: "magnet URI allowing to resolve the import's source video",
      }),
    ),
    torrentfile: Type.Optional(
      Type.String({ description: 'Torrent file containing only the video file' }),
    ),
    torrentName: Type.Optional(Type.String()),
    state: Type.Optional(VideoImportStateConstantSchema),
    error: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    video: Type.Optional(Type.Union([VideoSchema, Type.Null()])),
  },
  { ref: 'VideoImport' },
)

export type VideoImport = Static<typeof VideoImportSchema>

export const VideoImportsListSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(VideoImportSchema, { maxItems: 100 })),
  },
  { ref: 'VideoImportsList' },
)

export type VideoImportsList = Static<typeof VideoImportsListSchema>

export const AbuseSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    reason: Type.Optional(
      Type.String({ minLength: 2, maxLength: 3000, examples: ['The video is a spam'] }),
    ),
    predefinedReasons: Type.Optional(AbusePredefinedReasonsSchema),
    reporterAccount: Type.Optional(AccountSchema),
    state: Type.Optional(AbuseStateConstantSchema),
    moderationComment: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 3000,
        examples: ['Decided to ban the server since it spams us regularly'],
      }),
    ),
    video: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer()),
        uuid: Type.Optional(UUIDv4Schema),
        shortUUID: Type.Optional(ShortUUIDSchema),
        name: Type.Optional(Type.String()),
        nsfw: Type.Optional(Type.Boolean()),
        startAt: Type.Optional(Type.String({ format: 'date-time' })),
        endAt: Type.Optional(Type.String({ format: 'date-time' })),
        deleted: Type.Optional(Type.Boolean()),
        blacklisted: Type.Optional(Type.Boolean()),
        thumbnailPath: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
        thumbnails: Type.Optional(
          Type.Array(ThumbnailSchema, {
            description: '**PeerTube >= 8.1** Array of thumbnails for the video',
          }),
        ),
        channel: Type.Optional(VideoChannelSchema),
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Abuse' },
)

export type Abuse = Static<typeof AbuseSchema>

export const AbuseMessageSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    message: Type.Optional(Type.String({ minLength: 2, maxLength: 3000 })),
    byModerator: Type.Optional(Type.Boolean()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    account: Type.Optional(AccountSummarySchema),
  },
  { ref: 'AbuseMessage' },
)

export type AbuseMessage = Static<typeof AbuseMessageSchema>

export const VideoBlacklistSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    reason: Type.Optional(Type.String({ description: 'Reason for the block (public)' })),
    internalNote: Type.Optional(
      Type.String({ description: 'Internal note for moderators/admins' }),
    ),
    unfederated: Type.Optional(Type.Boolean()),
    type: Type.Optional(
      Type.Integer({
        description:
          '- `1`: manual block - `2`: automatic block by instance policy - `3`: automatic block by auto-tag policy\n',
      }),
    ),
    video: Type.Optional(VideoSchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VideoBlacklist' },
)

export type VideoBlacklist = Static<typeof VideoBlacklistSchema>

export const VideoBlacklistCreateSchema = Type.Object(
  {
    reason: Type.Optional(Type.String({ description: 'Reason for the block (public)' })),
    unfederate: Type.Optional(Type.Boolean({ description: 'Whether to unfederate the video' })),
    internalNote: Type.Optional(
      Type.String({ description: 'Internal note for moderators/admins' }),
    ),
  },
  { ref: 'VideoBlacklistCreate' },
)

export type VideoBlacklistCreate = Static<typeof VideoBlacklistCreateSchema>

export const VideoBlacklistUpdateSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({ description: 'Reason for the block (displayed publicly)' }),
    ),
    internalNote: Type.Optional(
      Type.String({ description: 'Internal note for moderators/admins' }),
    ),
  },
  { ref: 'VideoBlacklistUpdate' },
)

export type VideoBlacklistUpdate = Static<typeof VideoBlacklistUpdateSchema>

export const ChangeOwnershipStateSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'ChangeOwnershipState',
    description: 'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
  },
)

export type ChangeOwnershipState = Static<typeof ChangeOwnershipStateSchema>

export const ChangeOwnershipSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(ChangeOwnershipStateSchema),
        label: Type.Optional(Type.String()),
      }),
    ),
    initiatorAccount: Type.Optional(AccountSchema),
    nextOwnerAccount: Type.Optional(AccountSchema),
    video: Type.Optional(VideoSummarySchema),
    videoChannel: Type.Optional(VideoChannelSummarySchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ChangeOwnership', description: 'Representation of a ownership change' },
)

export type ChangeOwnership = Static<typeof ChangeOwnershipSchema>

export const VideoPlaylistSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    uuid: Type.Optional(UUIDv4Schema),
    shortUUID: Type.Optional(ShortUUIDSchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ minLength: 3, maxLength: 1000 })),
    displayName: Type.Optional(Type.String({ minLength: 1, maxLength: 120 })),
    isLocal: Type.Optional(Type.Boolean()),
    videosLength: Type.Optional(Type.Integer({ minimum: 0 })),
    thumbnailPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    thumbnails: Type.Optional(
      Type.Array(ThumbnailSchema, {
        description: '**PeerTube >= 8.1** Array of thumbnails for the playlist',
      }),
    ),
    privacy: Type.Optional(VideoPlaylistPrivacyConstantSchema),
    type: Type.Optional(VideoPlaylistTypeConstantSchema),
    ownerAccount: Type.Optional(AccountSummarySchema),
    videoChannel: Type.Optional(VideoChannelSummarySchema),
    videoChannelPosition: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Position of the playlist in the channel' }),
    ),
  },
  { ref: 'VideoPlaylist' },
)

export type VideoPlaylist = Static<typeof VideoPlaylistSchema>

export const VideoCommentSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    url: Type.Optional(Type.String()),
    text: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Text of the comment',
        examples: ['This video is wonderful!'],
      }),
    ),
    threadId: Type.Optional(IdSchema),
    inReplyToCommentId: Type.Optional(Type.Union([IdSchema, Type.Null()])),
    videoId: Type.Optional(Type.Unknown()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    deletedAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', default: null }), Type.Null()]),
    ),
    isDeleted: Type.Optional(Type.Boolean({ default: false })),
    heldForReview: Type.Optional(Type.Boolean()),
    totalRepliesFromVideoAuthor: Type.Optional(Type.Integer({ minimum: 0 })),
    totalReplies: Type.Optional(Type.Integer({ minimum: 0 })),
    account: Type.Optional(AccountSchema),
  },
  { ref: 'VideoComment' },
)

export type VideoComment = Static<typeof VideoCommentSchema>

export const VideoCommentThreadTreeSchema = Type.Cyclic(
  {
    VideoCommentThreadTreeSchema: Type.Object({
      comment: Type.Optional(VideoCommentSchema),
      children: Type.Optional(
        Type.Array(Type.Ref('VideoCommentThreadTreeSchema'), {
          description:
            'Direct replies of `comment`. The server truncates the tree in depth (see the `maxDepth` parameter) and in width, so this array may contain less elements than `totalChildren`. Missing replies can be fetched using `GET /api/v1/videos/{id}/comments/{commentId}/replies`\n',
        }),
      ),
      totalChildren: Type.Optional(
        Type.Integer({
          minimum: 0,
          description: 'Total number of direct replies of `comment` the current user can see',
        }),
      ),
    }),
  },
  'VideoCommentThreadTreeSchema',
  { ref: 'VideoCommentThreadTree' },
)

export type VideoCommentThreadTree = Static<typeof VideoCommentThreadTreeSchema>

export const VideoCommentForOwnerOrAdminSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    url: Type.Optional(Type.Unknown()),
    text: Type.Optional(Type.Unknown()),
    heldForReview: Type.Optional(Type.Unknown()),
    threadId: Type.Optional(IdSchema),
    inReplyToCommentId: Type.Optional(Type.Unknown()),
    createdAt: Type.Optional(Type.Unknown()),
    updatedAt: Type.Optional(Type.Unknown()),
    account: Type.Optional(AccountSchema),
    video: Type.Optional(VideoInfoSchema),
    automaticTags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'VideoCommentForOwnerOrAdmin' },
)

export type VideoCommentForOwnerOrAdmin = Static<typeof VideoCommentForOwnerOrAdminSchema>

export const StoryboardSchema = Type.Object(
  {
    storyboardPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    fileUrl: Type.Optional(Type.String({ description: '**PeerTube >= 7.1**' })),
    totalHeight: Type.Optional(Type.Integer()),
    totalWidth: Type.Optional(Type.Integer()),
    spriteHeight: Type.Optional(Type.Integer()),
    spriteWidth: Type.Optional(Type.Integer()),
    spriteDuration: Type.Optional(Type.Integer()),
  },
  { ref: 'Storyboard' },
)

export type Storyboard = Static<typeof StoryboardSchema>

export const VideoCaptionSchema = Type.Object(
  {
    language: Type.Optional(VideoConstantStringLanguageSchema),
    automaticallyGenerated: Type.Optional(Type.Boolean()),
    captionPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    fileUrl: Type.Optional(Type.String({ description: '**PeerTube >= 7.1**' })),
    m3u8Url: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VideoCaption' },
)

export type VideoCaption = Static<typeof VideoCaptionSchema>

export const VideoChaptersSchema = Type.Object(
  {
    chapters: Type.Optional(
      Type.Object({ title: Type.Optional(Type.String()), timecode: Type.Optional(Type.Integer()) }),
    ),
  },
  { ref: 'VideoChapters' },
)

export type VideoChapters = Static<typeof VideoChaptersSchema>

export const PodcastChaptersSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ examples: ['1.2.0'] })),
    chapters: Type.Optional(
      Type.Array(
        Type.Object({
          startTime: Type.Optional(
            Type.Integer({ description: 'Start of the chapter, in seconds' }),
          ),
          title: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  {
    ref: 'PodcastChapters',
    description:
      'Podcasting 2.0 JSON chapters, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/examples/chapters/jsonChapters.md',
  },
)

export type PodcastChapters = Static<typeof PodcastChaptersSchema>

export const VideoSourceSchema = Type.Object(
  {
    inputFilename: Type.Optional(Type.String({ description: 'Uploaded/imported filename' })),
    fileDownloadUrl: Type.Optional(
      Type.String({
        description:
          '**PeerTube >= 6.1** If enabled by the admin, the video source file is kept on the server and can be downloaded by the owner',
      }),
    ),
    resolution: Type.Optional(VideoResolutionConstantSchema),
    size: Type.Optional(
      Type.Integer({ description: '**PeerTube >= 6.1** Video file size in bytes' }),
    ),
    fps: Type.Optional(
      Type.Number({ description: '**PeerTube >= 6.1** Frames per second of the video file' }),
    ),
    width: Type.Optional(Type.Integer({ description: '**PeerTube >= 6.1** Video stream width' })),
    height: Type.Optional(Type.Integer({ description: '**PeerTube >= 6.1** Video stream height' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VideoSource' },
)

export type VideoSource = Static<typeof VideoSourceSchema>

export const ActorInfoSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
  },
  { ref: 'ActorInfo' },
)

export type ActorInfo = Static<typeof ActorInfoSchema>

export const VideoStatsUserAgentDeviceSchema = Type.Union(
  [
    Type.Literal('console'),
    Type.Literal('embedded'),
    Type.Literal('mobile'),
    Type.Literal('smarttv'),
    Type.Literal('tablet'),
    Type.Literal('wearable'),
    Type.Literal('xr'),
    Type.Literal('desktop'),
  ],
  { ref: 'VideoStatsUserAgentDevice' },
)

export type VideoStatsUserAgentDevice = Static<typeof VideoStatsUserAgentDeviceSchema>

export const UserViewingVideoSchema = Type.Object(
  {
    currentTime: Type.Integer({
      description: 'timestamp within the video, in seconds',
      examples: [5],
    }),
    viewEvent: Type.Optional(
      Type.Literal('seek', {
        description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
      }),
    ),
    client: Type.Optional(
      Type.String({
        description:
          'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
      }),
    ),
    device: Type.Optional(VideoStatsUserAgentDeviceSchema),
    operatingSystem: Type.Optional(
      Type.String({
        description:
          'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
      }),
    ),
  },
  { ref: 'UserViewingVideo' },
)

export type UserViewingVideo = Static<typeof UserViewingVideoSchema>

export const VideoStatsOverallSchema = Type.Object(
  {
    averageWatchTime: Type.Optional(Type.Number()),
    totalWatchTime: Type.Optional(Type.Number()),
    viewersPeak: Type.Optional(Type.Number()),
    totalViewers: Type.Optional(Type.Number()),
    viewersPeakDate: Type.Optional(Type.String({ format: 'date-time' })),
    countries: Type.Optional(
      Type.Array(
        Type.Object({
          isoCode: Type.Optional(Type.String()),
          viewers: Type.Optional(Type.Number()),
        }),
      ),
    ),
    subdivisions: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), viewers: Type.Optional(Type.Number()) }),
      ),
    ),
  },
  { ref: 'VideoStatsOverall' },
)

export type VideoStatsOverall = Static<typeof VideoStatsOverallSchema>

export const VideoStatsUserAgentSchema = Type.Object(
  {
    clients: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), viewers: Type.Optional(Type.Number()) }),
      ),
    ),
    devices: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(VideoStatsUserAgentDeviceSchema),
          viewers: Type.Optional(Type.Number()),
        }),
      ),
    ),
    operatingSystem: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), viewers: Type.Optional(Type.Number()) }),
      ),
    ),
  },
  { ref: 'VideoStatsUserAgent' },
)

export type VideoStatsUserAgent = Static<typeof VideoStatsUserAgentSchema>

export const VideoStatsRetentionSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          second: Type.Optional(Type.Number()),
          retentionPercent: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'VideoStatsRetention' },
)

export type VideoStatsRetention = Static<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({ date: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) }),
      ),
    ),
  },
  { ref: 'VideoStatsTimeserie' },
)

export type VideoStatsTimeserie = Static<typeof VideoStatsTimeserieSchema>

export const ServerConfigSchema = Type.Object(
  {
    instance: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
        defaultClientRoute: Type.Optional(Type.String()),
        isNSFW: Type.Optional(Type.Boolean()),
        defaultNSFWPolicy: Type.Optional(Type.String()),
        serverCountry: Type.Optional(Type.String()),
        defaultLanguage: Type.Optional(Type.String()),
        support: Type.Optional(Type.Object({ text: Type.Optional(Type.String()) })),
        social: Type.Optional(
          Type.Object({
            externalLink: Type.Optional(Type.String()),
            mastodonLink: Type.Optional(Type.String()),
            blueskyLink: Type.Optional(Type.String()),
            xLink: Type.Optional(Type.String()),
          }),
        ),
        customizations: Type.Optional(
          Type.Object({
            javascript: Type.Optional(Type.String()),
            css: Type.Optional(Type.String()),
          }),
        ),
        avatars: Type.Optional(Type.Array(ActorImageSchema)),
        banners: Type.Optional(Type.Array(ActorImageSchema)),
      }),
    ),
    search: Type.Optional(
      Type.Object({
        remoteUri: Type.Optional(
          Type.Object({
            users: Type.Optional(Type.Boolean()),
            anonymous: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    plugin: Type.Optional(Type.Object({ registered: Type.Optional(Type.Array(Type.String())) })),
    theme: Type.Optional(Type.Object({ registered: Type.Optional(Type.Array(Type.String())) })),
    email: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    contactForm: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    serverVersion: Type.Optional(Type.String()),
    serverCommit: Type.Optional(Type.String()),
    signup: Type.Optional(
      Type.Object({
        allowed: Type.Optional(Type.Boolean()),
        allowedForCurrentIP: Type.Optional(Type.Boolean()),
        requiresEmailVerification: Type.Optional(Type.Boolean()),
      }),
    ),
    transcoding: Type.Optional(
      Type.Object({
        hls: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
        web_videos: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
        enabledResolutions: Type.Optional(Type.Array(VideoResolutionSetSchema)),
      }),
    ),
    live: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        allowReplay: Type.Optional(Type.Boolean()),
        dvr: Type.Optional(
          Type.Object({
            maxWindow: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  '**PeerTube >= 8.2** Max DVR window of a live, in seconds. `0` means DVR is disabled on the instance\n',
              }),
            ),
          }),
        ),
        latencySetting: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
        maxDuration: Type.Optional(
          Type.Integer({
            description: 'Max duration of a live, in milliseconds. `-1` means no limit',
          }),
        ),
        maxInstanceLives: Type.Optional(
          Type.Integer({
            description: 'Max number of concurrent lives on the instance. `-1` means no limit',
          }),
        ),
        maxUserLives: Type.Optional(
          Type.Integer({
            description: 'Max number of concurrent lives per user. `-1` means no limit',
          }),
        ),
        transcoding: Type.Optional(
          Type.Object({
            enabled: Type.Optional(Type.Boolean()),
            enabledResolutions: Type.Optional(Type.Array(VideoResolutionSetSchema)),
          }),
        ),
        rtmp: Type.Optional(Type.Object({ port: Type.Optional(Type.Integer()) })),
      }),
    ),
    import: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            http: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
            torrent: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
        videoChannelSynchronization: Type.Optional(
          Type.Object({ enabled: Type.Optional(Type.Boolean()) }),
        ),
        users: Type.Optional(
          Type.Object({
            enabled: Type.Optional(Type.Boolean()),
            resumableUpload: Type.Optional(
              Type.Object({
                minChunkSize: Type.Optional(
                  Type.Number({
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
    export: Type.Optional(
      Type.Object({
        users: Type.Optional(
          Type.Object({
            enabled: Type.Optional(Type.Boolean()),
            exportExpiration: Type.Optional(Type.Number({ description: 'In milliseconds' })),
            maxUserVideoQuota: Type.Optional(Type.Number({ description: 'In bytes' })),
          }),
        ),
      }),
    ),
    autoBlacklist: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            ofUsers: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    blocklist: Type.Optional(
      Type.Object({
        publicLog: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
      }),
    ),
    avatar: Type.Optional(
      Type.Object({
        file: Type.Optional(
          Type.Object({ size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })) }),
        ),
        extensions: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    video: Type.Optional(
      Type.Object({
        image: Type.Optional(
          Type.Object({
            extensions: Type.Optional(Type.Array(Type.String())),
            size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })),
          }),
        ),
        file: Type.Optional(Type.Object({ extensions: Type.Optional(Type.Array(Type.String())) })),
      }),
    ),
    videoCaption: Type.Optional(
      Type.Object({
        file: Type.Optional(
          Type.Object({
            size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })),
            extensions: Type.Optional(Type.Array(Type.String())),
          }),
        ),
      }),
    ),
    user: Type.Optional(
      Type.Object({
        videoQuota: Type.Optional(
          Type.Integer({ description: 'In bytes', examples: [16810141515] }),
        ),
        videoQuotaDaily: Type.Optional(
          Type.Integer({ description: 'In bytes', examples: [1681014151] }),
        ),
      }),
    ),
    trending: Type.Optional(
      Type.Object({
        videos: Type.Optional(Type.Object({ intervalDays: Type.Optional(Type.Integer()) })),
      }),
    ),
    tracker: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    followings: Type.Optional(
      Type.Object({
        instance: Type.Optional(
          Type.Object({
            autoFollowIndex: Type.Optional(Type.Object({ indexUrl: Type.Optional(Type.String()) })),
          }),
        ),
      }),
    ),
    federation: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    homepage: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    openTelemetry: Type.Optional(
      Type.Object(
        {
          metrics: Type.Optional(
            Type.Object({
              enabled: Type.Optional(Type.Boolean()),
              playbackStatsInterval: Type.Optional(Type.Number({ description: 'Milliseconds' })),
            }),
          ),
        },
        { description: 'PeerTube >= 6.1' },
      ),
    ),
    views: Type.Optional(
      Type.Object(
        {
          videos: Type.Optional(
            Type.Object({
              countViewAfter: Type.Optional(Type.Number({ description: 'Milliseconds' })),
              watchingInterval: Type.Optional(
                Type.Object({
                  anonymous: Type.Optional(Type.Number({ description: 'Milliseconds' })),
                  users: Type.Optional(Type.Number({ description: 'Milliseconds' })),
                }),
              ),
            }),
          ),
        },
        { description: 'PeerTube >= 6.1' },
      ),
    ),
  },
  { ref: 'ServerConfig' },
)

export type ServerConfig = Static<typeof ServerConfigSchema>

export const SendClientLogSchema = Type.Object(
  {
    message: Type.String(),
    url: Type.String({ description: 'URL of the current user page' }),
    level: Type.Union([Type.Literal('error'), Type.Literal('warn')]),
    stackTrace: Type.Optional(
      Type.String({ description: 'Stack trace of the error if there is one' }),
    ),
    userAgent: Type.Optional(
      Type.String({ description: 'User agent of the web browser that sends the message' }),
    ),
    meta: Type.Optional(Type.String({ description: 'Additional information regarding this log' })),
  },
  { ref: 'SendClientLog' },
)

export type SendClientLog = Static<typeof SendClientLogSchema>

export const ServerStatsSchema = Type.Object(
  {
    totalUsers: Type.Optional(Type.Number()),
    totalDailyActiveUsers: Type.Optional(Type.Number()),
    totalWeeklyActiveUsers: Type.Optional(Type.Number()),
    totalMonthlyActiveUsers: Type.Optional(Type.Number()),
    totalModerators: Type.Optional(
      Type.Number({
        description:
          '**PeerTube >= 6.1** Value is null if the admin disabled total moderators stats',
      }),
    ),
    totalAdmins: Type.Optional(
      Type.Number({
        description: '**PeerTube >= 6.1** Value is null if the admin disabled total admins stats',
      }),
    ),
    totalLocalVideos: Type.Optional(Type.Number()),
    totalLocalVideoViews: Type.Optional(
      Type.Number({ description: 'Total video views made on the instance' }),
    ),
    totalLocalVideoDownloads: Type.Optional(
      Type.Number({ description: 'Total video downloads made on the instance' }),
    ),
    totalLocalVideoComments: Type.Optional(
      Type.Number({ description: 'Total comments made by local users' }),
    ),
    totalLocalVideoFilesSize: Type.Optional(Type.Number()),
    totalVideos: Type.Optional(Type.Number()),
    totalVideoComments: Type.Optional(Type.Number()),
    totalLocalVideoChannels: Type.Optional(Type.Number()),
    totalLocalDailyActiveVideoChannels: Type.Optional(Type.Number()),
    totalLocalWeeklyActiveVideoChannels: Type.Optional(Type.Number()),
    totalLocalMonthlyActiveVideoChannels: Type.Optional(Type.Number()),
    totalLocalPlaylists: Type.Optional(Type.Number()),
    totalInstanceFollowers: Type.Optional(Type.Number()),
    totalInstanceFollowing: Type.Optional(Type.Number()),
    videosRedundancy: Type.Optional(
      Type.Array(
        Type.Object({
          strategy: Type.Optional(Type.String()),
          totalSize: Type.Optional(Type.Number()),
          totalUsed: Type.Optional(Type.Number()),
          totalVideoFiles: Type.Optional(Type.Number()),
          totalVideos: Type.Optional(Type.Number()),
        }),
      ),
    ),
    totalActivityPubMessagesProcessed: Type.Optional(Type.Number()),
    totalActivityPubMessagesSuccesses: Type.Optional(Type.Number()),
    totalActivityPubMessagesErrors: Type.Optional(Type.Number()),
    activityPubMessagesProcessedPerSecond: Type.Optional(Type.Number()),
    totalActivityPubMessagesWaiting: Type.Optional(Type.Number()),
    averageRegistrationRequestResponseTimeMs: Type.Optional(
      Type.Number({
        description:
          '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      }),
    ),
    totalRegistrationRequestsProcessed: Type.Optional(
      Type.Number({
        description:
          '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      }),
    ),
    totalRegistrationRequests: Type.Optional(
      Type.Number({
        description:
          '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
      }),
    ),
    averageAbuseResponseTimeMs: Type.Optional(
      Type.Number({
        description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
      }),
    ),
    totalAbusesProcessed: Type.Optional(
      Type.Number({
        description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
      }),
    ),
    totalAbuses: Type.Optional(
      Type.Number({
        description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats',
      }),
    ),
  },
  { ref: 'ServerStats' },
)

export type ServerStats = Static<typeof ServerStatsSchema>

export const ServerConfigAboutSchema = Type.Object(
  {
    instance: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
        codeOfConduct: Type.Optional(Type.String()),
        hardwareInformation: Type.Optional(Type.String()),
        creationReason: Type.Optional(Type.String()),
        moderationInformation: Type.Optional(Type.String()),
        administrator: Type.Optional(Type.String()),
        maintenanceLifetime: Type.Optional(Type.String()),
        businessModel: Type.Optional(Type.String()),
        support: Type.Optional(Type.Object({ text: Type.Optional(Type.String()) })),
        languages: Type.Optional(Type.Array(Type.String())),
        categories: Type.Optional(Type.Array(Type.Integer())),
        avatars: Type.Optional(Type.Array(ActorImageSchema)),
        banners: Type.Optional(Type.Array(ActorImageSchema)),
      }),
    ),
  },
  { ref: 'ServerConfigAbout' },
)

export type ServerConfigAbout = Static<typeof ServerConfigAboutSchema>

export const InstanceTranslationSchema = Type.Object(
  {
    language: Type.Optional(
      Type.String({ description: 'Locale of the web interface', examples: ['fr-FR'] }),
    ),
    shortDescription: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    terms: Type.Optional(Type.String()),
    codeOfConduct: Type.Optional(Type.String()),
    moderationInformation: Type.Optional(Type.String()),
    administrator: Type.Optional(Type.String()),
    creationReason: Type.Optional(Type.String()),
    maintenanceLifetime: Type.Optional(Type.String()),
    businessModel: Type.Optional(Type.String()),
    hardwareInformation: Type.Optional(Type.String()),
    supportText: Type.Optional(Type.String()),
  },
  { ref: 'InstanceTranslation' },
)

export type InstanceTranslation = Static<typeof InstanceTranslationSchema>

export const ServerConfigCustomSchema = Type.Object(
  {
    instance: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
        codeOfConduct: Type.Optional(Type.String()),
        creationReason: Type.Optional(Type.String()),
        moderationInformation: Type.Optional(Type.String()),
        administrator: Type.Optional(Type.String()),
        maintenanceLifetime: Type.Optional(Type.String()),
        businessModel: Type.Optional(Type.String()),
        hardwareInformation: Type.Optional(Type.String()),
        translations: Type.Optional(
          Type.Array(InstanceTranslationSchema, {
            description:
              'Translations of the instance information. Empty fields fall back to the default instance information',
          }),
        ),
        languages: Type.Optional(Type.Array(Type.String())),
        categories: Type.Optional(Type.Array(Type.Number())),
        isNSFW: Type.Optional(Type.Boolean()),
        defaultNSFWPolicy: Type.Optional(Type.String()),
        serverCountry: Type.Optional(Type.String()),
        support: Type.Optional(Type.Object({ text: Type.Optional(Type.String()) })),
        social: Type.Optional(
          Type.Object({
            externalLink: Type.Optional(Type.String()),
            mastodonLink: Type.Optional(Type.String()),
            blueskyLink: Type.Optional(Type.String()),
            xLink: Type.Optional(Type.String()),
          }),
        ),
        defaultClientRoute: Type.Optional(Type.String()),
        customizations: Type.Optional(
          Type.Object({
            javascript: Type.Optional(Type.String()),
            css: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    theme: Type.Optional(Type.Object({ default: Type.Optional(Type.String()) })),
    services: Type.Optional(
      Type.Object({
        twitter: Type.Optional(Type.Object({ username: Type.Optional(Type.String()) })),
      }),
    ),
    cache: Type.Optional(
      Type.Object({
        previews: Type.Optional(Type.Object({ size: Type.Optional(Type.Integer()) })),
        captions: Type.Optional(Type.Object({ size: Type.Optional(Type.Integer()) })),
      }),
    ),
    signup: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        limit: Type.Optional(Type.Integer()),
        requiresEmailVerification: Type.Optional(Type.Boolean()),
      }),
    ),
    admin: Type.Optional(Type.Object({ email: Type.Optional(Type.String({ format: 'email' })) })),
    contactForm: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    user: Type.Optional(
      Type.Object(
        {
          videoQuota: Type.Optional(Type.Integer({ examples: [16810141515] })),
          videoQuotaDaily: Type.Optional(Type.Integer({ examples: [1681014151] })),
        },
        { description: 'Settings that apply to new users, if registration is enabled' },
      ),
    ),
    transcoding: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean()),
          originalFile: Type.Optional(Type.Object({ keep: Type.Optional(Type.Boolean()) })),
          allowAdditionalExtensions: Type.Optional(
            Type.Boolean({
              description:
                'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
            }),
          ),
          allowAudioFiles: Type.Optional(
            Type.Boolean({
              description:
                'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
            }),
          ),
          threads: Type.Optional(
            Type.Integer({ description: 'Amount of threads used by ffmpeg for 1 transcoding job' }),
          ),
          concurrency: Type.Optional(
            Type.Number({ description: 'Amount of transcoding jobs to execute in parallel' }),
          ),
          profile: Type.Optional(
            Type.Literal('default', {
              description:
                "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
            }),
          ),
          resolutions: Type.Optional(
            Type.Object(
              {
                '0p': Type.Optional(Type.Boolean()),
                '144p': Type.Optional(Type.Boolean()),
                '240p': Type.Optional(Type.Boolean()),
                '360p': Type.Optional(Type.Boolean()),
                '480p': Type.Optional(Type.Boolean()),
                '720p': Type.Optional(Type.Boolean()),
                '1080p': Type.Optional(Type.Boolean()),
                '1440p': Type.Optional(Type.Boolean()),
                '2160p': Type.Optional(Type.Boolean()),
              },
              { description: 'Resolutions to transcode _new videos_ to' },
            ),
          ),
          web_videos: Type.Optional(
            Type.Object(
              { enabled: Type.Optional(Type.Boolean()) },
              { description: 'Web Video specific settings' },
            ),
          ),
          hls: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(Type.Boolean()),
                splitAudioAndVideo: Type.Optional(Type.Boolean()),
              },
              { description: 'HLS specific settings' },
            ),
          ),
        },
        { description: 'Settings pertaining to transcoding jobs' },
      ),
    ),
    import: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            http: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
            torrent: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
        video_channel_synchronization: Type.Optional(
          Type.Object({ enabled: Type.Optional(Type.Boolean()) }),
        ),
      }),
    ),
    autoBlacklist: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            ofUsers: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    blocklist: Type.Optional(
      Type.Object({
        publicLog: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
      }),
    ),
    followers: Type.Optional(
      Type.Object({
        instance: Type.Optional(
          Type.Object({
            enabled: Type.Optional(Type.Boolean()),
            manualApproval: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    storyboard: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    defaults: Type.Optional(
      Type.Object({
        publish: Type.Optional(
          Type.Object({
            downloadEnabled: Type.Optional(Type.Boolean()),
            commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
            recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
            privacy: Type.Optional(VideoPrivacySetSchema),
            licence: Type.Optional(VideoLicenceSetSchema),
          }),
        ),
        p2p: Type.Optional(
          Type.Object({
            webapp: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
            embed: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
        player: Type.Optional(Type.Object({ autoPlay: Type.Optional(Type.Boolean()) })),
      }),
    ),
  },
  { ref: 'ServerConfigCustom' },
)

export type ServerConfigCustom = Static<typeof ServerConfigCustomSchema>

export const CustomHomepageSchema = Type.Object(
  { content: Type.Optional(Type.String()) },
  { ref: 'CustomHomepage' },
)

export type CustomHomepage = Static<typeof CustomHomepageSchema>

export const FollowSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    follower: Type.Optional(ActorSchema),
    following: Type.Optional(ActorSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
      }),
    ),
    state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Follow' },
)

export type Follow = Static<typeof FollowSchema>

export const PredefinedAbuseReasonsSchema = Type.Array(
  Type.Union([
    Type.Literal('violentOrAbusive'),
    Type.Literal('hatefulOrAbusive'),
    Type.Literal('spamOrMisleading'),
    Type.Literal('privacy'),
    Type.Literal('rights'),
    Type.Literal('serverRules'),
    Type.Literal('thumbnails'),
    Type.Literal('captions'),
  ]),
  {
    ref: 'PredefinedAbuseReasons',
    maxItems: 8,
    description: 'Reason categories that help triage reports',
  },
)

export type PredefinedAbuseReasons = Static<typeof PredefinedAbuseReasonsSchema>

export const JobTypeSchema = Type.Union(
  [
    Type.Literal('activitypub-cleaner'),
    Type.Literal('activitypub-follow'),
    Type.Literal('activitypub-http-broadcast'),
    Type.Literal('activitypub-http-broadcast-parallel'),
    Type.Literal('activitypub-http-fetcher'),
    Type.Literal('activitypub-http-unicast'),
    Type.Literal('activitypub-refresher'),
    Type.Literal('actor-keys'),
    Type.Literal('after-video-channel-import'),
    Type.Literal('build-automatic-tags'),
    Type.Literal('build-object-automatic-tags'),
    Type.Literal('create-user-export'),
    Type.Literal('email'),
    Type.Literal('federate-video'),
    Type.Literal('generate-video-storyboard'),
    Type.Literal('import-user-archive'),
    Type.Literal('manage-video-torrent'),
    Type.Literal('move-to-file-system'),
    Type.Literal('move-to-object-storage'),
    Type.Literal('notify'),
    Type.Literal('transcoding-job-builder'),
    Type.Literal('video-channel-import'),
    Type.Literal('video-file-import'),
    Type.Literal('video-files-lifecycle'),
    Type.Literal('video-import'),
    Type.Literal('video-live-ending'),
    Type.Literal('video-redundancy'),
    Type.Literal('video-studio-edition'),
    Type.Literal('video-transcoding'),
    Type.Literal('video-transcription'),
    Type.Literal('videos-stats'),
  ],
  { ref: 'JobType' },
)

export type JobType = Static<typeof JobTypeSchema>

export const JobSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    state: Type.Optional(
      Type.Union([
        Type.Literal('active'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('waiting'),
        Type.Literal('delayed'),
      ]),
    ),
    type: Type.Optional(JobTypeSchema),
    data: Type.Optional(Type.Any()),
    error: Type.Optional(Type.Any()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    finishedOn: Type.Optional(Type.String({ format: 'date-time' })),
    processedOn: Type.Optional(Type.String({ format: 'date-time' })),
    canCancel: Type.Optional(
      Type.Boolean({
        description: 'Whether this job is currently running and supports cancellation',
      }),
    ),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const AddUserResponseSchema = Type.Object(
  {
    user: Type.Optional(
      Type.Object({
        id: Type.Optional(IdSchema),
        account: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
      }),
    ),
  },
  { ref: 'AddUserResponse' },
)

export type AddUserResponse = Static<typeof AddUserResponseSchema>

export const VideoUploadRequestLegacySchema = Type.Intersect(
  [
    VideoUploadRequestCommonSchema,
    Type.Object({ videofile: Type.String({ description: 'Video file' }) }),
  ],
  { ref: 'VideoUploadRequestLegacy' },
)

export type VideoUploadRequestLegacy = Static<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = Type.Intersect(
  [
    VideoUploadRequestCommonSchema,
    Type.Object({
      filename: Type.String({
        description: 'Video filename including extension',
        examples: ['what_is_peertube.mp4'],
      }),
      thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
      previewfile: Type.Optional(
        Type.String({
          description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          deprecated: true,
        }),
      ),
    }),
  ],
  { ref: 'VideoUploadRequestResumable' },
)

export type VideoUploadRequestResumable = Static<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = Type.Object(
  {
    video: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Unknown()),
        uuid: Type.Optional(Type.Unknown()),
        shortUUID: Type.Optional(Type.Unknown()),
      }),
    ),
  },
  { ref: 'VideoUploadResponse' },
)

export type VideoUploadResponse = Static<typeof VideoUploadResponseSchema>

export const VideoReplaceSourceRequestResumableSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        description: 'Video filename including extension',
        examples: ['what_is_peertube.mp4'],
      }),
    ),
  },
  { ref: 'VideoReplaceSourceRequestResumable' },
)

export type VideoReplaceSourceRequestResumable = Static<
  typeof VideoReplaceSourceRequestResumableSchema
>

export const UserImportResumableSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        description: 'Archive filename including extension',
        examples: ['user-export-6-2024-02-09T10_12_11.682Z'],
      }),
    ),
  },
  { ref: 'UserImportResumable' },
)

export type UserImportResumable = Static<typeof UserImportResumableSchema>

export const CommentThreadResponseSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({ description: 'Total threads (included deleted ones) on this video' }),
    ),
    totalNotDeletedComments: Type.Optional(
      Type.Integer({
        description: 'Total not-deleted threads (included deleted ones) on this video',
      }),
    ),
    data: Type.Optional(Type.Array(VideoCommentSchema, { maxItems: 100 })),
  },
  { ref: 'CommentThreadResponse' },
)

export type CommentThreadResponse = Static<typeof CommentThreadResponseSchema>

export const CommentThreadPostResponseSchema = Type.Object(
  { comment: Type.Optional(VideoCommentSchema) },
  { ref: 'CommentThreadPostResponse' },
)

export type CommentThreadPostResponse = Static<typeof CommentThreadPostResponseSchema>

export const VideoTokenResponseSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Object({
        token: Type.Optional(Type.String()),
        expires: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
  },
  { ref: 'VideoTokenResponse' },
)

export type VideoTokenResponse = Static<typeof VideoTokenResponseSchema>

export const VideoListResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(VideoSchema, { maxItems: 100 })),
  },
  { ref: 'VideoListResponse' },
)

export type VideoListResponse = Static<typeof VideoListResponseSchema>

export const ChannelActivityListResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer()),
          account: Type.Optional(Type.Union([AccountSummarySchema, Type.Null()])),
          action: Type.Optional(
            Type.Object({
              id: Type.Optional(VideoChannelActivityActionSchema),
              label: Type.Optional(Type.String()),
            }),
          ),
          targetType: Type.Optional(
            Type.Object({
              id: Type.Optional(VideoChannelActivityTargetSchema),
              label: Type.Optional(Type.String()),
            }),
          ),
          details: Type.Optional(Type.Any()),
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          channel: Type.Optional(
            Type.Object({
              id: Type.Optional(IdSchema),
              name: Type.Optional(Type.String()),
              displayName: Type.Optional(Type.String()),
              url: Type.Optional(Type.String()),
            }),
          ),
          video: Type.Optional(
            Type.Union([
              Type.Object({
                id: Type.Optional(IdSchema),
                name: Type.Optional(Type.String()),
                uuid: Type.Optional(UUIDv4Schema),
                shortUUID: Type.Optional(ShortUUIDSchema),
                url: Type.Optional(Type.String()),
                isLive: Type.Optional(Type.Boolean()),
              }),
              Type.Null(),
            ]),
          ),
          videoImport: Type.Optional(
            Type.Union([
              Type.Object({
                id: Type.Optional(IdSchema),
                name: Type.Optional(Type.String()),
                uuid: Type.Optional(UUIDv4Schema),
                shortUUID: Type.Optional(ShortUUIDSchema),
                url: Type.Optional(Type.String()),
                targetUrl: Type.Optional(Type.String({ format: 'uri' })),
              }),
              Type.Null(),
            ]),
          ),
          playlist: Type.Optional(
            Type.Union([
              Type.Object({
                id: Type.Optional(IdSchema),
                name: Type.Optional(Type.String()),
                uuid: Type.Optional(UUIDv4Schema),
                shortUUID: Type.Optional(ShortUUIDSchema),
                url: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          ),
          channelSync: Type.Optional(
            Type.Union([
              Type.Object({
                id: Type.Optional(IdSchema),
                externalChannelUrl: Type.Optional(Type.String({ format: 'uri' })),
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
  },
  { ref: 'ChannelActivityListResponse' },
)

export type ChannelActivityListResponse = Static<typeof ChannelActivityListResponseSchema>

export const NotificationSettingValueSchema = Type.Integer({
  ref: 'NotificationSettingValue',
  description:
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
})

export type NotificationSettingValue = Static<typeof NotificationSettingValueSchema>

export const UserNotificationSettingsSchema = Type.Object(
  {
    abuseAsModerator: Type.Optional(NotificationSettingValueSchema),
    videoAutoBlacklistAsModerator: Type.Optional(NotificationSettingValueSchema),
    newUserRegistration: Type.Optional(NotificationSettingValueSchema),
    newVideoFromSubscription: Type.Optional(NotificationSettingValueSchema),
    blacklistOnMyVideo: Type.Optional(NotificationSettingValueSchema),
    myVideoPublished: Type.Optional(NotificationSettingValueSchema),
    myVideoImportFinished: Type.Optional(NotificationSettingValueSchema),
    commentMention: Type.Optional(NotificationSettingValueSchema),
    newCommentOnMyVideo: Type.Optional(NotificationSettingValueSchema),
    newFollow: Type.Optional(NotificationSettingValueSchema),
    newInstanceFollower: Type.Optional(NotificationSettingValueSchema),
    autoInstanceFollowing: Type.Optional(NotificationSettingValueSchema),
    abuseStateChange: Type.Optional(NotificationSettingValueSchema),
    abuseNewMessage: Type.Optional(NotificationSettingValueSchema),
    newPeerTubeVersion: Type.Optional(NotificationSettingValueSchema),
    newPluginVersion: Type.Optional(NotificationSettingValueSchema),
    myVideoStudioEditionFinished: Type.Optional(NotificationSettingValueSchema),
    myVideoTranscriptionGenerated: Type.Optional(NotificationSettingValueSchema),
  },
  { ref: 'UserNotificationSettings' },
)

export type UserNotificationSettings = Static<typeof UserNotificationSettingsSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    username: Type.Optional(UsernameSchema),
    email: Type.Optional(Type.String({ format: 'email', description: 'The user email' })),
    emailVerified: Type.Optional(
      Type.Boolean({ description: 'Has the user confirmed their email address?' }),
    ),
    nsfwPolicy: Type.Optional(NSFWPolicySchema),
    nsfwFlagsDisplayed: Type.Optional(NSFWFlagSchema),
    nsfwFlagsHidden: Type.Optional(NSFWFlagSchema),
    nsfwFlagsWarned: Type.Optional(NSFWFlagSchema),
    nsfwFlagsBlurred: Type.Optional(NSFWFlagSchema),
    aiUsagesHidden: Type.Optional(
      Type.Array(VideoAIUsageSetSchema, {
        description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
      }),
    ),
    adminFlags: Type.Optional(UserAdminFlagsSchema),
    autoPlayNextVideo: Type.Optional(
      Type.Boolean({
        description:
          'Automatically start playing the upcoming video after the currently playing video',
      }),
    ),
    autoPlayNextVideoPlaylist: Type.Optional(
      Type.Boolean({
        description:
          'Automatically start playing the video on the playlist after the currently playing video',
      }),
    ),
    autoPlayVideo: Type.Optional(
      Type.Boolean({ description: 'Automatically start playing the video on the watch page' }),
    ),
    p2pEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable P2P in the player or not' }),
    ),
    videosHistoryEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to keep track of watched history or not' }),
    ),
    videoLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'list of languages to filter videos down to' }),
    ),
    videoCategories: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'list of categories to filter videos down to (`null` means all categories)',
        }),
        Type.Null(),
      ]),
    ),
    videoLive: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('both')], {
        description: 'filter videos down to lives (`true`), VODs (`false`) or display both',
      }),
    ),
    language: Type.Optional(Type.String({ description: 'default language for this user' })),
    videoQuota: Type.Optional(
      Type.Integer({ description: 'The user video quota in bytes', examples: [-1] }),
    ),
    videoQuotaDaily: Type.Optional(
      Type.Integer({ description: 'The user daily video quota in bytes', examples: [-1] }),
    ),
    role: Type.Optional(
      Type.Object({
        id: Type.Optional(UserRoleSchema),
        label: Type.Optional(
          Type.Union([
            Type.Literal('User'),
            Type.Literal('Moderator'),
            Type.Literal('Administrator'),
          ]),
        ),
      }),
    ),
    theme: Type.Optional(Type.String({ description: 'Theme enabled by this user' })),
    account: Type.Optional(AccountSchema),
    notificationSettings: Type.Optional(UserNotificationSettingsSchema),
    videoChannels: Type.Optional(Type.Array(VideoChannelSchema)),
    blocked: Type.Optional(Type.Boolean()),
    blockedReason: Type.Optional(Type.String()),
    noInstanceConfigWarningModal: Type.Optional(Type.Boolean()),
    noAccountSetupWarningModal: Type.Optional(Type.Boolean()),
    noWelcomeModal: Type.Optional(Type.Boolean()),
    createdAt: Type.Optional(Type.String()),
    pluginAuth: Type.Optional(
      Type.String({ description: 'Auth plugin to use to authenticate the user' }),
    ),
    lastLoginDate: Type.Optional(Type.String({ format: 'date-time' })),
    twoFactorEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has enabled two-factor authentication or not',
      }),
    ),
    newFeaturesInfoRead: Type.Optional(
      Type.Number({ description: 'New features information the user has read' }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserWithStatsSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      videosCount: Type.Optional(Type.Integer({ description: 'Count of videos published' })),
      abusesCount: Type.Optional(
        Type.Integer({ description: 'Count of reports/abuses of which the user is a target' }),
      ),
      abusesAcceptedCount: Type.Optional(
        Type.Integer({
          description:
            'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
        }),
      ),
      abusesCreatedCount: Type.Optional(
        Type.Integer({ description: 'Count of reports/abuses created by the user' }),
      ),
      videoCommentsCount: Type.Optional(
        Type.Integer({ description: 'Count of comments published' }),
      ),
    }),
  ],
  { ref: 'UserWithStats' },
)

export type UserWithStats = Static<typeof UserWithStatsSchema>

export const AddUserSchema = Type.Object(
  {
    username: UsernameSchema,
    password: PasswordSchema,
    email: Type.String({ format: 'email', description: 'The user email' }),
    videoQuota: Type.Optional(
      Type.Integer({ description: 'The user video quota in bytes', examples: [-1] }),
    ),
    videoQuotaDaily: Type.Optional(
      Type.Integer({ description: 'The user daily video quota in bytes', examples: [-1] }),
    ),
    channelName: Type.Optional(UsernameChannelSchema),
    role: UserRoleSchema,
    adminFlags: Type.Optional(UserAdminFlagsSchema),
    currentPassword: Type.Optional(CurrentPasswordSchema),
  },
  { ref: 'AddUser' },
)

export type AddUser = Static<typeof AddUserSchema>

export const UpdateUserSchema = Type.Object(
  {
    email: Type.Optional(Type.Unknown()),
    emailVerified: Type.Optional(Type.Boolean({ description: 'Set the email as verified' })),
    videoQuota: Type.Optional(
      Type.Integer({ description: 'The updated video quota of the user in bytes' }),
    ),
    videoQuotaDaily: Type.Optional(
      Type.Integer({ description: 'The updated daily video quota of the user in bytes' }),
    ),
    pluginAuth: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The auth plugin to use to authenticate the user',
          examples: ['peertube-plugin-auth-saml2'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(UserRoleSchema),
    adminFlags: Type.Optional(UserAdminFlagsSchema),
    password: Type.Optional(PasswordSchema),
    currentPassword: Type.Optional(CurrentPasswordSchema),
  },
  { ref: 'UpdateUser' },
)

export type UpdateUser = Static<typeof UpdateUserSchema>

export const UpdateMeSchema = Type.Object(
  {
    password: Type.Optional(PasswordSchema),
    currentPassword: Type.Optional(PasswordSchema),
    email: Type.Optional(Type.Unknown()),
    displayName: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 120,
        description: 'new name of the user in its representations',
      }),
    ),
    nsfwPolicy: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('both')], {
        description: 'new NSFW display policy',
      }),
    ),
    nsfwFlagsDisplayed: Type.Optional(NSFWFlagSchema),
    nsfwFlagsHidden: Type.Optional(NSFWFlagSchema),
    nsfwFlagsWarned: Type.Optional(NSFWFlagSchema),
    nsfwFlagsBlurred: Type.Optional(NSFWFlagSchema),
    aiUsagesHidden: Type.Optional(
      Type.Array(VideoAIUsageSetSchema, {
        description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
      }),
    ),
    p2pEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable P2P in the player or not' }),
    ),
    autoPlayVideo: Type.Optional(
      Type.Boolean({ description: 'new preference regarding playing videos automatically' }),
    ),
    autoPlayNextVideo: Type.Optional(
      Type.Boolean({
        description: 'new preference regarding playing following videos automatically',
      }),
    ),
    autoPlayNextVideoPlaylist: Type.Optional(
      Type.Boolean({
        description: 'new preference regarding playing following playlist videos automatically',
      }),
    ),
    videosHistoryEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to keep track of watched history or not' }),
    ),
    videoLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'list of languages to filter videos down to' }),
    ),
    videoCategories: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'list of categories to filter videos down to (`null` means all categories)',
        }),
        Type.Null(),
      ]),
    ),
    videoLive: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('both')], {
        description: 'filter videos down to lives (`true`), VODs (`false`) or display both',
      }),
    ),
    language: Type.Optional(Type.String({ description: 'default language for this user' })),
    theme: Type.Optional(Type.String()),
    noInstanceConfigWarningModal: Type.Optional(Type.Boolean()),
    noAccountSetupWarningModal: Type.Optional(Type.Boolean()),
    noWelcomeModal: Type.Optional(Type.Boolean()),
  },
  { ref: 'UpdateMe' },
)

export type UpdateMe = Static<typeof UpdateMeSchema>

export const GetMeVideoRatingSchema = Type.Object(
  {
    id: IdSchema,
    rating: Type.Union([Type.Literal('like'), Type.Literal('dislike'), Type.Literal('none')], {
      description: 'Rating of the video',
    }),
  },
  { ref: 'GetMeVideoRating' },
)

export type GetMeVideoRating = Static<typeof GetMeVideoRatingSchema>

export const VideoRatingSchema = Type.Object(
  {
    video: VideoSchema,
    rating: Type.Union([Type.Literal('like'), Type.Literal('dislike'), Type.Literal('none')], {
      description: 'Rating of the video',
    }),
  },
  { ref: 'VideoRating' },
)

export type VideoRating = Static<typeof VideoRatingSchema>

export const RegisterUserSchema = Type.Object(
  {
    username: UsernameSchema,
    password: PasswordSchema,
    email: Type.String({
      format: 'email',
      description: 'email of the user, used for login or service communications',
    }),
    displayName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 120,
        description: 'editable name of the user, displayed in its representations',
      }),
    ),
    channel: Type.Optional(
      Type.Object(
        { name: Type.Optional(UsernameChannelSchema), displayName: Type.Optional(Type.String()) },
        { description: 'channel base information used to create the first channel of the user' },
      ),
    ),
    signupClient: Type.Optional(
      Type.Literal('peertube-app', {
        description:
          '**PeerTube >= 9.0** Client used to sign up. If set, links of the verification and registration accepted emails\nmake the web client propose to open this client\n',
      }),
    ),
  },
  { ref: 'RegisterUser' },
)

export type RegisterUser = Static<typeof RegisterUserSchema>

export const UserRegistrationRequestSchema = Type.Intersect(
  [
    RegisterUserSchema,
    Type.Object({
      registrationReason: Type.String({
        description: 'reason for the user to register on the instance',
      }),
    }),
  ],
  { ref: 'UserRegistrationRequest' },
)

export type UserRegistrationRequest = Static<typeof UserRegistrationRequestSchema>

export const UserRegistrationAcceptOrRejectSchema = Type.Object(
  {
    moderationResponse: Type.String({ description: 'Moderation response to send to the user' }),
    preventEmailDelivery: Type.Optional(
      Type.Boolean({
        description: "Set it to true if you don't want PeerTube to send an email to the user",
      }),
    ),
  },
  { ref: 'UserRegistrationAcceptOrReject' },
)

export type UserRegistrationAcceptOrReject = Static<typeof UserRegistrationAcceptOrRejectSchema>

export const AuditLogActionSchema = Type.Union(
  [Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')],
  { ref: 'AuditLogAction' },
)

export type AuditLogAction = Static<typeof AuditLogActionSchema>

export const AuditLogEntityTypeSchema = Type.Union(
  [
    Type.Literal('video'),
    Type.Literal('video-import'),
    Type.Literal('video-live'),
    Type.Literal('video-source'),
    Type.Literal('video-file'),
    Type.Literal('video-caption'),
    Type.Literal('video-chapters'),
    Type.Literal('video-password'),
    Type.Literal('video-embed-privacy'),
    Type.Literal('video-transcoding'),
    Type.Literal('video-transcription'),
    Type.Literal('video-studio-edition'),
    Type.Literal('video-player-settings'),
    Type.Literal('ownership-change'),
    Type.Literal('comment'),
    Type.Literal('channel'),
    Type.Literal('channel-sync'),
    Type.Literal('channel-videos-import'),
    Type.Literal('channel-collaborator'),
    Type.Literal('channel-player-settings'),
    Type.Literal('channel-playlists-order'),
    Type.Literal('playlist'),
    Type.Literal('playlist-element'),
    Type.Literal('playlist-elements-order'),
    Type.Literal('user'),
    Type.Literal('registration'),
    Type.Literal('password-reset'),
    Type.Literal('token-session'),
    Type.Literal('failed-login'),
    Type.Literal('scoped-token'),
    Type.Literal('user-export'),
    Type.Literal('user-import'),
    Type.Literal('abuse'),
    Type.Literal('abuse-message'),
    Type.Literal('video-block'),
    Type.Literal('account-block'),
    Type.Literal('server-block'),
    Type.Literal('blocklist-subscription'),
    Type.Literal('watched-words-list'),
    Type.Literal('watched-words-subscription'),
    Type.Literal('automatic-tag-policy'),
    Type.Literal('config'),
    Type.Literal('instance-image'),
    Type.Literal('instance-homepage'),
    Type.Literal('instance-host'),
    Type.Literal('plugin'),
    Type.Literal('follow'),
    Type.Literal('server-redundancy'),
    Type.Literal('video-redundancy'),
    Type.Literal('job-queue'),
    Type.Literal('job'),
    Type.Literal('runner'),
    Type.Literal('runner-registration-token'),
    Type.Literal('debug-command'),
    Type.Literal('storage-prune'),
  ],
  { ref: 'AuditLogEntityType' },
)

export type AuditLogEntityType = Static<typeof AuditLogEntityTypeSchema>

export const AuditLogSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    action: Type.Optional(AuditLogActionSchema),
    entityType: Type.Optional(AuditLogEntityTypeSchema),
    entityId: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Id of the audited entity, `null` for the instance configuration',
        }),
        Type.Null(),
      ]),
    ),
    user: Type.Optional(
      Type.Object({
        id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                '`null` if the user has been deleted, for remote actors or for entries imported from the legacy audit log files',
            }),
            Type.Null(),
          ]),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'Username at the time of the action, or the actor handle for remote actors',
          }),
        ),
      }),
    ),
    ip: Type.Optional(
      Type.Union([
        Type.String({
          description: 'IP address of the request, anonymized if `log.anonymize_ip` is enabled',
        }),
        Type.Null(),
      ]),
    ),
    entity: Type.Optional(
      Type.Any({
        description: 'Snapshot of the entity after the action (before the action for deletions)',
      }),
    ),
    changes: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Object({ old: Type.Optional(Type.Any()), new: Type.Optional(Type.Any()) }),
          {
            description:
              'Only for updates. Keys are dot-separated paths of the changed entity attributes',
          },
        ),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Same as `createdAt`. Field of the format used before audit logs were stored in the database',
        deprecated: true,
      }),
    ),
    level: Type.Optional(
      Type.Literal('audit', {
        description: 'Field of the format used before audit logs were stored in the database',
        deprecated: true,
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'JSON string containing the `user`, `domain` (entity type), `action`, `entityId`, `ip` and `changes` of the entry, and the properties of the audited entity.\nField of the format used before audit logs were stored in the database\n',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AuditLog' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const UserRegistrationStateSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'UserRegistrationState',
    description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
  },
)

export type UserRegistrationState = Static<typeof UserRegistrationStateSchema>

export const UserRegistrationSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(UserRegistrationStateSchema),
        label: Type.Optional(Type.String()),
      }),
    ),
    registrationReason: Type.Optional(Type.String()),
    moderationResponse: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email' })),
    emailVerified: Type.Optional(Type.Boolean()),
    accountDisplayName: Type.Optional(Type.String()),
    channelHandle: Type.Optional(Type.String()),
    channelDisplayName: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(
      Type.Union([
        Type.Object(
          { id: Type.Optional(IdSchema) },
          {
            description:
              'If the registration has been accepted, this is a partial user object created by the registration',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserRegistration' },
)

export type UserRegistration = Static<typeof UserRegistrationSchema>

export const OAuthClientSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        pattern: '/^[a-z0-9]$/',
        minLength: 32,
        maxLength: 32,
        examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        pattern: '/^[a-zA-Z0-9]$/',
        minLength: 32,
        maxLength: 32,
        examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'],
      }),
    ),
  },
  { ref: 'OAuthClient' },
)

export type OAuthClient = Static<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = Type.Intersect(
  [
    OAuthClientSchema,
    Type.Object({
      grant_type: Type.Optional(Type.Literal('password')),
      username: Type.Optional(UsernameSchema),
      password: Type.Optional(PasswordSchema),
      externalAuthToken: Type.Optional(
        Type.String({
          description:
            'If you want to authenticate using an external authentication token you got from an auth plugin (like `peertube-plugin-auth-openid-connect` for example) instead of a password or a refresh token, provide it here.',
        }),
      ),
    }),
  ],
  { ref: 'OAuthToken-password' },
)

export type OAuthTokenPassword = Static<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = Type.Intersect(
  [
    OAuthClientSchema,
    Type.Object({
      grant_type: Type.Optional(Type.Literal('refresh_token')),
      refresh_token: Type.Optional(
        Type.String({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
      ),
    }),
  ],
  { ref: 'OAuthToken-refresh_token' },
)

export type OAuthTokenRefreshToken = Static<typeof OAuthTokenRefreshTokenSchema>

export const VideoChannelEditSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 120, description: 'Channel display name' }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 3, maxLength: 1000, description: 'Channel description' }),
        Type.Null(),
      ]),
    ),
    support: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 3,
          maxLength: 1000,
          description: 'How to support/fund the channel',
        }),
        Type.Null(),
      ]),
    ),
    publicEmail: Type.Optional(
      Type.Union([
        Type.String({ format: 'email', description: 'Public email visible in podcast RSS feeds' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VideoChannelEdit' },
)

export type VideoChannelEdit = Static<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = Type.Intersect(
  [VideoChannelEditSchema, Type.Object({ name: Type.Optional(UsernameChannelSchema) })],
  { ref: 'VideoChannelCreate' },
)

export type VideoChannelCreate = Static<typeof VideoChannelCreateSchema>

export const VideoChannelUpdateSchema = Type.Intersect(
  [
    VideoChannelEditSchema,
    Type.Object({
      bulkVideosSupportUpdate: Type.Optional(
        Type.Boolean({ description: 'Update the support field for all videos of this channel' }),
      ),
    }),
  ],
  { ref: 'VideoChannelUpdate' },
)

export type VideoChannelUpdate = Static<typeof VideoChannelUpdateSchema>

export const VideoChannelListSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(Type.Intersect([VideoChannelSchema, ActorSchema]))),
  },
  { ref: 'VideoChannelList' },
)

export type VideoChannelList = Static<typeof VideoChannelListSchema>

export const ImportVideosInChannelCreateSchema = Type.Object(
  {
    externalChannelUrl: Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    videoChannelSyncId: Type.Optional(
      Type.Integer({
        description:
          'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
      }),
    ),
  },
  { ref: 'ImportVideosInChannelCreate' },
)

export type ImportVideosInChannelCreate = Static<typeof ImportVideosInChannelCreateSchema>

export const VideoChannelSyncSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer({ examples: [2] })),
        label: Type.Optional(Type.String({ examples: ['PROCESSING'] })),
      }),
    ),
    externalChannelUrl: Type.Optional(
      Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastSyncAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    channel: Type.Optional(VideoChannelSchema),
    videoPrivacy: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Default privacy of videos imported by this synchronization' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VideoChannelSync' },
)

export type VideoChannelSync = Static<typeof VideoChannelSyncSchema>

export const VideoChannelSyncListSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(VideoChannelSyncSchema)),
  },
  { ref: 'VideoChannelSyncList' },
)

export type VideoChannelSyncList = Static<typeof VideoChannelSyncListSchema>

export const VideoChannelSyncCreateSchema = Type.Object(
  {
    externalChannelUrl: Type.Optional(
      Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    videoChannelId: Type.Optional(IdSchema),
    videoPrivacy: Type.Optional(
      Type.Integer({
        description:
          'Privacy of imported videos (1 = PUBLIC, 2 = UNLISTED, 3 = PRIVATE, 4 = INTERNAL).\nPassword protected privacy is not supported\n',
      }),
    ),
  },
  { ref: 'VideoChannelSyncCreate' },
)

export type VideoChannelSyncCreate = Static<typeof VideoChannelSyncCreateSchema>

export const MRSSPeerLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('application/x-bittorrent')),
  },
  { ref: 'MRSSPeerLink' },
)

export type MRSSPeerLink = Static<typeof MRSSPeerLinkSchema>

export const MRSSGroupContentSchema = Type.Object(
  {
    url: Type.Optional(Type.String()),
    fileSize: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    framerate: Type.Optional(Type.Integer()),
    duration: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    lang: Type.Optional(Type.String()),
  },
  { ref: 'MRSSGroupContent' },
)

export type MRSSGroupContent = Static<typeof MRSSGroupContentSchema>

export const VideoCommentsForXMLSchema = Type.Array(
  Type.Object({
    link: Type.Optional(Type.String()),
    guid: Type.Optional(Type.String()),
    pubDate: Type.Optional(Type.String({ format: 'date-time' })),
    'content:encoded': Type.Optional(Type.String()),
    'dc:creator': Type.Optional(Type.String()),
  }),
  { ref: 'VideoCommentsForXML' },
)

export type VideoCommentsForXML = Static<typeof VideoCommentsForXMLSchema>

export const VideosForXMLSchema = Type.Array(
  Type.Object({
    link: Type.Optional(Type.String({ description: 'video watch page URL' })),
    guid: Type.Optional(Type.String({ description: 'video canonical URL' })),
    pubDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'video publication date' }),
    ),
    description: Type.Optional(Type.String({ description: 'video description' })),
    'content:encoded': Type.Optional(Type.String({ description: 'video description' })),
    'dc:creator': Type.Optional(Type.String({ description: 'publisher user name' })),
    'media:category': Type.Optional(Type.Integer({ description: 'video category (MRSS)' })),
    'media:community': Type.Optional(
      Type.Object(
        {
          'media:statistics': Type.Optional(Type.Object({ views: Type.Optional(Type.Integer()) })),
        },
        {
          description:
            'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        },
      ),
    ),
    'media:embed': Type.Optional(
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'video embed path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:player': Type.Optional(
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'video watch path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:thumbnail': Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        height: Type.Optional(Type.Integer()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    'media:title': Type.Optional(
      Type.String({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      }),
    ),
    'media:description': Type.Optional(Type.String()),
    'media:rating': Type.Optional(
      Type.Union([Type.Literal('nonadult'), Type.Literal('adult')], {
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
      }),
    ),
    enclosure: Type.Optional(
      Type.Object(
        {
          url: Type.Optional(Type.String()),
          type: Type.Optional(Type.Literal('application/x-bittorrent')),
          length: Type.Optional(Type.Integer()),
        },
        { description: 'main streamable file for the video' },
      ),
    ),
    'media:group': Type.Optional(
      Type.Array(Type.Union([MRSSPeerLinkSchema, MRSSGroupContentSchema]), {
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      }),
    ),
  }),
  { ref: 'VideosForXML' },
)

export type VideosForXML = Static<typeof VideosForXMLSchema>

export const NotificationTypeSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
    Type.Literal(16),
    Type.Literal(17),
    Type.Literal(18),
    Type.Literal(19),
    Type.Literal(20),
    Type.Literal(21),
    Type.Literal(22),
    Type.Literal(23),
    Type.Literal(24),
    Type.Literal(25),
    Type.Literal(26),
    Type.Literal(27),
    Type.Literal(28),
    Type.Literal(29),
    Type.Literal(30),
    Type.Literal(31),
    Type.Literal(32),
    Type.Literal(33),
    Type.Literal(34),
  ],
  {
    ref: 'NotificationType',
    description:
      'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
  },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const NewFeatureInfoTypeSchema = Type.Literal(1, {
  ref: 'NewFeatureInfoType',
  description:
    'Represent a new feature that can be displayed to inform users. One of the following values:\n\n  - `1` CHANNEL_COLLABORATION\n',
})

export type NewFeatureInfoType = Static<typeof NewFeatureInfoTypeSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    type: Type.Optional(NotificationTypeSchema),
    read: Type.Optional(Type.Boolean()),
    video: Type.Optional(
      Type.Union([
        Type.Intersect([VideoInfoSchema, Type.Object({ channel: Type.Optional(ActorInfoSchema) })]),
        Type.Null(),
      ]),
    ),
    videoImport: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(IdSchema),
          video: Type.Optional(Type.Union([VideoInfoSchema, Type.Null()])),
          torrentName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          magnetUri: Type.Optional(Type.Unknown()),
          targetUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        }),
        Type.Null(),
      ]),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(IdSchema),
          threadId: Type.Optional(Type.Integer()),
          video: Type.Optional(VideoInfoSchema),
          account: Type.Optional(ActorInfoSchema),
          heldForReview: Type.Optional(Type.Boolean()),
        }),
        Type.Null(),
      ]),
    ),
    videoAbuse: Type.Optional(
      Type.Union([
        Type.Object({ id: Type.Optional(IdSchema), video: Type.Optional(VideoInfoSchema) }),
        Type.Null(),
      ]),
    ),
    videoBlacklist: Type.Optional(
      Type.Union([
        Type.Object({ id: Type.Optional(IdSchema), video: Type.Optional(VideoInfoSchema) }),
        Type.Null(),
      ]),
    ),
    account: Type.Optional(Type.Union([ActorInfoSchema, Type.Null()])),
    actorFollow: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(IdSchema),
          follower: Type.Optional(ActorInfoSchema),
          state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
          following: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([
                  Type.Literal('account'),
                  Type.Literal('channel'),
                  Type.Literal('instance'),
                ]),
              ),
              name: Type.Optional(Type.String()),
              displayName: Type.Optional(Type.String()),
              host: Type.Optional(Type.String()),
            }),
          ),
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationListResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(NotificationSchema, { maxItems: 100 })),
  },
  { ref: 'NotificationListResponse' },
)

export type NotificationListResponse = Static<typeof NotificationListResponseSchema>

export const PluginSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['peertube-plugin-auth-ldap'] })),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2)], {
        description: '- `1`: PLUGIN\n- `2`: THEME\n',
      }),
    ),
    latestVersion: Type.Optional(Type.String({ examples: ['0.0.3'] })),
    version: Type.Optional(Type.String({ examples: ['0.0.1'] })),
    enabled: Type.Optional(Type.Boolean()),
    uninstalled: Type.Optional(Type.Boolean()),
    peertubeEngine: Type.Optional(Type.String({ examples: ['2.2.0'] })),
    description: Type.Optional(Type.String()),
    homepage: Type.Optional(
      Type.String({
        examples: [
          'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
        ],
      }),
    ),
    settings: Type.Optional(Type.Any()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Plugin' },
)

export type Plugin = Static<typeof PluginSchema>

export const PluginResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(PluginSchema, { maxItems: 100 })),
  },
  { ref: 'PluginResponse' },
)

export type PluginResponse = Static<typeof PluginResponseSchema>

export const LiveVideoDVRWindowSchema = Type.Integer({
  ref: 'LiveVideoDVRWindow',
  minimum: 0,
  description:
    '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
})

export type LiveVideoDVRWindow = Static<typeof LiveVideoDVRWindowSchema>

export const LiveVideoUpdateSchema = Type.Object(
  {
    saveReplay: Type.Optional(Type.Boolean()),
    replaySettings: Type.Optional(LiveVideoReplaySettingsSchema),
    permanentLive: Type.Optional(
      Type.Boolean({ description: 'User can stream multiple times in a permanent live' }),
    ),
    latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
    dvrWindow: Type.Optional(LiveVideoDVRWindowSchema),
    schedules: Type.Optional(Type.Array(LiveScheduleSchema, { maxItems: 10 })),
  },
  { ref: 'LiveVideoUpdate' },
)

export type LiveVideoUpdate = Static<typeof LiveVideoUpdateSchema>

export const LiveVideoResponseSchema = Type.Object(
  {
    rtmpUrl: Type.Optional(
      Type.String({ description: 'Included in the response if an appropriate token is provided' }),
    ),
    rtmpsUrl: Type.Optional(
      Type.String({ description: 'Included in the response if an appropriate token is provided' }),
    ),
    streamKey: Type.Optional(
      Type.String({
        description:
          'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
      }),
    ),
    saveReplay: Type.Optional(Type.Boolean()),
    replaySettings: Type.Optional(LiveVideoReplaySettingsSchema),
    permanentLive: Type.Optional(
      Type.Boolean({ description: 'User can stream multiple times in a permanent live' }),
    ),
    latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
    dvrWindow: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` means DVR is disabled.\n',
      }),
    ),
    schedules: Type.Optional(Type.Array(LiveScheduleSchema, { maxItems: 10 })),
  },
  { ref: 'LiveVideoResponse' },
)

export type LiveVideoResponse = Static<typeof LiveVideoResponseSchema>

export const TokenSessionSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    currentSession: Type.Optional(
      Type.Boolean({ description: 'Is this session the current one?' }),
    ),
    loginDevice: Type.Optional(Type.String({ description: 'Device used to login' })),
    loginIP: Type.Optional(
      Type.String({ format: 'ipv4', description: 'IP address used to login' }),
    ),
    loginDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the login' }),
    ),
    lastActivityDevice: Type.Optional(Type.String()),
    lastActivityIP: Type.Optional(Type.String({ format: 'ipv4' })),
    lastActivityDate: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TokenSession' },
)

export type TokenSession = Static<typeof TokenSessionSchema>

export const RequestTwoFactorResponseSchema = Type.Object(
  {
    otpRequest: Type.Optional(
      Type.Object({
        requestToken: Type.Optional(
          Type.String({ description: 'The token to send to confirm this request' }),
        ),
        secret: Type.Optional(Type.String({ description: 'The OTP secret' })),
        uri: Type.Optional(Type.String({ description: 'The OTP URI' })),
      }),
    ),
  },
  { ref: 'RequestTwoFactorResponse' },
)

export type RequestTwoFactorResponse = Static<typeof RequestTwoFactorResponseSchema>

export const VideoStudioCreateTaskSchema = Type.Array(
  Type.Union([
    Type.Object({
      name: Type.Optional(Type.Literal('cut')),
      options: Type.Optional(
        Type.Object({ start: Type.Optional(Type.Integer()), end: Type.Optional(Type.Integer()) }),
      ),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-intro')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-outro')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-watermark')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('remove-segments')),
      options: Type.Optional(
        Type.Object({
          segments: Type.Array(
            Type.Object({ start: Type.Integer({ minimum: 0 }), end: Type.Integer({ minimum: 1 }) }),
            { minItems: 1 },
          ),
        }),
      ),
    }),
  ]),
  { ref: 'VideoStudioCreateTask' },
)

export type VideoStudioCreateTask = Static<typeof VideoStudioCreateTaskSchema>

export const LiveVideoSessionResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Start date of the live session' }),
    ),
    endDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'End date of the live session' }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
          {
            description:
              'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
          },
        ),
        Type.Null(),
      ]),
    ),
    replayVideo: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.Number()),
          uuid: Type.Optional(UUIDv4Schema),
          shortUUID: Type.Optional(ShortUUIDSchema),
        },
        { description: 'Video replay information' },
      ),
    ),
  },
  { ref: 'LiveVideoSessionResponse' },
)

export type LiveVideoSessionResponse = Static<typeof LiveVideoSessionResponseSchema>

export const PlaybackMetricCreateSchema = Type.Object(
  {
    playerMode: Type.Union([Type.Literal('p2p-media-loader'), Type.Literal('web-video')]),
    resolution: Type.Optional(Type.Number({ description: 'Current player video resolution' })),
    fps: Type.Optional(Type.Number({ description: 'Current player video fps' })),
    p2pEnabled: Type.Boolean(),
    p2pPeers: Type.Optional(
      Type.Number({ description: "P2P peers connected (doesn't include WebSeed peers)" }),
    ),
    resolutionChanges: Type.Number({
      description: 'How many resolution changes occurred since the last metric creation',
    }),
    bufferStalled: Type.Optional(
      Type.Number({
        description: 'How many times buffer has been stalled since the last metric creation',
      }),
    ),
    errors: Type.Number({ description: 'How many errors occurred since the last metric creation' }),
    downloadedBytesP2P: Type.Number({
      description: 'How many bytes were downloaded with P2P since the last metric creation',
    }),
    downloadedBytesHTTP: Type.Number({
      description: 'How many bytes were downloaded with HTTP since the last metric creation',
    }),
    uploadedBytesP2P: Type.Number({
      description: 'How many bytes were uploaded with P2P since the last metric creation',
    }),
    videoId: Type.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
  },
  { ref: 'PlaybackMetricCreate' },
)

export type PlaybackMetricCreate = Static<typeof PlaybackMetricCreateSchema>

export const RunnerRegistrationTokenSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    registrationToken: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    registeredRunnersCount: Type.Optional(Type.Integer()),
  },
  { ref: 'RunnerRegistrationToken' },
)

export type RunnerRegistrationToken = Static<typeof RunnerRegistrationTokenSchema>

export const RunnerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastContact: Type.Optional(Type.String({ format: 'date-time' })),
    version: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Version of the runner, sent when it registers or requests jobs. `null` if the runner never sent its version',
          examples: ['0.4.0'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Runner' },
)

export type Runner = Static<typeof RunnerSchema>

export const RunnerVersionSchema = Type.String({
  ref: 'RunnerVersion',
  pattern: '^\\d+\\.\\d+\\.\\d+(-(rc|alpha|beta)\\.\\d+)?$',
  description: 'Version of the runner, updated on the runner model if provided',
  examples: ['0.4.0'],
})

export type RunnerVersion = Static<typeof RunnerVersionSchema>

export const RunnerJobTypeSchema = Type.Union(
  [
    Type.Literal('vod-web-video-transcoding'),
    Type.Literal('vod-hls-transcoding'),
    Type.Literal('vod-audio-merge-transcoding'),
    Type.Literal('live-rtmp-hls-transcoding'),
  ],
  { ref: 'RunnerJobType' },
)

export type RunnerJobType = Static<typeof RunnerJobTypeSchema>

export const RunnerJobStateSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  {
    ref: 'RunnerJobState',
    description:
      'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
  },
)

export type RunnerJobState = Static<typeof RunnerJobStateSchema>

export const RunnerJobStateConstantSchema = Type.Object(
  {
    id: Type.Optional(RunnerJobStateSchema),
    label: Type.Optional(Type.String({ examples: ['Processing'] })),
  },
  { ref: 'RunnerJobStateConstant' },
)

export type RunnerJobStateConstant = Static<typeof RunnerJobStateConstantSchema>

export const RunnerJobPayloadSchema = Type.Union(
  [
    Type.Object({
      input: Type.Optional(Type.Object({ videoFileUrl: Type.Optional(Type.String()) })),
      output: Type.Optional(
        Type.Object({
          resolution: Type.Optional(Type.Number()),
          fps: Type.Optional(Type.Number()),
        }),
      ),
    }),
    Type.Object({
      input: Type.Optional(Type.Object({ videoFileUrl: Type.Optional(Type.String()) })),
      output: Type.Optional(
        Type.Object({
          resolution: Type.Optional(Type.Number()),
          fps: Type.Optional(Type.Number()),
        }),
      ),
    }),
    Type.Object({
      input: Type.Optional(
        Type.Object({
          audioFileUrl: Type.Optional(Type.String()),
          previewFileUrl: Type.Optional(Type.String()),
        }),
      ),
      output: Type.Optional(
        Type.Object({
          resolution: Type.Optional(Type.Number()),
          fps: Type.Optional(Type.Number()),
        }),
      ),
    }),
  ],
  { ref: 'RunnerJobPayload' },
)

export type RunnerJobPayload = Static<typeof RunnerJobPayloadSchema>

export const RunnerJobSchema = Type.Object(
  {
    uuid: Type.Optional(UUIDv4Schema),
    type: Type.Optional(RunnerJobTypeSchema),
    state: Type.Optional(RunnerJobStateConstantSchema),
    payload: Type.Optional(RunnerJobPayloadSchema),
    failures: Type.Optional(
      Type.Integer({
        description:
          'Number of times a remote runner failed to process this job. After too many failures, the job in "error" state',
      }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message if the job is errored' }),
        Type.Null(),
      ]),
    ),
    progress: Type.Optional(Type.Integer({ description: 'Percentage progress' })),
    priority: Type.Optional(Type.Integer({ description: 'Job priority (less has more priority)' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
    finishedAt: Type.Optional(Type.String({ format: 'date-time' })),
    parent: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(RunnerJobTypeSchema),
            state: Type.Optional(RunnerJobStateConstantSchema),
            uuid: Type.Optional(UUIDv4Schema),
          },
          { description: 'If job has a parent job' },
        ),
        Type.Null(),
      ]),
    ),
    runner: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.Number()),
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
          },
          { description: 'If job is associated to a runner' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RunnerJob' },
)

export type RunnerJob = Static<typeof RunnerJobSchema>

export const RunnerJobAdminSchema = Type.Intersect(
  [RunnerJobSchema, Type.Object({ privatePayload: Type.Optional(Type.Object({})) })],
  { ref: 'RunnerJobAdmin' },
)

export type RunnerJobAdmin = Static<typeof RunnerJobAdminSchema>

export const WatchedWordsListsSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    listName: Type.Optional(Type.String()),
    words: Type.Optional(Type.Array(Type.String())),
    subscriptionUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
  },
  { ref: 'WatchedWordsLists' },
)

export type WatchedWordsLists = Static<typeof WatchedWordsListsSchema>

export const WatchedWordsSubscriptionSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    importedWordsCount: Type.Optional(Type.Integer({ minimum: 0 })),
    lastSyncAt: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', examples: ['2021-05-04T08:01:01.502Z'] }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)]),
        ),
        label: Type.Optional(Type.String()),
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
  },
  { ref: 'WatchedWordsSubscription' },
)

export type WatchedWordsSubscription = Static<typeof WatchedWordsSubscriptionSchema>

export const VideoPasswordSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    password: Type.Optional(Type.String({ minLength: 2 })),
    videoId: Type.Optional(IdSchema),
  },
  { ref: 'VideoPassword' },
)

export type VideoPassword = Static<typeof VideoPasswordSchema>

export const VideoPasswordListSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer({ examples: [1] })),
    data: Type.Optional(Type.Array(VideoPasswordSchema)),
  },
  { ref: 'VideoPasswordList' },
)

export type VideoPasswordList = Static<typeof VideoPasswordListSchema>

export const VideoEmbedPrivacySchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'VideoEmbedPrivacy',
    description:
      'The video embed privacy level:\n  - `1` All allowed: anyone can embed the video\n  - `2` Allowlist: only the domains in the allowlist can embed the video\n  - `3` Remote restrictions: the remote instance has restrictions on where the video can be embedded\n  - `4` Nobody can embed this video\n',
  },
)

export type VideoEmbedPrivacy = Static<typeof VideoEmbedPrivacySchema>

export const PlayerThemeSchema = Type.Union([Type.Literal('galaxy'), Type.Literal('lucide')], {
  ref: 'PlayerTheme',
  description: 'The player theme to use',
})

export type PlayerTheme = Static<typeof PlayerThemeSchema>

export const PlayerThemeChannelSettingSchema = Type.Union(
  [Type.Literal('instance-default'), Type.Literal('galaxy'), Type.Literal('lucide')],
  {
    ref: 'PlayerThemeChannelSetting',
    description:
      'Player theme setting for a channel:\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  },
)

export type PlayerThemeChannelSetting = Static<typeof PlayerThemeChannelSettingSchema>

export const PlayerThemeVideoSettingSchema = Type.Union(
  [
    Type.Literal('channel-default'),
    Type.Literal('instance-default'),
    Type.Literal('galaxy'),
    Type.Literal('lucide'),
  ],
  {
    ref: 'PlayerThemeVideoSetting',
    description:
      'Player theme setting for a video:\n  - `channel-default` Use the channel default theme\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  },
)

export type PlayerThemeVideoSetting = Static<typeof PlayerThemeVideoSettingSchema>

export const PlayerVideoSettingsSchema = Type.Object(
  { theme: Type.Optional(PlayerThemeVideoSettingSchema) },
  { ref: 'PlayerVideoSettings', description: 'Player settings for a video' },
)

export type PlayerVideoSettings = Static<typeof PlayerVideoSettingsSchema>

export const PlayerChannelSettingsSchema = Type.Object(
  { theme: Type.Optional(PlayerThemeChannelSettingSchema) },
  { ref: 'PlayerChannelSettings', description: 'Player settings for a channel' },
)

export type PlayerChannelSettings = Static<typeof PlayerChannelSettingsSchema>

export const PlayerVideoSettingsUpdateSchema = Type.Object(
  { theme: PlayerThemeVideoSettingSchema },
  { ref: 'PlayerVideoSettingsUpdate', description: 'Player settings update for a video' },
)

export type PlayerVideoSettingsUpdate = Static<typeof PlayerVideoSettingsUpdateSchema>

export const PlayerChannelSettingsUpdateSchema = Type.Object(
  { theme: PlayerThemeChannelSettingSchema },
  { ref: 'PlayerChannelSettingsUpdate', description: 'Player settings update for a channel' },
)

export type PlayerChannelSettingsUpdate = Static<typeof PlayerChannelSettingsUpdateSchema>

export const VideoChannelCollaboratorStateSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'VideoChannelCollaboratorState',
  description: 'The user import state:\n  - `1`: Pending\n  - `2`: Accepted\n',
})

export type VideoChannelCollaboratorState = Static<typeof VideoChannelCollaboratorStateSchema>

export const VideoChannelCollaboratorSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    account: Type.Optional(AccountSummarySchema),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(VideoChannelCollaboratorStateSchema),
        label: Type.Optional(Type.String()),
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VideoChannelCollaborator', description: 'Representation of a channel collaboration' },
)

export type VideoChannelCollaborator = Static<typeof VideoChannelCollaboratorSchema>

export const StartParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const SortParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['-createdAt'] })),
)
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchTargetParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('local'), Type.Literal('search-index')])),
)
export const MySubscriptionSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('-id'),
      Type.Literal('-createdAt'),
      Type.Literal('-channelUpdatedAt'),
    ]),
  ),
)
export const VideosSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('name'),
        Type.Literal('-duration'),
        Type.Literal('-createdAt'),
        Type.Literal('-publishedAt'),
        Type.Literal('-views'),
        Type.Literal('-likes'),
        Type.Literal('-comments'),
        Type.Literal('-trending'),
        Type.Literal('-hot'),
        Type.Literal('-best'),
      ],
      {
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      },
    ),
  ),
)
export const VideosSearchSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('name'),
      Type.Literal('-duration'),
      Type.Literal('-createdAt'),
      Type.Literal('-publishedAt'),
      Type.Literal('-views'),
      Type.Literal('-likes'),
      Type.Literal('-match'),
    ]),
  ),
)
export const CommentsSortParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('-createdAt'), Type.Literal('-totalReplies')])),
)
export const BlacklistsSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('-id'),
      Type.Literal('name'),
      Type.Literal('-duration'),
      Type.Literal('-views'),
      Type.Literal('-likes'),
      Type.Literal('-dislikes'),
      Type.Literal('-uuid'),
      Type.Literal('-createdAt'),
    ]),
  ),
)
export const UsersSearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UsersBlockedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const UsersRoleParamsSchema = resolver(toStandardSchemaV1(UserRoleSchema))
export const UsersSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('-id'), Type.Literal('-username'), Type.Literal('-createdAt')]),
  ),
)
export const AbusesSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('-id'), Type.Literal('-createdAt'), Type.Literal('-state')]),
  ),
)
export const VideoRedundanciesSortParamsSchema = resolver(toStandardSchemaV1(Type.Literal('name')))
export const FollowersSortParamsSchema = resolver(toStandardSchemaV1(Type.Literal('createdAt')))
export const RegistrationTokenSortParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('createdAt')),
)
export const RunnerSortParamsSchema = resolver(toStandardSchemaV1(Type.Literal('createdAt')))
export const RunnerJobSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('updatedAt'),
      Type.Literal('createdAt'),
      Type.Literal('priority'),
      Type.Literal('state'),
      Type.Literal('progress'),
    ]),
  ),
)
export const NameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] })),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const TokenSessionIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const UserIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const RegistrationIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const IdOrUUIDParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
)
export const PlaylistIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const VideoIdOrUUIDParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
)
export const PlaylistElementIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const AbuseIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const AbuseMessageIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const CaptionLanguageParamsSchema = resolver(toStandardSchemaV1(VideoLanguageSetSchema))
export const ChannelHandleParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['my_username | my_username@example.com'] })),
)
export const ChannelSyncIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const SubscriptionHandleParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['my_username | my_username@example.com'] })),
)
export const ThreadIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CommentIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const CommentMaxDepthParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 10,
          () => 'must be <= 10',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const CommentRepliesPerLevelParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 30,
          () => 'must be <= 30',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const CommentRepliesSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('createdAt'), Type.Literal('-createdAt')], { default: 'createdAt' }),
    ),
  ),
)
export const IsLiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncludeScheduledLiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CategoryOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoCategorySetSchema, Type.Array(VideoCategorySetSchema)])),
)
export const TagsOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })])),
)
export const TagsAllOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String())])),
)
export const LanguageOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)])),
)
export const AutoTagOneOfVideoParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String())])),
)
export const StateOneOfVideoParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Unknown(), Type.Array(Type.Unknown())])),
)
export const ChannelNameOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String())])),
)
export const AutoTagOneOfCommentParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String())])),
)
export const IsHeldForReviewParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const LicenceOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoLicenceSetSchema, Type.Array(VideoLicenceSetSchema)])),
)
export const SkipCountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' })),
  ),
)
export const NsfwParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const NsfwFlagsIncludedParamsSchema = resolver(toStandardSchemaV1(NSFWFlagSchema))
export const NsfwFlagsExcludedParamsSchema = resolver(toStandardSchemaV1(NSFWFlagSchema))
export const AiUsageOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)])),
)
export const IsLocalParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const HasHLSFilesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const HasWebVideoFilesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PrivacyOneOfParamsSchema = resolver(toStandardSchemaV1(VideoPrivacySetSchema))
export const ExcludeAlreadyWatchedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const UuidsParamsSchema = resolver(toStandardSchemaV1(Type.Any()))
export const HostParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HandlesParamsSchema = resolver(toStandardSchemaV1(Type.Any()))
export const IncludeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(2),
      Type.Literal(4),
      Type.Literal(8),
      Type.Literal(16),
      Type.Literal(32),
    ]),
  ),
)
export const SubscriptionsUrisParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'uri' }))),
)
export const NpmNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['peertube-plugin-auth-ldap'] })),
)
export const JobTypeParamsSchema = resolver(toStandardSchemaV1(JobTypeSchema))
export const FollowStateParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
)
export const ActorTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('Person'),
      Type.Literal('Application'),
      Type.Literal('Group'),
      Type.Literal('Service'),
      Type.Literal('Organization'),
    ]),
  ),
)
export const StaticFilenameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VideoFileTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ReinjectVideoFileTokenParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const VideoPlaylistTypeParamsSchema = resolver(
  toStandardSchemaV1(VideoPlaylistTypeSetSchema),
)
export const RegistrationTokenIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RunnerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const JobUUIDParamsSchema = resolver(toStandardSchemaV1(UUIDv4Schema))
export const PasswordIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const OnLocalVideoParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncludeMutedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const VideoChannelIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const VideoIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SearchVideoForCommentsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchAccountForCommentsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VideoPasswordHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResumableUploadInitContentLengthHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ResumableUploadInitContentTypeHeaderParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['video/mp4'] })),
)
export const ResumableUploadChunkContentRangeHeaderParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['bytes 0-262143/2469036'] })),
)
export const ResumableUploadChunkContentLengthHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ResumableUploadIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LogoTypeParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('favicon'),
      Type.Literal('header-wide'),
      Type.Literal('header-square'),
      Type.Literal('opengraph'),
    ]),
  ),
)
export const IncludeCollaborationsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CollaboratorIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))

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
