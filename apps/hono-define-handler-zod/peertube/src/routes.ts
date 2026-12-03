import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdSchema = z
  .int()
  .min(1)
  .meta({ examples: [42] })

export type Id = z.infer<typeof IdSchema>

export const UUIDv4Schema = z
  .uuid()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .length(36)
  .meta({ examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] })

export type UUIDv4 = z.infer<typeof UUIDv4Schema>

export const ShortUUIDSchema = z
  .string()
  .meta({
    description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
    examples: ['2y84q2MQUMWPbiEcxNXMgC'],
  })

export type ShortUUID = z.infer<typeof ShortUUIDSchema>

export const UsernameSchema = z
  .string()
  .regex(/\/^[a-z0-9._]+$\//)
  .min(1)
  .max(50)
  .meta({
    description: 'immutable name of the user, used to find or mention its actor',
    examples: ['chocobozzz'],
  })

export type Username = z.infer<typeof UsernameSchema>

export const UsernameChannelSchema = z
  .string()
  .regex(/\/^[a-zA-Z0-9\\-_.:]+$\//)
  .min(1)
  .max(50)
  .meta({
    description: 'immutable name of the channel, used to interact with its actor',
    examples: ['framasoft_videos'],
  })

export type UsernameChannel = z.infer<typeof UsernameChannelSchema>

export const PasswordSchema = z.string().min(6).max(50)

export type Password = z.infer<typeof PasswordSchema>

export const CurrentPasswordSchema = z
  .string()
  .meta({
    description:
      'Password of the authenticated user, required if [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation) is enabled',
  })

export type CurrentPassword = z.infer<typeof CurrentPasswordSchema>

export const VideoCategorySetSchema = z
  .int()
  .meta({
    description:
      'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
    examples: [15],
  })

export type VideoCategorySet = z.infer<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = z.object({
  id: VideoCategorySetSchema.exactOptional(),
  label: z
    .string()
    .meta({ examples: ['Science & Technology'] })
    .exactOptional(),
})

export type VideoConstantNumberCategory = z.infer<typeof VideoConstantNumberCategorySchema>

export const VideoLicenceSetSchema = z
  .int()
  .meta({
    description:
      'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
    examples: [2],
  })

export type VideoLicenceSet = z.infer<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = z.object({
  id: VideoLicenceSetSchema.exactOptional(),
  label: z
    .string()
    .meta({ examples: ['Attribution - Share Alike'] })
    .exactOptional(),
})

export type VideoConstantNumberLicence = z.infer<typeof VideoConstantNumberLicenceSchema>

export const VideoLanguageSetSchema = z
  .string()
  .meta({
    description:
      'language id of the video (see [/videos/languages](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlanguages.html))',
    examples: ['en'],
  })

export type VideoLanguageSet = z.infer<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = z.object({
  id: VideoLanguageSetSchema.exactOptional(),
  label: z
    .string()
    .meta({ examples: ['English'] })
    .exactOptional(),
})

export type VideoConstantStringLanguage = z.infer<typeof VideoConstantStringLanguageSchema>

export const VideoPlaylistPrivacySetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
  })

export type VideoPlaylistPrivacySet = z.infer<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = z.object({
  id: VideoPlaylistPrivacySetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoPlaylistPrivacyConstant = z.infer<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })

export type VideoPlaylistTypeSet = z.infer<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = z.object({
  id: VideoPlaylistTypeSetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoPlaylistTypeConstant = z.infer<typeof VideoPlaylistTypeConstantSchema>

export const VideoPrivacySetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
  })

export type VideoPrivacySet = z.infer<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = z.object({
  id: VideoPrivacySetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoPrivacyConstant = z.infer<typeof VideoPrivacyConstantSchema>

export const VideoCommentsPolicySetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
  })

export type VideoCommentsPolicySet = z.infer<typeof VideoCommentsPolicySetSchema>

export const VideoCommentsPolicyConstantSchema = z.object({
  id: VideoCommentsPolicySetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoCommentsPolicyConstant = z.infer<typeof VideoCommentsPolicyConstantSchema>

export const VideoRecommendationScopeSetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
  })

export type VideoRecommendationScopeSet = z.infer<typeof VideoRecommendationScopeSetSchema>

export const VideoRecommendationScopeConstantSchema = z.object({
  id: VideoRecommendationScopeSetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoRecommendationScopeConstant = z.infer<
  typeof VideoRecommendationScopeConstantSchema
>

export const VideoAIUsageSetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
  })

export type VideoAIUsageSet = z.infer<typeof VideoAIUsageSetSchema>

export const VideoAIUsageConstantSchema = z.object({
  id: VideoAIUsageSetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoAIUsageConstant = z.infer<typeof VideoAIUsageConstantSchema>

export const VideoCommercialContentSetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
  })

export type VideoCommercialContentSet = z.infer<typeof VideoCommercialContentSetSchema>

export const VideoCommercialContentConstantSchema = z.object({
  id: VideoCommercialContentSetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoCommercialContentConstant = z.infer<typeof VideoCommercialContentConstantSchema>

export const BlockStatusSchema = z.object({
  accounts: z
    .record(
      z.string(),
      z.object({
        blockedByServer: z.boolean().exactOptional(),
        blockedByServerSubscription: z.string().exactOptional(),
        blockedByUser: z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
  hosts: z
    .record(
      z.string(),
      z.object({
        blockedByServer: z.boolean().exactOptional(),
        blockedByServerSubscription: z.string().exactOptional(),
        blockedByUser: z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type BlockStatus = z.infer<typeof BlockStatusSchema>

export const NSFWPolicySchema = z.enum(['display', 'warn', 'do_not_list'])

export type NSFWPolicy = z.infer<typeof NSFWPolicySchema>

export const NSFWFlagSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)])
  .meta({
    description:
      '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
  })

export type NSFWFlag = z.infer<typeof NSFWFlagSchema>

export const UserRoleSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)', examples: [2] })

export type UserRole = z.infer<typeof UserRoleSchema>

export const UserAdminFlagsSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({
    description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
    examples: [1],
  })

export type UserAdminFlags = z.infer<typeof UserAdminFlagsSchema>

export const LiveVideoLatencyModeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  })

export type LiveVideoLatencyMode = z.infer<typeof LiveVideoLatencyModeSchema>

export const LiveVideoReplaySettingsSchema = z.object({
  privacy: VideoPrivacySetSchema.exactOptional(),
})

export type LiveVideoReplaySettings = z.infer<typeof LiveVideoReplaySettingsSchema>

export const VideoChannelActivityActionSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
  ])
  .meta({
    description:
      'The activity action:\n  - CREATE: 1\n  - UPDATE: 2\n  - DELETE: 3\n  - UPDATE_CAPTIONS: 4\n  - UPDATE_CHAPTERS: 5\n  - UPDATE_PASSWORDS: 6\n  - CREATE_STUDIO_TASKS: 7\n  - UPDATE_SOURCE_FILE: 8\n  - UPDATE_ELEMENTS: 9\n  - REMOVE_CHANNEL_OWNERSHIP: 10\n  - CREATE_CHANNEL_OWNERSHIP: 11\n',
  })

export type VideoChannelActivityAction = z.infer<typeof VideoChannelActivityActionSchema>

export const VideoChannelActivityTargetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'The activity target:\n  - VIDEO: 1,\n  - PLAYLIST: 2,\n  - CHANNEL: 3,\n  - CHANNEL_SYNC: 4,\n  - VIDEO_IMPORT: 5\n',
  })

export type VideoChannelActivityTarget = z.infer<typeof VideoChannelActivityTargetSchema>

export const VideoStateConstantSchema = z.object({
  id: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
      z.literal(8),
      z.literal(9),
      z.literal(10),
      z.literal(11),
      z.literal(12),
      z.literal(13),
      z.literal(14),
      z.literal(15),
    ])
    .meta({
      description:
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n- `10`: To move to the file system\n- `11`: Moving to the file system failed\n- `12`: Import failed\n- `13`: To duplicate, the files of another video are being copied\n- `14`: Duplication failed, the files of the other video could not be copied\n- `15`: The studio edition of a video saved as a new video failed\n',
    })
    .exactOptional(),
  label: z.string().exactOptional(),
})

export type VideoStateConstant = z.infer<typeof VideoStateConstantSchema>

export const UserExportStateSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'The user export state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  })

export type UserExportState = z.infer<typeof UserExportStateSchema>

export const UserImportStateSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'The user import state:\n  - `1`: Pending\n  - `2`: Processing\n  - `3`: Completed\n  - `4`: Errored\n',
  })

export type UserImportState = z.infer<typeof UserImportStateSchema>

export const AbuseStateSetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })

export type AbuseStateSet = z.infer<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = z.object({
  id: AbuseStateSetSchema.exactOptional(),
  label: z.string().exactOptional(),
})

export type AbuseStateConstant = z.infer<typeof AbuseStateConstantSchema>

export const AbusePredefinedReasonsSchema = z
  .array(
    z.enum([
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
  .meta({ examples: [['spamOrMisleading']] })

export type AbusePredefinedReasons = z.infer<typeof AbusePredefinedReasonsSchema>

export const VideoResolutionSetSchema = z
  .int()
  .meta({
    description:
      'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
    examples: [240],
  })

export type VideoResolutionSet = z.infer<typeof VideoResolutionSetSchema>

export const VideoResolutionConstantSchema = z
  .object({
    id: VideoResolutionSetSchema.exactOptional(),
    label: z
      .string()
      .meta({ examples: ['240p'] })
      .exactOptional(),
  })
  .meta({ description: 'resolutions and their labels for the video' })

export type VideoResolutionConstant = z.infer<typeof VideoResolutionConstantSchema>

export const VideoScheduledUpdateSchema = z.object({
  privacy: VideoPrivacySetSchema.exactOptional(),
  updateAt: z.iso.datetime({ offset: true }).meta({ description: 'When to update the video' }),
})

export type VideoScheduledUpdate = z.infer<typeof VideoScheduledUpdateSchema>

export const ActorImageSchema = z.object({
  path: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  fileUrl: z.string().meta({ description: '**PeerTube >= 7.1**' }).exactOptional(),
  width: z.int().exactOptional(),
  height: z.int().meta({ description: '**PeerTube >= 7.3**' }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ActorImage = z.infer<typeof ActorImageSchema>

export const AccountSummarySchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  url: z.url().exactOptional(),
  host: z.hostname().exactOptional(),
  avatars: z.array(ActorImageSchema).exactOptional(),
})

export type AccountSummary = z.infer<typeof AccountSummarySchema>

export const ThumbnailSchema = z.object({
  fileUrl: z.string().exactOptional(),
  width: z.int().exactOptional(),
  height: z.int().exactOptional(),
  aspectRatio: z
    .string()
    .meta({ examples: ['16:9'] })
    .exactOptional(),
})

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const VideoChannelSummarySchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  url: z.url().exactOptional(),
  host: z.hostname().exactOptional(),
  avatars: z.array(ActorImageSchema).exactOptional(),
})

export type VideoChannelSummary = z.infer<typeof VideoChannelSummarySchema>

export const VideoSummarySchema = z.object({
  id: IdSchema.meta({ description: 'object id for the video' }).exactOptional(),
  uuid: UUIDv4Schema.meta({
    description: 'universal identifier for the video, that can be used across instances',
  }).exactOptional(),
  shortUUID: ShortUUIDSchema.exactOptional(),
  name: z.string().exactOptional(),
  isLive: z.boolean().exactOptional(),
  nsfw: z.boolean().exactOptional(),
  publishedAt: z.iso.datetime({ offset: true }).exactOptional(),
  thumbnails: z
    .array(ThumbnailSchema)
    .meta({ description: '**PeerTube >= 8.1** Array of thumbnails for the video' })
    .exactOptional(),
  channel: VideoChannelSummarySchema.exactOptional(),
})

export type VideoSummary = z.infer<typeof VideoSummarySchema>

export const LiveScheduleSchema = z.object({
  startAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date when the stream is scheduled to air at' })
    .exactOptional(),
})

export type LiveSchedule = z.infer<typeof LiveScheduleSchema>

export const VideoSchema = z.object({
  id: IdSchema.meta({ description: 'object id for the video' }).exactOptional(),
  uuid: UUIDv4Schema.meta({
    description: 'universal identifier for the video, that can be used across instances',
  }).exactOptional(),
  shortUUID: ShortUUIDSchema.exactOptional(),
  isLive: z.boolean().exactOptional(),
  liveSchedules: z.array(LiveScheduleSchema).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'time at which the video object was first drafted',
      examples: ['2017-10-01T10:52:46.396Z'],
    })
    .exactOptional(),
  publishedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
      examples: ['2018-10-01T10:52:46.396Z'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: "last time the video's metadata was modified",
      examples: ['2021-05-04T08:01:01.502Z'],
    })
    .exactOptional(),
  originallyPublishedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
      examples: ['2010-10-01T10:52:46.396Z'],
    })
    .exactOptional(),
  category: VideoConstantNumberCategorySchema.meta({
    description: 'category in which the video is classified',
  }).exactOptional(),
  licence: VideoConstantNumberLicenceSchema.meta({
    description: 'licence under which the video is distributed',
  }).exactOptional(),
  language: VideoConstantStringLanguageSchema.meta({
    description: 'main language used in the video',
  }).exactOptional(),
  privacy: VideoPrivacyConstantSchema.meta({
    description: 'privacy policy used to distribute the video',
  }).exactOptional(),
  truncatedDescription: z
    .string()
    .min(3)
    .max(250)
    .nullable()
    .meta({
      description: 'truncated description of the video, written in Markdown.\n',
      examples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
      ],
    })
    .exactOptional(),
  duration: z
    .int()
    .meta({ description: 'duration of the video in seconds', examples: [1419] })
    .exactOptional(),
  aspectRatio: z
    .float32()
    .nullable()
    .meta({
      description: '**PeerTube >= 6.1** Aspect ratio of the video stream',
      examples: [1.778],
    })
    .exactOptional(),
  isLocal: z.boolean().exactOptional(),
  name: z
    .string()
    .min(3)
    .max(120)
    .meta({ description: 'title of the video', examples: ['What is PeerTube?'] })
    .exactOptional(),
  thumbnailPath: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  previewPath: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  thumbnails: z
    .array(ThumbnailSchema)
    .meta({ description: '**PeerTube >= 8.1** Array of thumbnails for the video' })
    .exactOptional(),
  embedPath: z
    .string()
    .meta({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] })
    .exactOptional(),
  views: z
    .int()
    .meta({ examples: [1337] })
    .exactOptional(),
  likes: z
    .int()
    .meta({ examples: [42] })
    .exactOptional(),
  dislikes: z
    .int()
    .meta({ examples: [7] })
    .exactOptional(),
  comments: z
    .int()
    .meta({ description: '**PeerTube >= 7.2** Number of comments on the video' })
    .exactOptional(),
  nsfw: z.boolean().exactOptional(),
  nsfwFlags: NSFWFlagSchema.exactOptional(),
  nsfwSummary: z
    .string()
    .meta({
      description: '**PeerTube >= 7.2** More information about the sensitive content of the video',
    })
    .exactOptional(),
  aiUsage: VideoAIUsageConstantSchema.exactOptional(),
  commercialContent: VideoCommercialContentConstantSchema.exactOptional(),
  recommendationScope: VideoRecommendationScopeConstantSchema.exactOptional(),
  waitTranscoding: z.boolean().nullable().exactOptional(),
  state: VideoStateConstantSchema.meta({
    description:
      'represents the internal state of the video processing within the PeerTube instance',
  }).exactOptional(),
  scheduledUpdate: VideoScheduledUpdateSchema.nullable().exactOptional(),
  blacklisted: z.boolean().nullable().exactOptional(),
  blacklistedReason: z.string().nullable().exactOptional(),
  account: AccountSummarySchema.exactOptional(),
  channel: VideoChannelSummarySchema.exactOptional(),
  userHistory: z.object({ currentTime: z.int().exactOptional() }).nullable().exactOptional(),
  captionLanguages: z
    .array(z.string().meta({ examples: ['fr'] }))
    .meta({
      description:
        '**PeerTube >= 9.0** Languages of the video captions. Only returned by video lists',
    })
    .exactOptional(),
})

export type Video = z.infer<typeof VideoSchema>

export const PlaylistElementSchema = z.object({
  position: z.int().exactOptional(),
  startTimestamp: z.int().exactOptional(),
  stopTimestamp: z.int().exactOptional(),
  video: VideoSchema.nullable().exactOptional(),
})

export type PlaylistElement = z.infer<typeof PlaylistElementSchema>

export const FileStorageSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'The file storage type:\n  - `0` File system\n  - `1` Object storage\n' })

export type FileStorage = z.infer<typeof FileStorageSchema>

export const VideoFileSchema = z.object({
  id: IdSchema.exactOptional(),
  magnetUri: z
    .url()
    .regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .meta({
      description:
        'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
    })
    .exactOptional(),
  resolution: VideoResolutionConstantSchema.exactOptional(),
  size: z.int().meta({ description: 'Video file size in bytes' }).exactOptional(),
  torrentUrl: z.url().meta({ description: 'Direct URL of the torrent file' }).exactOptional(),
  torrentDownloadUrl: z
    .url()
    .meta({
      description:
        'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
    })
    .exactOptional(),
  fileUrl: z.url().meta({ description: 'Direct URL of the video' }).exactOptional(),
  playlistUrl: z
    .url()
    .meta({ description: 'Playlist URL of the file if it is owned by a playlist' })
    .exactOptional(),
  fileDownloadUrl: z
    .url()
    .meta({
      description:
        'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
    })
    .exactOptional(),
  fps: z.number().meta({ description: 'Frames per second of the video file' }).exactOptional(),
  width: z.number().meta({ description: '**PeerTube >= 6.1** Video stream width' }).exactOptional(),
  height: z
    .number()
    .meta({ description: '**PeerTube >= 6.1** Video stream height' })
    .exactOptional(),
  metadataUrl: z
    .url()
    .meta({ description: 'URL dereferencing the output of ffprobe on the file' })
    .exactOptional(),
  hasAudio: z
    .boolean()
    .meta({ description: '**PeerTube >= 6.2** The file container has an audio stream' })
    .exactOptional(),
  hasVideo: z
    .boolean()
    .meta({ description: '**PeerTube >= 6.2** The file container has a video stream' })
    .exactOptional(),
  storage: FileStorageSchema.exactOptional(),
})

export type VideoFile = z.infer<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = z.object({
  playlistUrl: z.url().exactOptional(),
  segmentsSha256Url: z.url().exactOptional(),
  files: z
    .array(VideoFileSchema)
    .meta({
      description:
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    })
    .exactOptional(),
  redundancies: z.array(z.object({ baseUrl: z.url().exactOptional() })).exactOptional(),
})

export type VideoStreamingPlaylistsHLS = z.infer<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = z.intersection(
  z.object({
    id: IdSchema.exactOptional(),
    type: z.literal(1).meta({ description: 'Playlist type:\n- `1`: HLS\n' }).exactOptional(),
  }),
  VideoStreamingPlaylistsHLSSchema,
)

export type VideoStreamingPlaylists = z.infer<typeof VideoStreamingPlaylistsSchema>

export const VideoInfoSchema = z.object({
  id: z.unknown().exactOptional(),
  uuid: z.unknown().exactOptional(),
  name: z.unknown().exactOptional(),
  state: z.unknown().exactOptional(),
})

export type VideoInfo = z.infer<typeof VideoInfoSchema>

export const ServerErrorSchema = z.object({
  type: z
    .string()
    .meta({
      description:
        'URI identifying the error type. `about:blank` when the error has no specific type. Otherwise it links to the corresponding section of the [Errors](https://docs.joinpeertube.org/api-rest-reference/api.html#errors) documentation; the type name itself is also available in `code`.\n',
      examples: [
        'https://docs.joinpeertube.org/api-rest-reference/api.html#video-requires-password',
      ],
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({ examples: ['Please provide a password to access this password protected video'] })
    .exactOptional(),
  status: z
    .int()
    .meta({ examples: [403] })
    .exactOptional(),
  code: z
    .string()
    .meta({ examples: ['video_requires_password'] })
    .exactOptional(),
})

export type ServerError = z.infer<typeof ServerErrorSchema>

export const ActorSchema = z.object({
  id: IdSchema.exactOptional(),
  url: z.url().exactOptional(),
  name: UsernameSchema.meta({
    description: 'immutable name of the actor, used to find or mention it',
  }).exactOptional(),
  avatars: z.array(ActorImageSchema).exactOptional(),
  host: z.hostname().meta({ description: 'server on which the actor is resident' }).exactOptional(),
  hostRedundancyAllowed: z
    .boolean()
    .nullable()
    .meta({ description: "whether this actor's host allows redundancy of its videos" })
    .exactOptional(),
  followingCount: z
    .int()
    .min(0)
    .meta({ description: 'number of actors subscribed to by this actor, as seen by this instance' })
    .exactOptional(),
  followersCount: z
    .int()
    .min(0)
    .meta({ description: 'number of followers of this actor, as seen by this instance' })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Actor = z.infer<typeof ActorSchema>

export const AccountSchema = z.intersection(
  ActorSchema,
  z.object({
    userId: IdSchema.nullable()
      .meta({ description: 'object id for the user tied to this account' })
      .exactOptional(),
    displayName: z
      .string()
      .min(3)
      .max(120)
      .meta({ description: 'editable name of the account, displayed in its representations' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: "text or bio displayed on the account's profile" })
      .exactOptional(),
  }),
)

export type Account = z.infer<typeof AccountSchema>

export const VideoChannelSchema = z.intersection(
  ActorSchema,
  z.object({
    displayName: z
      .string()
      .min(1)
      .max(120)
      .meta({
        description: 'editable name of the channel, displayed in its representations',
        examples: ['Videos of Framasoft'],
      })
      .exactOptional(),
    description: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({ examples: ['Videos made with <3 by Framasoft'] })
      .exactOptional(),
    support: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({
        description:
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      })
      .exactOptional(),
    publicEmail: z
      .email()
      .nullable()
      .meta({ description: 'Public email visible in podcast RSS feeds' })
      .exactOptional(),
    isLocal: z.boolean().exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    banners: z.array(ActorImageSchema).exactOptional(),
    ownerAccount: AccountSchema.exactOptional(),
    videosCount: z
      .int()
      .meta({ description: 'only included when `withStats` is true' })
      .exactOptional(),
    viewsPerDay: z
      .array(
        z.object({
          date: z.iso.datetime({ offset: true }).exactOptional(),
          views: z.int().exactOptional(),
        }),
      )
      .meta({
        description:
          'only included when `withStats` is true. Chronologically ordered, spans the whole `statsDays` range. Each point aggregates `viewsGroupInterval` worth of views, starting at `date`\n',
      })
      .exactOptional(),
    viewsGroupInterval: z
      .enum(['day', 'week', 'month'])
      .meta({ description: 'bucket size of `viewsPerDay`, only included when `withStats` is true' })
      .exactOptional(),
    totalViews: z
      .int()
      .meta({
        description:
          'lifetime views of all the channel videos, only included when `withStats` is true',
      })
      .exactOptional(),
  }),
)

export type VideoChannel = z.infer<typeof VideoChannelSchema>

export const VideoDetailsSchema = z.intersection(
  VideoSchema,
  z.object({
    viewers: z
      .int()
      .meta({ description: 'If the video is a live, you have the amount of current viewers' })
      .exactOptional(),
    description: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({
        description: 'full description of the video, written in Markdown.\n',
        examples: [
          '"**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network,\nbased on free/libre software!*\\r\\n\\r\\n**Animation Produced by:** [LILA](https://libreart.info) - [ZeMarmot Team](https://film.zemarmot.net)\\r\\n\n*Directed by* Aryeom\\r\\n*Assistant* Jehan\\r\\n**Licence**: [CC-By-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)\\r\\n\\r\\n\n**Sponsored by** [Framasoft](https://framasoft.org)\\r\\n\\r\\n**Music**: [Red Step Forward](http://play.dogmazic.net/song.php?song_id=52491) - CC-By Ken Bushima\\r\\n\\r\\n\n**Movie Clip**: [Caminades 3: Llamigos](http://www.caminandes.com/) CC-By Blender Institute\\r\\n\\r\\n**Video sources**: https://gitlab.gnome.org/Jehan/what-is-peertube/"\n',
        ],
      })
      .exactOptional(),
    support: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({
        description: 'A text tell the audience how to support the video creator',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      })
      .exactOptional(),
    channel: VideoChannelSchema.exactOptional(),
    account: AccountSchema.exactOptional(),
    tags: z
      .array(z.string().min(2).max(30))
      .min(1)
      .max(5)
      .meta({ examples: [['flowers', 'gardening']] })
      .exactOptional(),
    commentsPolicy: VideoCommentsPolicyConstantSchema.exactOptional(),
    downloadEnabled: z.boolean().exactOptional(),
    inputFileUpdatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Latest input file update. Null if the file has never been replaced since the original upload',
      })
      .exactOptional(),
    trackerUrls: z
      .array(z.url())
      .meta({
        description:
          'WebTorrent (`ws://` or `wss://`) and BitTorrent (`http://` or `https://`) trackers of the video\n',
        examples: [
          ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
        ],
      })
      .exactOptional(),
    files: z
      .array(VideoFileSchema)
      .meta({
        description:
          'Web compatible video files. If Web Video is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
      })
      .exactOptional(),
    streamingPlaylists: z
      .array(VideoStreamingPlaylistsSchema)
      .meta({
        description:
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
      })
      .exactOptional(),
  }),
)

export type VideoDetails = z.infer<typeof VideoDetailsSchema>

export const FileRedundancyInformationSchema = z.object({
  id: IdSchema.exactOptional(),
  fileUrl: z.url().exactOptional(),
  strategy: z.enum(['manual', 'most-views', 'trending', 'recently-added']).exactOptional(),
  size: z.int().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  expiresOn: z.iso.datetime({ offset: true }).exactOptional(),
})

export type FileRedundancyInformation = z.infer<typeof FileRedundancyInformationSchema>

export const VideoRedundancySchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
  uuid: UUIDv4Schema.exactOptional(),
  redundancies: z
    .object({ streamingPlaylists: z.array(FileRedundancyInformationSchema).exactOptional() })
    .exactOptional(),
})

export type VideoRedundancy = z.infer<typeof VideoRedundancySchema>

export const BlocklistSubscriptionSummarySchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
})

export type BlocklistSubscriptionSummary = z.infer<typeof BlocklistSubscriptionSummarySchema>

export const AccountBlockSchema = z.object({
  byAccount: AccountSchema.exactOptional(),
  blockedAccount: AccountSchema.exactOptional(),
  blocklistSubscription: BlocklistSubscriptionSummarySchema.nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AccountBlock = z.infer<typeof AccountBlockSchema>

export const ServerBlockSchema = z.object({
  byAccount: AccountSchema.exactOptional(),
  blockedServer: z.object({ host: z.hostname().exactOptional() }).exactOptional(),
  blocklistSubscription: BlocklistSubscriptionSummarySchema.nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ServerBlock = z.infer<typeof ServerBlockSchema>

export const BlocklistSubscriptionSchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
  mutedAccountsCount: z.int().min(0).exactOptional(),
  mutedServersCount: z.int().min(0).exactOptional(),
  lastSyncAt: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BlocklistSubscription = z.infer<typeof BlocklistSubscriptionSchema>

export const BlocklistLogSchema = z.object({
  id: IdSchema.exactOptional(),
  action: z.enum(['add', 'delete']).exactOptional(),
  target: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BlocklistLog = z.infer<typeof BlocklistLogSchema>

export const AutoMuteListSchema = z.object({
  name: z.string().exactOptional(),
  actions: z
    .array(
      z.object({
        type: z.enum(['block', 'unblock']).exactOptional(),
        target: z.string().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AutoMuteList = z.infer<typeof AutoMuteListSchema>

export const CommentAutoTagPoliciesSchema = z.object({
  review: z
    .array(z.string())
    .meta({ description: 'Auto tags that automatically set the comment in review state' })
    .exactOptional(),
})

export type CommentAutoTagPolicies = z.infer<typeof CommentAutoTagPoliciesSchema>

export const VideoAutoTagPoliciesSchema = z.object({
  autoBlock: z
    .array(z.string())
    .meta({ description: 'Auto tags that will automatically block videos matching these tags' })
    .exactOptional(),
})

export type VideoAutoTagPolicies = z.infer<typeof VideoAutoTagPoliciesSchema>

export const AutomaticTagAvailableSchema = z.object({
  available: z
    .array(
      z.object({
        name: z.string().meta({ description: 'tag name' }).exactOptional(),
        type: z.enum(['core', 'watched-words-list']).exactOptional(),
      }),
    )
    .meta({
      description:
        'Available auto tags that can be used to filter objects or set a comment in review state',
    })
    .exactOptional(),
})

export type AutomaticTagAvailable = z.infer<typeof AutomaticTagAvailableSchema>

export const VideoImportStateConstantSchema = z.object({
  id: z
    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)])
    .meta({
      description:
        'The video import state (Pending = `1`, Success = `2`, Failed = `3`, Rejected = `4`, Cancelled = `5`, Processing = `6`)\n',
    })
    .exactOptional(),
  label: z
    .string()
    .meta({ examples: ['Pending'] })
    .exactOptional(),
})

export type VideoImportStateConstant = z.infer<typeof VideoImportStateConstantSchema>

export const AddVideoPasswordsSchema = z
  .array(z.unknown())
  .max(100)
  .refine((val) => new Set(val).size === val.length)

export type AddVideoPasswords = z.infer<typeof AddVideoPasswordsSchema>

export const VideoUploadRequestCommonSchema = z.object({
  name: z
    .string()
    .min(3)
    .max(120)
    .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
  channelId: z
    .int()
    .min(1)
    .meta({ description: 'Channel id that will contain this video', examples: [3] }),
  privacy: VideoPrivacySetSchema.exactOptional(),
  category: VideoCategorySetSchema.exactOptional(),
  licence: VideoLicenceSetSchema.exactOptional(),
  language: VideoLanguageSetSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Video description',
      examples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
      ],
    })
    .exactOptional(),
  waitTranscoding: z
    .boolean()
    .meta({ description: 'Whether or not we wait transcoding before publish the video' })
    .exactOptional(),
  generateTranscription: z
    .boolean()
    .meta({
      description:
        '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
    })
    .exactOptional(),
  support: z
    .string()
    .min(3)
    .max(1000)
    .nullable()
    .meta({
      description: 'A text tell the audience how to support the video creator',
      examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
    })
    .exactOptional(),
  nsfw: z
    .boolean()
    .meta({ description: 'Whether or not this video contains sensitive content' })
    .exactOptional(),
  nsfwSummary: z
    .any()
    .meta({ description: 'More information about the sensitive content of the video' })
    .exactOptional(),
  nsfwFlags: NSFWFlagSchema.exactOptional(),
  tags: z
    .array(z.string().min(2).max(30))
    .min(1)
    .max(5)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
      examples: [['framasoft', 'peertube']],
    })
    .exactOptional(),
  commentsPolicy: VideoCommentsPolicySetSchema.exactOptional(),
  recommendationScope: VideoRecommendationScopeSetSchema.exactOptional(),
  aiUsage: VideoAIUsageSetSchema.exactOptional(),
  commercialContent: VideoCommercialContentSetSchema.exactOptional(),
  downloadEnabled: z
    .boolean()
    .meta({ description: 'Enable or disable downloading for this video' })
    .exactOptional(),
  originallyPublishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date when the content was originally published' })
    .exactOptional(),
  scheduleUpdate: VideoScheduledUpdateSchema.exactOptional(),
  thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
  previewfile: z
    .file()
    .meta({
      description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
      deprecated: true,
    })
    .exactOptional(),
  videoPasswords: AddVideoPasswordsSchema.exactOptional(),
})

export type VideoUploadRequestCommon = z.infer<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = z.intersection(
  z.xor([
    z.object({ targetUrl: z.unknown() }),
    z.object({ magnetUri: z.unknown() }),
    z.object({ torrentfile: z.unknown() }),
  ]),
  VideoUploadRequestCommonSchema,
)

export type VideoCreateImport = z.infer<typeof VideoCreateImportSchema>

export const VideoImportSchema = z.object({
  id: IdSchema.exactOptional(),
  targetUrl: z
    .url()
    .meta({
      description: "remote URL where to find the import's source video",
      examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
    })
    .exactOptional(),
  magnetUri: z
    .url()
    .regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .meta({ description: "magnet URI allowing to resolve the import's source video" })
    .exactOptional(),
  torrentfile: z
    .file()
    .meta({ description: 'Torrent file containing only the video file' })
    .exactOptional(),
  torrentName: z.string().exactOptional(),
  state: VideoImportStateConstantSchema.exactOptional(),
  error: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  video: VideoSchema.nullable().exactOptional(),
})

export type VideoImport = z.infer<typeof VideoImportSchema>

export const VideoImportsListSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(VideoImportSchema).max(100).exactOptional(),
})

export type VideoImportsList = z.infer<typeof VideoImportsListSchema>

export const AbuseSchema = z.object({
  id: IdSchema.exactOptional(),
  reason: z
    .string()
    .min(2)
    .max(3000)
    .meta({ examples: ['The video is a spam'] })
    .exactOptional(),
  predefinedReasons: AbusePredefinedReasonsSchema.exactOptional(),
  reporterAccount: AccountSchema.exactOptional(),
  state: AbuseStateConstantSchema.exactOptional(),
  moderationComment: z
    .string()
    .min(2)
    .max(3000)
    .meta({ examples: ['Decided to ban the server since it spams us regularly'] })
    .exactOptional(),
  video: z
    .object({
      id: z.int().exactOptional(),
      uuid: UUIDv4Schema.exactOptional(),
      shortUUID: ShortUUIDSchema.exactOptional(),
      name: z.string().exactOptional(),
      nsfw: z.boolean().exactOptional(),
      startAt: z.iso.datetime({ offset: true }).exactOptional(),
      endAt: z.iso.datetime({ offset: true }).exactOptional(),
      deleted: z.boolean().exactOptional(),
      blacklisted: z.boolean().exactOptional(),
      thumbnailPath: z
        .string()
        .nullable()
        .meta({
          description:
            'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
          deprecated: true,
        })
        .exactOptional(),
      thumbnails: z
        .array(ThumbnailSchema)
        .meta({ description: '**PeerTube >= 8.1** Array of thumbnails for the video' })
        .exactOptional(),
      channel: VideoChannelSchema.exactOptional(),
    })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Abuse = z.infer<typeof AbuseSchema>

export const AbuseMessageSchema = z.object({
  id: IdSchema.exactOptional(),
  message: z.string().min(2).max(3000).exactOptional(),
  byModerator: z.boolean().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  account: AccountSummarySchema.exactOptional(),
})

export type AbuseMessage = z.infer<typeof AbuseMessageSchema>

export const VideoBlacklistSchema = z.object({
  id: IdSchema.exactOptional(),
  reason: z.string().meta({ description: 'Reason for the block (public)' }).exactOptional(),
  internalNote: z
    .string()
    .meta({ description: 'Internal note for moderators/admins' })
    .exactOptional(),
  unfederated: z.boolean().exactOptional(),
  type: z
    .int()
    .meta({
      description:
        '- `1`: manual block - `2`: automatic block by instance policy - `3`: automatic block by auto-tag policy\n',
    })
    .exactOptional(),
  video: VideoSchema.exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type VideoBlacklist = z.infer<typeof VideoBlacklistSchema>

export const VideoBlacklistCreateSchema = z.object({
  reason: z.string().meta({ description: 'Reason for the block (public)' }).exactOptional(),
  unfederate: z.boolean().meta({ description: 'Whether to unfederate the video' }).exactOptional(),
  internalNote: z
    .string()
    .meta({ description: 'Internal note for moderators/admins' })
    .exactOptional(),
})

export type VideoBlacklistCreate = z.infer<typeof VideoBlacklistCreateSchema>

export const VideoBlacklistUpdateSchema = z.object({
  reason: z
    .string()
    .meta({ description: 'Reason for the block (displayed publicly)' })
    .exactOptional(),
  internalNote: z
    .string()
    .meta({ description: 'Internal note for moderators/admins' })
    .exactOptional(),
})

export type VideoBlacklistUpdate = z.infer<typeof VideoBlacklistUpdateSchema>

export const ChangeOwnershipStateSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description: 'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
  })

export type ChangeOwnershipState = z.infer<typeof ChangeOwnershipStateSchema>

export const ChangeOwnershipSchema = z
  .object({
    id: IdSchema.exactOptional(),
    state: z
      .object({ id: ChangeOwnershipStateSchema.exactOptional(), label: z.string().exactOptional() })
      .exactOptional(),
    initiatorAccount: AccountSchema.exactOptional(),
    nextOwnerAccount: AccountSchema.exactOptional(),
    video: VideoSummarySchema.exactOptional(),
    videoChannel: VideoChannelSummarySchema.exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Representation of a ownership change' })

export type ChangeOwnership = z.infer<typeof ChangeOwnershipSchema>

export const VideoPlaylistSchema = z.object({
  id: IdSchema.exactOptional(),
  uuid: UUIDv4Schema.exactOptional(),
  shortUUID: ShortUUIDSchema.exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().min(3).max(1000).exactOptional(),
  displayName: z.string().min(1).max(120).exactOptional(),
  isLocal: z.boolean().exactOptional(),
  videosLength: z.int().min(0).exactOptional(),
  thumbnailPath: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.1, use thumbnails instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  thumbnails: z
    .array(ThumbnailSchema)
    .meta({ description: '**PeerTube >= 8.1** Array of thumbnails for the playlist' })
    .exactOptional(),
  privacy: VideoPlaylistPrivacyConstantSchema.exactOptional(),
  type: VideoPlaylistTypeConstantSchema.exactOptional(),
  ownerAccount: AccountSummarySchema.exactOptional(),
  videoChannel: VideoChannelSummarySchema.exactOptional(),
  videoChannelPosition: z
    .int()
    .min(1)
    .meta({ description: 'Position of the playlist in the channel' })
    .exactOptional(),
})

export type VideoPlaylist = z.infer<typeof VideoPlaylistSchema>

export const VideoCommentSchema = z.object({
  id: IdSchema.exactOptional(),
  url: z.url().exactOptional(),
  text: z
    .string()
    .min(1)
    .meta({ description: 'Text of the comment', examples: ['This video is wonderful!'] })
    .exactOptional(),
  threadId: IdSchema.exactOptional(),
  inReplyToCommentId: IdSchema.nullable().exactOptional(),
  videoId: z.unknown().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  deletedAt: z.iso.datetime({ offset: true }).nullable().default(null).exactOptional(),
  isDeleted: z.boolean().default(false).exactOptional(),
  heldForReview: z.boolean().exactOptional(),
  totalRepliesFromVideoAuthor: z.int().min(0).exactOptional(),
  totalReplies: z.int().min(0).exactOptional(),
  account: AccountSchema.exactOptional(),
})

export type VideoComment = z.infer<typeof VideoCommentSchema>

type VideoCommentThreadTreeType = {
  comment?: z.infer<typeof VideoCommentSchema>
  children?: VideoCommentThreadTreeType[]
  totalChildren?: number
}

export const VideoCommentThreadTreeSchema: z.ZodType<VideoCommentThreadTreeType> = z.object({
  comment: VideoCommentSchema.exactOptional(),
  children: z
    .array(z.lazy(() => VideoCommentThreadTreeSchema))
    .meta({
      description:
        'Direct replies of `comment`. The server truncates the tree in depth (see the `maxDepth` parameter) and in width, so this array may contain less elements than `totalChildren`. Missing replies can be fetched using `GET /api/v1/videos/{id}/comments/{commentId}/replies`\n',
    })
    .exactOptional(),
  totalChildren: z
    .int()
    .min(0)
    .meta({ description: 'Total number of direct replies of `comment` the current user can see' })
    .exactOptional(),
})

export type VideoCommentThreadTree = z.infer<typeof VideoCommentThreadTreeSchema>

export const VideoCommentForOwnerOrAdminSchema = z.object({
  id: IdSchema.exactOptional(),
  url: z.unknown().exactOptional(),
  text: z.unknown().exactOptional(),
  heldForReview: z.unknown().exactOptional(),
  threadId: IdSchema.exactOptional(),
  inReplyToCommentId: z.unknown().exactOptional(),
  createdAt: z.unknown().exactOptional(),
  updatedAt: z.unknown().exactOptional(),
  account: AccountSchema.exactOptional(),
  video: VideoInfoSchema.exactOptional(),
  automaticTags: z.array(z.string()).exactOptional(),
})

export type VideoCommentForOwnerOrAdmin = z.infer<typeof VideoCommentForOwnerOrAdminSchema>

export const StoryboardSchema = z.object({
  storyboardPath: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  fileUrl: z.string().meta({ description: '**PeerTube >= 7.1**' }).exactOptional(),
  totalHeight: z.int().exactOptional(),
  totalWidth: z.int().exactOptional(),
  spriteHeight: z.int().exactOptional(),
  spriteWidth: z.int().exactOptional(),
  spriteDuration: z.int().exactOptional(),
})

export type Storyboard = z.infer<typeof StoryboardSchema>

export const VideoCaptionSchema = z.object({
  language: VideoConstantStringLanguageSchema.exactOptional(),
  automaticallyGenerated: z.boolean().exactOptional(),
  captionPath: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated in PeerTube v8.0, use fileUrl instead. Null if the file is stored in object storage: use the non-deprecated field instead.',
      deprecated: true,
    })
    .exactOptional(),
  fileUrl: z.string().meta({ description: '**PeerTube >= 7.1**' }).exactOptional(),
  m3u8Url: z.string().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type VideoCaption = z.infer<typeof VideoCaptionSchema>

export const VideoChaptersSchema = z.object({
  chapters: z
    .object({ title: z.string().exactOptional(), timecode: z.int().exactOptional() })
    .exactOptional(),
})

export type VideoChapters = z.infer<typeof VideoChaptersSchema>

export const PodcastChaptersSchema = z
  .object({
    version: z
      .string()
      .meta({ examples: ['1.2.0'] })
      .exactOptional(),
    chapters: z
      .array(
        z.object({
          startTime: z
            .int()
            .meta({ description: 'Start of the chapter, in seconds' })
            .exactOptional(),
          title: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Podcasting 2.0 JSON chapters, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/examples/chapters/jsonChapters.md',
  })

export type PodcastChapters = z.infer<typeof PodcastChaptersSchema>

export const VideoSourceSchema = z.object({
  inputFilename: z.string().meta({ description: 'Uploaded/imported filename' }).exactOptional(),
  fileDownloadUrl: z
    .string()
    .meta({
      description:
        '**PeerTube >= 6.1** If enabled by the admin, the video source file is kept on the server and can be downloaded by the owner',
    })
    .exactOptional(),
  resolution: VideoResolutionConstantSchema.meta({
    description: '**PeerTube >= 6.1**',
  }).exactOptional(),
  size: z
    .int()
    .meta({ description: '**PeerTube >= 6.1** Video file size in bytes' })
    .exactOptional(),
  fps: z
    .number()
    .meta({ description: '**PeerTube >= 6.1** Frames per second of the video file' })
    .exactOptional(),
  width: z.int().meta({ description: '**PeerTube >= 6.1** Video stream width' }).exactOptional(),
  height: z.int().meta({ description: '**PeerTube >= 6.1** Video stream height' }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type VideoSource = z.infer<typeof VideoSourceSchema>

export const ActorInfoSchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  host: z.hostname().exactOptional(),
  avatars: z.array(ActorImageSchema).exactOptional(),
})

export type ActorInfo = z.infer<typeof ActorInfoSchema>

export const VideoStatsUserAgentDeviceSchema = z.enum([
  'console',
  'embedded',
  'mobile',
  'smarttv',
  'tablet',
  'wearable',
  'xr',
  'desktop',
])

export type VideoStatsUserAgentDevice = z.infer<typeof VideoStatsUserAgentDeviceSchema>

export const UserViewingVideoSchema = z.object({
  currentTime: z
    .int()
    .meta({ description: 'timestamp within the video, in seconds', examples: [5] }),
  viewEvent: z
    .literal('seek')
    .meta({
      description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
    })
    .exactOptional(),
  sessionId: z
    .string()
    .meta({
      description:
        'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
    })
    .exactOptional(),
  client: z
    .string()
    .meta({
      description:
        'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
    })
    .exactOptional(),
  device: VideoStatsUserAgentDeviceSchema.meta({
    description:
      'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
  }).exactOptional(),
  operatingSystem: z
    .string()
    .meta({
      description:
        'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
    })
    .exactOptional(),
})

export type UserViewingVideo = z.infer<typeof UserViewingVideoSchema>

export const VideoStatsOverallSchema = z.object({
  averageWatchTime: z.number().exactOptional(),
  totalWatchTime: z.number().exactOptional(),
  viewersPeak: z.number().exactOptional(),
  totalViewers: z.number().exactOptional(),
  viewersPeakDate: z.iso.datetime({ offset: true }).exactOptional(),
  countries: z
    .array(z.object({ isoCode: z.string().exactOptional(), viewers: z.number().exactOptional() }))
    .exactOptional(),
  subdivisions: z
    .array(z.object({ name: z.string().exactOptional(), viewers: z.number().exactOptional() }))
    .exactOptional(),
})

export type VideoStatsOverall = z.infer<typeof VideoStatsOverallSchema>

export const VideoStatsUserAgentSchema = z.object({
  clients: z
    .array(z.object({ name: z.string().exactOptional(), viewers: z.number().exactOptional() }))
    .exactOptional(),
  devices: z
    .array(
      z.object({
        name: VideoStatsUserAgentDeviceSchema.exactOptional(),
        viewers: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  operatingSystem: z
    .array(z.object({ name: z.string().exactOptional(), viewers: z.number().exactOptional() }))
    .exactOptional(),
})

export type VideoStatsUserAgent = z.infer<typeof VideoStatsUserAgentSchema>

export const VideoStatsRetentionSchema = z.object({
  data: z
    .array(
      z.object({
        second: z.number().exactOptional(),
        retentionPercent: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type VideoStatsRetention = z.infer<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = z.object({
  data: z
    .array(z.object({ date: z.string().exactOptional(), value: z.number().exactOptional() }))
    .exactOptional(),
})

export type VideoStatsTimeserie = z.infer<typeof VideoStatsTimeserieSchema>

export const ServerConfigSchema = z.object({
  instance: z
    .object({
      name: z.string().exactOptional(),
      shortDescription: z.string().exactOptional(),
      defaultClientRoute: z.string().exactOptional(),
      isNSFW: z.boolean().exactOptional(),
      defaultNSFWPolicy: z.string().exactOptional(),
      serverCountry: z.string().exactOptional(),
      defaultLanguage: z.string().exactOptional(),
      support: z.object({ text: z.string().exactOptional() }).exactOptional(),
      social: z
        .object({
          externalLink: z.string().exactOptional(),
          mastodonLink: z.string().exactOptional(),
          blueskyLink: z.string().exactOptional(),
          xLink: z.string().exactOptional(),
        })
        .exactOptional(),
      customizations: z
        .object({ javascript: z.string().exactOptional(), css: z.string().exactOptional() })
        .exactOptional(),
      avatars: z.array(ActorImageSchema).exactOptional(),
      banners: z.array(ActorImageSchema).exactOptional(),
    })
    .exactOptional(),
  search: z
    .object({
      remoteUri: z
        .object({ users: z.boolean().exactOptional(), anonymous: z.boolean().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  plugin: z.object({ registered: z.array(z.string()).exactOptional() }).exactOptional(),
  theme: z.object({ registered: z.array(z.string()).exactOptional() }).exactOptional(),
  email: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  contactForm: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  serverVersion: z.string().exactOptional(),
  serverCommit: z.string().exactOptional(),
  signup: z
    .object({
      allowed: z.boolean().exactOptional(),
      allowedForCurrentIP: z.boolean().exactOptional(),
      requiresEmailVerification: z.boolean().exactOptional(),
    })
    .exactOptional(),
  transcoding: z
    .object({
      hls: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
      web_videos: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
      enabledResolutions: z.array(VideoResolutionSetSchema).exactOptional(),
    })
    .exactOptional(),
  live: z
    .object({
      enabled: z.boolean().exactOptional(),
      allowReplay: z.boolean().exactOptional(),
      dvr: z
        .object({
          maxWindow: z
            .int()
            .min(0)
            .meta({
              description:
                '**PeerTube >= 8.2** Max DVR window of a live, in seconds. `0` means DVR is disabled on the instance\n',
            })
            .exactOptional(),
        })
        .exactOptional(),
      latencySetting: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
      maxDuration: z
        .int()
        .meta({ description: 'Max duration of a live, in milliseconds. `-1` means no limit' })
        .exactOptional(),
      maxInstanceLives: z
        .int()
        .meta({
          description: 'Max number of concurrent lives on the instance. `-1` means no limit',
        })
        .exactOptional(),
      maxUserLives: z
        .int()
        .meta({ description: 'Max number of concurrent lives per user. `-1` means no limit' })
        .exactOptional(),
      transcoding: z
        .object({
          enabled: z.boolean().exactOptional(),
          enabledResolutions: z.array(VideoResolutionSetSchema).exactOptional(),
        })
        .exactOptional(),
      rtmp: z.object({ port: z.int().exactOptional() }).exactOptional(),
    })
    .exactOptional(),
  import: z
    .object({
      videos: z
        .object({
          http: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
          torrent: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
      videoChannelSynchronization: z
        .object({ enabled: z.boolean().exactOptional() })
        .exactOptional(),
      users: z
        .object({
          enabled: z.boolean().exactOptional(),
          resumableUpload: z
            .object({
              minChunkSize: z
                .number()
                .meta({
                  description:
                    'In bytes. Minimum size of a user archive import chunk (except the last one), `0` if there is no minimum',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  export: z
    .object({
      users: z
        .object({
          enabled: z.boolean().exactOptional(),
          exportExpiration: z.number().meta({ description: 'In milliseconds' }).exactOptional(),
          maxUserVideoQuota: z.number().meta({ description: 'In bytes' }).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  autoBlacklist: z
    .object({
      videos: z
        .object({ ofUsers: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  blocklist: z
    .object({ publicLog: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
    .exactOptional(),
  avatar: z
    .object({
      file: z
        .object({ size: z.object({ max: z.int().exactOptional() }).exactOptional() })
        .exactOptional(),
      extensions: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  video: z
    .object({
      image: z
        .object({
          extensions: z.array(z.string()).exactOptional(),
          size: z.object({ max: z.int().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
      file: z.object({ extensions: z.array(z.string()).exactOptional() }).exactOptional(),
    })
    .exactOptional(),
  videoCaption: z
    .object({
      file: z
        .object({
          size: z.object({ max: z.int().exactOptional() }).exactOptional(),
          extensions: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  user: z
    .object({
      videoQuota: z
        .int()
        .meta({ description: 'In bytes', examples: [16810141515] })
        .exactOptional(),
      videoQuotaDaily: z
        .int()
        .meta({ description: 'In bytes', examples: [1681014151] })
        .exactOptional(),
    })
    .exactOptional(),
  trending: z
    .object({ videos: z.object({ intervalDays: z.int().exactOptional() }).exactOptional() })
    .exactOptional(),
  tracker: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  followings: z
    .object({
      instance: z
        .object({
          autoFollowIndex: z.object({ indexUrl: z.url().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  federation: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  homepage: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  openTelemetry: z
    .object({
      metrics: z
        .object({
          enabled: z.boolean().exactOptional(),
          playbackStatsInterval: z.number().meta({ description: 'Milliseconds' }).exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'PeerTube >= 6.1' })
    .exactOptional(),
  views: z
    .object({
      videos: z
        .object({
          countViewAfter: z.number().meta({ description: 'Milliseconds' }).exactOptional(),
          watchingInterval: z
            .object({
              anonymous: z.number().meta({ description: 'Milliseconds' }).exactOptional(),
              users: z.number().meta({ description: 'Milliseconds' }).exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'PeerTube >= 6.1' })
    .exactOptional(),
})

export type ServerConfig = z.infer<typeof ServerConfigSchema>

export const SendClientLogSchema = z.object({
  message: z.string(),
  url: z.string().meta({ description: 'URL of the current user page' }),
  level: z.enum(['error', 'warn']),
  stackTrace: z
    .string()
    .meta({ description: 'Stack trace of the error if there is one' })
    .exactOptional(),
  userAgent: z
    .string()
    .meta({ description: 'User agent of the web browser that sends the message' })
    .exactOptional(),
  meta: z
    .string()
    .meta({ description: 'Additional information regarding this log' })
    .exactOptional(),
})

export type SendClientLog = z.infer<typeof SendClientLogSchema>

export const ServerStatsSchema = z.object({
  totalUsers: z.number().exactOptional(),
  totalDailyActiveUsers: z.number().exactOptional(),
  totalWeeklyActiveUsers: z.number().exactOptional(),
  totalMonthlyActiveUsers: z.number().exactOptional(),
  totalModerators: z
    .number()
    .meta({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled total moderators stats',
    })
    .exactOptional(),
  totalAdmins: z
    .number()
    .meta({
      description: '**PeerTube >= 6.1** Value is null if the admin disabled total admins stats',
    })
    .exactOptional(),
  totalLocalVideos: z.number().exactOptional(),
  totalLocalVideoViews: z
    .number()
    .meta({ description: 'Total video views made on the instance' })
    .exactOptional(),
  totalLocalVideoDownloads: z
    .number()
    .meta({ description: 'Total video downloads made on the instance' })
    .exactOptional(),
  totalLocalVideoComments: z
    .number()
    .meta({ description: 'Total comments made by local users' })
    .exactOptional(),
  totalLocalVideoFilesSize: z.number().exactOptional(),
  totalVideos: z.number().exactOptional(),
  totalVideoComments: z.number().exactOptional(),
  totalLocalVideoChannels: z.number().exactOptional(),
  totalLocalDailyActiveVideoChannels: z.number().exactOptional(),
  totalLocalWeeklyActiveVideoChannels: z.number().exactOptional(),
  totalLocalMonthlyActiveVideoChannels: z.number().exactOptional(),
  totalLocalPlaylists: z.number().exactOptional(),
  totalInstanceFollowers: z.number().exactOptional(),
  totalInstanceFollowing: z.number().exactOptional(),
  videosRedundancy: z
    .array(
      z.object({
        strategy: z.string().exactOptional(),
        totalSize: z.number().exactOptional(),
        totalUsed: z.number().exactOptional(),
        totalVideoFiles: z.number().exactOptional(),
        totalVideos: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
  totalActivityPubMessagesProcessed: z.number().exactOptional(),
  totalActivityPubMessagesSuccesses: z.number().exactOptional(),
  totalActivityPubMessagesErrors: z.number().exactOptional(),
  activityPubMessagesProcessedPerSecond: z.number().exactOptional(),
  totalActivityPubMessagesWaiting: z.number().exactOptional(),
  averageRegistrationRequestResponseTimeMs: z
    .number()
    .meta({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    })
    .exactOptional(),
  totalRegistrationRequestsProcessed: z
    .number()
    .meta({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    })
    .exactOptional(),
  totalRegistrationRequests: z
    .number()
    .meta({
      description:
        '**PeerTube >= 6.1** Value is null if the admin disabled registration requests stats',
    })
    .exactOptional(),
  averageAbuseResponseTimeMs: z
    .number()
    .meta({ description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats' })
    .exactOptional(),
  totalAbusesProcessed: z
    .number()
    .meta({ description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats' })
    .exactOptional(),
  totalAbuses: z
    .number()
    .meta({ description: '**PeerTube >= 6.1** Value is null if the admin disabled abuses stats' })
    .exactOptional(),
})

export type ServerStats = z.infer<typeof ServerStatsSchema>

export const ServerConfigAboutSchema = z.object({
  instance: z
    .object({
      name: z.string().exactOptional(),
      shortDescription: z.string().exactOptional(),
      description: z.string().exactOptional(),
      terms: z.string().exactOptional(),
      codeOfConduct: z.string().exactOptional(),
      hardwareInformation: z.string().exactOptional(),
      creationReason: z.string().exactOptional(),
      moderationInformation: z.string().exactOptional(),
      administrator: z.string().exactOptional(),
      maintenanceLifetime: z.string().exactOptional(),
      businessModel: z.string().exactOptional(),
      support: z.object({ text: z.string().exactOptional() }).exactOptional(),
      languages: z.array(z.string()).exactOptional(),
      categories: z.array(z.int()).exactOptional(),
      avatars: z.array(ActorImageSchema).exactOptional(),
      banners: z.array(ActorImageSchema).exactOptional(),
    })
    .exactOptional(),
})

export type ServerConfigAbout = z.infer<typeof ServerConfigAboutSchema>

export const InstanceTranslationSchema = z.object({
  language: z
    .string()
    .meta({ description: 'Locale of the web interface', examples: ['fr-FR'] })
    .exactOptional(),
  shortDescription: z.string().exactOptional(),
  description: z.string().exactOptional(),
  terms: z.string().exactOptional(),
  codeOfConduct: z.string().exactOptional(),
  moderationInformation: z.string().exactOptional(),
  administrator: z.string().exactOptional(),
  creationReason: z.string().exactOptional(),
  maintenanceLifetime: z.string().exactOptional(),
  businessModel: z.string().exactOptional(),
  hardwareInformation: z.string().exactOptional(),
  supportText: z.string().exactOptional(),
})

export type InstanceTranslation = z.infer<typeof InstanceTranslationSchema>

export const ServerConfigCustomSchema = z.object({
  instance: z
    .object({
      name: z.string().exactOptional(),
      shortDescription: z.string().exactOptional(),
      description: z.string().exactOptional(),
      terms: z.string().exactOptional(),
      codeOfConduct: z.string().exactOptional(),
      creationReason: z.string().exactOptional(),
      moderationInformation: z.string().exactOptional(),
      administrator: z.string().exactOptional(),
      maintenanceLifetime: z.string().exactOptional(),
      businessModel: z.string().exactOptional(),
      hardwareInformation: z.string().exactOptional(),
      translations: z
        .array(InstanceTranslationSchema)
        .meta({
          description:
            'Translations of the instance information. Empty fields fall back to the default instance information',
        })
        .exactOptional(),
      languages: z.array(z.string()).exactOptional(),
      categories: z.array(z.number()).exactOptional(),
      isNSFW: z.boolean().exactOptional(),
      defaultNSFWPolicy: z.string().exactOptional(),
      serverCountry: z.string().exactOptional(),
      support: z.object({ text: z.string().exactOptional() }).exactOptional(),
      social: z
        .object({
          externalLink: z.string().exactOptional(),
          mastodonLink: z.string().exactOptional(),
          blueskyLink: z.string().exactOptional(),
          xLink: z.string().exactOptional(),
        })
        .exactOptional(),
      defaultClientRoute: z.string().exactOptional(),
      customizations: z
        .object({ javascript: z.string().exactOptional(), css: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  theme: z.object({ default: z.string().exactOptional() }).exactOptional(),
  services: z
    .object({ twitter: z.object({ username: z.string().exactOptional() }).exactOptional() })
    .exactOptional(),
  cache: z
    .object({
      previews: z.object({ size: z.int().exactOptional() }).exactOptional(),
      captions: z.object({ size: z.int().exactOptional() }).exactOptional(),
    })
    .exactOptional(),
  signup: z
    .object({
      enabled: z.boolean().exactOptional(),
      limit: z.int().exactOptional(),
      requiresEmailVerification: z.boolean().exactOptional(),
    })
    .exactOptional(),
  admin: z.object({ email: z.email().exactOptional() }).exactOptional(),
  contactForm: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  user: z
    .object({
      videoQuota: z
        .int()
        .meta({ examples: [16810141515] })
        .exactOptional(),
      videoQuotaDaily: z
        .int()
        .meta({ examples: [1681014151] })
        .exactOptional(),
    })
    .meta({ description: 'Settings that apply to new users, if registration is enabled' })
    .exactOptional(),
  transcoding: z
    .object({
      enabled: z.boolean().exactOptional(),
      originalFile: z.object({ keep: z.boolean().exactOptional() }).exactOptional(),
      allowAdditionalExtensions: z
        .boolean()
        .meta({
          description:
            'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
        })
        .exactOptional(),
      allowAudioFiles: z
        .boolean()
        .meta({
          description:
            'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
        })
        .exactOptional(),
      threads: z
        .int()
        .meta({ description: 'Amount of threads used by ffmpeg for 1 transcoding job' })
        .exactOptional(),
      concurrency: z
        .number()
        .meta({ description: 'Amount of transcoding jobs to execute in parallel' })
        .exactOptional(),
      profile: z
        .literal('default')
        .meta({
          description:
            "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
        })
        .exactOptional(),
      resolutions: z
        .object({
          '0p': z.boolean().exactOptional(),
          '144p': z.boolean().exactOptional(),
          '240p': z.boolean().exactOptional(),
          '360p': z.boolean().exactOptional(),
          '480p': z.boolean().exactOptional(),
          '720p': z.boolean().exactOptional(),
          '1080p': z.boolean().exactOptional(),
          '1440p': z.boolean().exactOptional(),
          '2160p': z.boolean().exactOptional(),
        })
        .meta({ description: 'Resolutions to transcode _new videos_ to' })
        .exactOptional(),
      web_videos: z
        .object({ enabled: z.boolean().exactOptional() })
        .meta({ description: 'Web Video specific settings' })
        .exactOptional(),
      hls: z
        .object({
          enabled: z.boolean().exactOptional(),
          splitAudioAndVideo: z.boolean().exactOptional(),
        })
        .meta({ description: 'HLS specific settings' })
        .exactOptional(),
    })
    .meta({ description: 'Settings pertaining to transcoding jobs' })
    .exactOptional(),
  import: z
    .object({
      videos: z
        .object({
          http: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
          torrent: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
      video_channel_synchronization: z
        .object({ enabled: z.boolean().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  autoBlacklist: z
    .object({
      videos: z
        .object({ ofUsers: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  blocklist: z
    .object({ publicLog: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
    .exactOptional(),
  followers: z
    .object({
      instance: z
        .object({
          enabled: z.boolean().exactOptional(),
          manualApproval: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  storyboard: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
  defaults: z
    .object({
      publish: z
        .object({
          downloadEnabled: z.boolean().exactOptional(),
          commentsPolicy: VideoCommentsPolicySetSchema.exactOptional(),
          recommendationScope: VideoRecommendationScopeSetSchema.exactOptional(),
          privacy: VideoPrivacySetSchema.exactOptional(),
          licence: VideoLicenceSetSchema.exactOptional(),
        })
        .exactOptional(),
      p2p: z
        .object({
          webapp: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
          embed: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
      player: z.object({ autoPlay: z.boolean().exactOptional() }).exactOptional(),
    })
    .exactOptional(),
})

export type ServerConfigCustom = z.infer<typeof ServerConfigCustomSchema>

export const CustomHomepageSchema = z.object({ content: z.string().exactOptional() })

export type CustomHomepage = z.infer<typeof CustomHomepageSchema>

export const FollowSchema = z.object({
  id: IdSchema.exactOptional(),
  follower: ActorSchema.exactOptional(),
  following: ActorSchema.exactOptional(),
  score: z
    .number()
    .meta({
      description:
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
    })
    .exactOptional(),
  state: z.enum(['pending', 'accepted']).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Follow = z.infer<typeof FollowSchema>

export const PredefinedAbuseReasonsSchema = z
  .array(
    z.enum([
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
  .max(8)
  .meta({ description: 'Reason categories that help triage reports' })

export type PredefinedAbuseReasons = z.infer<typeof PredefinedAbuseReasonsSchema>

export const JobTypeSchema = z.enum([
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

export type JobType = z.infer<typeof JobTypeSchema>

export const JobSchema = z.object({
  id: IdSchema.exactOptional(),
  state: z.enum(['active', 'completed', 'failed', 'waiting', 'delayed']).exactOptional(),
  type: JobTypeSchema.exactOptional(),
  data: z.any().exactOptional(),
  error: z.any().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  finishedOn: z.iso.datetime({ offset: true }).exactOptional(),
  processedOn: z.iso.datetime({ offset: true }).exactOptional(),
  canCancel: z
    .boolean()
    .meta({ description: 'Whether this job is currently running and supports cancellation' })
    .exactOptional(),
})

export type Job = z.infer<typeof JobSchema>

export const AddUserResponseSchema = z.object({
  user: z
    .object({
      id: IdSchema.exactOptional(),
      account: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
    })
    .exactOptional(),
})

export type AddUserResponse = z.infer<typeof AddUserResponseSchema>

export const VideoUploadRequestLegacySchema = z.intersection(
  VideoUploadRequestCommonSchema,
  z.object({ videofile: z.file().meta({ description: 'Video file' }) }),
)

export type VideoUploadRequestLegacy = z.infer<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = z.intersection(
  VideoUploadRequestCommonSchema,
  z.object({
    filename: z
      .string()
      .meta({
        description: 'Video filename including extension',
        examples: ['what_is_peertube.mp4'],
      }),
    thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
    previewfile: z
      .file()
      .meta({
        description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        deprecated: true,
      })
      .exactOptional(),
  }),
)

export type VideoUploadRequestResumable = z.infer<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = z.object({
  video: z
    .object({
      id: z.unknown().exactOptional(),
      uuid: z.unknown().exactOptional(),
      shortUUID: z.unknown().exactOptional(),
    })
    .exactOptional(),
})

export type VideoUploadResponse = z.infer<typeof VideoUploadResponseSchema>

export const VideoReplaceSourceRequestResumableSchema = z.object({
  filename: z
    .string()
    .meta({ description: 'Video filename including extension', examples: ['what_is_peertube.mp4'] })
    .exactOptional(),
})

export type VideoReplaceSourceRequestResumable = z.infer<
  typeof VideoReplaceSourceRequestResumableSchema
>

export const UserImportResumableSchema = z.object({
  filename: z
    .string()
    .meta({
      description: 'Archive filename including extension',
      examples: ['user-export-6-2024-02-09T10_12_11.682Z'],
    })
    .exactOptional(),
})

export type UserImportResumable = z.infer<typeof UserImportResumableSchema>

export const CommentThreadResponseSchema = z.object({
  total: z
    .int()
    .meta({ description: 'Total threads (included deleted ones) on this video' })
    .exactOptional(),
  totalNotDeletedComments: z
    .int()
    .meta({ description: 'Total not-deleted threads (included deleted ones) on this video' })
    .exactOptional(),
  data: z.array(VideoCommentSchema).max(100).exactOptional(),
})

export type CommentThreadResponse = z.infer<typeof CommentThreadResponseSchema>

export const CommentThreadPostResponseSchema = z.object({
  comment: VideoCommentSchema.exactOptional(),
})

export type CommentThreadPostResponse = z.infer<typeof CommentThreadPostResponseSchema>

export const VideoTokenResponseSchema = z.object({
  files: z
    .object({
      token: z.string().exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
})

export type VideoTokenResponse = z.infer<typeof VideoTokenResponseSchema>

export const VideoListResponseSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(VideoSchema).max(100).exactOptional(),
})

export type VideoListResponse = z.infer<typeof VideoListResponseSchema>

export const ChannelActivityListResponseSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z.int().exactOptional(),
        account: AccountSummarySchema.nullable()
          .meta({ description: 'The account may have been deleted' })
          .exactOptional(),
        action: z
          .object({
            id: VideoChannelActivityActionSchema.exactOptional(),
            label: z.string().exactOptional(),
          })
          .exactOptional(),
        targetType: z
          .object({
            id: VideoChannelActivityTargetSchema.exactOptional(),
            label: z.string().exactOptional(),
          })
          .exactOptional(),
        details: z.any().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        channel: z
          .object({
            id: IdSchema.exactOptional(),
            name: z.string().exactOptional(),
            displayName: z.string().exactOptional(),
            url: z.url().exactOptional(),
          })
          .exactOptional(),
        video: z
          .object({
            id: IdSchema.exactOptional(),
            name: z.string().exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
            shortUUID: ShortUUIDSchema.exactOptional(),
            url: z.url().exactOptional(),
            isLive: z.boolean().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        videoImport: z
          .object({
            id: IdSchema.exactOptional(),
            name: z.string().exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
            shortUUID: ShortUUIDSchema.exactOptional(),
            url: z.url().exactOptional(),
            targetUrl: z.url().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        playlist: z
          .object({
            id: IdSchema.exactOptional(),
            name: z.string().exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
            shortUUID: ShortUUIDSchema.exactOptional(),
            url: z.url().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        channelSync: z
          .object({ id: IdSchema.exactOptional(), externalChannelUrl: z.url().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ChannelActivityListResponse = z.infer<typeof ChannelActivityListResponseSchema>

export const NotificationSettingValueSchema = z
  .int()
  .meta({
    description:
      'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  })

export type NotificationSettingValue = z.infer<typeof NotificationSettingValueSchema>

export const UserNotificationSettingsSchema = z.object({
  abuseAsModerator: NotificationSettingValueSchema.exactOptional(),
  videoAutoBlacklistAsModerator: NotificationSettingValueSchema.exactOptional(),
  newUserRegistration: NotificationSettingValueSchema.exactOptional(),
  newVideoFromSubscription: NotificationSettingValueSchema.exactOptional(),
  blacklistOnMyVideo: NotificationSettingValueSchema.exactOptional(),
  myVideoPublished: NotificationSettingValueSchema.exactOptional(),
  myVideoImportFinished: NotificationSettingValueSchema.exactOptional(),
  commentMention: NotificationSettingValueSchema.exactOptional(),
  newCommentOnMyVideo: NotificationSettingValueSchema.exactOptional(),
  newFollow: NotificationSettingValueSchema.exactOptional(),
  newInstanceFollower: NotificationSettingValueSchema.exactOptional(),
  autoInstanceFollowing: NotificationSettingValueSchema.exactOptional(),
  abuseStateChange: NotificationSettingValueSchema.exactOptional(),
  abuseNewMessage: NotificationSettingValueSchema.exactOptional(),
  newPeerTubeVersion: NotificationSettingValueSchema.exactOptional(),
  newPluginVersion: NotificationSettingValueSchema.exactOptional(),
  myVideoStudioEditionFinished: NotificationSettingValueSchema.exactOptional(),
  myVideoTranscriptionGenerated: NotificationSettingValueSchema.exactOptional(),
})

export type UserNotificationSettings = z.infer<typeof UserNotificationSettingsSchema>

export const UserSchema = z.object({
  id: IdSchema.exactOptional(),
  username: UsernameSchema.exactOptional(),
  email: z.email().meta({ description: 'The user email' }).exactOptional(),
  emailVerified: z
    .boolean()
    .meta({ description: 'Has the user confirmed their email address?' })
    .exactOptional(),
  nsfwPolicy: NSFWPolicySchema.exactOptional(),
  nsfwFlagsDisplayed: NSFWFlagSchema.exactOptional(),
  nsfwFlagsHidden: NSFWFlagSchema.exactOptional(),
  nsfwFlagsWarned: NSFWFlagSchema.exactOptional(),
  nsfwFlagsBlurred: NSFWFlagSchema.exactOptional(),
  aiUsagesHidden: z
    .array(VideoAIUsageSetSchema)
    .meta({
      description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
    })
    .exactOptional(),
  adminFlags: UserAdminFlagsSchema.exactOptional(),
  autoPlayNextVideo: z
    .boolean()
    .meta({
      description:
        'Automatically start playing the upcoming video after the currently playing video',
    })
    .exactOptional(),
  autoPlayNextVideoPlaylist: z
    .boolean()
    .meta({
      description:
        'Automatically start playing the video on the playlist after the currently playing video',
    })
    .exactOptional(),
  autoPlayVideo: z
    .boolean()
    .meta({ description: 'Automatically start playing the video on the watch page' })
    .exactOptional(),
  p2pEnabled: z
    .boolean()
    .meta({ description: 'whether to enable P2P in the player or not' })
    .exactOptional(),
  videosHistoryEnabled: z
    .boolean()
    .meta({ description: 'whether to keep track of watched history or not' })
    .exactOptional(),
  videoLanguages: z
    .array(z.string())
    .meta({ description: 'list of languages to filter videos down to' })
    .exactOptional(),
  videoCategories: z
    .array(z.int())
    .nullable()
    .meta({
      description: 'list of categories to filter videos down to (`null` means all categories)',
    })
    .exactOptional(),
  videoLive: z
    .enum(['true', 'false', 'both'])
    .meta({ description: 'filter videos down to lives (`true`), VODs (`false`) or display both' })
    .exactOptional(),
  language: z.string().meta({ description: 'default language for this user' }).exactOptional(),
  videoQuota: z
    .int()
    .meta({ description: 'The user video quota in bytes', examples: [-1] })
    .exactOptional(),
  videoQuotaDaily: z
    .int()
    .meta({ description: 'The user daily video quota in bytes', examples: [-1] })
    .exactOptional(),
  role: z
    .object({
      id: UserRoleSchema.exactOptional(),
      label: z.enum(['User', 'Moderator', 'Administrator']).exactOptional(),
    })
    .exactOptional(),
  theme: z.string().meta({ description: 'Theme enabled by this user' }).exactOptional(),
  account: AccountSchema.exactOptional(),
  notificationSettings: UserNotificationSettingsSchema.exactOptional(),
  videoChannels: z.array(VideoChannelSchema).exactOptional(),
  blocked: z.boolean().exactOptional(),
  blockedReason: z.string().exactOptional(),
  noInstanceConfigWarningModal: z.boolean().exactOptional(),
  noAccountSetupWarningModal: z.boolean().exactOptional(),
  noWelcomeModal: z.boolean().exactOptional(),
  createdAt: z.string().exactOptional(),
  pluginAuth: z
    .string()
    .meta({ description: 'Auth plugin to use to authenticate the user' })
    .exactOptional(),
  lastLoginDate: z.iso.datetime({ offset: true }).exactOptional(),
  twoFactorEnabled: z
    .boolean()
    .meta({ description: 'Whether the user has enabled two-factor authentication or not' })
    .exactOptional(),
  newFeaturesInfoRead: z
    .number()
    .meta({ description: 'New features information the user has read' })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserWithStatsSchema = z.intersection(
  UserSchema,
  z.object({
    videosCount: z.int().meta({ description: 'Count of videos published' }).exactOptional(),
    abusesCount: z
      .int()
      .meta({ description: 'Count of reports/abuses of which the user is a target' })
      .exactOptional(),
    abusesAcceptedCount: z
      .int()
      .meta({
        description:
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
      })
      .exactOptional(),
    abusesCreatedCount: z
      .int()
      .meta({ description: 'Count of reports/abuses created by the user' })
      .exactOptional(),
    videoCommentsCount: z
      .int()
      .meta({ description: 'Count of comments published' })
      .exactOptional(),
  }),
)

export type UserWithStats = z.infer<typeof UserWithStatsSchema>

export const AddUserSchema = z.object({
  username: UsernameSchema,
  password: PasswordSchema,
  email: z.email().meta({ description: 'The user email' }),
  videoQuota: z
    .int()
    .meta({ description: 'The user video quota in bytes', examples: [-1] })
    .exactOptional(),
  videoQuotaDaily: z
    .int()
    .meta({ description: 'The user daily video quota in bytes', examples: [-1] })
    .exactOptional(),
  channelName: UsernameChannelSchema.exactOptional(),
  role: UserRoleSchema,
  adminFlags: UserAdminFlagsSchema.exactOptional(),
  currentPassword: CurrentPasswordSchema.meta({
    description:
      'Required to create an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)',
  }).exactOptional(),
})

export type AddUser = z.infer<typeof AddUserSchema>

export const UpdateUserSchema = z.object({
  email: z.unknown().meta({ description: 'The updated email of the user' }).exactOptional(),
  emailVerified: z.boolean().meta({ description: 'Set the email as verified' }).exactOptional(),
  videoQuota: z
    .int()
    .meta({ description: 'The updated video quota of the user in bytes' })
    .exactOptional(),
  videoQuotaDaily: z
    .int()
    .meta({ description: 'The updated daily video quota of the user in bytes' })
    .exactOptional(),
  pluginAuth: z
    .string()
    .nullable()
    .meta({
      description: 'The auth plugin to use to authenticate the user',
      examples: ['peertube-plugin-auth-saml2'],
    })
    .exactOptional(),
  role: UserRoleSchema.exactOptional(),
  adminFlags: UserAdminFlagsSchema.exactOptional(),
  password: PasswordSchema.exactOptional(),
  currentPassword: CurrentPasswordSchema.meta({
    description:
      'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
  }).exactOptional(),
})

export type UpdateUser = z.infer<typeof UpdateUserSchema>

export const UpdateMeSchema = z.object({
  password: PasswordSchema.exactOptional(),
  currentPassword: PasswordSchema.exactOptional(),
  email: z
    .unknown()
    .meta({ description: 'new email used for login and service communications' })
    .exactOptional(),
  displayName: z
    .string()
    .min(3)
    .max(120)
    .meta({ description: 'new name of the user in its representations' })
    .exactOptional(),
  nsfwPolicy: z
    .enum(['true', 'false', 'both'])
    .meta({ description: 'new NSFW display policy' })
    .exactOptional(),
  nsfwFlagsDisplayed: NSFWFlagSchema.exactOptional(),
  nsfwFlagsHidden: NSFWFlagSchema.exactOptional(),
  nsfwFlagsWarned: NSFWFlagSchema.exactOptional(),
  nsfwFlagsBlurred: NSFWFlagSchema.exactOptional(),
  aiUsagesHidden: z
    .array(VideoAIUsageSetSchema)
    .meta({
      description: '**PeerTube >= 9.0** Videos with these AI usages are hidden from video lists',
    })
    .exactOptional(),
  p2pEnabled: z
    .boolean()
    .meta({ description: 'whether to enable P2P in the player or not' })
    .exactOptional(),
  autoPlayVideo: z
    .boolean()
    .meta({ description: 'new preference regarding playing videos automatically' })
    .exactOptional(),
  autoPlayNextVideo: z
    .boolean()
    .meta({ description: 'new preference regarding playing following videos automatically' })
    .exactOptional(),
  autoPlayNextVideoPlaylist: z
    .boolean()
    .meta({
      description: 'new preference regarding playing following playlist videos automatically',
    })
    .exactOptional(),
  videosHistoryEnabled: z
    .boolean()
    .meta({ description: 'whether to keep track of watched history or not' })
    .exactOptional(),
  videoLanguages: z
    .array(z.string())
    .meta({ description: 'list of languages to filter videos down to' })
    .exactOptional(),
  videoCategories: z
    .array(z.int())
    .nullable()
    .meta({
      description: 'list of categories to filter videos down to (`null` means all categories)',
    })
    .exactOptional(),
  videoLive: z
    .enum(['true', 'false', 'both'])
    .meta({ description: 'filter videos down to lives (`true`), VODs (`false`) or display both' })
    .exactOptional(),
  language: z.string().meta({ description: 'default language for this user' }).exactOptional(),
  theme: z.string().exactOptional(),
  noInstanceConfigWarningModal: z.boolean().exactOptional(),
  noAccountSetupWarningModal: z.boolean().exactOptional(),
  noWelcomeModal: z.boolean().exactOptional(),
})

export type UpdateMe = z.infer<typeof UpdateMeSchema>

export const GetMeVideoRatingSchema = z.object({
  id: IdSchema,
  rating: z.enum(['like', 'dislike', 'none']).meta({ description: 'Rating of the video' }),
})

export type GetMeVideoRating = z.infer<typeof GetMeVideoRatingSchema>

export const VideoRatingSchema = z.object({
  video: VideoSchema,
  rating: z.enum(['like', 'dislike', 'none']).meta({ description: 'Rating of the video' }),
})

export type VideoRating = z.infer<typeof VideoRatingSchema>

export const RegisterUserSchema = z.object({
  username: UsernameSchema.meta({
    description: 'immutable name of the user, used to find or mention its actor',
  }),
  password: PasswordSchema,
  email: z
    .email()
    .meta({ description: 'email of the user, used for login or service communications' }),
  displayName: z
    .string()
    .min(1)
    .max(120)
    .meta({ description: 'editable name of the user, displayed in its representations' })
    .exactOptional(),
  channel: z
    .object({
      name: UsernameChannelSchema.exactOptional(),
      displayName: z.string().exactOptional(),
    })
    .meta({ description: 'channel base information used to create the first channel of the user' })
    .exactOptional(),
  signupClient: z
    .literal('peertube-app')
    .meta({
      description:
        '**PeerTube >= 9.0** Client used to sign up. If set, links of the verification and registration accepted emails\nmake the web client propose to open this client\n',
    })
    .exactOptional(),
})

export type RegisterUser = z.infer<typeof RegisterUserSchema>

export const UserRegistrationRequestSchema = z.intersection(
  RegisterUserSchema,
  z.object({
    registrationReason: z
      .string()
      .meta({ description: 'reason for the user to register on the instance' }),
  }),
)

export type UserRegistrationRequest = z.infer<typeof UserRegistrationRequestSchema>

export const UserRegistrationAcceptOrRejectSchema = z.object({
  moderationResponse: z.string().meta({ description: 'Moderation response to send to the user' }),
  preventEmailDelivery: z
    .boolean()
    .meta({ description: "Set it to true if you don't want PeerTube to send an email to the user" })
    .exactOptional(),
})

export type UserRegistrationAcceptOrReject = z.infer<typeof UserRegistrationAcceptOrRejectSchema>

export const AuditLogActionSchema = z.enum(['create', 'update', 'delete'])

export type AuditLogAction = z.infer<typeof AuditLogActionSchema>

export const AuditLogEntityTypeSchema = z.enum([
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

export type AuditLogEntityType = z.infer<typeof AuditLogEntityTypeSchema>

export const AuditLogSchema = z.object({
  id: IdSchema.exactOptional(),
  action: AuditLogActionSchema.exactOptional(),
  entityType: AuditLogEntityTypeSchema.exactOptional(),
  entityId: z
    .int()
    .nullable()
    .meta({ description: 'Id of the audited entity, `null` for the instance configuration' })
    .exactOptional(),
  user: z
    .object({
      id: z
        .int()
        .nullable()
        .meta({
          description:
            '`null` if the user has been deleted, for remote actors or for entries imported from the legacy audit log files',
        })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description: 'Username at the time of the action, or the actor handle for remote actors',
        })
        .exactOptional(),
    })
    .exactOptional(),
  ip: z
    .string()
    .nullable()
    .meta({ description: 'IP address of the request, anonymized if `log.anonymize_ip` is enabled' })
    .exactOptional(),
  entity: z
    .any()
    .meta({
      description: 'Snapshot of the entity after the action (before the action for deletions)',
    })
    .exactOptional(),
  changes: z
    .record(z.string(), z.object({ old: z.any().exactOptional(), new: z.any().exactOptional() }))
    .nullable()
    .meta({
      description:
        'Only for updates. Keys are dot-separated paths of the changed entity attributes',
    })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Same as `createdAt`. Field of the format used before audit logs were stored in the database',
      deprecated: true,
    })
    .exactOptional(),
  level: z
    .literal('audit')
    .meta({
      description: 'Field of the format used before audit logs were stored in the database',
      deprecated: true,
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'JSON string containing the `user`, `domain` (entity type), `action`, `entityId`, `ip` and `changes` of the entry, and the properties of the audited entity.\nField of the format used before audit logs were stored in the database\n',
      deprecated: true,
    })
    .exactOptional(),
})

export type AuditLog = z.infer<typeof AuditLogSchema>

export const UserRegistrationStateSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })

export type UserRegistrationState = z.infer<typeof UserRegistrationStateSchema>

export const UserRegistrationSchema = z.object({
  id: IdSchema.exactOptional(),
  state: z
    .object({ id: UserRegistrationStateSchema.exactOptional(), label: z.string().exactOptional() })
    .exactOptional(),
  registrationReason: z.string().exactOptional(),
  moderationResponse: z.string().nullable().exactOptional(),
  username: z.string().exactOptional(),
  email: z.email().exactOptional(),
  emailVerified: z.boolean().exactOptional(),
  accountDisplayName: z.string().exactOptional(),
  channelHandle: z.string().exactOptional(),
  channelDisplayName: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  user: z
    .object({ id: IdSchema.exactOptional() })
    .nullable()
    .meta({
      description:
        'If the registration has been accepted, this is a partial user object created by the registration',
    })
    .exactOptional(),
})

export type UserRegistration = z.infer<typeof UserRegistrationSchema>

export const OAuthClientSchema = z.object({
  client_id: z
    .string()
    .regex(/\/^[a-z0-9]$\//)
    .length(32)
    .meta({ examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] })
    .exactOptional(),
  client_secret: z
    .string()
    .regex(/\/^[a-zA-Z0-9]$\//)
    .length(32)
    .meta({ examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] })
    .exactOptional(),
})

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = z.intersection(
  OAuthClientSchema,
  z.object({
    grant_type: z.literal('password').exactOptional(),
    username: UsernameSchema.exactOptional(),
    password: PasswordSchema.exactOptional(),
    externalAuthToken: z
      .string()
      .meta({
        description:
          'If you want to authenticate using an external authentication token you got from an auth plugin (like `peertube-plugin-auth-openid-connect` for example) instead of a password or a refresh token, provide it here.',
      })
      .exactOptional(),
  }),
)

export type OAuthTokenPassword = z.infer<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = z.intersection(
  OAuthClientSchema,
  z.object({
    grant_type: z.literal('refresh_token').exactOptional(),
    refresh_token: z
      .string()
      .meta({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] })
      .exactOptional(),
  }),
)

export type OAuthTokenRefreshToken = z.infer<typeof OAuthTokenRefreshTokenSchema>

export const VideoChannelEditSchema = z.object({
  displayName: z
    .string()
    .min(1)
    .max(120)
    .meta({ description: 'Channel display name' })
    .exactOptional(),
  description: z
    .string()
    .min(3)
    .max(1000)
    .nullable()
    .meta({ description: 'Channel description' })
    .exactOptional(),
  support: z
    .string()
    .min(3)
    .max(1000)
    .nullable()
    .meta({ description: 'How to support/fund the channel' })
    .exactOptional(),
  publicEmail: z
    .email()
    .nullable()
    .meta({ description: 'Public email visible in podcast RSS feeds' })
    .exactOptional(),
})

export type VideoChannelEdit = z.infer<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = z.intersection(
  VideoChannelEditSchema,
  z.object({
    name: UsernameChannelSchema.meta({
      description: 'username of the channel to create',
    }).exactOptional(),
  }),
)

export type VideoChannelCreate = z.infer<typeof VideoChannelCreateSchema>

export const VideoChannelUpdateSchema = z.intersection(
  VideoChannelEditSchema,
  z.object({
    bulkVideosSupportUpdate: z
      .boolean()
      .meta({ description: 'Update the support field for all videos of this channel' })
      .exactOptional(),
  }),
)

export type VideoChannelUpdate = z.infer<typeof VideoChannelUpdateSchema>

export const VideoChannelListSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(z.intersection(VideoChannelSchema, ActorSchema)).exactOptional(),
})

export type VideoChannelList = z.infer<typeof VideoChannelListSchema>

export const ImportVideosInChannelCreateSchema = z.object({
  externalChannelUrl: z.string().meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
  videoChannelSyncId: z
    .int()
    .meta({
      description:
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
    })
    .exactOptional(),
})

export type ImportVideosInChannelCreate = z.infer<typeof ImportVideosInChannelCreateSchema>

export const VideoChannelSyncSchema = z.object({
  id: IdSchema.exactOptional(),
  state: z
    .object({
      id: z
        .int()
        .meta({ examples: [2] })
        .exactOptional(),
      label: z
        .string()
        .meta({ examples: ['PROCESSING'] })
        .exactOptional(),
    })
    .exactOptional(),
  externalChannelUrl: z
    .string()
    .meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  lastSyncAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  channel: VideoChannelSchema.exactOptional(),
  videoPrivacy: z
    .int()
    .nullable()
    .meta({ description: 'Default privacy of videos imported by this synchronization' })
    .exactOptional(),
})

export type VideoChannelSync = z.infer<typeof VideoChannelSyncSchema>

export const VideoChannelSyncListSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(VideoChannelSyncSchema).exactOptional(),
})

export type VideoChannelSyncList = z.infer<typeof VideoChannelSyncListSchema>

export const VideoChannelSyncCreateSchema = z.object({
  externalChannelUrl: z
    .string()
    .meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] })
    .exactOptional(),
  videoChannelId: IdSchema.exactOptional(),
  videoPrivacy: z
    .int()
    .meta({
      description:
        'Privacy of imported videos (1 = PUBLIC, 2 = UNLISTED, 3 = PRIVATE, 4 = INTERNAL).\nPassword protected privacy is not supported\n',
    })
    .exactOptional(),
})

export type VideoChannelSyncCreate = z.infer<typeof VideoChannelSyncCreateSchema>

export const MRSSPeerLinkSchema = z.object({
  href: z.string().exactOptional(),
  type: z.literal('application/x-bittorrent').exactOptional(),
})

export type MRSSPeerLink = z.infer<typeof MRSSPeerLinkSchema>

export const MRSSGroupContentSchema = z.object({
  url: z.url().exactOptional(),
  fileSize: z.int().exactOptional(),
  type: z.string().exactOptional(),
  framerate: z.int().exactOptional(),
  duration: z.int().exactOptional(),
  height: z.int().exactOptional(),
  lang: z.string().exactOptional(),
})

export type MRSSGroupContent = z.infer<typeof MRSSGroupContentSchema>

export const VideoCommentsForXMLSchema = z.array(
  z.object({
    link: z.url().exactOptional(),
    guid: z.string().exactOptional(),
    pubDate: z.iso.datetime({ offset: true }).exactOptional(),
    'content:encoded': z.string().exactOptional(),
    'dc:creator': z.string().exactOptional(),
  }),
)

export type VideoCommentsForXML = z.infer<typeof VideoCommentsForXMLSchema>

export const VideosForXMLSchema = z.array(
  z.object({
    link: z.url().meta({ description: 'video watch page URL' }).exactOptional(),
    guid: z.string().meta({ description: 'video canonical URL' }).exactOptional(),
    pubDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'video publication date' })
      .exactOptional(),
    description: z.string().meta({ description: 'video description' }).exactOptional(),
    'content:encoded': z.string().meta({ description: 'video description' }).exactOptional(),
    'dc:creator': z.string().meta({ description: 'publisher user name' }).exactOptional(),
    'media:category': z.int().meta({ description: 'video category (MRSS)' }).exactOptional(),
    'media:community': z
      .object({ 'media:statistics': z.object({ views: z.int().exactOptional() }).exactOptional() })
      .meta({
        description:
          'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
      })
      .exactOptional(),
    'media:embed': z
      .object({
        url: z
          .url()
          .meta({ description: 'video embed path, relative to the canonical URL domain (MRSS)' })
          .exactOptional(),
      })
      .exactOptional(),
    'media:player': z
      .object({
        url: z
          .url()
          .meta({ description: 'video watch path, relative to the canonical URL domain (MRSS)' })
          .exactOptional(),
      })
      .exactOptional(),
    'media:thumbnail': z
      .object({
        url: z.url().exactOptional(),
        height: z.int().exactOptional(),
        width: z.int().exactOptional(),
      })
      .exactOptional(),
    'media:title': z
      .string()
      .meta({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      })
      .exactOptional(),
    'media:description': z.string().exactOptional(),
    'media:rating': z
      .enum(['nonadult', 'adult'])
      .meta({
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
      })
      .exactOptional(),
    enclosure: z
      .object({
        url: z.url().exactOptional(),
        type: z.literal('application/x-bittorrent').exactOptional(),
        length: z.int().exactOptional(),
      })
      .meta({ description: 'main streamable file for the video' })
      .exactOptional(),
    'media:group': z
      .array(z.union([MRSSPeerLinkSchema, MRSSGroupContentSchema]))
      .meta({
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      })
      .exactOptional(),
  }),
)

export type VideosForXML = z.infer<typeof VideosForXMLSchema>

export const NotificationTypeSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
    z.literal(16),
    z.literal(17),
    z.literal(18),
    z.literal(19),
    z.literal(20),
    z.literal(21),
    z.literal(22),
    z.literal(23),
    z.literal(24),
    z.literal(25),
    z.literal(26),
    z.literal(27),
    z.literal(28),
    z.literal(29),
    z.literal(30),
    z.literal(31),
    z.literal(32),
    z.literal(33),
    z.literal(34),
  ])
  .meta({
    description:
      'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
  })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const NewFeatureInfoTypeSchema = z
  .literal(1)
  .meta({
    description:
      'Represent a new feature that can be displayed to inform users. One of the following values:\n\n  - `1` CHANNEL_COLLABORATION\n',
  })

export type NewFeatureInfoType = z.infer<typeof NewFeatureInfoTypeSchema>

export const NotificationSchema = z.object({
  id: IdSchema.exactOptional(),
  type: NotificationTypeSchema.exactOptional(),
  read: z.boolean().exactOptional(),
  video: z
    .intersection(VideoInfoSchema, z.object({ channel: ActorInfoSchema.exactOptional() }))
    .nullable()
    .exactOptional(),
  videoImport: z
    .object({
      id: IdSchema.exactOptional(),
      video: VideoInfoSchema.nullable().exactOptional(),
      torrentName: z.string().nullable().exactOptional(),
      magnetUri: z.unknown().exactOptional(),
      targetUri: z.url().nullable().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  comment: z
    .object({
      id: IdSchema.exactOptional(),
      threadId: z.int().exactOptional(),
      video: VideoInfoSchema.exactOptional(),
      account: ActorInfoSchema.exactOptional(),
      heldForReview: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  videoAbuse: z
    .object({ id: IdSchema.exactOptional(), video: VideoInfoSchema.exactOptional() })
    .nullable()
    .exactOptional(),
  videoBlacklist: z
    .object({ id: IdSchema.exactOptional(), video: VideoInfoSchema.exactOptional() })
    .nullable()
    .exactOptional(),
  account: ActorInfoSchema.nullable().exactOptional(),
  actorFollow: z
    .object({
      id: IdSchema.exactOptional(),
      follower: ActorInfoSchema.exactOptional(),
      state: z.enum(['pending', 'accepted']).exactOptional(),
      following: z
        .object({
          type: z.enum(['account', 'channel', 'instance']).exactOptional(),
          name: z.string().exactOptional(),
          displayName: z.string().exactOptional(),
          host: z.hostname().exactOptional(),
        })
        .exactOptional(),
    })
    .nullable()
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationListResponseSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(NotificationSchema).max(100).exactOptional(),
})

export type NotificationListResponse = z.infer<typeof NotificationListResponseSchema>

export const PluginSchema = z.object({
  name: z
    .string()
    .meta({ examples: ['peertube-plugin-auth-ldap'] })
    .exactOptional(),
  type: z
    .union([z.literal(1), z.literal(2)])
    .meta({ description: '- `1`: PLUGIN\n- `2`: THEME\n' })
    .exactOptional(),
  latestVersion: z
    .string()
    .meta({ examples: ['0.0.3'] })
    .exactOptional(),
  version: z
    .string()
    .meta({ examples: ['0.0.1'] })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  uninstalled: z.boolean().exactOptional(),
  peertubeEngine: z
    .string()
    .meta({ examples: ['2.2.0'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  homepage: z
    .url()
    .meta({
      examples: [
        'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
      ],
    })
    .exactOptional(),
  settings: z.any().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Plugin = z.infer<typeof PluginSchema>

export const PluginResponseSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(PluginSchema).max(100).exactOptional(),
})

export type PluginResponse = z.infer<typeof PluginResponseSchema>

export const LiveVideoDVRWindowSchema = z
  .int()
  .min(0)
  .meta({
    description:
      '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
  })

export type LiveVideoDVRWindow = z.infer<typeof LiveVideoDVRWindowSchema>

export const LiveVideoUpdateSchema = z.object({
  saveReplay: z.boolean().exactOptional(),
  replaySettings: LiveVideoReplaySettingsSchema.exactOptional(),
  permanentLive: z
    .boolean()
    .meta({ description: 'User can stream multiple times in a permanent live' })
    .exactOptional(),
  latencyMode: LiveVideoLatencyModeSchema.meta({
    description: 'User can select live latency mode if enabled by the instance',
  }).exactOptional(),
  dvrWindow: LiveVideoDVRWindowSchema.exactOptional(),
  schedules: z.array(LiveScheduleSchema).max(10).exactOptional(),
})

export type LiveVideoUpdate = z.infer<typeof LiveVideoUpdateSchema>

export const LiveVideoResponseSchema = z.object({
  rtmpUrl: z
    .string()
    .meta({ description: 'Included in the response if an appropriate token is provided' })
    .exactOptional(),
  rtmpsUrl: z
    .string()
    .meta({ description: 'Included in the response if an appropriate token is provided' })
    .exactOptional(),
  streamKey: z
    .string()
    .meta({
      description:
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
    })
    .exactOptional(),
  saveReplay: z.boolean().exactOptional(),
  replaySettings: LiveVideoReplaySettingsSchema.exactOptional(),
  permanentLive: z
    .boolean()
    .meta({ description: 'User can stream multiple times in a permanent live' })
    .exactOptional(),
  latencyMode: LiveVideoLatencyModeSchema.meta({
    description: 'User can select live latency mode if enabled by the instance',
  }).exactOptional(),
  dvrWindow: z
    .int()
    .min(0)
    .meta({
      description:
        '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` means DVR is disabled.\n',
    })
    .exactOptional(),
  schedules: z.array(LiveScheduleSchema).max(10).exactOptional(),
})

export type LiveVideoResponse = z.infer<typeof LiveVideoResponseSchema>

export const TokenSessionSchema = z.object({
  id: z.int().exactOptional(),
  currentSession: z
    .boolean()
    .meta({ description: 'Is this session the current one?' })
    .exactOptional(),
  loginDevice: z.string().meta({ description: 'Device used to login' }).exactOptional(),
  loginIP: z.ipv4().meta({ description: 'IP address used to login' }).exactOptional(),
  loginDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date of the login' })
    .exactOptional(),
  lastActivityDevice: z.string().exactOptional(),
  lastActivityIP: z.ipv4().exactOptional(),
  lastActivityDate: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TokenSession = z.infer<typeof TokenSessionSchema>

export const RequestTwoFactorResponseSchema = z.object({
  otpRequest: z
    .object({
      requestToken: z
        .string()
        .meta({ description: 'The token to send to confirm this request' })
        .exactOptional(),
      secret: z.string().meta({ description: 'The OTP secret' }).exactOptional(),
      uri: z.string().meta({ description: 'The OTP URI' }).exactOptional(),
    })
    .exactOptional(),
})

export type RequestTwoFactorResponse = z.infer<typeof RequestTwoFactorResponseSchema>

export const VideoStudioCreateTaskSchema = z.array(
  z.union([
    z.object({
      name: z.literal('cut').exactOptional(),
      options: z
        .object({ start: z.int().exactOptional(), end: z.int().exactOptional() })
        .exactOptional(),
    }),
    z.object({
      name: z.literal('add-intro').exactOptional(),
      options: z.object({ file: z.file().exactOptional() }).exactOptional(),
    }),
    z.object({
      name: z.literal('add-outro').exactOptional(),
      options: z.object({ file: z.file().exactOptional() }).exactOptional(),
    }),
    z.object({
      name: z.literal('add-watermark').exactOptional(),
      options: z.object({ file: z.file().exactOptional() }).exactOptional(),
    }),
    z.object({
      name: z.literal('remove-segments').exactOptional(),
      options: z
        .object({
          segments: z.array(z.object({ start: z.int().min(0), end: z.int().min(1) })).min(1),
        })
        .exactOptional(),
    }),
  ]),
)

export type VideoStudioCreateTask = z.infer<typeof VideoStudioCreateTaskSchema>

export const LiveVideoSessionResponseSchema = z.object({
  id: z.int().exactOptional(),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Start date of the live session' })
    .exactOptional(),
  endDate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'End date of the live session' })
    .exactOptional(),
  error: z
    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
    .nullable()
    .meta({
      description:
        'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
    })
    .exactOptional(),
  replayVideo: z
    .object({
      id: z.number().exactOptional(),
      uuid: UUIDv4Schema.exactOptional(),
      shortUUID: ShortUUIDSchema.exactOptional(),
    })
    .meta({ description: 'Video replay information' })
    .exactOptional(),
})

export type LiveVideoSessionResponse = z.infer<typeof LiveVideoSessionResponseSchema>

export const PlaybackMetricCreateSchema = z.object({
  playerMode: z.enum(['p2p-media-loader', 'web-video']),
  resolution: z.number().meta({ description: 'Current player video resolution' }).exactOptional(),
  fps: z.number().meta({ description: 'Current player video fps' }).exactOptional(),
  p2pEnabled: z.boolean(),
  p2pPeers: z
    .number()
    .meta({ description: "P2P peers connected (doesn't include WebSeed peers)" })
    .exactOptional(),
  resolutionChanges: z
    .number()
    .meta({ description: 'How many resolution changes occurred since the last metric creation' }),
  bufferStalled: z
    .number()
    .meta({ description: 'How many times buffer has been stalled since the last metric creation' })
    .exactOptional(),
  errors: z
    .number()
    .meta({ description: 'How many errors occurred since the last metric creation' }),
  downloadedBytesP2P: z
    .number()
    .meta({
      description: 'How many bytes were downloaded with P2P since the last metric creation',
    }),
  downloadedBytesHTTP: z
    .number()
    .meta({
      description: 'How many bytes were downloaded with HTTP since the last metric creation',
    }),
  uploadedBytesP2P: z
    .number()
    .meta({ description: 'How many bytes were uploaded with P2P since the last metric creation' }),
  videoId: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
})

export type PlaybackMetricCreate = z.infer<typeof PlaybackMetricCreateSchema>

export const RunnerRegistrationTokenSchema = z.object({
  id: z.int().exactOptional(),
  registrationToken: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  registeredRunnersCount: z.int().exactOptional(),
})

export type RunnerRegistrationToken = z.infer<typeof RunnerRegistrationTokenSchema>

export const RunnerSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  lastContact: z.iso.datetime({ offset: true }).exactOptional(),
  version: z
    .string()
    .nullable()
    .meta({
      description:
        'Version of the runner, sent when it registers or requests jobs. `null` if the runner never sent its version',
      examples: ['0.4.0'],
    })
    .exactOptional(),
})

export type Runner = z.infer<typeof RunnerSchema>

export const RunnerVersionSchema = z
  .string()
  .regex(/^\d+\.\d+\.\d+(-(rc|alpha|beta)\.\d+)?$/)
  .meta({
    description: 'Version of the runner, updated on the runner model if provided',
    examples: ['0.4.0'],
  })

export type RunnerVersion = z.infer<typeof RunnerVersionSchema>

export const RunnerJobTypeSchema = z.enum([
  'vod-web-video-transcoding',
  'vod-hls-transcoding',
  'vod-audio-merge-transcoding',
  'live-rtmp-hls-transcoding',
])

export type RunnerJobType = z.infer<typeof RunnerJobTypeSchema>

export const RunnerJobStateSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ])
  .meta({
    description:
      'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
  })

export type RunnerJobState = z.infer<typeof RunnerJobStateSchema>

export const RunnerJobStateConstantSchema = z.object({
  id: RunnerJobStateSchema.exactOptional(),
  label: z
    .string()
    .meta({ examples: ['Processing'] })
    .exactOptional(),
})

export type RunnerJobStateConstant = z.infer<typeof RunnerJobStateConstantSchema>

export const RunnerJobPayloadSchema = z.union([
  z.object({
    input: z.object({ videoFileUrl: z.string().exactOptional() }).exactOptional(),
    output: z
      .object({ resolution: z.number().exactOptional(), fps: z.number().exactOptional() })
      .exactOptional(),
  }),
  z.object({
    input: z.object({ videoFileUrl: z.string().exactOptional() }).exactOptional(),
    output: z
      .object({ resolution: z.number().exactOptional(), fps: z.number().exactOptional() })
      .exactOptional(),
  }),
  z.object({
    input: z
      .object({
        audioFileUrl: z.string().exactOptional(),
        previewFileUrl: z.string().exactOptional(),
      })
      .exactOptional(),
    output: z
      .object({ resolution: z.number().exactOptional(), fps: z.number().exactOptional() })
      .exactOptional(),
  }),
])

export type RunnerJobPayload = z.infer<typeof RunnerJobPayloadSchema>

export const RunnerJobSchema = z.object({
  uuid: UUIDv4Schema.exactOptional(),
  type: RunnerJobTypeSchema.exactOptional(),
  state: RunnerJobStateConstantSchema.exactOptional(),
  payload: RunnerJobPayloadSchema.exactOptional(),
  failures: z
    .int()
    .meta({
      description:
        'Number of times a remote runner failed to process this job. After too many failures, the job in "error" state',
    })
    .exactOptional(),
  error: z
    .string()
    .nullable()
    .meta({ description: 'Error message if the job is errored' })
    .exactOptional(),
  progress: z.int().meta({ description: 'Percentage progress' }).exactOptional(),
  priority: z.int().meta({ description: 'Job priority (less has more priority)' }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  startedAt: z.iso.datetime({ offset: true }).exactOptional(),
  finishedAt: z.iso.datetime({ offset: true }).exactOptional(),
  parent: z
    .object({
      type: RunnerJobTypeSchema.exactOptional(),
      state: RunnerJobStateConstantSchema.exactOptional(),
      uuid: UUIDv4Schema.exactOptional(),
    })
    .nullable()
    .meta({ description: 'If job has a parent job' })
    .exactOptional(),
  runner: z
    .object({
      id: z.number().exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
    })
    .nullable()
    .meta({ description: 'If job is associated to a runner' })
    .exactOptional(),
})

export type RunnerJob = z.infer<typeof RunnerJobSchema>

export const RunnerJobAdminSchema = z.intersection(
  RunnerJobSchema,
  z.object({ privatePayload: z.object({}).exactOptional() }),
)

export type RunnerJobAdmin = z.infer<typeof RunnerJobAdminSchema>

export const WatchedWordsListsSchema = z.object({
  id: IdSchema.exactOptional(),
  listName: z.string().exactOptional(),
  words: z.array(z.string()).exactOptional(),
  subscriptionUrl: z.url().nullable().exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2021-05-04T08:01:01.502Z'] })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2021-05-04T08:01:01.502Z'] })
    .exactOptional(),
})

export type WatchedWordsLists = z.infer<typeof WatchedWordsListsSchema>

export const WatchedWordsSubscriptionSchema = z.object({
  id: IdSchema.exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
  importedWordsCount: z.int().min(0).exactOptional(),
  lastSyncAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['2021-05-04T08:01:01.502Z'] })
    .exactOptional(),
  state: z
    .object({
      id: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).exactOptional(),
      label: z.string().exactOptional(),
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2021-05-04T08:01:01.502Z'] })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2021-05-04T08:01:01.502Z'] })
    .exactOptional(),
})

export type WatchedWordsSubscription = z.infer<typeof WatchedWordsSubscriptionSchema>

export const VideoPasswordSchema = z.object({
  id: IdSchema.exactOptional(),
  password: z.string().min(2).exactOptional(),
  videoId: IdSchema.exactOptional(),
})

export type VideoPassword = z.infer<typeof VideoPasswordSchema>

export const VideoPasswordListSchema = z.object({
  total: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  data: z.array(VideoPasswordSchema).exactOptional(),
})

export type VideoPasswordList = z.infer<typeof VideoPasswordListSchema>

export const VideoEmbedPrivacySchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'The video embed privacy level:\n  - `1` All allowed: anyone can embed the video\n  - `2` Allowlist: only the domains in the allowlist can embed the video\n  - `3` Remote restrictions: the remote instance has restrictions on where the video can be embedded\n  - `4` Nobody can embed this video\n',
  })

export type VideoEmbedPrivacy = z.infer<typeof VideoEmbedPrivacySchema>

export const PlayerThemeSchema = z
  .enum(['galaxy', 'lucide'])
  .meta({ description: 'The player theme to use' })

export type PlayerTheme = z.infer<typeof PlayerThemeSchema>

export const PlayerThemeChannelSettingSchema = z
  .enum(['instance-default', 'galaxy', 'lucide'])
  .meta({
    description:
      'Player theme setting for a channel:\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  })

export type PlayerThemeChannelSetting = z.infer<typeof PlayerThemeChannelSettingSchema>

export const PlayerThemeVideoSettingSchema = z
  .enum(['channel-default', 'instance-default', 'galaxy', 'lucide'])
  .meta({
    description:
      'Player theme setting for a video:\n  - `channel-default` Use the channel default theme\n  - `instance-default` Use the instance default theme\n  - `galaxy` Use the galaxy theme\n  - `lucide` Use the lucide theme\n',
  })

export type PlayerThemeVideoSetting = z.infer<typeof PlayerThemeVideoSettingSchema>

export const PlayerVideoSettingsSchema = z
  .object({ theme: PlayerThemeVideoSettingSchema.exactOptional() })
  .meta({ description: 'Player settings for a video' })

export type PlayerVideoSettings = z.infer<typeof PlayerVideoSettingsSchema>

export const PlayerChannelSettingsSchema = z
  .object({ theme: PlayerThemeChannelSettingSchema.exactOptional() })
  .meta({ description: 'Player settings for a channel' })

export type PlayerChannelSettings = z.infer<typeof PlayerChannelSettingsSchema>

export const PlayerVideoSettingsUpdateSchema = z
  .object({ theme: PlayerThemeVideoSettingSchema })
  .meta({ description: 'Player settings update for a video' })

export type PlayerVideoSettingsUpdate = z.infer<typeof PlayerVideoSettingsUpdateSchema>

export const PlayerChannelSettingsUpdateSchema = z
  .object({ theme: PlayerThemeChannelSettingSchema })
  .meta({ description: 'Player settings update for a channel' })

export type PlayerChannelSettingsUpdate = z.infer<typeof PlayerChannelSettingsUpdateSchema>

export const VideoChannelCollaboratorStateSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'The user import state:\n  - `1`: Pending\n  - `2`: Accepted\n' })

export type VideoChannelCollaboratorState = z.infer<typeof VideoChannelCollaboratorStateSchema>

export const VideoChannelCollaboratorSchema = z
  .object({
    id: IdSchema.exactOptional(),
    account: AccountSummarySchema.exactOptional(),
    state: z
      .object({
        id: VideoChannelCollaboratorStateSchema.exactOptional(),
        label: z.string().exactOptional(),
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Representation of a channel collaboration' })

export type VideoChannelCollaborator = z.infer<typeof VideoChannelCollaboratorSchema>

export const StartParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const CountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(15)
export const SortParamsSchema = z.string().meta({ examples: ['-createdAt'] })
export const SearchParamsSchema = z.string()
export const SearchTargetParamsSchema = z.enum(['local', 'search-index'])
export const MySubscriptionSortParamsSchema = z.enum(['-id', '-createdAt', '-channelUpdatedAt'])
export const VideosSortParamsSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
  })
export const VideosSearchSortParamsSchema = z.enum([
  'name',
  '-duration',
  '-createdAt',
  '-publishedAt',
  '-views',
  '-likes',
  '-match',
])
export const CommentsSortParamsSchema = z.enum(['-createdAt', '-totalReplies'])
export const BlacklistsSortParamsSchema = z.enum([
  '-id',
  'name',
  '-duration',
  '-views',
  '-likes',
  '-dislikes',
  '-uuid',
  '-createdAt',
])
export const UsersSearchParamsSchema = z.string()
export const UsersBlockedParamsSchema = z.stringbool()
export const UsersRoleParamsSchema = UserRoleSchema
export const UsersSortParamsSchema = z.enum(['-id', '-username', '-createdAt'])
export const AbusesSortParamsSchema = z.enum(['-id', '-createdAt', '-state'])
export const VideoRedundanciesSortParamsSchema = z.literal('name')
export const FollowersSortParamsSchema = z.literal('createdAt')
export const RegistrationTokenSortParamsSchema = z.literal('createdAt')
export const RunnerSortParamsSchema = z.literal('createdAt')
export const RunnerJobSortParamsSchema = z.enum([
  'updatedAt',
  'createdAt',
  'priority',
  'state',
  'progress',
])
export const NameParamsSchema = z
  .string()
  .meta({ examples: ['chocobozzz | chocobozzz@example.org'] })
export const IdParamsSchema = IdSchema
export const TokenSessionIdParamsSchema = IdSchema
export const UserIdParamsSchema = IdSchema
export const RegistrationIdParamsSchema = IdSchema
export const IdOrUUIDParamsSchema = z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistIdParamsSchema = IdSchema
export const VideoIdOrUUIDParamsSchema = z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const PlaylistElementIdParamsSchema = IdSchema
export const AbuseIdParamsSchema = IdSchema
export const AbuseMessageIdParamsSchema = IdSchema
export const CaptionLanguageParamsSchema = VideoLanguageSetSchema
export const ChannelHandleParamsSchema = z
  .string()
  .meta({ examples: ['my_username | my_username@example.com'] })
export const ChannelSyncIdParamsSchema = IdSchema
export const SubscriptionHandleParamsSchema = z
  .string()
  .meta({ examples: ['my_username | my_username@example.com'] })
export const ThreadIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CommentIdParamsSchema = IdSchema
export const CommentMaxDepthParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(10),
  )
  .default(5)
export const CommentRepliesPerLevelParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(30),
  )
  .default(10)
export const CommentRepliesSortParamsSchema = z
  .enum(['createdAt', '-createdAt'])
  .default('createdAt')
export const IsLiveParamsSchema = z.stringbool()
export const IncludeScheduledLiveParamsSchema = z.stringbool()
export const CategoryOneOfParamsSchema = z.union([
  VideoCategorySetSchema,
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(VideoCategorySetSchema),
  ),
])
export const TagsOneOfParamsSchema = z.union([
  z.string(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).max(5),
  ),
])
export const TagsAllOfParamsSchema = z.union([
  z.string(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
])
export const LanguageOneOfParamsSchema = z.union([
  VideoLanguageSetSchema,
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(VideoLanguageSetSchema),
  ),
])
export const AutoTagOneOfVideoParamsSchema = z.union([
  z.string(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
])
export const StateOneOfVideoParamsSchema = z.union([
  z.unknown(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.unknown()),
  ),
])
export const ChannelNameOneOfParamsSchema = z.union([
  z.string(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
])
export const AutoTagOneOfCommentParamsSchema = z.union([
  z.string(),
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
])
export const IsHeldForReviewParamsSchema = z.stringbool()
export const LicenceOneOfParamsSchema = z.union([
  VideoLicenceSetSchema,
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(VideoLicenceSetSchema),
  ),
])
export const SkipCountParamsSchema = z.enum(['true', 'false']).default('false')
export const NsfwParamsSchema = z.enum(['true', 'false'])
export const NsfwFlagsIncludedParamsSchema = NSFWFlagSchema
export const NsfwFlagsExcludedParamsSchema = NSFWFlagSchema
export const AiUsageOneOfParamsSchema = z.union([
  VideoAIUsageSetSchema,
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(VideoAIUsageSetSchema),
  ),
])
export const IsLocalParamsSchema = z.stringbool()
export const HasHLSFilesParamsSchema = z.stringbool()
export const HasWebVideoFilesParamsSchema = z.stringbool()
export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema
export const ExcludeAlreadyWatchedParamsSchema = z.stringbool()
export const UuidsParamsSchema = z.any()
export const HostParamsSchema = z.string()
export const HandlesParamsSchema = z.any()
export const IncludeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(4),
    z.literal(8),
    z.literal(16),
    z.literal(32),
  ]),
)
export const SubscriptionsUrisParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.url()),
)
export const NpmNameParamsSchema = z.string().meta({ examples: ['peertube-plugin-auth-ldap'] })
export const JobTypeParamsSchema = JobTypeSchema
export const FollowStateParamsSchema = z.enum(['pending', 'accepted'])
export const ActorTypeParamsSchema = z.enum([
  'Person',
  'Application',
  'Group',
  'Service',
  'Organization',
])
export const StaticFilenameParamsSchema = z.string()
export const VideoFileTokenParamsSchema = z.string()
export const ReinjectVideoFileTokenParamsSchema = z.stringbool()
export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema
export const RegistrationTokenIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const RunnerIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const JobUUIDParamsSchema = UUIDv4Schema
export const PasswordIdParamsSchema = IdSchema
export const OnLocalVideoParamsSchema = z.stringbool()
export const IncludeMutedParamsSchema = z.stringbool()
export const VideoChannelIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const VideoIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SearchVideoForCommentsParamsSchema = z.string()
export const SearchAccountForCommentsParamsSchema = z.string()
export const VideoPasswordHeaderParamsSchema = z.string()
export const ResumableUploadInitContentLengthHeaderParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [2469036] })
export const ResumableUploadInitContentTypeHeaderParamsSchema = z
  .string()
  .meta({ examples: ['video/mp4'] })
export const ResumableUploadChunkContentRangeHeaderParamsSchema = z
  .string()
  .meta({ examples: ['bytes 0-262143/2469036'] })
export const ResumableUploadChunkContentLengthHeaderParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [262144] })
export const ResumableUploadIdParamsSchema = z.string()
export const LogoTypeParamParamsSchema = z.enum([
  'favicon',
  'header-wide',
  'header-square',
  'opengraph',
])
export const IncludeCollaborationsParamsSchema = z.stringbool()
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
  param: z.object({ filename: z.string() }),
})

export const getStaticWebVideosPrivateFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
  query: z.object({ videoFileToken: z.string().exactOptional() }),
})

export const getStaticStreamingPlaylistsHlsFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const getStaticStreamingPlaylistsHlsPrivateFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
  query: z.object({
    videoFileToken: z.string().exactOptional(),
    reinjectVideoFileToken: z.stringbool().exactOptional(),
  }),
})

export const getDownloadVideosGenerateVideoIdOrUUIDHandler = defineHandler({
  param: z.object({
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    videoFileIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    ),
    videoFileToken: z.string().exactOptional(),
  }),
})

export const getFeedsVideoCommentsFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: z.object({
    videoId: z.string().exactOptional(),
    accountId: z.string().exactOptional(),
    accountName: z.string().exactOptional(),
    videoChannelId: z.string().exactOptional(),
    videoChannelName: z.string().exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    onLocalVideo: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const getFeedsVideosFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: z.object({
    accountId: z.string().exactOptional(),
    accountName: z.string().exactOptional(),
    videoChannelId: z.string().exactOptional(),
    videoChannelName: z.string().exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const getFeedsSubscriptionsFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: z.object({
    accountId: z.string(),
    token: z.string(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const getFeedsPodcastVideosXmlHandler = defineHandler({
  query: z.object({
    videoChannelId: z.string().exactOptional(),
    playlistId: z.string().exactOptional(),
    enclosurePreference: z.enum(['video-only', 'audio-only']).exactOptional(),
  }),
})

export const getFeedsPodcastVideoChaptersJsonHandler = defineHandler({
  query: z.object({ videoId: z.string() }),
  response: PodcastChaptersSchema,
})

export const getApiV1AccountsNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  response: AccountSchema,
})

export const getApiV1AccountsNameVideosHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1AccountsNameFollowersHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.literal('createdAt').exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(FollowSchema).exactOptional(),
  }),
})

export const getApiV1AccountsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AccountSchema).exactOptional(),
  }),
})

export const getApiV1ConfigHandler = defineHandler({ response: ServerConfigSchema })

export const getApiV1ConfigAboutHandler = defineHandler({
  header: z.object({ 'x-peertube-language': z.string().exactOptional() }),
  response: ServerConfigAboutSchema,
})

export const getApiV1ConfigCustomHandler = defineHandler({ response: ServerConfigCustomSchema })

export const putApiV1ConfigCustomHandler = defineHandler({})

export const deleteApiV1ConfigCustomHandler = defineHandler({})

export const postApiV1ConfigInstanceBannerPickHandler = defineHandler({
  form: z.object({
    bannerfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
})

export const deleteApiV1ConfigInstanceBannerHandler = defineHandler({})

export const postApiV1ConfigInstanceAvatarPickHandler = defineHandler({
  form: z.object({
    avatarfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
})

export const deleteApiV1ConfigInstanceAvatarHandler = defineHandler({})

export const postApiV1ConfigInstanceLogoLogoTypePickHandler = defineHandler({
  param: z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
  form: z.object({
    logofile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
})

export const deleteApiV1ConfigInstanceLogoLogoTypeHandler = defineHandler({
  param: z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
})

export const getApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  response: CustomHomepageSchema,
})

export const putApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  json: z.object({
    content: z
      .string()
      .meta({ description: 'content of the homepage, that will be injected in the client' })
      .exactOptional(),
  }),
})

export const postApiV1JobsPauseHandler = defineHandler({
  json: z.object({
    processRoles: z
      .array(z.enum(['primary', 'secondary']))
      .min(1)
      .meta({
        description:
          'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
      })
      .exactOptional(),
  }),
})

export const postApiV1JobsResumeHandler = defineHandler({
  json: z.object({
    processRoles: z
      .array(z.enum(['primary', 'secondary']))
      .min(1)
      .meta({
        description:
          'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
      })
      .exactOptional(),
  }),
})

export const getApiV1JobsStateHandler = defineHandler({
  param: z.object({ state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']) }),
  query: z.object({
    jobType: JobTypeSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(JobSchema).max(100).exactOptional(),
  }),
})

export const postApiV1JobsJobTypeJobIdCancelHandler = defineHandler({
  param: z.object({ jobType: JobTypeSchema, jobId: z.string() }),
})

export const getApiV1ServerFollowersHandler = defineHandler({
  query: z.object({
    state: z.enum(['pending', 'accepted']).exactOptional(),
    actorType: z
      .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(FollowSchema).exactOptional(),
  }),
})

export const deleteApiV1ServerFollowersHandleHandler = defineHandler({
  param: z.object({ handle: z.email() }),
})

export const postApiV1ServerFollowersHandleRejectHandler = defineHandler({
  param: z.object({ handle: z.email() }),
})

export const postApiV1ServerFollowersHandleAcceptHandler = defineHandler({
  param: z.object({ handle: z.email() }),
})

export const getApiV1ServerFollowingHandler = defineHandler({
  query: z.object({
    state: z.enum(['pending', 'accepted']).exactOptional(),
    actorType: z
      .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(FollowSchema).exactOptional(),
  }),
})

export const postApiV1ServerFollowingHandler = defineHandler({
  json: z.object({
    hosts: z
      .array(z.hostname())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    handles: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  }),
})

export const deleteApiV1ServerFollowingHostOrHandleHandler = defineHandler({
  param: z.object({ hostOrHandle: z.string() }),
})

export const getApiV1UsersHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    blocked: z.stringbool().exactOptional(),
    role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .meta({
        description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
        examples: [2],
      })
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const postApiV1UsersHandler = defineHandler({
  json: AddUserSchema,
  response: AddUserResponseSchema,
})

export const getApiV1UsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  query: z.object({ withStats: z.stringbool().exactOptional() }),
  response: z.xor([UserSchema, UserWithStatsSchema]),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: UpdateUserSchema,
})

export const deleteApiV1UsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1UsersIdBlockHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    reason: z
      .string()
      .min(0)
      .max(500)
      .meta({ description: 'Optional reason for blocking the user' })
      .exactOptional(),
  }),
})

export const postApiV1UsersIdUnblockHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1OauthClientsLocalHandler = defineHandler({ response: OAuthClientSchema })

export const postApiV1UsersTokenHandler = defineHandler({
  header: z.object({ 'x-peertube-otp': z.string().exactOptional() }),
  form: z.union([
    z.intersection(OAuthTokenPasswordSchema, z.object({ grant_type: z.literal('password') })),
    z.intersection(
      OAuthTokenRefreshTokenSchema,
      z.object({ grant_type: z.literal('refresh_token') }),
    ),
  ]),
  response: z.object({
    token_type: z
      .string()
      .meta({ examples: ['Bearer'] })
      .exactOptional(),
    access_token: z
      .string()
      .meta({
        description: 'valid for 1 day',
        examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description: 'valid for 2 weeks',
        examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
      })
      .exactOptional(),
    expires_in: z
      .int()
      .min(0)
      .meta({ examples: [14399] })
      .exactOptional(),
    refresh_token_expires_in: z
      .int()
      .min(0)
      .meta({ examples: [1209600] })
      .exactOptional(),
  }),
})

export const postApiV1UsersRevokeTokenHandler = defineHandler({})

export const getApiV1UsersIdTokenSessionsHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(TokenSessionSchema).exactOptional(),
  }),
})

export const postApiV1UsersIdTokenSessionsTokenSessionIdRevokeHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
    tokenSessionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1UsersAskSendVerifyEmailHandler = defineHandler({
  json: z.object({ email: z.string().meta({ description: 'User email' }) }),
})

export const postApiV1UsersRegistrationsAskSendVerifyEmailHandler = defineHandler({
  json: z.object({ email: z.string().meta({ description: 'Registration email' }) }),
})

export const postApiV1UsersIdVerifyEmailHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({ verificationString: z.url(), isPendingEmail: z.boolean().exactOptional() }),
})

export const postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler = defineHandler({
  param: z.object({
    registrationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({ verificationString: z.url() }),
})

export const postApiV1UsersAskResetPasswordHandler = defineHandler({
  json: z.object({ email: z.string().meta({ description: 'User email' }) }),
})

export const postApiV1UsersIdResetPasswordHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({ verificationString: z.url(), password: z.string() }),
})

export const postApiV1UsersIdTwoFactorRequestHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    currentPassword: z
      .string()
      .meta({ description: 'Password of the currently authenticated user' })
      .exactOptional(),
  }),
  response: z.array(RequestTwoFactorResponseSchema),
})

export const postApiV1UsersIdTwoFactorConfirmRequestHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
    otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
  }),
})

export const postApiV1UsersIdTwoFactorDisableHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    currentPassword: z
      .string()
      .meta({
        description:
          'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
      })
      .exactOptional(),
  }),
})

export const putApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-range': z.string().meta({ examples: ['bytes 0-262143/2469036'] }),
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [262144] }),
  }),
})

export const postApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  header: z.object({
    'x-upload-content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2469036] }),
    'x-upload-content-type': z.string().meta({ examples: ['video/mp4'] }),
  }),
  json: UserImportResumableSchema,
})

export const deleteApiV1UsersUserIdImportsImportResumableHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
})

export const getApiV1UsersUserIdImportsLatestHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  response: z.object({
    id: z.int().exactOptional(),
    state: z
      .object({ id: UserImportStateSchema.exactOptional(), label: z.string().exactOptional() })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const postApiV1UsersUserIdExportsRequestHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    withVideoFiles: z
      .boolean()
      .meta({ description: 'Whether to include video files in the archive' })
      .exactOptional(),
  }),
  response: z.object({ export: z.object({ id: z.int().exactOptional() }).exactOptional() }),
})

export const getApiV1UsersUserIdExportsHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  response: z.object({
    id: z.int().exactOptional(),
    state: z
      .object({ id: UserExportStateSchema.exactOptional(), label: z.string().exactOptional() })
      .exactOptional(),
    size: z.int().meta({ description: 'Size of the archive file in bytes' }).exactOptional(),
    privateDownloadUrl: z
      .string()
      .meta({
        description:
          'This URL already contains the JWT token, so no additional authentication credentials are required',
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    expiresOn: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const deleteApiV1UsersUserIdExportsIdHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1UsersMeHandler = defineHandler({ response: z.array(UserSchema) })

export const putApiV1UsersMeHandler = defineHandler({ json: UpdateMeSchema })

export const deleteApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersMeVideosCommentsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    searchAccount: z.string().exactOptional(),
    searchVideo: z.string().exactOptional(),
    videoId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    videoChannelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isHeldForReview: z.stringbool().exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoCommentForOwnerOrAdminSchema).exactOptional(),
  }),
})

export const getApiV1UsersMeVideosImportsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
    videoId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    targetUrl: z.string().exactOptional(),
    videoChannelSyncId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    stateOneOf: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
        ),
      )
      .exactOptional(),
  }),
  response: VideoImportsListSchema,
})

export const getApiV1UsersMeVideoQuotaUsedHandler = defineHandler({
  response: z.object({
    videoQuotaUsed: z
      .number()
      .meta({ description: 'The user video quota used so far in bytes', examples: [16810141515] })
      .exactOptional(),
    videoQuotaUsedDaily: z
      .number()
      .meta({ description: 'The user video quota used today in bytes', examples: [1681014151] })
      .exactOptional(),
  }),
})

export const getApiV1UsersMeVideosVideoIdOrUUIDRatingHandler = defineHandler({
  param: z.object({
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: GetMeVideoRatingSchema,
})

export const getApiV1UsersMeVideosHandler = defineHandler({
  query: z.object({
    channelNameOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeSubscriptionsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-id', '-createdAt', '-channelUpdatedAt']).exactOptional(),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1UsersMeSubscriptionsHandler = defineHandler({
  json: z.object({
    uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }),
  }),
})

export const getApiV1UsersMeSubscriptionsExistHandler = defineHandler({
  query: z.object({
    uris: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.url()),
    ),
  }),
  response: z.object({}),
})

export const getApiV1UsersMeSubscriptionsVideosHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: z.object({
    subscriptionHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  response: VideoChannelSchema,
})

export const deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: z.object({
    subscriptionHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
})

export const getApiV1UsersMeNotificationsHandler = defineHandler({
  query: z.object({
    typeOneOf: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
                z.literal(8),
                z.literal(9),
                z.literal(10),
                z.literal(11),
                z.literal(12),
                z.literal(13),
                z.literal(14),
                z.literal(15),
                z.literal(16),
                z.literal(17),
                z.literal(18),
                z.literal(19),
                z.literal(20),
                z.literal(21),
                z.literal(22),
                z.literal(23),
                z.literal(24),
                z.literal(25),
                z.literal(26),
                z.literal(27),
                z.literal(28),
                z.literal(29),
                z.literal(30),
                z.literal(31),
                z.literal(32),
                z.literal(33),
                z.literal(34),
              ]),
            )
            .meta({
              description:
                'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
            }),
        ),
      )
      .exactOptional(),
    unread: z.stringbool().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: NotificationListResponseSchema,
})

export const postApiV1UsersMeNotificationsReadHandler = defineHandler({
  json: z.object({
    ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
  }),
})

export const postApiV1UsersMeNotificationsReadAllHandler = defineHandler({})

export const putApiV1UsersMeNotificationSettingsHandler = defineHandler({
  json: UserNotificationSettingsSchema,
})

export const postApiV1UsersMeNewFeatureInfoReadHandler = defineHandler({
  json: z.object({ feature: NewFeatureInfoTypeSchema }),
})

export const getApiV1UsersMeHistoryVideosHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUIDHandler = defineHandler({
  param: z.object({
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1UsersMeHistoryVideosRemoveHandler = defineHandler({
  form: z.object({
    beforeDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'history before this date will be deleted' })
      .exactOptional(),
  }),
})

export const postApiV1UsersMeAvatarPickHandler = defineHandler({
  form: z.object({
    avatarfile: z.file().meta({ description: 'The file to upload' }).exactOptional(),
  }),
  response: z.object({ avatars: z.array(ActorImageSchema).exactOptional() }),
})

export const deleteApiV1UsersMeAvatarHandler = defineHandler({})

export const postApiV1UsersRegisterHandler = defineHandler({
  json: z.intersection(
    RegisterUserSchema,
    z.object({
      registrationReason: z
        .string()
        .meta({
          description:
            'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
        })
        .exactOptional(),
    }),
  ),
  response: z.object({
    state: z
      .object({
        id: UserRegistrationStateSchema.exactOptional(),
        label: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1UsersRegistrationsRequestHandler = defineHandler({
  json: UserRegistrationRequestSchema,
  response: z.object({
    state: z
      .object({
        id: UserRegistrationStateSchema.exactOptional(),
        label: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1UsersRegistrationsRegistrationIdAcceptHandler = defineHandler({
  param: z.object({
    registrationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const postApiV1UsersRegistrationsRegistrationIdRejectHandler = defineHandler({
  param: z.object({
    registrationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const deleteApiV1UsersRegistrationsRegistrationIdHandler = defineHandler({
  param: z.object({
    registrationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1UsersRegistrationsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
    stateOneOf: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3)]),
            )
            .meta({
              description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
            }),
        ),
      )
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(UserRegistrationSchema).exactOptional(),
  }),
})

export const getApiV1VideosOwnershipHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ChangeOwnershipSchema).exactOptional(),
  }),
})

export const postApiV1VideosOwnershipIdAcceptHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({
    channelId: z.int().meta({ description: 'Target channel id owned by the authenticated user' }),
  }),
})

export const postApiV1VideosOwnershipIdRefuseHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosOwnershipIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosVideoIdOrUUIDOwnershipHandler = defineHandler({
  param: z.object({
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description: 'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
      })
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ChangeOwnershipSchema).exactOptional(),
  }),
})

export const postApiV1VideosVideoIdOrUUIDGiveOwnershipHandler = defineHandler({
  param: z.object({
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ username: z.string() }),
})

export const getApiV1VideoChannelsOwnershipHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ChangeOwnershipSchema).exactOptional(),
  }),
})

export const postApiV1VideoChannelsOwnershipIdAcceptHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideoChannelsOwnershipIdRefuseHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideoChannelsOwnershipIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideoChannelsChannelHandleOwnershipHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description: 'The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
      })
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ChangeOwnershipSchema).exactOptional(),
  }),
})

export const postApiV1VideoChannelsChannelHandleGiveOwnershipHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: z.object({ username: z.string() }),
})

export const postApiV1VideosIdTokenHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: VideoTokenResponseSchema,
})

export const postApiV1VideosIdStudioEditHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: z.object({
    tasks: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.union([
          z.object({
            name: z.literal('cut').exactOptional(),
            options: z
              .object({
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                end: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          }),
          z.object({
            name: z.literal('add-intro').exactOptional(),
            options: z.object({ file: z.file().exactOptional() }).exactOptional(),
          }),
          z.object({
            name: z.literal('add-outro').exactOptional(),
            options: z.object({ file: z.file().exactOptional() }).exactOptional(),
          }),
          z.object({
            name: z.literal('add-watermark').exactOptional(),
            options: z.object({ file: z.file().exactOptional() }).exactOptional(),
          }),
          z.object({
            name: z.literal('remove-segments').exactOptional(),
            options: z
              .object({
                segments: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        start: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        end: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(1),
                        ),
                      }),
                    )
                    .min(1),
                ),
              })
              .exactOptional(),
          }),
        ]),
      ),
    ),
    saveAsNewVideo: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Keep the source video untouched: duplicate it, and edit the duplicate. The duplicate is created private, in the same channel as the source video, with the source video metadata. The size of the source video counts towards the user quota.\n',
      })
      .exactOptional(),
  }),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosIdDuplicateHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({
    name: z
      .string()
      .min(3)
      .max(120)
      .meta({
        description:
          'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
      })
      .exactOptional(),
  }),
  response: VideoUploadResponseSchema,
})

export const getApiV1VideosHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1RecommendationsVideosHandler = defineHandler({
  query: z.object({
    scope: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .meta({
        description:
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
      })
      .exactOptional(),
    videoId: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ])
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
    excludeVideoIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          )
          .max(50),
      )
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: VideoListResponseSchema,
})

export const getApiV1VideosCategoriesHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1VideosLicencesHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1VideosLanguagesHandler = defineHandler({
  query: z.object({ scope: z.literal('subtitle').exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1VideosPrivaciesHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1VideosIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: VideoDetailsSchema,
})

export const putApiV1VideosIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'New channel of the video. The channel must be owned by the same account as the previous one. Use the "change ownership" endpoints to give a video to a channel owned by another account on the local PeerTube instance.',
      })
      .exactOptional(),
    thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
    previewfile: z
      .file()
      .meta({
        description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        deprecated: true,
      })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
        examples: [15],
      })
      .exactOptional(),
    licence: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
        examples: [2],
      })
      .exactOptional(),
    language: VideoLanguageSetSchema.exactOptional(),
    privacy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Video description' }).exactOptional(),
    waitTranscoding: z
      .string()
      .meta({ description: 'Whether or not we wait transcoding before publish the video' })
      .exactOptional(),
    support: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({
        description: 'A text tell the audience how to support the video creator',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      })
      .exactOptional(),
    nsfw: z
      .stringbool()
      .meta({ description: 'Whether or not this video contains sensitive content' })
      .exactOptional(),
    nsfwSummary: z
      .any()
      .meta({ description: 'More information about the sensitive content of the video' })
      .exactOptional(),
    nsfwFlags: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    name: z.string().min(3).max(120).meta({ description: 'Video name' }).exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(2).max(30)).min(1).max(5),
      )
      .meta({ description: 'Video tags (maximum 5 tags each between 2 and 30 characters)' })
      .exactOptional(),
    commentsPolicy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
      })
      .exactOptional(),
    recommendationScope: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .meta({
        description:
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
      })
      .exactOptional(),
    aiUsage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .meta({
        description:
          '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
      })
      .exactOptional(),
    commercialContent: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
      })
      .exactOptional(),
    downloadEnabled: z
      .stringbool()
      .meta({ description: 'Enable or disable downloading for this video' })
      .exactOptional(),
    originallyPublishedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date when the content was originally published' })
      .exactOptional(),
    scheduleUpdate: z
      .object({
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          })
          .exactOptional(),
        updateAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When to update the video' }),
      })
      .exactOptional(),
    videoPasswords: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.unknown())
          .max(100)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
})

export const deleteApiV1VideosIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosIdViewsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: UserViewingVideoSchema,
})

export const getApiV1VideosIdStatsOverallHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: VideoStatsOverallSchema,
})

export const getApiV1VideosIdStatsUserAgentHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: VideoStatsUserAgentSchema,
})

export const getApiV1VideosIdStatsRetentionHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoStatsRetentionSchema,
})

export const getApiV1VideosIdStatsTimeseriesMetricHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    metric: z.enum(['viewers', 'aggregateWatchTime']),
  }),
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: VideoStatsTimeserieSchema,
})

export const postApiV1VideosUploadHandler = defineHandler({
  form: z.intersection(
    z.object({
      name: z
        .string()
        .min(3)
        .max(120)
        .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ description: 'Channel id that will contain this video', examples: [3] }),
      privacy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
        )
        .meta({
          description:
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          examples: [15],
        })
        .exactOptional(),
      licence: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          examples: [2],
        })
        .exactOptional(),
      language: VideoLanguageSetSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Video description',
          examples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
          ],
        })
        .exactOptional(),
      waitTranscoding: z
        .stringbool()
        .meta({ description: 'Whether or not we wait transcoding before publish the video' })
        .exactOptional(),
      generateTranscription: z
        .stringbool()
        .meta({
          description:
            '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
        })
        .exactOptional(),
      support: z
        .string()
        .min(3)
        .max(1000)
        .nullable()
        .meta({
          description: 'A text tell the audience how to support the video creator',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        })
        .exactOptional(),
      nsfw: z
        .stringbool()
        .meta({ description: 'Whether or not this video contains sensitive content' })
        .exactOptional(),
      nsfwSummary: z
        .any()
        .meta({ description: 'More information about the sensitive content of the video' })
        .exactOptional(),
      nsfwFlags: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
        )
        .meta({
          description:
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        })
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().min(2).max(30))
            .min(1)
            .max(5)
            .refine((val) => new Set(val).size === val.length),
        )
        .meta({
          description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
          examples: [['framasoft', 'peertube']],
        })
        .exactOptional(),
      commentsPolicy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
        })
        .exactOptional(),
      recommendationScope: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
        })
        .exactOptional(),
      aiUsage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
        })
        .exactOptional(),
      commercialContent: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
        })
        .exactOptional(),
      downloadEnabled: z
        .stringbool()
        .meta({ description: 'Enable or disable downloading for this video' })
        .exactOptional(),
      originallyPublishedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date when the content was originally published' })
        .exactOptional(),
      scheduleUpdate: z
        .object({
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            })
            .exactOptional(),
          updateAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When to update the video' }),
        })
        .exactOptional(),
      thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
      previewfile: z
        .file()
        .meta({
          description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          deprecated: true,
        })
        .exactOptional(),
      videoPasswords: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.unknown())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
    z.object({ videofile: z.file().meta({ description: 'Video file' }) }),
  ),
  response: VideoUploadResponseSchema,
})

export const putApiV1VideosUploadResumableHandler = defineHandler({
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-range': z.string().meta({ examples: ['bytes 0-262143/2469036'] }),
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [262144] }),
  }),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosUploadResumableHandler = defineHandler({
  header: z.object({
    'x-upload-content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2469036] }),
    'x-upload-content-type': z.string().meta({ examples: ['video/mp4'] }),
  }),
  json: VideoUploadRequestResumableSchema,
})

export const deleteApiV1VideosUploadResumableHandler = defineHandler({
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
})

export const postApiV1VideosImportsHandler = defineHandler({
  form: z.intersection(
    z.union([
      z.object({ targetUrl: z.unknown() }),
      z.object({ magnetUri: z.unknown() }),
      z.object({ torrentfile: z.unknown() }),
    ]),
    z.object({
      name: z
        .string()
        .min(3)
        .max(120)
        .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ description: 'Channel id that will contain this video', examples: [3] }),
      privacy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
        )
        .meta({
          description:
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
        })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          examples: [15],
        })
        .exactOptional(),
      licence: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          examples: [2],
        })
        .exactOptional(),
      language: VideoLanguageSetSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Video description',
          examples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
          ],
        })
        .exactOptional(),
      waitTranscoding: z
        .stringbool()
        .meta({ description: 'Whether or not we wait transcoding before publish the video' })
        .exactOptional(),
      generateTranscription: z
        .stringbool()
        .meta({
          description:
            '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
        })
        .exactOptional(),
      support: z
        .string()
        .min(3)
        .max(1000)
        .nullable()
        .meta({
          description: 'A text tell the audience how to support the video creator',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        })
        .exactOptional(),
      nsfw: z
        .stringbool()
        .meta({ description: 'Whether or not this video contains sensitive content' })
        .exactOptional(),
      nsfwSummary: z
        .any()
        .meta({ description: 'More information about the sensitive content of the video' })
        .exactOptional(),
      nsfwFlags: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
        )
        .meta({
          description:
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
        })
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().min(2).max(30))
            .min(1)
            .max(5)
            .refine((val) => new Set(val).size === val.length),
        )
        .meta({
          description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
          examples: [['framasoft', 'peertube']],
        })
        .exactOptional(),
      commentsPolicy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
        })
        .exactOptional(),
      recommendationScope: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
        })
        .exactOptional(),
      aiUsage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        )
        .meta({
          description:
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
        })
        .exactOptional(),
      commercialContent: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({
          description:
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
        })
        .exactOptional(),
      downloadEnabled: z
        .stringbool()
        .meta({ description: 'Enable or disable downloading for this video' })
        .exactOptional(),
      originallyPublishedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date when the content was originally published' })
        .exactOptional(),
      scheduleUpdate: z
        .object({
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            })
            .exactOptional(),
          updateAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When to update the video' }),
        })
        .exactOptional(),
      thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
      previewfile: z
        .file()
        .meta({
          description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          deprecated: true,
        })
        .exactOptional(),
      videoPasswords: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.unknown())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
  ),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosImportsIdCancelHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1VideosImportsIdRetryHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1VideosIdImportRetryHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosImportsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1VideosLiveHandler = defineHandler({
  form: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Channel id that will contain this live video' }),
    saveReplay: z.stringbool().exactOptional(),
    replaySettings: z
      .object({
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          })
          .exactOptional(),
      })
      .exactOptional(),
    permanentLive: z
      .stringbool()
      .meta({ description: 'User can stream multiple times in a permanent live' })
      .exactOptional(),
    latencyMode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
      })
      .meta({ description: 'User can select live latency mode if enabled by the instance' })
      .exactOptional(),
    dvrWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          '**PeerTube >= 8.2** How far back viewers can rewind the live, in seconds. `0` disables DVR. Cannot be higher than the max DVR window of the instance\n',
      })
      .meta({
        description:
          'Defaults to the max DVR window of the instance (`live.dvr.maxWindow` in `GET /api/v1/config`), so DVR is enabled by default if the instance allows it',
      })
      .exactOptional(),
    thumbnailfile: z
      .file()
      .meta({ description: 'Live video/replay thumbnail file' })
      .exactOptional(),
    previewfile: z
      .file()
      .meta({
        description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        deprecated: true,
      })
      .exactOptional(),
    privacy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
        examples: [15],
      })
      .exactOptional(),
    licence: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
        examples: [2],
      })
      .exactOptional(),
    language: VideoLanguageSetSchema.exactOptional(),
    description: z.string().meta({ description: 'Live video/replay description' }).exactOptional(),
    support: z
      .string()
      .min(3)
      .max(1000)
      .nullable()
      .meta({
        description: 'A text tell the audience how to support the creator',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      })
      .exactOptional(),
    nsfw: z
      .stringbool()
      .meta({ description: 'Whether or not this live video/replay contains sensitive content' })
      .exactOptional(),
    nsfwSummary: z
      .any()
      .meta({ description: 'More information about the sensitive content of the video' })
      .exactOptional(),
    nsfwFlags: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    name: z.string().min(3).max(120).meta({ description: 'Live video/replay name' }),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(2).max(30)).min(1).max(5),
      )
      .meta({
        description: 'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
      })
      .exactOptional(),
    commentsPolicy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
      })
      .exactOptional(),
    recommendationScope: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .meta({
        description:
          'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
      })
      .exactOptional(),
    aiUsage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
      )
      .meta({
        description:
          '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
      })
      .exactOptional(),
    commercialContent: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
      })
      .exactOptional(),
    downloadEnabled: z
      .stringbool()
      .meta({ description: 'Enable or disable downloading for the replay of this live video' })
      .exactOptional(),
    schedules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LiveScheduleSchema).max(10),
      )
      .exactOptional(),
  }),
  response: VideoUploadResponseSchema,
})

export const getApiV1VideosLiveIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: LiveVideoResponseSchema,
})

export const putApiV1VideosLiveIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: LiveVideoUpdateSchema,
})

export const getApiV1VideosLiveIdSessionsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(LiveVideoSessionResponseSchema).exactOptional(),
  }),
})

export const getApiV1VideosIdLiveSessionHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: LiveVideoSessionResponseSchema,
})

export const getApiV1VideosIdSourceHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoSourceSchema,
})

export const deleteApiV1VideosIdSourceFileHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const putApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-range': z.string().meta({ examples: ['bytes 0-262143/2469036'] }),
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [262144] }),
  }),
})

export const postApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({
    'x-upload-content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2469036] }),
    'x-upload-content-type': z.string().meta({ examples: ['video/mp4'] }),
  }),
  json: VideoReplaceSourceRequestResumableSchema,
})

export const deleteApiV1VideosIdSourceReplaceResumableHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-length': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
})

export const getApiV1UsersMeAbusesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
      .exactOptional(),
    sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AbuseSchema).exactOptional(),
  }),
})

export const getApiV1AbusesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    predefinedReason: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          .max(8),
      )
      .meta({ description: 'Reason categories that help triage reports' })
      .exactOptional(),
    search: z.string().exactOptional(),
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
      .exactOptional(),
    searchReporter: z.string().exactOptional(),
    searchReportee: z.string().exactOptional(),
    searchVideo: z.string().exactOptional(),
    searchVideoChannel: z.string().exactOptional(),
    videoIs: z.enum(['deleted', 'blacklisted']).exactOptional(),
    filter: z.enum(['video', 'comment', 'account']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AbuseSchema).exactOptional(),
  }),
})

export const postApiV1AbusesHandler = defineHandler({
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  json: z.object({
    reason: z
      .string()
      .min(2)
      .max(3000)
      .meta({ description: 'Reason why the user reports this video' }),
    predefinedReasons: PredefinedAbuseReasonsSchema.exactOptional(),
    video: z
      .object({
        id: z.unknown().meta({ description: 'Video id to report' }).exactOptional(),
        startAt: z
          .int()
          .min(0)
          .meta({ description: 'Timestamp in the video that marks the beginning of the report' })
          .exactOptional(),
        endAt: z
          .int()
          .min(0)
          .meta({ description: 'Timestamp in the video that marks the ending of the report' })
          .exactOptional(),
      })
      .exactOptional(),
    comment: z
      .object({
        id: IdSchema.meta({ description: 'Comment id to report' }).exactOptional(),
        videoUUID: z
          .uuid()
          .meta({
            description:
              'UUID of the video of the comment, required to report a comment of an unlisted video',
          })
          .exactOptional(),
      })
      .exactOptional(),
    account: z
      .object({ id: z.int().meta({ description: 'Account id to report' }).exactOptional() })
      .exactOptional(),
  }),
  response: z.object({ abuse: z.object({ id: IdSchema.exactOptional() }).exactOptional() }),
})

export const putApiV1AbusesAbuseIdHandler = defineHandler({
  param: z.object({
    abuseId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    state: AbuseStateSetSchema.exactOptional(),
    moderationComment: z
      .string()
      .min(2)
      .max(3000)
      .meta({ description: 'Update the report comment visible only to the moderation team' })
      .exactOptional(),
  }),
})

export const deleteApiV1AbusesAbuseIdHandler = defineHandler({
  param: z.object({
    abuseId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: z.object({
    abuseId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AbuseMessageSchema).exactOptional(),
  }),
})

export const postApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: z.object({
    abuseId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({ message: z.string().min(2).max(3000).meta({ description: 'Message to send' }) }),
})

export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler = defineHandler({
  param: z.object({
    abuseId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
    abuseMessageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const putApiV1VideosIdBlacklistHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: VideoBlacklistUpdateSchema,
})

export const postApiV1VideosIdBlacklistHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: VideoBlacklistCreateSchema,
})

export const deleteApiV1VideosIdBlacklistHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosBlacklistHandler = defineHandler({
  query: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .enum(['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt'])
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoBlacklistSchema).exactOptional(),
  }),
})

export const getApiV1VideosIdStoryboardsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: z.object({ storyboards: z.array(StoryboardSchema).exactOptional() }),
})

export const getApiV1VideosIdCaptionsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoCaptionSchema).exactOptional(),
  }),
})

export const postApiV1VideosIdCaptionsGenerateHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ forceTranscription: z.boolean().default(false).exactOptional() }),
})

export const putApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
  form: z.object({
    captionfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
})

export const deleteApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
})

export const getApiV1VideosIdChaptersHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: VideoChaptersSchema,
})

export const putApiV1VideosIdChaptersHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({
    chapters: z
      .array(z.object({ title: z.string().exactOptional(), timecode: z.int().exactOptional() }))
      .max(500)
      .exactOptional(),
  }),
})

export const getApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: z.object({
    policy: z
      .object({
        id: VideoEmbedPrivacySchema.exactOptional(),
        label: z
          .string()
          .meta({ examples: ['Allowlist'] })
          .exactOptional(),
      })
      .exactOptional(),
    domains: z.array(z.string().meta({ examples: ['example.com'] })).exactOptional(),
  }),
})

export const putApiV1VideosIdEmbedPrivacyHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({
    policy: VideoEmbedPrivacySchema.exactOptional(),
    domains: z
      .array(z.string().meta({ examples: ['example.com'] }))
      .max(500)
      .exactOptional(),
  }),
})

export const getApiV1VideosIdEmbedPrivacyAllowedHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({ domain: z.string() }),
  response: z.object({
    domainAllowed: z.boolean().exactOptional(),
    userBypassAllowed: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
      })
      .exactOptional(),
  }),
})

export const getApiV1VideosIdPasswordsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: VideoPasswordListSchema,
})

export const putApiV1VideosIdPasswordsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ passwords: AddVideoPasswordsSchema.exactOptional() }),
})

export const postApiV1VideosIdPasswordsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ password: z.string().exactOptional() }),
})

export const deleteApiV1VideosIdPasswordsPasswordIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    passwordId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1VideoChannelsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1VideoChannelsHandler = defineHandler({
  json: VideoChannelCreateSchema,
  response: z.object({ videoChannel: z.object({ id: IdSchema.exactOptional() }).exactOptional() }),
})

export const getApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  response: VideoChannelSchema,
})

export const putApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: VideoChannelUpdateSchema,
})

export const deleteApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
})

export const getApiV1VideoChannelsChannelHandleVideosHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1VideoChannelsChannelHandleActivitiesHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: ChannelActivityListResponseSchema,
})

export const getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    playlistType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoPlaylistSchema).exactOptional(),
  }),
})

export const postApiV1VideoChannelsChannelHandleVideoPlaylistsReorderHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: z.object({
    startPosition: z.int().min(1).meta({ description: 'Start position of the element to reorder' }),
    insertAfterPosition: z
      .int()
      .min(0)
      .meta({
        description:
          'New position for the block to reorder, to add the block before the first element',
      }),
    reorderLength: z
      .int()
      .min(1)
      .meta({ description: 'How many element from `startPosition` to reorder' })
      .exactOptional(),
  }),
})

export const getApiV1VideoChannelsChannelHandleFollowersHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.literal('createdAt').exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(FollowSchema).exactOptional(),
  }),
})

export const postApiV1VideoChannelsChannelHandleAvatarPickHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  form: z.object({
    avatarfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
  response: z.object({ avatars: z.array(ActorImageSchema).exactOptional() }),
})

export const deleteApiV1VideoChannelsChannelHandleAvatarHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
})

export const postApiV1VideoChannelsChannelHandleBannerPickHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  form: z.object({
    bannerfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
  }),
  response: z.object({ banners: z.array(ActorImageSchema).exactOptional() }),
})

export const deleteApiV1VideoChannelsChannelHandleBannerHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
})

export const postApiV1VideoChannelsChannelHandleImportVideosHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: ImportVideosInChannelCreateSchema,
})

export const postApiV1VideoChannelSyncsHandler = defineHandler({
  json: VideoChannelSyncCreateSchema,
  response: z.object({ videoChannelSync: VideoChannelSyncSchema.exactOptional() }),
})

export const deleteApiV1VideoChannelSyncsChannelSyncIdHandler = defineHandler({
  param: z.object({
    channelSyncId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1VideoChannelSyncsChannelSyncIdSyncHandler = defineHandler({
  param: z.object({
    channelSyncId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  response: PlayerVideoSettingsSchema,
})

export const putApiV1PlayerSettingsVideosIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: PlayerVideoSettingsUpdateSchema,
  response: PlayerVideoSettingsSchema,
})

export const getApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  response: PlayerChannelSettingsSchema,
})

export const putApiV1PlayerSettingsVideoChannelsChannelHandleHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: PlayerChannelSettingsUpdateSchema,
  response: PlayerChannelSettingsSchema,
})

export const getApiV1VideoPlaylistsPrivaciesHandler = defineHandler({
  response: z.array(z.string()),
})

export const getApiV1VideoPlaylistsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    playlistType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoPlaylistSchema).exactOptional(),
  }),
})

export const postApiV1VideoPlaylistsHandler = defineHandler({
  form: z.object({
    displayName: z.string().min(1).max(120).meta({ description: 'Video playlist display name' }),
    thumbnailfile: z.file().meta({ description: 'Video playlist thumbnail file' }).exactOptional(),
    privacy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
      })
      .exactOptional(),
    description: z
      .string()
      .min(3)
      .max(1000)
      .meta({ description: 'Video playlist description' })
      .exactOptional(),
    videoChannelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] })
      .meta({ description: 'Video channel in which the playlist will be published' })
      .exactOptional(),
  }),
  response: z.object({
    videoPlaylist: z
      .object({
        id: IdSchema.exactOptional(),
        uuid: UUIDv4Schema.exactOptional(),
        shortUUID: z.unknown().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  response: VideoPlaylistSchema,
})

export const putApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  form: z.object({
    displayName: z
      .string()
      .min(1)
      .max(120)
      .meta({ description: 'Video playlist display name' })
      .exactOptional(),
    thumbnailfile: z.file().meta({ description: 'Video playlist thumbnail file' }).exactOptional(),
    privacy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Video playlist description' }).exactOptional(),
    videoChannelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] })
      .meta({ description: 'Video channel in which the playlist will be published' })
      .exactOptional(),
  }),
})

export const deleteApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z
      .array(
        z.object({
          id: IdSchema.meta({ description: 'Playlist element id' }).exactOptional(),
          position: z
            .int()
            .meta({ examples: [2] })
            .exactOptional(),
          startTimestamp: z
            .int()
            .nullable()
            .meta({ examples: [10] })
            .exactOptional(),
          stopTimestamp: z
            .int()
            .nullable()
            .meta({ examples: [41] })
            .exactOptional(),
          video: VideoSchema.exactOptional(),
        }),
      )
      .max(100)
      .exactOptional(),
  }),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    videoId: z
      .xor([z.unknown(), z.unknown()])
      .meta({ description: 'Video to add in the playlist' }),
    startTimestamp: z
      .int()
      .meta({ description: 'Start the video at this specific timestamp' })
      .exactOptional(),
    stopTimestamp: z
      .int()
      .meta({ description: 'Stop the video at this specific timestamp' })
      .exactOptional(),
  }),
  response: z.object({
    videoPlaylistElement: z
      .object({
        id: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    startPosition: z.int().min(1).meta({ description: 'Start position of the element to reorder' }),
    insertAfterPosition: z
      .int()
      .min(0)
      .meta({
        description:
          'New position for the block to reorder, to add the block before the first element',
      }),
    reorderLength: z
      .int()
      .min(1)
      .meta({ description: 'How many element from `startPosition` to reorder' })
      .exactOptional(),
  }),
})

export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
    playlistElementId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  json: z.object({
    startTimestamp: z
      .int()
      .meta({ description: 'Start the video at this specific timestamp' })
      .exactOptional(),
    stopTimestamp: z
      .int()
      .meta({ description: 'Stop the video at this specific timestamp' })
      .exactOptional(),
  }),
})

export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: z.object({
    playlistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
    playlistElementId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const getApiV1UsersMeVideoPlaylistsVideosExistHandler = defineHandler({
  query: z.object({
    videoIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      ),
    ),
  }),
  response: z.object({
    videoId: z
      .array(
        z.object({
          playlistElementId: z.int().exactOptional(),
          playlistId: z.int().exactOptional(),
          startTimestamp: z.int().nullable().exactOptional(),
          stopTimestamp: z.int().nullable().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApiV1AccountsNameVideoPlaylistsHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
    playlistType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
      .exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
    channelNameOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoPlaylistSchema).exactOptional(),
  }),
})

export const getApiV1AccountsNameVideoChannelsHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    withStats: z.stringbool().exactOptional(),
    statsDays: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(30), z.literal(90), z.literal(365), z.literal(0)]),
      )
      .default(30)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1AccountsNameVideoChannelSyncsHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    includeCollaborations: z.stringbool().exactOptional(),
  }),
  response: VideoChannelSyncListSchema,
})

export const getApiV1AccountsNameRatingsHandler = defineHandler({
  param: z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    rating: z.enum(['like', 'dislike']).exactOptional(),
  }),
  response: z.array(VideoRatingSchema),
})

export const getApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: CommentThreadResponseSchema,
})

export const postApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ text: z.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const getApiV1VideosIdCommentThreadsThreadIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    threadId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    maxDepth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10),
      )
      .default(5)
      .exactOptional(),
    repliesPerLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: VideoCommentThreadTreeSchema,
})

export const getApiV1VideosIdCommentsCommentIdRepliesHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['createdAt', '-createdAt']).default('createdAt').exactOptional(),
    maxDepth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10),
      )
      .default(5)
      .exactOptional(),
    repliesPerLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  response: z.object({
    total: z
      .int()
      .meta({ description: 'Total number of direct replies of the comment', examples: [13] })
      .exactOptional(),
    data: z.array(VideoCommentThreadTreeSchema).exactOptional(),
  }),
})

export const getApiV1VideosCommentsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    searchAccount: z.string().exactOptional(),
    searchVideo: z.string().exactOptional(),
    videoId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    videoChannelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    onLocalVideo: z.stringbool().exactOptional(),
    includeMuted: z.stringbool().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoCommentForOwnerOrAdminSchema).exactOptional(),
  }),
})

export const postApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  json: z.object({ text: z.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const deleteApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const postApiV1VideosIdCommentsCommentIdApproveHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ examples: [42] }),
  }),
})

export const putApiV1VideosIdRateHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  header: z.object({ 'x-peertube-video-password': z.string().exactOptional() }),
  json: z.object({ rating: z.enum(['like', 'dislike']) }),
})

export const deleteApiV1VideosIdHlsHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosIdWebVideosHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosIdTranscodingHandler = defineHandler({
  param: z.object({
    id: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({
    transcodingType: z.enum(['hls', 'web-video']),
    forceTranscoding: z
      .boolean()
      .default(false)
      .meta({ description: 'If the video is stuck in transcoding state, do it anyway' })
      .exactOptional(),
  }),
})

export const getApiV1SearchVideosHandler = defineHandler({
  query: z.object({
    search: z.string(),
    uuids: z.any().exactOptional(),
    searchTarget: z.enum(['local', 'search-index']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
    sort: z
      .enum([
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
      ])
      .meta({
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      })
      .exactOptional(),
    nsfw: z.enum(['true', 'false']).exactOptional(),
    nsfwFlagsIncluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    nsfwFlagsExcluded: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4)]),
      )
      .meta({
        description:
          '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
      })
      .exactOptional(),
    aiUsageOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              }),
          ),
        ),
      ])
      .exactOptional(),
    isLive: z.stringbool().exactOptional(),
    includeScheduledLive: z.stringbool().exactOptional(),
    categoryOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            examples: [15],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                examples: [15],
              }),
          ),
        ),
      ])
      .exactOptional(),
    licenceOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            examples: [2],
          }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
                examples: [2],
              }),
          ),
        ),
      ])
      .exactOptional(),
    languageOneOf: z
      .union([
        VideoLanguageSetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoLanguageSetSchema),
        ),
      ])
      .exactOptional(),
    tagsOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(5),
        ),
      ])
      .exactOptional(),
    tagsAllOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    isLocal: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(4),
          z.literal(8),
          z.literal(16),
          z.literal(32),
        ]),
      )
      .exactOptional(),
    hasHLSFiles: z.stringbool().exactOptional(),
    hasWebVideoFiles: z.stringbool().exactOptional(),
    host: z.string().exactOptional(),
    autoTagOneOf: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    stateOneOf: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      ])
      .exactOptional(),
    privacyOneOf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      )
      .meta({
        description:
          'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
      })
      .exactOptional(),
    excludeAlreadyWatched: z.stringbool().exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
    originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
    durationMin: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    durationMax: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1SearchVideoChannelsHandler = defineHandler({
  query: z.object({
    search: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    searchTarget: z.enum(['local', 'search-index']).exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    host: z.string().exactOptional(),
    handles: z.any().exactOptional(),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1SearchVideoPlaylistsHandler = defineHandler({
  query: z.object({
    search: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    searchTarget: z.enum(['local', 'search-index']).exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    host: z.string().exactOptional(),
    uuids: z.any().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoPlaylistSchema).exactOptional(),
  }),
})

export const getApiV1BlocklistStatusHandler = defineHandler({
  query: z.object({
    accounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    hosts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BlockStatusSchema,
})

export const getApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AccountBlockSchema).exactOptional(),
  }),
})

export const postApiV1UsersMeBlocklistAccountsHandler = defineHandler({
  json: z.object({
    accountName: z
      .string()
      .meta({
        description: 'Account name to block (format: name@host)',
        examples: ['user@example.com'],
      }),
  }),
})

export const deleteApiV1UsersMeBlocklistAccountsAccountNameHandler = defineHandler({
  param: z.object({ accountName: z.string().meta({ examples: ['user@example.com'] }) }),
})

export const getApiV1UsersMeBlocklistServersHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ServerBlockSchema).exactOptional(),
  }),
})

export const postApiV1UsersMeBlocklistServersHandler = defineHandler({
  json: z.object({
    host: z.string().meta({ description: 'Server host to block', examples: ['example.com'] }),
  }),
})

export const deleteApiV1UsersMeBlocklistServersHostHandler = defineHandler({
  param: z.object({ host: z.string().meta({ examples: ['example.com'] }) }),
})

export const getApiV1ServerBlocklistAccountsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    subscriptionName: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(AccountBlockSchema).exactOptional(),
  }),
})

export const postApiV1ServerBlocklistAccountsHandler = defineHandler({
  json: z.object({
    accountName: z
      .string()
      .meta({
        description: 'account to block, in the form `username@domain`',
        examples: ['chocobozzz@example.org'],
      }),
  }),
})

export const deleteApiV1ServerBlocklistAccountsAccountNameHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
})

export const getApiV1ServerBlocklistServersHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    subscriptionName: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(ServerBlockSchema).exactOptional(),
  }),
})

export const postApiV1ServerBlocklistServersHandler = defineHandler({
  json: z.object({ host: z.hostname().meta({ description: 'server domain to block' }) }),
})

export const deleteApiV1ServerBlocklistServersHostHandler = defineHandler({
  param: z.object({ host: z.hostname() }),
})

export const getApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(BlocklistSubscriptionSchema).exactOptional(),
  }),
})

export const postApiV1ServerBlocklistSubscriptionsHandler = defineHandler({
  json: z.object({ url: z.url() }),
  response: BlocklistSubscriptionSchema,
})

export const deleteApiV1ServerBlocklistSubscriptionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1ServerBlocklistPublicLogHandler = defineHandler({
  query: z.object({ startDate: z.iso.datetime({ offset: true }) }),
  response: AutoMuteListSchema,
})

export const putApiV1ServerRedundancyHostHandler = defineHandler({
  param: z.object({ host: z.hostname() }),
  json: z.object({
    redundancyAllowed: z
      .boolean()
      .meta({ description: "allow mirroring of the host's local videos" }),
  }),
})

export const getApiV1ServerRedundancyVideosHandler = defineHandler({
  query: z.object({
    target: z.enum(['my-videos', 'remote-videos']),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.literal('name').exactOptional(),
  }),
  response: z.array(VideoRedundancySchema),
})

export const postApiV1ServerRedundancyVideosHandler = defineHandler({
  json: z.object({ videoId: z.unknown() }),
})

export const deleteApiV1ServerRedundancyVideosRedundancyIdHandler = defineHandler({
  param: z.object({ redundancyId: z.string() }),
})

export const getApiV1ServerStatsHandler = defineHandler({ response: ServerStatsSchema })

export const postApiV1ServerContactHandler = defineHandler({
  json: z.object({
    fromName: z.string().meta({ description: 'Display name of the sender' }),
    fromEmail: z.email().meta({ description: 'Email address of the sender' }),
    subject: z.string().meta({ description: 'Subject of the message' }).exactOptional(),
    body: z.string().meta({ description: 'Message body' }),
  }),
})

export const getApiV1ServerDebugHandler = defineHandler({
  response: z.object({
    ip: z.string().exactOptional(),
    activityPubMessagesWaiting: z.int().exactOptional(),
    secondariesUp: z
      .int()
      .meta({ description: 'Number of secondary processes that recently sent a heartbeat' })
      .exactOptional(),
    processes: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          role: z.enum(['primary', 'secondary']).exactOptional(),
          hostname: z.string().exactOptional(),
          pid: z.int().exactOptional(),
          version: z.string().exactOptional(),
          startedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the process started to serve requests' })
            .exactOptional(),
          lastSeenAt: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({
        description: 'Processes of the platform that recently sent a heartbeat, the primary first',
      })
      .exactOptional(),
  }),
})

export const postApiV1ServerDebugRunCommandHandler = defineHandler({
  json: z.xor([
    z.object({
      command: z.enum([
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
    z.object({ command: z.literal('test-emails'), email: z.email() }),
  ]),
})

export const postApiV1ServerLogsClientHandler = defineHandler({ json: SendClientLogSchema })

export const getApiV1ServerLogsHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1ServerAuditLogsHandler = defineHandler({
  query: z.object({
    format: z.enum(['array', 'list']).default('array').exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
    search: z.string().exactOptional(),
    entityType: AuditLogEntityTypeSchema.exactOptional(),
    entityId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    action: AuditLogActionSchema.exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.xor([
    z.array(AuditLogSchema).meta({ description: 'Default `array` format' }),
    z
      .object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AuditLogSchema).exactOptional(),
      })
      .meta({ description: '`list` format' }),
  ]),
})

export const getApiV1PluginsHandler = defineHandler({
  query: z.object({
    pluginType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    uninstalled: z.stringbool().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: PluginResponseSchema,
})

export const getApiV1PluginsAvailableHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    pluginType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    currentPeerTubeEngine: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
  }),
  response: PluginResponseSchema,
})

export const postApiV1PluginsInstallHandler = defineHandler({
  json: z.xor([
    z.strictObject({
      npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
      currentPassword: CurrentPasswordSchema.exactOptional(),
    }),
    z.strictObject({ path: z.string(), currentPassword: CurrentPasswordSchema.exactOptional() }),
  ]),
})

export const postApiV1PluginsUpdateHandler = defineHandler({
  json: z.xor([
    z.strictObject({
      npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
      currentPassword: CurrentPasswordSchema.exactOptional(),
    }),
    z.strictObject({ path: z.string(), currentPassword: CurrentPasswordSchema.exactOptional() }),
  ]),
})

export const postApiV1PluginsUninstallHandler = defineHandler({
  json: z.object({
    npmName: z
      .string()
      .meta({
        description: 'name of the plugin/theme in its package.json',
        examples: ['peertube-plugin-auth-ldap'],
      }),
  }),
})

export const getApiV1PluginsNpmNameHandler = defineHandler({
  param: z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
  response: PluginSchema,
})

export const putApiV1PluginsNpmNameSettingsHandler = defineHandler({
  param: z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
  json: z.object({ settings: z.any().exactOptional() }),
})

export const getApiV1PluginsNpmNamePublicSettingsHandler = defineHandler({
  param: z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
  response: z.any(),
})

export const getApiV1PluginsNpmNameRegisteredSettingsHandler = defineHandler({
  param: z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
  response: z.any(),
})

export const postApiV1MetricsPlaybackHandler = defineHandler({ json: PlaybackMetricCreateSchema })

export const postApiV1RunnersRegistrationTokensGenerateHandler = defineHandler({})

export const deleteApiV1RunnersRegistrationTokensRegistrationTokenIdHandler = defineHandler({
  param: z.object({
    registrationTokenId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1RunnersRegistrationTokensHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.literal('createdAt').exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(RunnerRegistrationTokenSchema).exactOptional(),
  }),
})

export const postApiV1RunnersRegisterHandler = defineHandler({
  json: z.object({
    registrationToken: z.string(),
    name: z.string(),
    description: z.string().exactOptional(),
    version: RunnerVersionSchema.exactOptional(),
  }),
  response: z.object({
    id: z.int().meta({ description: 'Runner id' }).exactOptional(),
    runnerToken: z.string().exactOptional(),
  }),
})

export const postApiV1RunnersUnregisterHandler = defineHandler({
  json: z.object({ runnerToken: z.string() }),
})

export const deleteApiV1RunnersRunnerIdHandler = defineHandler({
  param: z.object({
    runnerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ runnerToken: z.string() }),
})

export const getApiV1RunnersHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.literal('createdAt').exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(RunnerSchema).exactOptional(),
  }),
})

export const postApiV1RunnersJobsRequestHandler = defineHandler({
  json: z.object({
    runnerToken: z.string(),
    jobTypes: z
      .array(z.string())
      .meta({ description: 'Filter jobs depending on their types' })
      .exactOptional(),
    version: RunnerVersionSchema.exactOptional(),
  }),
  response: z.object({
    availableJobs: z
      .array(
        z.object({
          uuid: UUIDv4Schema.exactOptional(),
          type: RunnerJobTypeSchema.exactOptional(),
          payload: RunnerJobPayloadSchema.exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiV1RunnersJobsJobUUIDAcceptHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
  json: z.object({ runnerToken: z.string() }),
  response: z.object({
    job: z
      .intersection(RunnerJobSchema, z.object({ jobToken: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const postApiV1RunnersJobsJobUUIDAbortHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
  json: z.object({
    runnerToken: z.string(),
    jobToken: z.string(),
    reason: z.string().meta({ description: 'Why the runner aborts this job' }),
  }),
})

export const postApiV1RunnersJobsJobUUIDUpdateHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
  json: z.object({
    runnerToken: z.string(),
    jobToken: z.string(),
    progress: z
      .int()
      .meta({ description: 'Update job progression percentage (optional)' })
      .exactOptional(),
    payload: z
      .union([
        z
          .object({
            type: z.enum(['add-chunk', 'remove-chunk']).exactOptional(),
            masterPlaylistFile: z.file().exactOptional(),
            resolutionPlaylistFile: z.file().exactOptional(),
            resolutionPlaylistFilename: z.string().exactOptional(),
            videoChunkFile: z.file().exactOptional(),
            videoChunkFilename: z.string().exactOptional(),
          })
          .meta({ description: 'Provide live transcoding chunks update' }),
      ])
      .exactOptional(),
  }),
})

export const postApiV1RunnersJobsJobUUIDErrorHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
  json: z.object({
    runnerToken: z.string(),
    jobToken: z.string(),
    message: z.string().meta({ description: 'Why the runner failed to process this job' }),
  }),
})

export const postApiV1RunnersJobsJobUUIDSuccessHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
  json: z.object({
    runnerToken: z.string(),
    jobToken: z.string(),
    payload: z.union([
      z.object({ videoFile: z.file().exactOptional() }),
      z.object({
        videoFile: z.file().exactOptional(),
        resolutionPlaylistFile: z.file().exactOptional(),
      }),
      z.object({ videoFile: z.file().exactOptional() }),
      z.object({}),
    ]),
  }),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioHandler =
  defineHandler({
    param: z.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: z.object({ runnerToken: z.string(), jobToken: z.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityHandler = defineHandler({
  param: z.object({
    jobUUID: UUIDv4Schema,
    videoIdOrUUID: z.union([
      z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: z.object({ runnerToken: z.string(), jobToken: z.string() }),
})

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityHandler =
  defineHandler({
    param: z.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: z.object({ runnerToken: z.string(), jobToken: z.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityHandler =
  defineHandler({
    param: z.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
    json: z.object({ runnerToken: z.string(), jobToken: z.string() }),
  })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameHandler =
  defineHandler({
    param: z.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
      filename: z.string(),
    }),
    json: z.object({ runnerToken: z.string(), jobToken: z.string() }),
  })

export const postApiV1RunnersJobsJobUUIDCancelHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
})

export const deleteApiV1RunnersJobsJobUUIDHandler = defineHandler({
  param: z.object({ jobUUID: UUIDv4Schema }),
})

export const getApiV1RunnersJobsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z.enum(['updatedAt', 'createdAt', 'priority', 'state', 'progress']).exactOptional(),
    search: z.string().exactOptional(),
    stateOneOf: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
                z.literal(8),
              ]),
            )
            .meta({
              description:
                'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
            }),
        ),
      )
      .exactOptional(),
    typeOneOf: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RunnerJobTypeSchema),
      )
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(RunnerJobAdminSchema).exactOptional(),
  }),
})

export const getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  response: CommentAutoTagPoliciesSchema,
})

export const putApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  json: z.object({
    review: z
      .array(z.string())
      .meta({ description: 'Auto tags that automatically set the comment in review state' })
      .exactOptional(),
  }),
})

export const getApiV1AutomaticTagsAccountsAccountNameAvailableHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  response: AutomaticTagAvailableSchema,
})

export const getApiV1AutomaticTagsServerAvailableHandler = defineHandler({
  response: AutomaticTagAvailableSchema,
})

export const getApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  response: VideoAutoTagPoliciesSchema,
})

export const putApiV1AutomaticTagsPoliciesServerVideosHandler = defineHandler({
  json: z.object({
    autoBlock: z
      .array(z.string())
      .meta({ description: 'Auto tags that will automatically block videos matching these tags' })
      .exactOptional(),
  }),
})

export const getApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(WatchedWordsListsSchema).exactOptional(),
  }),
})

export const postApiV1WatchedWordsAccountsAccountNameListsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  json: z.object({
    listName: z.string().exactOptional(),
    words: z.array(z.string()).exactOptional(),
  }),
  response: z.object({
    watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional(),
  }),
})

export const putApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: z.object({ accountName: z.string(), listId: z.string() }),
  json: z.object({
    listName: z.string().exactOptional(),
    words: z.array(z.string()).exactOptional(),
  }),
})

export const deleteApiV1WatchedWordsAccountsAccountNameListsListIdHandler = defineHandler({
  param: z.object({ accountName: z.string(), listId: z.string() }),
})

export const getApiV1WatchedWordsServerListsHandler = defineHandler({
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(WatchedWordsListsSchema).exactOptional(),
  }),
})

export const postApiV1WatchedWordsServerListsHandler = defineHandler({
  json: z.object({
    listName: z.string().exactOptional(),
    words: z.array(z.string()).exactOptional(),
  }),
  response: z.object({
    watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional(),
  }),
})

export const putApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: z.object({ listId: z.string() }),
  json: z.object({
    listName: z.string().exactOptional(),
    words: z.array(z.string()).exactOptional(),
  }),
})

export const deleteApiV1WatchedWordsServerListsListIdHandler = defineHandler({
  param: z.object({ listId: z.string() }),
})

export const getApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(WatchedWordsSubscriptionSchema).exactOptional(),
  }),
})

export const postApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler = defineHandler({
  param: z.object({ accountName: z.string() }),
  json: z.object({ url: z.url() }),
  response: WatchedWordsSubscriptionSchema,
})

export const deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdHandler = defineHandler({
  param: z.object({
    accountName: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(15)
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-createdAt'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(WatchedWordsSubscriptionSchema).exactOptional(),
  }),
})

export const postApiV1WatchedWordsServerSubscriptionsHandler = defineHandler({
  json: z.object({ url: z.url() }),
  response: WatchedWordsSubscriptionSchema,
})

export const deleteApiV1WatchedWordsServerSubscriptionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postApiV1ClientConfigUpdateLanguageHandler = defineHandler({
  json: z.object({
    language: z
      .string()
      .nullable()
      .meta({ description: 'Language code to set', examples: ['en-US'] }),
  }),
})

export const postApiV1ClientConfigUpdateInterfaceLanguageHandler = defineHandler({
  json: z.object({
    language: z
      .string()
      .nullable()
      .meta({
        description: 'Language code to set, or `null` to clear the preference',
        examples: ['en-US'],
      }),
  }),
})

export const getApiV1VideoChannelsChannelHandleCollaboratorsHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z.array(VideoChannelCollaboratorSchema).exactOptional(),
  }),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsInviteHandler = defineHandler({
  param: z.object({
    channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
  }),
  json: z.object({
    accountHandle: z
      .string()
      .meta({ description: 'Local user username to invite' })
      .exactOptional(),
  }),
  response: z.object({ collaborator: VideoChannelCollaboratorSchema.exactOptional() }),
})

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptHandler =
  defineHandler({
    param: z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      collaboratorId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
    }),
  })

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectHandler =
  defineHandler({
    param: z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      collaboratorId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
    }),
  })

export const deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdHandler =
  defineHandler({
    param: z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      collaboratorId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [42] }),
    }),
  })
