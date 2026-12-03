import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ReactionTypeSchema = v.pipe(
  v.picklist(['comment', 'like']),
  v.description('Reaction type'),
)

export type ReactionType = v.InferOutput<typeof ReactionTypeSchema>

export const ActivityCreateDtoSchema = v.pipe(
  v.object({
    albumId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Album ID'),
    ),
    assetId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('Asset ID (if activity is for an asset)'),
      ),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('Comment text (required if type is comment)')),
    ),
    type: ReactionTypeSchema,
  }),
  v.description('Activity create'),
)

export type ActivityCreateDto = v.InferOutput<typeof ActivityCreateDtoSchema>

export const UserAvatarColorSchema = v.pipe(
  v.picklist([
    'primary',
    'pink',
    'red',
    'yellow',
    'blue',
    'green',
    'purple',
    'orange',
    'gray',
    'amber',
  ]),
  v.description('User avatar color'),
)

export type UserAvatarColor = v.InferOutput<typeof UserAvatarColorSchema>

export const UserResponseDtoSchema = v.object({
  avatarColor: UserAvatarColorSchema,
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  name: v.pipe(v.nullable(v.string()), v.description('User name')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Profile change date'),
  ),
  profileImagePath: v.pipe(v.nullable(v.string()), v.description('Profile image path')),
})

export type UserResponseDto = v.InferOutput<typeof UserResponseDtoSchema>

export const ActivityResponseDtoSchema = v.object({
  assetId: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset ID (if activity is for an asset)'),
  ),
  comment: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Comment text (for comment activities)')),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Activity ID'),
  ),
  type: ReactionTypeSchema,
  user: UserResponseDtoSchema,
})

export type ActivityResponseDto = v.InferOutput<typeof ActivityResponseDtoSchema>

export const ActivityStatisticsResponseDtoSchema = v.object({
  comments: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of comments'),
  ),
  likes: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of likes'),
  ),
})

export type ActivityStatisticsResponseDto = v.InferOutput<
  typeof ActivityStatisticsResponseDtoSchema
>

export const AlbumUserRoleSchema = v.pipe(
  v.picklist(['editor', 'owner', 'viewer']),
  v.description('Album user role'),
)

export type AlbumUserRole = v.InferOutput<typeof AlbumUserRoleSchema>

export const AlbumUserAddDtoSchema = v.object({
  role: v.pipe(v.optional(AlbumUserRoleSchema, 'editor'), v.description('Album user role')),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type AlbumUserAddDto = v.InferOutput<typeof AlbumUserAddDtoSchema>

export const AddUsersDtoSchema = v.object({
  albumUsers: v.pipe(
    v.pipe(v.array(AlbumUserAddDtoSchema), v.minLength(1)),
    v.description('Album users to add'),
  ),
})

export type AddUsersDto = v.InferOutput<typeof AddUsersDtoSchema>

export const AdminConfigDatabaseBackupDtoSchema = v.object({
  cronExpression: v.pipe(v.string(), v.description('Cron expression')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  keepLastAmount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Keep last amount'),
  ),
})

export type AdminConfigDatabaseBackupDto = v.InferOutput<typeof AdminConfigDatabaseBackupDtoSchema>

export const AdminConfigBackupsDtoSchema = v.object({
  beta: v.optional(v.pipe(v.boolean(), v.description('Whether the backups feature is enabled'))),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export type AdminConfigBackupsDto = v.InferOutput<typeof AdminConfigBackupsDtoSchema>

export const AdminConfigClipDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
  modelName: v.pipe(v.string(), v.description('Name of the model to use')),
})

export type AdminConfigClipDto = v.InferOutput<typeof AdminConfigClipDtoSchema>

export const TranscodeHWAccelSchema = v.pipe(
  v.picklist(['nvenc', 'qsv', 'vaapi', 'rkmpp', 'disabled']),
  v.description('Transcode hardware acceleration'),
)

export type TranscodeHWAccel = v.InferOutput<typeof TranscodeHWAccelSchema>

export const AudioCodecSchema = v.pipe(
  v.picklist(['mp3', 'aac', 'opus', 'pcm_s16le']),
  v.description('Target audio codec'),
)

export type AudioCodec = v.InferOutput<typeof AudioCodecSchema>

export const VideoContainerSchema = v.pipe(
  v.picklist(['mov', 'mp4', 'ogg', 'webm']),
  v.description('Accepted video containers'),
)

export type VideoContainer = v.InferOutput<typeof VideoContainerSchema>

export const VideoCodecSchema = v.pipe(
  v.picklist(['h264', 'hevc', 'vp9', 'av1']),
  v.description('Target video codec'),
)

export type VideoCodec = v.InferOutput<typeof VideoCodecSchema>

export const CQModeSchema = v.pipe(v.picklist(['auto', 'cqp', 'icq']), v.description('CQ mode'))

export type CQMode = v.InferOutput<typeof CQModeSchema>

export const HlsVideoResolutionSchema = v.pipe(
  v.union([v.literal(480), v.literal(720), v.literal(1080), v.literal(1440), v.literal(2160)]),
  v.description('HLS video resolution'),
)

export type HlsVideoResolution = v.InferOutput<typeof HlsVideoResolutionSchema>

export const AdminConfigFFmpegRealtimeDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enable real-time HLS transcoding (alpha)')),
  resolutions: v.pipe(
    v.array(HlsVideoResolutionSchema),
    v.description('Resolutions to use for real-time HLS transcoding'),
  ),
  videoCodecs: v.pipe(
    v.array(VideoCodecSchema),
    v.description('Video codecs to use for real-time HLS transcoding'),
  ),
})

export type AdminConfigFFmpegRealtimeDto = v.InferOutput<typeof AdminConfigFFmpegRealtimeDtoSchema>

export const ToneMappingSchema = v.pipe(
  v.picklist(['hable', 'mobius', 'reinhard', 'disabled']),
  v.description('Tone mapping'),
)

export type ToneMapping = v.InferOutput<typeof ToneMappingSchema>

export const TranscodePolicySchema = v.pipe(
  v.picklist(['all', 'optimal', 'bitrate', 'required', 'disabled']),
  v.description('Transcode policy'),
)

export type TranscodePolicy = v.InferOutput<typeof TranscodePolicySchema>

export const AdminConfigFFmpegDtoSchema = v.object({
  accel: TranscodeHWAccelSchema,
  accelDecode: v.pipe(v.boolean(), v.description('Accelerated decode')),
  acceptedAudioCodecs: v.pipe(v.array(AudioCodecSchema), v.description('Accepted audio codecs')),
  acceptedContainers: v.pipe(v.array(VideoContainerSchema), v.description('Accepted containers')),
  acceptedVideoCodecs: v.pipe(v.array(VideoCodecSchema), v.description('Accepted video codecs')),
  bframes: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(16)),
    v.description('B-frames'),
  ),
  cqMode: CQModeSchema,
  crf: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(51)), v.description('CRF')),
  gopSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('GOP size'),
  ),
  maxBitrate: v.pipe(v.string(), v.description('Max bitrate')),
  preferredHwDevice: v.pipe(v.string(), v.description('Preferred hardware device')),
  preset: v.pipe(v.string(), v.description('Preset')),
  realtime: AdminConfigFFmpegRealtimeDtoSchema,
  refs: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
    v.description('References'),
  ),
  targetAudioCodec: AudioCodecSchema,
  targetResolution: v.pipe(v.string(), v.description('Target resolution')),
  targetVideoCodec: VideoCodecSchema,
  temporalAQ: v.pipe(v.boolean(), v.description('Temporal AQ')),
  threads: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Threads'),
  ),
  tonemap: ToneMappingSchema,
  transcode: TranscodePolicySchema,
  twoPass: v.pipe(v.boolean(), v.description('Two pass')),
})

export type AdminConfigFFmpegDto = v.InferOutput<typeof AdminConfigFFmpegDtoSchema>

export const ColorspaceSchema = v.pipe(v.picklist(['srgb', 'p3']), v.description('Colorspace'))

export type Colorspace = v.InferOutput<typeof ColorspaceSchema>

export const ImageEffortSchema = v.pipe(
  v.picklist(['low', 'medium', 'high', 'max']),
  v.description('Image effort'),
)

export type ImageEffort = v.InferOutput<typeof ImageEffortSchema>

export const ImageFormatSchema = v.pipe(
  v.picklist(['jpeg', 'jxl', 'webp']),
  v.description('Image format'),
)

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const AdminConfigGeneratedFullsizeImageDtoSchema = v.object({
  effort: ImageEffortSchema,
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  format: ImageFormatSchema,
  progressive: v.optional(v.pipe(v.boolean(), v.description('Progressive'))),
  quality: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
    v.description('Quality'),
  ),
})

export type AdminConfigGeneratedFullsizeImageDto = v.InferOutput<
  typeof AdminConfigGeneratedFullsizeImageDtoSchema
>

export const AdminConfigGeneratedImageDtoSchema = v.object({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  progressive: v.optional(v.pipe(v.boolean(), v.description('Progressive'))),
  quality: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
    v.description('Quality'),
  ),
  size: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Size'),
  ),
})

export type AdminConfigGeneratedImageDto = v.InferOutput<typeof AdminConfigGeneratedImageDtoSchema>

export const AdminConfigImageDtoSchema = v.object({
  colorspace: ColorspaceSchema,
  extractEmbedded: v.pipe(v.boolean(), v.description('Extract embedded')),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export type AdminConfigImageDto = v.InferOutput<typeof AdminConfigImageDtoSchema>

export const AdminConfigIntegrityChecksumJobDtoSchema = v.pipe(
  v.object({
    cronExpression: v.pipe(
      v.string(),
      v.description('Cron expression for when the integrity check should run'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled')),
    percentageLimit: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Percentage limit of the integrity checksum job'),
    ),
    timeLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('How long the integrity checksum job may run for'),
    ),
  }),
  v.description('Integrity checksum job config'),
)

export type AdminConfigIntegrityChecksumJobDto = v.InferOutput<
  typeof AdminConfigIntegrityChecksumJobDtoSchema
>

export const AdminConfigIntegrityJobDtoSchema = v.pipe(
  v.object({
    cronExpression: v.pipe(
      v.string(),
      v.description('Cron expression for when the integrity check should run'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled')),
  }),
  v.description('Integrity job config'),
)

export type AdminConfigIntegrityJobDto = v.InferOutput<typeof AdminConfigIntegrityJobDtoSchema>

export const AdminConfigIntegrityChecksDtoSchema = v.pipe(
  v.object({
    checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
    missingFiles: AdminConfigIntegrityJobDtoSchema,
    untrackedFiles: AdminConfigIntegrityJobDtoSchema,
  }),
  v.description('Integrity checks config'),
)

export type AdminConfigIntegrityChecksDto = v.InferOutput<
  typeof AdminConfigIntegrityChecksDtoSchema
>

export const AdminConfigJobSettingsDtoSchema = v.object({
  concurrency: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Concurrency'),
  ),
})

export type AdminConfigJobSettingsDto = v.InferOutput<typeof AdminConfigJobSettingsDtoSchema>

export const AdminConfigJobDtoSchema = v.object({
  backgroundTask: AdminConfigJobSettingsDtoSchema,
  editor: AdminConfigJobSettingsDtoSchema,
  faceDetection: AdminConfigJobSettingsDtoSchema,
  integrityCheck: AdminConfigJobSettingsDtoSchema,
  library: AdminConfigJobSettingsDtoSchema,
  metadataExtraction: AdminConfigJobSettingsDtoSchema,
  migration: AdminConfigJobSettingsDtoSchema,
  notifications: AdminConfigJobSettingsDtoSchema,
  ocr: AdminConfigJobSettingsDtoSchema,
  search: AdminConfigJobSettingsDtoSchema,
  sidecar: AdminConfigJobSettingsDtoSchema,
  smartSearch: AdminConfigJobSettingsDtoSchema,
  thumbnailGeneration: AdminConfigJobSettingsDtoSchema,
  videoConversion: AdminConfigJobSettingsDtoSchema,
  workflow: AdminConfigJobSettingsDtoSchema,
})

export type AdminConfigJobDto = v.InferOutput<typeof AdminConfigJobDtoSchema>

export const AdminConfigLibraryScanDtoSchema = v.object({
  cronExpression: v.pipe(v.string(), v.description('Cron expression')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigLibraryScanDto = v.InferOutput<typeof AdminConfigLibraryScanDtoSchema>

export const AdminConfigLibraryWatchDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigLibraryWatchDto = v.InferOutput<typeof AdminConfigLibraryWatchDtoSchema>

export const AdminConfigLibraryDtoSchema = v.object({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export type AdminConfigLibraryDto = v.InferOutput<typeof AdminConfigLibraryDtoSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['verbose', 'debug', 'log', 'warn', 'error', 'fatal']),
  v.description('Log level'),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const AdminConfigLoggingDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  level: LogLevelSchema,
})

export type AdminConfigLoggingDto = v.InferOutput<typeof AdminConfigLoggingDtoSchema>

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  interval: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  timeout: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
})

export type AdminConfigMachineLearningAvailabilityChecksDto = v.InferOutput<
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema
>

export const AdminConfigDuplicateDetectionDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
  maxDistance: v.pipe(
    v.pipe(v.number(), v.minValue(0.001), v.maxValue(0.1)),
    v.description('Maximum distance threshold for duplicate detection'),
  ),
})

export type AdminConfigDuplicateDetectionDto = v.InferOutput<
  typeof AdminConfigDuplicateDetectionDtoSchema
>

export const AdminConfigFacialRecognitionDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
  maxDistance: v.pipe(
    v.pipe(v.number(), v.minValue(0.1), v.maxValue(2)),
    v.description('Maximum distance threshold for face recognition'),
  ),
  minFaces: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Minimum number of faces required for recognition'),
  ),
  minScore: v.pipe(
    v.pipe(v.number(), v.minValue(0.1), v.maxValue(1)),
    v.description('Minimum confidence score for face detection'),
  ),
  modelName: v.pipe(v.string(), v.description('Name of the model to use')),
})

export type AdminConfigFacialRecognitionDto = v.InferOutput<
  typeof AdminConfigFacialRecognitionDtoSchema
>

export const AdminConfigOcrDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
  maxResolution: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Maximum resolution for OCR processing'),
  ),
  minDetectionScore: v.pipe(
    v.pipe(v.number(), v.minValue(0.1), v.maxValue(1)),
    v.description('Minimum confidence score for text detection'),
  ),
  minRecognitionScore: v.pipe(
    v.pipe(v.number(), v.minValue(0.1), v.maxValue(1)),
    v.description('Minimum confidence score for text recognition'),
  ),
  modelName: v.pipe(v.string(), v.description('Name of the model to use')),
})

export type AdminConfigOcrDto = v.InferOutput<typeof AdminConfigOcrDtoSchema>

export const AdminConfigMachineLearningDtoSchema = v.object({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: v.pipe(v.pipe(v.array(v.string()), v.minLength(1)), v.description('ML service URLs')),
})

export type AdminConfigMachineLearningDto = v.InferOutput<
  typeof AdminConfigMachineLearningDtoSchema
>

export const AdminConfigMapDtoSchema = v.object({
  darkStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Dark map style URL')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  lightStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Light map style URL')),
})

export type AdminConfigMapDto = v.InferOutput<typeof AdminConfigMapDtoSchema>

export const AdminConfigFacesDtoSchema = v.object({
  import: v.pipe(v.boolean(), v.description('Import')),
})

export type AdminConfigFacesDto = v.InferOutput<typeof AdminConfigFacesDtoSchema>

export const AdminConfigMetadataDtoSchema = v.object({ faces: AdminConfigFacesDtoSchema })

export type AdminConfigMetadataDto = v.InferOutput<typeof AdminConfigMetadataDtoSchema>

export const ReleaseChannelSchema = v.pipe(
  v.picklist(['stable', 'releaseCandidate']),
  v.description('Release channel'),
)

export type ReleaseChannel = v.InferOutput<typeof ReleaseChannelSchema>

export const AdminConfigNewVersionCheckDtoSchema = v.object({
  channel: ReleaseChannelSchema,
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigNewVersionCheckDto = v.InferOutput<
  typeof AdminConfigNewVersionCheckDtoSchema
>

export const AdminConfigNightlyTasksDtoSchema = v.object({
  clusterNewFaces: v.pipe(v.boolean(), v.description('Cluster new faces')),
  databaseCleanup: v.pipe(v.boolean(), v.description('Database cleanup')),
  generateMemories: v.pipe(v.boolean(), v.description('Generate memories')),
  missingThumbnails: v.pipe(v.boolean(), v.description('Missing thumbnails')),
  startTime: v.pipe(
    v.pipe(v.string(), v.regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/)),
    v.description('Start time (HH:MM)'),
  ),
  syncQuotaUsage: v.pipe(v.boolean(), v.description('Sync quota usage')),
})

export type AdminConfigNightlyTasksDto = v.InferOutput<typeof AdminConfigNightlyTasksDtoSchema>

export const AdminConfigSmtpTransportDtoSchema = v.object({
  host: v.pipe(v.string(), v.description('SMTP server hostname')),
  ignoreCert: v.pipe(v.boolean(), v.description('Whether to ignore SSL certificate errors')),
  password: v.pipe(v.string(), v.description('SMTP password')),
  port: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('SMTP server port'),
  ),
  secure: v.pipe(v.boolean(), v.description('Whether to use secure connection (TLS/SSL)')),
  username: v.pipe(v.string(), v.description('SMTP username')),
})

export type AdminConfigSmtpTransportDto = v.InferOutput<typeof AdminConfigSmtpTransportDtoSchema>

export const AdminConfigSmtpDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether SMTP email notifications are enabled')),
  from: v.pipe(v.string(), v.description('Email address to send from')),
  replyTo: v.pipe(v.string(), v.description('Email address for replies')),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export type AdminConfigSmtpDto = v.InferOutput<typeof AdminConfigSmtpDtoSchema>

export const AdminConfigNotificationsDtoSchema = v.object({ smtp: AdminConfigSmtpDtoSchema })

export type AdminConfigNotificationsDto = v.InferOutput<typeof AdminConfigNotificationsDtoSchema>

export const OAuthTokenEndpointAuthMethodSchema = v.pipe(
  v.picklist(['client_secret_post', 'client_secret_basic']),
  v.description('OAuth token endpoint auth method'),
)

export type OAuthTokenEndpointAuthMethod = v.InferOutput<typeof OAuthTokenEndpointAuthMethodSchema>

export const AdminConfigOAuthDtoSchema = v.object({
  accountManagementUrl: v.pipe(v.optional(v.string(), ''), v.description('Account management URL')),
  allowInsecureRequests: v.pipe(v.boolean(), v.description('Allow insecure requests')),
  autoLaunch: v.pipe(v.boolean(), v.description('Auto launch')),
  autoRegister: v.pipe(v.boolean(), v.description('Auto register')),
  buttonText: v.pipe(v.string(), v.description('Button text')),
  clientId: v.pipe(v.string(), v.description('Client ID')),
  clientSecret: v.pipe(v.string(), v.description('Client secret')),
  defaultStorageQuota: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Default storage quota'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  endSessionEndpoint: v.pipe(v.string(), v.description('End session endpoint')),
  issuerUrl: v.pipe(v.string(), v.description('Issuer URL')),
  mobileOverrideEnabled: v.pipe(v.boolean(), v.description('Mobile override enabled')),
  mobileRedirectUri: v.pipe(
    v.string(),
    v.description('Mobile redirect URI (set to empty string to disable)'),
  ),
  profileSigningAlgorithm: v.pipe(v.string(), v.description('Profile signing algorithm')),
  prompt: v.pipe(
    v.string(),
    v.description('OAuth prompt parameter (e.g. select_account, login, consent)'),
  ),
  roleClaim: v.pipe(v.string(), v.description('Role claim')),
  scope: v.pipe(v.string(), v.description('Scope')),
  signingAlgorithm: v.pipe(v.string(), v.description('Signing algorithm')),
  storageLabelClaim: v.pipe(v.string(), v.description('Storage label claim')),
  storageQuotaClaim: v.pipe(v.string(), v.description('Storage quota claim')),
  timeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Timeout'),
  ),
  tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
})

export type AdminConfigOAuthDto = v.InferOutput<typeof AdminConfigOAuthDtoSchema>

export const AdminConfigPasskeyDtoSchema = v.object({
  additionalDomains: v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description('Additional domains'),
  ),
  domain: v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.description('Passkey domain')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigPasskeyDto = v.InferOutput<typeof AdminConfigPasskeyDtoSchema>

export const AdminConfigPasswordLoginDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigPasswordLoginDto = v.InferOutput<typeof AdminConfigPasswordLoginDtoSchema>

export const AdminConfigReverseGeocodingDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigReverseGeocodingDto = v.InferOutput<
  typeof AdminConfigReverseGeocodingDtoSchema
>

export const AdminConfigServerDtoSchema = v.object({
  externalDomain: v.pipe(v.string(), v.description('External domain')),
  loginPageMessage: v.pipe(v.string(), v.description('Login page message')),
  publicUsers: v.pipe(v.boolean(), v.description('Public users')),
})

export type AdminConfigServerDto = v.InferOutput<typeof AdminConfigServerDtoSchema>

export const AdminConfigStorageTemplateDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  hashVerificationEnabled: v.pipe(v.boolean(), v.description('Hash verification enabled')),
  template: v.pipe(v.string(), v.description('Template')),
})

export type AdminConfigStorageTemplateDto = v.InferOutput<
  typeof AdminConfigStorageTemplateDtoSchema
>

export const AdminConfigTemplateEmailsDtoSchema = v.object({
  albumInviteTemplate: v.pipe(v.string(), v.description('Album invite template')),
  albumUpdateTemplate: v.pipe(v.string(), v.description('Album update template')),
  welcomeTemplate: v.pipe(v.string(), v.description('Welcome template')),
})

export type AdminConfigTemplateEmailsDto = v.InferOutput<typeof AdminConfigTemplateEmailsDtoSchema>

export const AdminConfigTemplatesDtoSchema = v.object({ email: AdminConfigTemplateEmailsDtoSchema })

export type AdminConfigTemplatesDto = v.InferOutput<typeof AdminConfigTemplatesDtoSchema>

export const AdminConfigThemeDtoSchema = v.object({
  customCss: v.pipe(v.string(), v.description('Custom CSS for theming')),
})

export type AdminConfigThemeDto = v.InferOutput<typeof AdminConfigThemeDtoSchema>

export const AdminConfigTrashDtoSchema = v.object({
  days: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Days'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type AdminConfigTrashDto = v.InferOutput<typeof AdminConfigTrashDtoSchema>

export const AdminConfigUserDtoSchema = v.object({
  deleteDelay: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Delete delay'),
  ),
})

export type AdminConfigUserDto = v.InferOutput<typeof AdminConfigUserDtoSchema>

export const AdminConfigDtoSchema = v.pipe(
  v.object({
    backup: AdminConfigBackupsDtoSchema,
    ffmpeg: AdminConfigFFmpegDtoSchema,
    image: AdminConfigImageDtoSchema,
    integrityChecks: AdminConfigIntegrityChecksDtoSchema,
    job: AdminConfigJobDtoSchema,
    library: AdminConfigLibraryDtoSchema,
    logging: AdminConfigLoggingDtoSchema,
    machineLearning: AdminConfigMachineLearningDtoSchema,
    map: AdminConfigMapDtoSchema,
    metadata: AdminConfigMetadataDtoSchema,
    newVersionCheck: AdminConfigNewVersionCheckDtoSchema,
    nightlyTasks: AdminConfigNightlyTasksDtoSchema,
    notifications: AdminConfigNotificationsDtoSchema,
    oauth: AdminConfigOAuthDtoSchema,
    passkey: AdminConfigPasskeyDtoSchema,
    passwordLogin: AdminConfigPasswordLoginDtoSchema,
    reverseGeocoding: AdminConfigReverseGeocodingDtoSchema,
    server: AdminConfigServerDtoSchema,
    storageTemplate: AdminConfigStorageTemplateDtoSchema,
    templates: AdminConfigTemplatesDtoSchema,
    theme: AdminConfigThemeDtoSchema,
    trash: AdminConfigTrashDtoSchema,
    user: AdminConfigUserDtoSchema,
  }),
  v.description('Configuration properties that are visible to the admin'),
)

export type AdminConfigDto = v.InferOutput<typeof AdminConfigDtoSchema>

export const AdminOnboardingUpdateDtoSchema = v.object({
  isOnboarded: v.pipe(v.boolean(), v.description('Is admin onboarded')),
})

export type AdminOnboardingUpdateDto = v.InferOutput<typeof AdminOnboardingUpdateDtoSchema>

export const AlbumUserResponseDtoSchema = v.object({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export type AlbumUserResponseDto = v.InferOutput<typeof AlbumUserResponseDtoSchema>

export const ContributorCountResponseDtoSchema = v.object({
  assetCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of assets contributed'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type ContributorCountResponseDto = v.InferOutput<typeof ContributorCountResponseDtoSchema>

export const AssetOrderSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.description('Asset sort order'),
)

export type AssetOrder = v.InferOutput<typeof AssetOrderSchema>

export const AlbumResponseDtoSchema = v.object({
  albumName: v.pipe(v.string(), v.description('Album name')),
  albumThumbnailAssetId: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Thumbnail asset ID'),
  ),
  albumUsers: v.pipe(
    v.pipe(v.array(AlbumUserResponseDtoSchema), v.minLength(1)),
    v.description(
      'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
    ),
  ),
  assetCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of assets'),
  ),
  contributorCounts: v.optional(v.array(ContributorCountResponseDtoSchema)),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
  ),
  description: v.pipe(v.nullable(v.string()), v.description('Album description')),
  endDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC representation of (local) end date (latest asset)'),
    ),
  ),
  hasSharedLink: v.pipe(v.boolean(), v.description('Has shared link')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  isActivityEnabled: v.pipe(v.boolean(), v.description('Activity feed enabled')),
  lastModifiedAssetTimestamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last modified asset timestamp'),
    ),
  ),
  order: v.optional(AssetOrderSchema),
  shared: v.pipe(v.boolean(), v.description('Is shared album')),
  startDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC representation of (local) start date (earliest asset)'),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
  ),
})

export type AlbumResponseDto = v.InferOutput<typeof AlbumResponseDtoSchema>

export const AlbumStatisticsResponseDtoSchema = v.object({
  notShared: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of non-shared albums'),
  ),
  owned: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of owned albums'),
  ),
  shared: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of shared albums'),
  ),
})

export type AlbumStatisticsResponseDto = v.InferOutput<typeof AlbumStatisticsResponseDtoSchema>

export const AlbumUserCreateDtoSchema = v.object({
  role: AlbumUserRoleSchema,
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type AlbumUserCreateDto = v.InferOutput<typeof AlbumUserCreateDtoSchema>

export const AlbumsAddAssetsDtoSchema = v.object({
  albumIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Album IDs'),
  ),
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs'),
  ),
})

export type AlbumsAddAssetsDto = v.InferOutput<typeof AlbumsAddAssetsDtoSchema>

export const BulkIdErrorReasonSchema = v.pipe(
  v.picklist(['duplicate', 'no_permission', 'not_found', 'unknown', 'validation']),
  v.description('Error reason'),
)

export type BulkIdErrorReason = v.InferOutput<typeof BulkIdErrorReasonSchema>

export const AlbumsAddAssetsResponseDtoSchema = v.object({
  error: v.optional(BulkIdErrorReasonSchema),
  success: v.pipe(v.boolean(), v.description('Operation success')),
})

export type AlbumsAddAssetsResponseDto = v.InferOutput<typeof AlbumsAddAssetsResponseDtoSchema>

export const AlbumsResponseSchema = v.object({ defaultAssetOrder: AssetOrderSchema })

export type AlbumsResponse = v.InferOutput<typeof AlbumsResponseSchema>

export const AlbumsUpdateSchema = v.pipe(
  v.partial(v.object({ defaultAssetOrder: AssetOrderSchema })),
  v.description('Album preferences'),
)

export type AlbumsUpdate = v.InferOutput<typeof AlbumsUpdateSchema>

export const PermissionSchema = v.pipe(
  v.picklist([
    'all',
    'activity.create',
    'activity.read',
    'activity.update',
    'activity.delete',
    'activity.statistics',
    'apiKey.create',
    'apiKey.read',
    'apiKey.update',
    'apiKey.delete',
    'apiKey.rotate',
    'asset.read',
    'asset.update',
    'asset.delete',
    'asset.statistics',
    'asset.share',
    'asset.view',
    'asset.download',
    'asset.upload',
    'asset.copy',
    'asset.derive',
    'assetFile.read',
    'assetFile.delete',
    'assetFile.download',
    'asset.edit.get',
    'asset.edit.create',
    'asset.edit.delete',
    'album.create',
    'album.read',
    'album.update',
    'album.delete',
    'album.statistics',
    'album.share',
    'album.download',
    'albumAsset.create',
    'albumAsset.delete',
    'albumUser.create',
    'albumUser.update',
    'albumUser.delete',
    'auth.changePassword',
    'authDevice.delete',
    'archive.read',
    'backup.list',
    'backup.download',
    'backup.upload',
    'backup.delete',
    'clusterGroup.read',
    'clusterGroup.leave',
    'clusterGroup.admin',
    'clusterGroupRequest.create',
    'clusterGroupRequest.read',
    'clusterGroupRequest.delete',
    'adminConfig.read',
    'adminConfig.update',
    'userConfig.read',
    'duplicate.read',
    'duplicate.delete',
    'face.create',
    'face.read',
    'face.update',
    'face.delete',
    'folder.read',
    'job.create',
    'job.read',
    'library.create',
    'library.read',
    'library.update',
    'library.delete',
    'library.statistics',
    'timeline.read',
    'timeline.download',
    'maintenance',
    'map.read',
    'map.search',
    'memory.create',
    'memory.read',
    'memory.update',
    'memory.delete',
    'memory.statistics',
    'memoryAsset.create',
    'memoryAsset.delete',
    'notification.create',
    'notification.read',
    'notification.update',
    'notification.delete',
    'partner.create',
    'partner.read',
    'partner.update',
    'partner.delete',
    'passkey.read',
    'passkey.update',
    'passkey.delete',
    'person.create',
    'person.read',
    'person.update',
    'person.delete',
    'person.statistics',
    'person.merge',
    'person.reassign',
    'pinCode.create',
    'pinCode.update',
    'pinCode.delete',
    'plugin.create',
    'plugin.read',
    'plugin.update',
    'plugin.delete',
    'server.about',
    'server.apkLinks',
    'server.storage',
    'server.statistics',
    'server.versionCheck',
    'serverLicense.read',
    'serverLicense.update',
    'serverLicense.delete',
    'session.create',
    'session.read',
    'session.update',
    'session.delete',
    'session.lock',
    'sharedLink.create',
    'sharedLink.read',
    'sharedLink.update',
    'sharedLink.delete',
    'stack.create',
    'stack.read',
    'stack.update',
    'stack.delete',
    'sync.stream',
    'syncCheckpoint.read',
    'syncCheckpoint.update',
    'syncCheckpoint.delete',
    'systemConfig.read',
    'systemConfig.update',
    'systemMetadata.read',
    'systemMetadata.update',
    'tag.create',
    'tag.read',
    'tag.update',
    'tag.delete',
    'tag.asset',
    'user.read',
    'user.update',
    'userLicense.create',
    'userLicense.read',
    'userLicense.update',
    'userLicense.delete',
    'userOnboarding.read',
    'userOnboarding.update',
    'userOnboarding.delete',
    'userPreference.read',
    'userPreference.update',
    'userProfileImage.create',
    'userProfileImage.read',
    'userProfileImage.update',
    'userProfileImage.delete',
    'queue.read',
    'queue.update',
    'queueJob.create',
    'queueJob.read',
    'queueJob.update',
    'queueJob.delete',
    'workflow.create',
    'workflow.read',
    'workflow.update',
    'workflow.delete',
    'workflow.logs',
    'adminUser.create',
    'adminUser.read',
    'adminUser.update',
    'adminUser.delete',
    'adminSession.read',
    'adminAuth.unlinkAll',
  ]),
  v.description('List of permissions'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const ApiKeyCreateDtoSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('API key name'))),
  permissions: v.pipe(
    v.pipe(v.array(PermissionSchema), v.minLength(1)),
    v.description('List of permissions'),
  ),
})

export type ApiKeyCreateDto = v.InferOutput<typeof ApiKeyCreateDtoSchema>

export const ApiKeyResponseDtoSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('API key ID'),
  ),
  name: v.pipe(v.string(), v.description('API key name')),
  permissions: v.pipe(v.array(PermissionSchema), v.description('List of permissions')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type ApiKeyResponseDto = v.InferOutput<typeof ApiKeyResponseDtoSchema>

export const ApiKeyCreateResponseDtoSchema = v.object({
  apiKey: ApiKeyResponseDtoSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('API key ID'),
  ),
  name: v.pipe(v.string(), v.description('API key name')),
  permissions: v.pipe(v.array(PermissionSchema), v.description('List of permissions')),
  secret: v.pipe(v.string(), v.description('API key secret (only shown once)')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type ApiKeyCreateResponseDto = v.InferOutput<typeof ApiKeyCreateResponseDtoSchema>

export const ApiKeyUpdateDtoSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('API key name')),
    permissions: v.pipe(
      v.pipe(v.array(PermissionSchema), v.minLength(1)),
      v.description('List of permissions'),
    ),
  }),
)

export type ApiKeyUpdateDto = v.InferOutput<typeof ApiKeyUpdateDtoSchema>

export const AssetBulkDeleteDtoSchema = v.object({
  force: v.optional(v.pipe(v.boolean(), v.description('Force delete even if in use'))),
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('IDs to process'),
  ),
})

export type AssetBulkDeleteDto = v.InferOutput<typeof AssetBulkDeleteDtoSchema>

export const AssetVisibilitySchema = v.pipe(
  v.picklist(['archive', 'timeline', 'hidden', 'locked']),
  v.description('Asset visibility'),
)

export type AssetVisibility = v.InferOutput<typeof AssetVisibilitySchema>

export const AssetBulkUpdateDtoSchema = v.object({
  dateTimeOriginal: v.optional(v.pipe(v.string(), v.description('Original date and time'))),
  dateTimeRelative: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
      v.description('Relative time offset in minutes'),
    ),
  ),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('Asset description'))),
  duplicateId: v.optional(v.pipe(v.nullable(v.string()), v.description('Duplicate ID'))),
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs to update'),
  ),
  isFavorite: v.optional(v.pipe(v.boolean(), v.description('Mark as favorite'))),
  latitude: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
      v.description('Latitude coordinate'),
    ),
  ),
  longitude: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
      v.description('Longitude coordinate'),
    ),
  ),
  rating: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(5))),
      v.description('Rating in range [1-5] (starred), -1 (rejected), or null (unrated)'),
    ),
  ),
  timeZone: v.optional(v.pipe(v.string(), v.description('Time zone (IANA timezone)'))),
  visibility: v.optional(AssetVisibilitySchema),
})

export type AssetBulkUpdateDto = v.InferOutput<typeof AssetBulkUpdateDtoSchema>

export const AssetBulkUploadCheckItemSchema = v.object({
  checksum: v.pipe(v.string(), v.description('Base64 or hex encoded SHA1 hash')),
  id: v.pipe(
    v.string(),
    v.description(
      'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
    ),
  ),
})

export type AssetBulkUploadCheckItem = v.InferOutput<typeof AssetBulkUploadCheckItemSchema>

export const AssetBulkUploadCheckDtoSchema = v.object({
  assets: v.pipe(v.array(AssetBulkUploadCheckItemSchema), v.description('Assets to check')),
})

export type AssetBulkUploadCheckDto = v.InferOutput<typeof AssetBulkUploadCheckDtoSchema>

export const AssetUploadActionSchema = v.pipe(
  v.picklist(['accept', 'reject']),
  v.description('Upload action'),
)

export type AssetUploadAction = v.InferOutput<typeof AssetUploadActionSchema>

export const AssetRejectReasonSchema = v.pipe(
  v.picklist(['duplicate', 'unsupported-format']),
  v.description('Rejection reason if rejected'),
)

export type AssetRejectReason = v.InferOutput<typeof AssetRejectReasonSchema>

export const AssetBulkUploadCheckResultSchema = v.object({
  action: AssetUploadActionSchema,
  assetId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Existing asset ID if duplicate'),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Client-side identifier echoed from the request to match results to inputs'),
  ),
  isTrashed: v.optional(v.pipe(v.boolean(), v.description('Whether existing asset is trashed'))),
  reason: v.optional(AssetRejectReasonSchema),
})

export type AssetBulkUploadCheckResult = v.InferOutput<typeof AssetBulkUploadCheckResultSchema>

export const AssetBulkUploadCheckResponseDtoSchema = v.object({
  results: v.pipe(v.array(AssetBulkUploadCheckResultSchema), v.description('Upload check results')),
})

export type AssetBulkUploadCheckResponseDto = v.InferOutput<
  typeof AssetBulkUploadCheckResponseDtoSchema
>

export const AssetCopyDtoSchema = v.object({
  albums: v.pipe(v.optional(v.boolean(), true), v.description('Copy album associations')),
  favorite: v.pipe(v.optional(v.boolean(), true), v.description('Copy favorite status')),
  sharedLinks: v.pipe(v.optional(v.boolean(), true), v.description('Copy shared links')),
  sidecar: v.pipe(v.optional(v.boolean(), true), v.description('Copy sidecar file')),
  sourceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Source asset ID'),
  ),
  stack: v.pipe(v.optional(v.boolean(), true), v.description('Copy stack association')),
  targetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Target asset ID'),
  ),
})

export type AssetCopyDto = v.InferOutput<typeof AssetCopyDtoSchema>

export const AssetEditActionSchema = v.pipe(
  v.picklist(['crop', 'rotate', 'mirror']),
  v.description('Type of edit action to perform'),
)

export type AssetEditAction = v.InferOutput<typeof AssetEditActionSchema>

export const CropParametersSchema = v.object({
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Height of the crop'),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Width of the crop'),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Top-Left X coordinate of crop'),
  ),
  y: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Top-Left Y coordinate of crop'),
  ),
})

export type CropParameters = v.InferOutput<typeof CropParametersSchema>

export const RotateParametersSchema = v.object({
  angle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(270)),
    v.description('Rotation angle in degrees'),
  ),
})

export type RotateParameters = v.InferOutput<typeof RotateParametersSchema>

export const MirrorAxisSchema = v.pipe(
  v.picklist(['horizontal', 'vertical']),
  v.description('Axis to mirror along'),
)

export type MirrorAxis = v.InferOutput<typeof MirrorAxisSchema>

export const MirrorParametersSchema = v.object({ axis: MirrorAxisSchema })

export type MirrorParameters = v.InferOutput<typeof MirrorParametersSchema>

export const AssetEditActionItemDtoSchema = v.object({
  action: AssetEditActionSchema,
  parameters: v.pipe(
    v.union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema]),
    v.description('List of edit actions to apply (crop, rotate, or mirror)'),
  ),
})

export type AssetEditActionItemDto = v.InferOutput<typeof AssetEditActionItemDtoSchema>

export const AssetEditActionItemResponseDtoSchema = v.object({
  action: AssetEditActionSchema,
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset edit ID'),
  ),
  parameters: v.pipe(
    v.union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema]),
    v.description('List of edit actions to apply (crop, rotate, or mirror)'),
  ),
})

export type AssetEditActionItemResponseDto = v.InferOutput<
  typeof AssetEditActionItemResponseDtoSchema
>

export const AssetEditsCreateDtoSchema = v.object({
  edits: v.pipe(
    v.pipe(v.array(AssetEditActionItemDtoSchema), v.minLength(1)),
    v.description('List of edit actions to apply (crop, rotate, or mirror)'),
  ),
})

export type AssetEditsCreateDto = v.InferOutput<typeof AssetEditsCreateDtoSchema>

export const AssetEditsResponseDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID these edits belong to'),
  ),
  edits: v.pipe(
    v.array(AssetEditActionItemResponseDtoSchema),
    v.description('List of edit actions applied to the asset'),
  ),
})

export type AssetEditsResponseDto = v.InferOutput<typeof AssetEditsResponseDtoSchema>

export const AssetFaceCreateDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Face bounding box height'),
  ),
  imageHeight: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image height in pixels'),
  ),
  imageWidth: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image width in pixels'),
  ),
  personId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
  userId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('User ID'),
    ),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Face bounding box width'),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Face bounding box X coordinate'),
  ),
  y: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Face bounding box Y coordinate'),
  ),
})

export type AssetFaceCreateDto = v.InferOutput<typeof AssetFaceCreateDtoSchema>

export const AssetFaceDeleteDtoSchema = v.object({
  force: v.pipe(v.boolean(), v.description('Force delete even if person has other faces')),
})

export type AssetFaceDeleteDto = v.InferOutput<typeof AssetFaceDeleteDtoSchema>

export const PersonUserRoleSchema = v.pipe(
  v.picklist(['read', 'write', 'admin']),
  v.description('Levels of access for managing people resources on behalf of another user.'),
)

export type PersonUserRole = v.InferOutput<typeof PersonUserRoleSchema>

export const PersonOtherResponseDtoSchema = v.object({
  birthDate: v.nullable(v.string()),
  name: v.nullable(v.string()),
  role: PersonUserRoleSchema,
  sharedById: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PersonOtherResponseDto = v.InferOutput<typeof PersonOtherResponseDtoSchema>

export const PeopleUserResponseDtoSchema = v.object({
  avatarColor: UserAvatarColorSchema,
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  name: v.pipe(v.nullable(v.string()), v.description('User name')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Profile change date'),
  ),
  profileImagePath: v.pipe(v.nullable(v.string()), v.description('Profile image path')),
  role: v.pipe(PersonUserRoleSchema, v.description('Access role')),
})

export type PeopleUserResponseDto = v.InferOutput<typeof PeopleUserResponseDtoSchema>

export const PersonResponseDtoSchema = v.object({
  birthDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    v.description('Person date of birth'),
  ),
  color: v.optional(v.pipe(v.string(), v.description('Person color (hex)'))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
  isFavorite: v.optional(v.pipe(v.boolean(), v.description('Is favorite'))),
  isHidden: v.pipe(v.boolean(), v.description('Is hidden')),
  name: v.pipe(v.nullable(v.string()), v.description('Person name')),
  otherPeople: v.array(PersonOtherResponseDtoSchema),
  sharedBy: v.pipe(
    v.array(PeopleUserResponseDtoSchema),
    v.description('Users that gave the current user access to this person'),
  ),
  sharedWith: v.pipe(
    v.array(PeopleUserResponseDtoSchema),
    v.description('Users the current user gave access to this person'),
  ),
  thumbnailPath: v.pipe(v.nullable(v.string()), v.description('Thumbnail path')),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update date'),
    ),
  ),
})

export type PersonResponseDto = v.InferOutput<typeof PersonResponseDtoSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['machine-learning', 'exif', 'manual']),
  v.description('Face detection source type'),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const AssetFaceResponseDtoSchema = v.pipe(
  v.object({
    boundingBoxX1: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
      v.description('Bounding box X1 coordinate'),
    ),
    boundingBoxX2: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
      v.description('Bounding box X2 coordinate'),
    ),
    boundingBoxY1: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
      v.description('Bounding box Y1 coordinate'),
    ),
    boundingBoxY2: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
      v.description('Bounding box Y2 coordinate'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Face ID'),
    ),
    imageHeight: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('Image height in pixels'),
    ),
    imageWidth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('Image width in pixels'),
    ),
    person: v.union([PersonResponseDtoSchema, v.null()]),
    sourceType: v.optional(SourceTypeSchema),
  }),
  v.description('Asset face with person'),
)

export type AssetFaceResponseDto = v.InferOutput<typeof AssetFaceResponseDtoSchema>

export const AssetFaceUpdateItemSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  personId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
  userId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('User ID'),
    ),
  ),
})

export type AssetFaceUpdateItem = v.InferOutput<typeof AssetFaceUpdateItemSchema>

export const AssetFaceUpdateDtoSchema = v.object({
  data: v.pipe(v.array(AssetFaceUpdateItemSchema), v.description('Face update items')),
})

export type AssetFaceUpdateDto = v.InferOutput<typeof AssetFaceUpdateDtoSchema>

export const AssetFileTypeSchema = v.pipe(
  v.picklist(['fullsize', 'preview', 'thumbnail', 'sidecar', 'encoded_video']),
  v.description('Type of file'),
)

export type AssetFileType = v.InferOutput<typeof AssetFileTypeSchema>

export const AssetFileResponseDtoSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset file ID'),
  ),
  isEdited: v.pipe(v.boolean(), v.description('The file was generated from an edit')),
  isProgressive: v.pipe(v.boolean(), v.description('The file is a progressively encoded JPEG')),
  isTransparent: v.pipe(v.boolean(), v.description('The file is transparent')),
  path: v.pipe(v.string(), v.description('File path')),
  type: AssetFileTypeSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type AssetFileResponseDto = v.InferOutput<typeof AssetFileResponseDtoSchema>

export const AssetIdErrorReasonSchema = v.pipe(
  v.picklist(['duplicate', 'no_permission', 'not_found']),
  v.description('Error reason if failed'),
)

export type AssetIdErrorReason = v.InferOutput<typeof AssetIdErrorReasonSchema>

export const AssetIdsDtoSchema = v.object({
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs'),
  ),
})

export type AssetIdsDto = v.InferOutput<typeof AssetIdsDtoSchema>

export const AssetIdsResponseDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  error: v.optional(AssetIdErrorReasonSchema),
  success: v.pipe(v.boolean(), v.description('Whether operation succeeded')),
})

export type AssetIdsResponseDto = v.InferOutput<typeof AssetIdsResponseDtoSchema>

export const AssetJobNameSchema = v.pipe(
  v.picklist(['refresh-faces', 'refresh-metadata', 'regenerate-thumbnail', 'transcode-video']),
  v.description('Job name'),
)

export type AssetJobName = v.InferOutput<typeof AssetJobNameSchema>

export const AssetJobsDtoSchema = v.object({
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs'),
  ),
  name: AssetJobNameSchema,
})

export type AssetJobsDto = v.InferOutput<typeof AssetJobsDtoSchema>

export const AssetMetadataUpsertItemDtoSchema = v.object({
  key: v.pipe(v.string(), v.description('Metadata key')),
  value: v.pipe(v.record(v.string(), v.any()), v.description('Metadata value (object)')),
})

export type AssetMetadataUpsertItemDto = v.InferOutput<typeof AssetMetadataUpsertItemDtoSchema>

export const AssetMediaCreateDtoSchema = v.object({
  assetData: v.pipe(v.file(), v.description('Asset file data')),
  duration: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('Duration in milliseconds (for videos)'),
    ),
  ),
  fileCreatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('File creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  fileModifiedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('File modification date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  filename: v.optional(v.pipe(v.string(), v.description('Filename'))),
  isFavorite: v.optional(v.pipe(v.boolean(), v.description('Mark as favorite'))),
  livePhotoVideoId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Live photo video ID'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.array(AssetMetadataUpsertItemDtoSchema), v.description('Asset metadata items')),
  ),
  sidecarData: v.optional(v.pipe(v.file(), v.description('Sidecar file data'))),
  visibility: v.optional(AssetVisibilitySchema),
})

export type AssetMediaCreateDto = v.InferOutput<typeof AssetMediaCreateDtoSchema>

export const AssetMediaStatusSchema = v.pipe(
  v.picklist(['created', 'duplicate']),
  v.description('Upload status'),
)

export type AssetMediaStatus = v.InferOutput<typeof AssetMediaStatusSchema>

export const AssetMediaResponseDtoSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset media ID'),
  ),
  status: AssetMediaStatusSchema,
})

export type AssetMediaResponseDto = v.InferOutput<typeof AssetMediaResponseDtoSchema>

export const AssetMediaSizeSchema = v.pipe(
  v.picklist(['fullsize', 'preview', 'thumbnail']),
  v.description('Asset media size'),
)

export type AssetMediaSize = v.InferOutput<typeof AssetMediaSizeSchema>

export const AssetMetadataBulkDeleteItemDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  key: v.pipe(v.string(), v.description('Metadata key')),
})

export type AssetMetadataBulkDeleteItemDto = v.InferOutput<
  typeof AssetMetadataBulkDeleteItemDtoSchema
>

export const AssetMetadataBulkDeleteDtoSchema = v.object({
  items: v.pipe(
    v.array(AssetMetadataBulkDeleteItemDtoSchema),
    v.description('Metadata items to delete'),
  ),
})

export type AssetMetadataBulkDeleteDto = v.InferOutput<typeof AssetMetadataBulkDeleteDtoSchema>

export const AssetMetadataBulkResponseDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  key: v.pipe(v.string(), v.description('Metadata key')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  value: v.pipe(v.record(v.string(), v.any()), v.description('Metadata value (object)')),
})

export type AssetMetadataBulkResponseDto = v.InferOutput<typeof AssetMetadataBulkResponseDtoSchema>

export const AssetMetadataBulkUpsertItemDtoSchema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  key: v.pipe(v.string(), v.description('Metadata key')),
  value: v.pipe(v.record(v.string(), v.any()), v.description('Metadata value (object)')),
})

export type AssetMetadataBulkUpsertItemDto = v.InferOutput<
  typeof AssetMetadataBulkUpsertItemDtoSchema
>

export const AssetMetadataBulkUpsertDtoSchema = v.object({
  items: v.pipe(
    v.array(AssetMetadataBulkUpsertItemDtoSchema),
    v.description('Metadata items to upsert'),
  ),
})

export type AssetMetadataBulkUpsertDto = v.InferOutput<typeof AssetMetadataBulkUpsertDtoSchema>

export const AssetMetadataResponseDtoSchema = v.object({
  key: v.pipe(v.string(), v.description('Metadata key')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  value: v.pipe(v.record(v.string(), v.any()), v.description('Metadata value (object)')),
})

export type AssetMetadataResponseDto = v.InferOutput<typeof AssetMetadataResponseDtoSchema>

export const AssetMetadataUpsertDtoSchema = v.object({
  items: v.pipe(
    v.array(AssetMetadataUpsertItemDtoSchema),
    v.description('Metadata items to upsert'),
  ),
})

export type AssetMetadataUpsertDto = v.InferOutput<typeof AssetMetadataUpsertDtoSchema>

export const AssetOcrResponseDtoSchema = v.object({
  assetId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  boxScore: v.pipe(v.number(), v.description('Confidence score for text detection box')),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  text: v.pipe(v.string(), v.description('Recognized text')),
  textScore: v.pipe(v.number(), v.description('Confidence score for text recognition')),
  x1: v.pipe(v.number(), v.description('Normalized x coordinate of box corner 1 (0-1)')),
  x2: v.pipe(v.number(), v.description('Normalized x coordinate of box corner 2 (0-1)')),
  x3: v.pipe(v.number(), v.description('Normalized x coordinate of box corner 3 (0-1)')),
  x4: v.pipe(v.number(), v.description('Normalized x coordinate of box corner 4 (0-1)')),
  y1: v.pipe(v.number(), v.description('Normalized y coordinate of box corner 1 (0-1)')),
  y2: v.pipe(v.number(), v.description('Normalized y coordinate of box corner 2 (0-1)')),
  y3: v.pipe(v.number(), v.description('Normalized y coordinate of box corner 3 (0-1)')),
  y4: v.pipe(v.number(), v.description('Normalized y coordinate of box corner 4 (0-1)')),
})

export type AssetOcrResponseDto = v.InferOutput<typeof AssetOcrResponseDtoSchema>

export const AssetOrderBySchema = v.pipe(
  v.picklist(['takenAt', 'createdAt']),
  v.description('Asset sorting property'),
)

export type AssetOrderBy = v.InferOutput<typeof AssetOrderBySchema>

export const ExifResponseDtoSchema = v.pipe(
  v.object({
    city: v.pipe(v.optional(v.nullable(v.string()), null), v.description('City name')),
    country: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Country name')),
    dateTimeOriginal: v.pipe(
      v.optional(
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
      v.description('Original date/time'),
    ),
    description: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Image description'),
    ),
    exifImageHeight: v.pipe(
      v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
        null,
      ),
      v.description('Image height in pixels'),
    ),
    exifImageWidth: v.pipe(
      v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
        null,
      ),
      v.description('Image width in pixels'),
    ),
    exposureTime: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Exposure time')),
    fNumber: v.pipe(v.optional(v.nullable(v.number()), null), v.description('F-number (aperture)')),
    fileSizeInByte: v.pipe(
      v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
        null,
      ),
      v.description('File size in bytes'),
    ),
    focalLength: v.pipe(
      v.optional(v.nullable(v.number()), null),
      v.description('Focal length in mm'),
    ),
    iso: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
        ),
        null,
      ),
      v.description('ISO sensitivity'),
    ),
    latitude: v.pipe(v.optional(v.nullable(v.number()), null), v.description('GPS latitude')),
    lensModel: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Lens model')),
    longitude: v.pipe(v.optional(v.nullable(v.number()), null), v.description('GPS longitude')),
    make: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Camera make')),
    model: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Camera model')),
    modifyDate: v.pipe(
      v.optional(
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
      v.description('Modification date/time'),
    ),
    orientation: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Image orientation'),
    ),
    projectionType: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Projection type'),
    ),
    rating: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))), null),
      v.description('Rating'),
    ),
    state: v.pipe(v.optional(v.nullable(v.string()), null), v.description('State/province name')),
    timeZone: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Time zone')),
  }),
  v.description('EXIF response'),
)

export type ExifResponseDto = v.InferOutput<typeof ExifResponseDtoSchema>

export const AssetStackResponseDtoSchema = v.object({
  assetCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of assets in stack'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Stack ID'),
  ),
  primaryAssetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Primary asset ID'),
  ),
})

export type AssetStackResponseDto = v.InferOutput<typeof AssetStackResponseDtoSchema>

export const TagResponseDtoSchema = v.object({
  color: v.optional(v.pipe(v.string(), v.description('Tag color (hex)'))),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Tag ID'),
  ),
  name: v.pipe(v.string(), v.description('Tag name')),
  parentId: v.optional(v.pipe(v.string(), v.description('Parent tag ID'))),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
  ),
  value: v.pipe(v.string(), v.description('Tag value (full path)')),
})

export type TagResponseDto = v.InferOutput<typeof TagResponseDtoSchema>

export const AssetTypeEnumSchema = v.pipe(
  v.picklist(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER']),
  v.description('Asset type'),
)

export type AssetTypeEnum = v.InferOutput<typeof AssetTypeEnumSchema>

export const AssetResponseDtoSchema = v.object({
  checksum: v.pipe(v.string(), v.description('Base64 encoded SHA1 hash')),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC timestamp when the asset was originally uploaded to Immich.'),
  ),
  duplicateId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Duplicate group ID'),
    ),
  ),
  duration: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    v.description('Video/gif duration in milliseconds (null for static images)'),
  ),
  exifInfo: v.optional(ExifResponseDtoSchema),
  fileCreatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
    ),
  ),
  fileModifiedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
    ),
  ),
  hasMetadata: v.pipe(v.boolean(), v.description('Whether asset has metadata')),
  height: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Asset height'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  isArchived: v.pipe(v.boolean(), v.description('Is archived')),
  isEdited: v.pipe(v.boolean(), v.description('Is edited')),
  isFavorite: v.pipe(v.boolean(), v.description('Is favorite')),
  isOffline: v.pipe(v.boolean(), v.description('Is offline')),
  isTrashed: v.pipe(v.boolean(), v.description('Is trashed')),
  libraryId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Library ID'),
    ),
  ),
  livePhotoVideoId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Live photo video ID')),
  ),
  localDateTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
    ),
  ),
  originalFileName: v.pipe(v.string(), v.description('Original file name')),
  originalMimeType: v.optional(v.pipe(v.string(), v.description('Original MIME type'))),
  originalPath: v.pipe(v.string(), v.description('Original file path')),
  owner: v.optional(UserResponseDtoSchema),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner user ID'),
  ),
  people: v.optional(v.array(PersonResponseDtoSchema)),
  stack: v.optional(v.union([AssetStackResponseDtoSchema, v.null()])),
  tags: v.optional(v.array(TagResponseDtoSchema)),
  thumbhash: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
    ),
  ),
  type: AssetTypeEnumSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
    ),
  ),
  visibility: AssetVisibilitySchema,
  width: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Asset width'),
  ),
})

export type AssetResponseDto = v.InferOutput<typeof AssetResponseDtoSchema>

export const AssetStatsResponseDtoSchema = v.object({
  images: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of images'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of assets'),
  ),
  videos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of videos'),
  ),
})

export type AssetStatsResponseDto = v.InferOutput<typeof AssetStatsResponseDtoSchema>

export const AuthCodeCreateDtoSchema = v.object({
  codeChallenge: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{43}$/)),
    v.description('PKCE code challenge (S256, base64url)'),
  ),
})

export type AuthCodeCreateDto = v.InferOutput<typeof AuthCodeCreateDtoSchema>

export const AuthCodeExchangeDtoSchema = v.object({
  code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('One-time code')),
  codeVerifier: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[A-Za-z0-9_-]*$/),
      v.regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
      v.minCodePoints(43),
      v.maxCodePoints(128),
    ),
    v.description('PKCE code verifier (base64url)'),
  ),
})

export type AuthCodeExchangeDto = v.InferOutput<typeof AuthCodeExchangeDtoSchema>

export const AuthCodeResponseDtoSchema = v.object({
  code: v.pipe(v.string(), v.description('One-time code')),
})

export type AuthCodeResponseDto = v.InferOutput<typeof AuthCodeResponseDtoSchema>

export const AuthStatusResponseDtoSchema = v.object({
  expiresAt: v.optional(v.pipe(v.string(), v.description('Session expiration date'))),
  isElevated: v.pipe(v.boolean(), v.description('Is elevated session')),
  password: v.pipe(v.boolean(), v.description('Has password set')),
  pinCode: v.pipe(v.boolean(), v.description('Has PIN code set')),
  pinExpiresAt: v.optional(v.pipe(v.string(), v.description('PIN expiration date'))),
})

export type AuthStatusResponseDto = v.InferOutput<typeof AuthStatusResponseDtoSchema>

export const AvatarUpdateSchema = v.partial(v.object({ color: UserAvatarColorSchema }))

export type AvatarUpdate = v.InferOutput<typeof AvatarUpdateSchema>

export const BoolFilterSchema = v.object({ eq: v.boolean() })

export type BoolFilter = v.InferOutput<typeof BoolFilterSchema>

export const BulkIdResponseDtoSchema = v.object({
  error: v.optional(BulkIdErrorReasonSchema),
  errorMessage: v.optional(v.string()),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('ID'),
  ),
  success: v.pipe(v.boolean(), v.description('Whether operation succeeded')),
})

export type BulkIdResponseDto = v.InferOutput<typeof BulkIdResponseDtoSchema>

export const BulkIdsDtoSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('IDs to process'),
  ),
})

export type BulkIdsDto = v.InferOutput<typeof BulkIdsDtoSchema>

export const CalendarHeatmapResponseDtoSchema = v.object({
  from: v.pipe(
    v.string(),
    v.description('Start date in UTC'),
    v.metadata({ examples: ['2024-01-01'] }),
  ),
  series: v.array(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
        v.description('Activity count'),
      ),
      date: v.pipe(
        v.string(),
        v.description('Date in UTC'),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    }),
  ),
  to: v.pipe(
    v.string(),
    v.description('End date in UTC'),
    v.metadata({ examples: ['2024-12-31'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Total activity count over the period'),
  ),
})

export type CalendarHeatmapResponseDto = v.InferOutput<typeof CalendarHeatmapResponseDtoSchema>

export const CalendarHeatmapTypeSchema = v.pipe(
  v.picklist(['Upload', 'Taken']),
  v.description('Type of calendar heatmap'),
)

export type CalendarHeatmapType = v.InferOutput<typeof CalendarHeatmapTypeSchema>

export const CastResponseSchema = v.object({
  gCastEnabled: v.pipe(v.boolean(), v.description('Whether Google Cast is enabled')),
})

export type CastResponse = v.InferOutput<typeof CastResponseSchema>

export const CastUpdateSchema = v.partial(
  v.object({ gCastEnabled: v.pipe(v.boolean(), v.description('Whether Google Cast is enabled')) }),
)

export type CastUpdate = v.InferOutput<typeof CastUpdateSchema>

export const ChangePasswordDtoSchema = v.object({
  invalidateSessions: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Invalidate all other sessions'),
  ),
  newPassword: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8)),
    v.description('New password (min 8 characters)'),
    v.metadata({ examples: ['password'] }),
  ),
  password: v.pipe(
    v.string(),
    v.description('Current password'),
    v.metadata({ examples: ['password'] }),
  ),
})

export type ChangePasswordDto = v.InferOutput<typeof ChangePasswordDtoSchema>

export const ClusterGroupRequestCreateDtoSchema = v.object({
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User to invite into the cluster group'),
  ),
})

export type ClusterGroupRequestCreateDto = v.InferOutput<typeof ClusterGroupRequestCreateDtoSchema>

export const ClusterGroupRequestResponseDtoSchema = v.object({
  clusterGroupId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Cluster group the user is invited to join'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Request ID'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User the request was created for'),
  ),
})

export type ClusterGroupRequestResponseDto = v.InferOutput<
  typeof ClusterGroupRequestResponseDtoSchema
>

export const CreateAlbumDtoSchema = v.object({
  albumName: v.pipe(v.string(), v.description('Album name')),
  albumUsers: v.optional(v.pipe(v.array(AlbumUserCreateDtoSchema), v.description('Album users'))),
  assetIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Initial asset IDs'),
    ),
  ),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('Album description'))),
})

export type CreateAlbumDto = v.InferOutput<typeof CreateAlbumDtoSchema>

export const CreateLibraryDtoSchema = v.object({
  exclusionPatterns: v.optional(
    v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(128)),
      v.description('Exclusion patterns (max 128)'),
    ),
  ),
  importPaths: v.optional(
    v.pipe(v.pipe(v.array(v.string()), v.maxLength(128)), v.description('Import paths (max 128)')),
  ),
  name: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Library name'))),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner user ID'),
  ),
})

export type CreateLibraryDto = v.InferOutput<typeof CreateLibraryDtoSchema>

export const CreateProfileImageDtoSchema = v.object({
  file: v.pipe(v.file(), v.description('Profile image file')),
})

export type CreateProfileImageDto = v.InferOutput<typeof CreateProfileImageDtoSchema>

export const CreateProfileImageResponseDtoSchema = v.object({
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Profile image change date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  profileImagePath: v.pipe(v.string(), v.description('Profile image file path')),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type CreateProfileImageResponseDto = v.InferOutput<
  typeof CreateProfileImageResponseDtoSchema
>

export const DatabaseBackupDeleteDtoSchema = v.object({
  backups: v.pipe(v.array(v.string()), v.description('Backup filenames to delete')),
})

export type DatabaseBackupDeleteDto = v.InferOutput<typeof DatabaseBackupDeleteDtoSchema>

export const DatabaseBackupDtoSchema = v.object({
  filename: v.pipe(v.string(), v.description('Backup filename')),
  filesize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Backup file size'),
  ),
  timezone: v.pipe(v.string(), v.description('Backup timezone')),
})

export type DatabaseBackupDto = v.InferOutput<typeof DatabaseBackupDtoSchema>

export const DatabaseBackupListResponseDtoSchema = v.object({
  backups: v.pipe(v.array(DatabaseBackupDtoSchema), v.description('List of backups')),
})

export type DatabaseBackupListResponseDto = v.InferOutput<
  typeof DatabaseBackupListResponseDtoSchema
>

export const DatabaseBackupUploadDtoSchema = v.partial(
  v.object({ file: v.pipe(v.file(), v.description('Database backup file')) }),
)

export type DatabaseBackupUploadDto = v.InferOutput<typeof DatabaseBackupUploadDtoSchema>

export const DateFilterSchema = v.partial(
  v.object({
    eq: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    gt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    gte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    lt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    lte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    ne: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  }),
)

export type DateFilter = v.InferOutput<typeof DateFilterSchema>

export const DateFilterNullableSchema = v.partial(
  v.object({
    eq: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    gt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    gte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    lt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    lte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    ne: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  }),
)

export type DateFilterNullable = v.InferOutput<typeof DateFilterNullableSchema>

export const DownloadArchiveDtoSchema = v.object({
  archiveName: v.optional(
    v.pipe(v.string(), v.description('The name of the archive to download, without extension')),
  ),
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs'),
  ),
  edited: v.optional(v.pipe(v.boolean(), v.description('Download edited asset if available'))),
})

export type DownloadArchiveDto = v.InferOutput<typeof DownloadArchiveDtoSchema>

export const DownloadArchiveInfoSchema = v.object({
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs in this archive'),
  ),
  size: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Archive size in bytes'),
  ),
})

export type DownloadArchiveInfo = v.InferOutput<typeof DownloadArchiveInfoSchema>

export const DownloadInfoDtoSchema = v.partial(
  v.object({
    albumId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Album ID to download'),
    ),
    archiveSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Archive size limit in bytes'),
    ),
    assetIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Asset IDs to download'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('User ID to download assets from'),
    ),
  }),
)

export type DownloadInfoDto = v.InferOutput<typeof DownloadInfoDtoSchema>

export const DownloadResponseSchema = v.object({
  archiveSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Maximum archive size in bytes'),
  ),
  includeEmbeddedVideos: v.pipe(
    v.boolean(),
    v.description('Whether to include embedded videos in downloads'),
  ),
})

export type DownloadResponse = v.InferOutput<typeof DownloadResponseSchema>

export const DownloadResponseDtoSchema = v.object({
  archives: v.pipe(v.array(DownloadArchiveInfoSchema), v.description('Archive information')),
  totalSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total size in bytes'),
  ),
})

export type DownloadResponseDto = v.InferOutput<typeof DownloadResponseDtoSchema>

export const DownloadUpdateSchema = v.partial(
  v.object({
    archiveSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Maximum archive size in bytes'),
    ),
    includeEmbeddedVideos: v.pipe(
      v.boolean(),
      v.description('Whether to include embedded videos in downloads'),
    ),
  }),
)

export type DownloadUpdate = v.InferOutput<typeof DownloadUpdateSchema>

export const DuplicateResolveGroupDtoSchema = v.object({
  duplicateId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  keepAssetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs to keep'),
  ),
  trashAssetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs to trash or delete'),
  ),
})

export type DuplicateResolveGroupDto = v.InferOutput<typeof DuplicateResolveGroupDtoSchema>

export const DuplicateResolveDtoSchema = v.object({
  groups: v.pipe(
    v.pipe(v.array(DuplicateResolveGroupDtoSchema), v.minLength(1)),
    v.description('List of duplicate groups to resolve'),
  ),
})

export type DuplicateResolveDto = v.InferOutput<typeof DuplicateResolveDtoSchema>

export const DuplicateResponseDtoSchema = v.object({
  assets: v.pipe(v.array(AssetResponseDtoSchema), v.description('Duplicate assets')),
  duplicateId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Duplicate group ID'),
  ),
  suggestedKeepAssetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Suggested asset IDs to keep based on file size and EXIF data'),
  ),
})

export type DuplicateResponseDto = v.InferOutput<typeof DuplicateResponseDtoSchema>

export const EmailNotificationsResponseSchema = v.object({
  albumInvite: v.pipe(
    v.boolean(),
    v.description('Whether to receive email notifications for album invites'),
  ),
  albumUpdate: v.pipe(
    v.boolean(),
    v.description('Whether to receive email notifications for album updates'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Whether email notifications are enabled')),
})

export type EmailNotificationsResponse = v.InferOutput<typeof EmailNotificationsResponseSchema>

export const EmailNotificationsUpdateSchema = v.partial(
  v.object({
    albumInvite: v.pipe(
      v.boolean(),
      v.description('Whether to receive email notifications for album invites'),
    ),
    albumUpdate: v.pipe(
      v.boolean(),
      v.description('Whether to receive email notifications for album updates'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether email notifications are enabled')),
  }),
)

export type EmailNotificationsUpdate = v.InferOutput<typeof EmailNotificationsUpdateSchema>

export const EmailTemplateSchema = v.pipe(
  v.picklist(['test', 'welcome', 'reset-password', 'album-invite', 'album-update']),
  v.description('Email template name'),
)

export type EmailTemplate = v.InferOutput<typeof EmailTemplateSchema>

export const EnumFilterAssetTypeSchema = v.partial(
  v.object({
    eq: AssetTypeEnumSchema,
    in: v.pipe(v.array(AssetTypeEnumSchema), v.minLength(1)),
    ne: AssetTypeEnumSchema,
    notIn: v.pipe(v.array(AssetTypeEnumSchema), v.minLength(1)),
  }),
)

export type EnumFilterAssetType = v.InferOutput<typeof EnumFilterAssetTypeSchema>

export const EnumFilterAssetVisibilitySchema = v.partial(
  v.object({
    eq: AssetVisibilitySchema,
    in: v.pipe(v.array(AssetVisibilitySchema), v.minLength(1)),
    ne: AssetVisibilitySchema,
    notIn: v.pipe(v.array(AssetVisibilitySchema), v.minLength(1)),
  }),
)

export type EnumFilterAssetVisibility = v.InferOutput<typeof EnumFilterAssetVisibilitySchema>

export const FaceDtoSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Face ID'),
  ),
})

export type FaceDto = v.InferOutput<typeof FaceDtoSchema>

export const FoldersResponseSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether folders are enabled')),
  sidebarWeb: v.pipe(v.boolean(), v.description('Whether folders appear in web sidebar')),
})

export type FoldersResponse = v.InferOutput<typeof FoldersResponseSchema>

export const FoldersUpdateSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether folders are enabled')),
    sidebarWeb: v.pipe(v.boolean(), v.description('Whether folders appear in web sidebar')),
  }),
)

export type FoldersUpdate = v.InferOutput<typeof FoldersUpdateSchema>

export const IdFilterSchema = v.partial(
  v.object({
    eq: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    ne: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
)

export type IdFilter = v.InferOutput<typeof IdFilterSchema>

export const IdFilterNullableSchema = v.partial(
  v.object({
    eq: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    ne: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  }),
)

export type IdFilterNullable = v.InferOutput<typeof IdFilterNullableSchema>

export const IdsFilterSchema = v.partial(
  v.object({
    all: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
    any: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
    none: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
  }),
)

export type IdsFilter = v.InferOutput<typeof IdsFilterSchema>

export const IntegrityReportSchema = v.pipe(
  v.picklist(['untracked_file', 'missing_file', 'checksum_mismatch']),
  v.description('Integrity report type'),
)

export type IntegrityReport = v.InferOutput<typeof IntegrityReportSchema>

export const IntegrityReportResponseDtoSchema = v.object({
  items: v.array(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('Integrity report item id'),
      ),
      path: v.pipe(v.string(), v.description('Integrity report item path')),
      type: IntegrityReportSchema,
    }),
  ),
  nextCursor: v.optional(v.string()),
})

export type IntegrityReportResponseDto = v.InferOutput<typeof IntegrityReportResponseDtoSchema>

export const IntegrityReportSummaryResponseDtoSchema = v.object({
  checksum_mismatch: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
  missing_file: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
  untracked_file: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
})

export type IntegrityReportSummaryResponseDto = v.InferOutput<
  typeof IntegrityReportSummaryResponseDtoSchema
>

export const ManualJobNameSchema = v.pipe(
  v.picklist([
    'person-cleanup',
    'tag-cleanup',
    'user-cleanup',
    'memory-cleanup',
    'memory-create',
    'backup-database',
    'integrity-missing-files',
    'integrity-untracked-files',
    'integrity-checksum-mismatch',
    'integrity-missing-files-refresh',
    'integrity-untracked-files-refresh',
    'integrity-checksum-mismatch-refresh',
    'integrity-missing-files-delete-all',
    'integrity-untracked-files-delete-all',
    'integrity-checksum-mismatch-delete-all',
  ]),
  v.description('Manual job name'),
)

export type ManualJobName = v.InferOutput<typeof ManualJobNameSchema>

export const JobCreateDtoSchema = v.object({ name: ManualJobNameSchema })

export type JobCreateDto = v.InferOutput<typeof JobCreateDtoSchema>

export const JobNameSchema = v.pipe(
  v.picklist([
    'AssetDelete',
    'AssetDeleteCheck',
    'AssetDetectFacesQueueAll',
    'AssetDetectFaces',
    'AssetDetectDuplicatesQueueAll',
    'AssetDetectDuplicates',
    'AssetEditThumbnailGeneration',
    'AssetEncodeVideoQueueAll',
    'AssetEncodeVideo',
    'AssetEmptyTrash',
    'AssetExtractMetadataQueueAll',
    'AssetExtractMetadata',
    'AssetFileMigration',
    'AssetGenerateThumbnailsQueueAll',
    'AssetGenerateThumbnails',
    'AuditTableCleanup',
    'AuthChallengeCleanup',
    'DatabaseBackup',
    'FacialRecognitionQueueAll',
    'FacialRecognition',
    'FileDelete',
    'FileMigrationQueueAll',
    'LibraryDeleteCheck',
    'LibraryDelete',
    'LibraryRemoveAsset',
    'LibrarySyncFilesQueueAll',
    'LibrarySyncFiles',
    'LibraryScanQueueAll',
    'HlsSessionCleanup',
    'MemoryCleanup',
    'MemoryGenerate',
    'NotificationsCleanup',
    'NotifyUserSignup',
    'NotifyAlbumInvite',
    'NotifyAlbumUpdate',
    'UserDelete',
    'UserDeleteCheck',
    'UserSyncUsage',
    'PersonCleanup',
    'PersonFileMigration',
    'PersonGenerateThumbnail',
    'SessionCleanup',
    'SendMail',
    'SidecarQueueAll',
    'SidecarCheck',
    'SidecarWrite',
    'SmartSearchQueueAll',
    'SmartSearch',
    'StorageTemplateMigration',
    'StorageTemplateMigrationSingle',
    'TagCleanup',
    'VersionCheck',
    'OcrQueueAll',
    'Ocr',
    'WorkflowAssetTrigger',
    'IntegrityUntrackedFilesQueueAll',
    'IntegrityUntrackedFiles',
    'IntegrityUntrackedRefresh',
    'IntegrityMissingFilesQueueAll',
    'IntegrityMissingFiles',
    'IntegrityMissingFilesRefresh',
    'IntegrityChecksumFiles',
    'IntegrityChecksumFilesRefresh',
    'IntegrityDeleteReportType',
    'IntegrityDeleteReports',
  ]),
  v.description('Job name'),
)

export type JobName = v.InferOutput<typeof JobNameSchema>

export const LibraryResponseDtoSchema = v.object({
  assetCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of assets'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  exclusionPatterns: v.pipe(v.array(v.string()), v.description('Exclusion patterns')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Library ID'),
  ),
  importPaths: v.pipe(v.array(v.string()), v.description('Import paths')),
  name: v.pipe(v.string(), v.description('Library name')),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner user ID'),
  ),
  refreshedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Last refresh date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type LibraryResponseDto = v.InferOutput<typeof LibraryResponseDtoSchema>

export const LibraryStatsResponseDtoSchema = v.object({
  photos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of photos'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of assets'),
  ),
  usage: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Storage usage in bytes'),
  ),
  videos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of videos'),
  ),
})

export type LibraryStatsResponseDto = v.InferOutput<typeof LibraryStatsResponseDtoSchema>

export const LicenseKeyDtoSchema = v.object({
  activationKey: v.pipe(v.string(), v.description('Activation key')),
  licenseKey: v.pipe(
    v.pipe(v.string(), v.regex(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)),
    v.description('License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)'),
  ),
})

export type LicenseKeyDto = v.InferOutput<typeof LicenseKeyDtoSchema>

export const UserLicenseSchema = v.object({
  activatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Activation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  activationKey: v.pipe(v.string(), v.description('Activation key')),
  licenseKey: v.pipe(
    v.pipe(v.string(), v.regex(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)),
    v.description('License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)'),
  ),
})

export type UserLicense = v.InferOutput<typeof UserLicenseSchema>

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDto = v.InferOutput<typeof LicenseResponseDtoSchema>

export const LoginCredentialDtoSchema = v.object({
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
    v.metadata({ examples: ['testuser@email.com'] }),
  ),
  password: v.pipe(
    v.string(),
    v.description('User password'),
    v.metadata({ examples: ['password'] }),
  ),
})

export type LoginCredentialDto = v.InferOutput<typeof LoginCredentialDtoSchema>

export const LoginResponseDtoSchema = v.object({
  accessToken: v.pipe(v.string(), v.description('Access token')),
  isAdmin: v.pipe(v.boolean(), v.description('Is admin user')),
  isOnboarded: v.pipe(v.boolean(), v.description('Is onboarded')),
  name: v.pipe(v.nullable(v.string()), v.description('User name')),
  profileImagePath: v.pipe(v.nullable(v.string()), v.description('Profile image path')),
  shouldChangePassword: v.pipe(v.boolean(), v.description('Should change password')),
  userEmail: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type LoginResponseDto = v.InferOutput<typeof LoginResponseDtoSchema>

export const LogoutResponseDtoSchema = v.object({
  redirectUri: v.pipe(v.string(), v.description('Redirect URI')),
  successful: v.pipe(v.boolean(), v.description('Logout successful')),
})

export type LogoutResponseDto = v.InferOutput<typeof LogoutResponseDtoSchema>

export const MaintenanceActionSchema = v.pipe(
  v.picklist(['start', 'end', 'select_database_restore', 'restore_database', 'rollback']),
  v.description('Maintenance action'),
)

export type MaintenanceAction = v.InferOutput<typeof MaintenanceActionSchema>

export const MaintenanceAuthDtoSchema = v.object({
  username: v.pipe(v.string(), v.description('Maintenance username')),
})

export type MaintenanceAuthDto = v.InferOutput<typeof MaintenanceAuthDtoSchema>

export const StorageFolderSchema = v.pipe(
  v.picklist(['encoded-video', 'library', 'upload', 'profile', 'thumbs', 'backups']),
  v.description('Storage folder'),
)

export type StorageFolder = v.InferOutput<typeof StorageFolderSchema>

export const MaintenanceDetectInstallStorageFolderDtoSchema = v.object({
  files: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of files in the folder'),
  ),
  folder: StorageFolderSchema,
  readable: v.pipe(v.boolean(), v.description('Whether the folder is readable')),
  writable: v.pipe(v.boolean(), v.description('Whether the folder is writable')),
})

export type MaintenanceDetectInstallStorageFolderDto = v.InferOutput<
  typeof MaintenanceDetectInstallStorageFolderDtoSchema
>

export const MaintenanceDetectInstallResponseDtoSchema = v.object({
  storage: v.array(MaintenanceDetectInstallStorageFolderDtoSchema),
})

export type MaintenanceDetectInstallResponseDto = v.InferOutput<
  typeof MaintenanceDetectInstallResponseDtoSchema
>

export const MaintenanceLoginDtoSchema = v.partial(
  v.object({ token: v.pipe(v.string(), v.description('Maintenance token')) }),
)

export type MaintenanceLoginDto = v.InferOutput<typeof MaintenanceLoginDtoSchema>

export const MaintenanceStatusResponseDtoSchema = v.object({
  action: MaintenanceActionSchema,
  active: v.boolean(),
  error: v.optional(v.string()),
  futoBackupsJobId: v.optional(v.pipe(v.string(), v.description('FUTO Backups job ID'))),
  progress: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  task: v.optional(v.string()),
})

export type MaintenanceStatusResponseDto = v.InferOutput<typeof MaintenanceStatusResponseDtoSchema>

export const MapMarkerResponseDtoSchema = v.object({
  city: v.pipe(v.nullable(v.string()), v.description('City name')),
  country: v.pipe(v.nullable(v.string()), v.description('Country name')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  lat: v.pipe(v.number(), v.description('Latitude')),
  lon: v.pipe(v.number(), v.description('Longitude')),
  state: v.pipe(v.nullable(v.string()), v.description('State/Province name')),
})

export type MapMarkerResponseDto = v.InferOutput<typeof MapMarkerResponseDtoSchema>

export const MapReverseGeocodeResponseDtoSchema = v.object({
  city: v.pipe(v.nullable(v.string()), v.description('City name')),
  country: v.pipe(v.nullable(v.string()), v.description('Country name')),
  state: v.pipe(v.nullable(v.string()), v.description('State/Province name')),
})

export type MapReverseGeocodeResponseDto = v.InferOutput<typeof MapReverseGeocodeResponseDtoSchema>

export const MemoriesResponseSchema = v.object({
  duration: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Memory duration in seconds'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Whether memories are enabled')),
  sidebarWeb: v.pipe(v.boolean(), v.description('Whether memories appear in web sidebar')),
})

export type MemoriesResponse = v.InferOutput<typeof MemoriesResponseSchema>

export const MemoriesUpdateSchema = v.partial(
  v.object({
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Memory duration in seconds'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether memories are enabled')),
    sidebarWeb: v.pipe(v.boolean(), v.description('Whether memories appear in web sidebar')),
  }),
)

export type MemoriesUpdate = v.InferOutput<typeof MemoriesUpdateSchema>

export const MemoryDataDtoSchema = v.object({
  personId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Person ID (birthday memories)'),
    ),
  ),
  personName: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the person when the memory was created (birthday memories)'),
    ),
  ),
  year: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(9999)),
    v.description('Year of the memory'),
  ),
})

export type MemoryDataDto = v.InferOutput<typeof MemoryDataDtoSchema>

export const MemoryTypeSchema = v.pipe(
  v.picklist(['on_this_day', 'birthday']),
  v.description('Memory type'),
)

export type MemoryType = v.InferOutput<typeof MemoryTypeSchema>

export const MemoryCreateDtoSchema = v.object({
  assetIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Asset IDs to associate with memory'),
    ),
  ),
  data: MemoryDataDtoSchema,
  hideAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory should be hidden'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  isSaved: v.optional(v.pipe(v.boolean(), v.description('Is memory saved'))),
  memoryAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Memory date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  seenAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory was seen'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  showAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory should be shown'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  type: MemoryTypeSchema,
})

export type MemoryCreateDto = v.InferOutput<typeof MemoryCreateDtoSchema>

export const MemoryResponseDtoSchema = v.object({
  assets: v.array(AssetResponseDtoSchema),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  data: MemoryDataDtoSchema,
  deletedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deletion date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  hideAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory should be hidden'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
  isSaved: v.pipe(v.boolean(), v.description('Is memory saved')),
  memoryAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Memory date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner user ID'),
  ),
  seenAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory was seen'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  showAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory should be shown'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  type: MemoryTypeSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type MemoryResponseDto = v.InferOutput<typeof MemoryResponseDtoSchema>

export const MemorySearchOrderSchema = v.pipe(
  v.picklist(['asc', 'desc', 'random']),
  v.description('Sort order'),
)

export type MemorySearchOrder = v.InferOutput<typeof MemorySearchOrderSchema>

export const MemoryStatisticsResponseDtoSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of memories'),
  ),
})

export type MemoryStatisticsResponseDto = v.InferOutput<typeof MemoryStatisticsResponseDtoSchema>

export const MemoryTypeV1Schema = v.literal('on_this_day')

export type MemoryTypeV1 = v.InferOutput<typeof MemoryTypeV1Schema>

export const MemoryUpdateDtoSchema = v.partial(
  v.object({
    isSaved: v.pipe(v.boolean(), v.description('Is memory saved')),
    memoryAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Memory date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    seenAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when memory was seen'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  }),
)

export type MemoryUpdateDto = v.InferOutput<typeof MemoryUpdateDtoSchema>

export const MergePersonDtoSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Person IDs to merge'),
  ),
})

export type MergePersonDto = v.InferOutput<typeof MergePersonDtoSchema>

export const StringFilterSchema = v.partial(
  v.object({
    eq: v.string(),
    in: v.pipe(v.array(v.string()), v.minLength(1)),
    ne: v.string(),
    notIn: v.pipe(v.array(v.string()), v.minLength(1)),
  }),
)

export type StringFilter = v.InferOutput<typeof StringFilterSchema>

export const StringFilterNullableSchema = v.partial(
  v.object({
    eq: v.nullable(v.string()),
    in: v.pipe(v.array(v.string()), v.minLength(1)),
    ne: v.nullable(v.string()),
    notIn: v.pipe(v.array(v.string()), v.minLength(1)),
  }),
)

export type StringFilterNullable = v.InferOutput<typeof StringFilterNullableSchema>

export const StringPatternFilterSchema = v.partial(
  v.object({
    endsWith: v.pipe(v.string(), v.minCodePoints(1)),
    eq: v.nullable(v.string()),
    in: v.pipe(v.array(v.string()), v.minLength(1)),
    like: v.pipe(v.string(), v.minCodePoints(1)),
    ne: v.nullable(v.string()),
    notIn: v.pipe(v.array(v.string()), v.minLength(1)),
    notLike: v.pipe(v.string(), v.minCodePoints(1)),
    startsWith: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type StringPatternFilter = v.InferOutput<typeof StringPatternFilterSchema>

export const NumberFilterSchema = v.partial(
  v.object({
    eq: v.number(),
    gt: v.number(),
    gte: v.number(),
    in: v.pipe(v.array(v.number()), v.minLength(1)),
    lt: v.number(),
    lte: v.number(),
    ne: v.number(),
    notIn: v.pipe(v.array(v.number()), v.minLength(1)),
  }),
)

export type NumberFilter = v.InferOutput<typeof NumberFilterSchema>

export const StringSimilarityFilterSchema = v.object({
  matches: v.pipe(v.string(), v.minCodePoints(1)),
})

export type StringSimilarityFilter = v.InferOutput<typeof StringSimilarityFilterSchema>

export const NumberFilterNullableSchema = v.partial(
  v.object({
    eq: v.nullable(v.number()),
    gt: v.number(),
    gte: v.number(),
    in: v.pipe(v.array(v.number()), v.minLength(1)),
    lt: v.number(),
    lte: v.number(),
    ne: v.nullable(v.number()),
    notIn: v.pipe(v.array(v.number()), v.minLength(1)),
  }),
)

export type NumberFilterNullable = v.InferOutput<typeof NumberFilterNullableSchema>

export const SearchFilterBranchSchema = v.partial(
  v.strictObject({
    albumIds: IdsFilterSchema,
    checksum: StringFilterSchema,
    city: StringFilterNullableSchema,
    country: StringFilterNullableSchema,
    createdAt: DateFilterSchema,
    description: StringPatternFilterSchema,
    encodedVideoPath: StringFilterSchema,
    fileSizeInBytes: NumberFilterSchema,
    hasAlbums: BoolFilterSchema,
    hasPeople: BoolFilterSchema,
    hasTags: BoolFilterSchema,
    id: IdFilterSchema,
    isEncoded: BoolFilterSchema,
    isFavorite: BoolFilterSchema,
    isMotion: BoolFilterSchema,
    isOffline: BoolFilterSchema,
    lensModel: StringFilterNullableSchema,
    libraryId: IdFilterNullableSchema,
    make: StringFilterNullableSchema,
    model: StringFilterNullableSchema,
    ocr: StringSimilarityFilterSchema,
    originalFileName: StringPatternFilterSchema,
    originalPath: StringPatternFilterSchema,
    personIds: IdsFilterSchema,
    rating: NumberFilterNullableSchema,
    state: StringFilterNullableSchema,
    tagIds: IdsFilterSchema,
    takenAt: DateFilterSchema,
    trashedAt: DateFilterNullableSchema,
    type: EnumFilterAssetTypeSchema,
    updatedAt: DateFilterSchema,
    visibility: EnumFilterAssetVisibilitySchema,
  }),
)

export type SearchFilterBranch = v.InferOutput<typeof SearchFilterBranchSchema>

export const SearchFilterSchema = v.partial(
  v.strictObject({
    albumIds: IdsFilterSchema,
    checksum: StringFilterSchema,
    city: StringFilterNullableSchema,
    country: StringFilterNullableSchema,
    createdAt: DateFilterSchema,
    description: StringPatternFilterSchema,
    encodedVideoPath: StringFilterSchema,
    fileSizeInBytes: NumberFilterSchema,
    hasAlbums: BoolFilterSchema,
    hasPeople: BoolFilterSchema,
    hasTags: BoolFilterSchema,
    id: IdFilterSchema,
    isEncoded: BoolFilterSchema,
    isFavorite: BoolFilterSchema,
    isMotion: BoolFilterSchema,
    isOffline: BoolFilterSchema,
    lensModel: StringFilterNullableSchema,
    libraryId: IdFilterNullableSchema,
    make: StringFilterNullableSchema,
    model: StringFilterNullableSchema,
    ocr: StringSimilarityFilterSchema,
    or: v.pipe(v.array(SearchFilterBranchSchema), v.minLength(1)),
    originalFileName: StringPatternFilterSchema,
    originalPath: StringPatternFilterSchema,
    personIds: IdsFilterSchema,
    rating: NumberFilterNullableSchema,
    state: StringFilterNullableSchema,
    tagIds: IdsFilterSchema,
    takenAt: DateFilterSchema,
    trashedAt: DateFilterNullableSchema,
    type: EnumFilterAssetTypeSchema,
    updatedAt: DateFilterSchema,
    visibility: EnumFilterAssetVisibilitySchema,
  }),
)

export type SearchFilter = v.InferOutput<typeof SearchFilterSchema>

export const SearchOrderFieldSchema = v.picklist([
  'fileCreatedAt',
  'localDateTime',
  'fileSizeInBytes',
  'rating',
])

export type SearchOrderField = v.InferOutput<typeof SearchOrderFieldSchema>

export const SearchOrderSchema = v.object({
  direction: v.optional(AssetOrderSchema, 'desc'),
  field: v.optional(SearchOrderFieldSchema, 'fileCreatedAt'),
})

export type SearchOrder = v.InferOutput<typeof SearchOrderSchema>

export const MetadataSearchDtoSchema = v.object({
  albumIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by album IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  checksum: v.optional(
    v.pipe(v.string(), v.description('Filter by file checksum'), v.metadata({ deprecated: true })),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by city name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by country name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  createdAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  createdBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  cursor: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Cursor for the next page of results'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by description text'),
      v.metadata({ deprecated: true }),
    ),
  ),
  encodedVideoPath: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by encoded video file path'),
      v.metadata({ deprecated: true }),
    ),
  ),
  filter: v.optional(SearchFilterSchema),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Filter by asset ID'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isEncoded: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by encoded status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isFavorite: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by favorite status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isMotion: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by motion photo status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isNotInAlbum: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter assets not in any album'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isOffline: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by offline status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  lensModel: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by lens model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  libraryId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Library ID to filter by'),
      v.metadata({ deprecated: true }),
    ),
  ),
  make: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera make'),
      v.metadata({ deprecated: true }),
    ),
  ),
  model: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  ocr: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by OCR text content'),
      v.metadata({ deprecated: true }),
    ),
  ),
  order: v.optional(
    v.pipe(AssetOrderSchema, v.description('Sort order'), v.metadata({ deprecated: true })),
  ),
  orderBy: v.optional(SearchOrderSchema),
  originalFileName: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by original file name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  originalPath: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by original file path'),
      v.metadata({ deprecated: true }),
    ),
  ),
  page: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Page number'),
      v.metadata({ deprecated: true }),
    ),
  ),
  personIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by person IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  previewPath: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by preview file path'),
      v.metadata({ deprecated: true }),
    ),
  ),
  rating: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))),
      v.description('Filter by rating [1-5], or null for unrated'),
      v.metadata({ deprecated: true }),
    ),
  ),
  size: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 250),
    v.description('Number of results to return'),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by state/province name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  tagIds: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
      v.description('Filter by tag IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  takenAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  takenBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  thumbnailPath: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by thumbnail file path'),
      v.metadata({ deprecated: true }),
    ),
  ),
  trashedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  trashedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  type: v.optional(v.pipe(AssetTypeEnumSchema, v.metadata({ deprecated: true }))),
  updatedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  updatedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  visibility: v.optional(v.pipe(AssetVisibilitySchema, v.metadata({ deprecated: true }))),
  withDeleted: v.optional(
    v.pipe(v.boolean(), v.description('Include deleted assets'), v.metadata({ deprecated: true })),
  ),
  withExif: v.optional(v.pipe(v.boolean(), v.description('Include EXIF data in response'))),
  withPeople: v.optional(v.pipe(v.boolean(), v.description('Include people data in response'))),
  withStacked: v.optional(v.pipe(v.boolean(), v.description('Include stacked assets'))),
})

export type MetadataSearchDto = v.InferOutput<typeof MetadataSearchDtoSchema>

export const NotificationLevelSchema = v.pipe(
  v.picklist(['success', 'error', 'warning', 'info']),
  v.description('Notification level'),
)

export type NotificationLevel = v.InferOutput<typeof NotificationLevelSchema>

export const NotificationTypeSchema = v.pipe(
  v.picklist([
    'JobFailed',
    'BackupFailed',
    'SystemMessage',
    'AlbumInvite',
    'AlbumUpdate',
    'ClusterGroupRequest',
    'Custom',
  ]),
  v.description('Notification type'),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const NotificationCreateDtoSchema = v.object({
  data: v.optional(
    v.pipe(v.record(v.string(), v.any()), v.description('Additional notification data')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Notification description')),
  ),
  level: v.optional(NotificationLevelSchema),
  readAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date when notification was read'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  title: v.pipe(v.string(), v.description('Notification title')),
  type: v.optional(NotificationTypeSchema),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID to send notification to'),
  ),
})

export type NotificationCreateDto = v.InferOutput<typeof NotificationCreateDtoSchema>

export const NotificationDeleteAllDtoSchema = v.object({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
    v.description('Notification IDs to delete'),
  ),
})

export type NotificationDeleteAllDto = v.InferOutput<typeof NotificationDeleteAllDtoSchema>

export const NotificationDtoSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  data: v.optional(
    v.pipe(v.record(v.string(), v.any()), v.description('Additional notification data')),
  ),
  description: v.optional(v.pipe(v.string(), v.description('Notification description'))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Notification ID'),
  ),
  level: NotificationLevelSchema,
  readAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when notification was read'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  title: v.pipe(v.string(), v.description('Notification title')),
  type: NotificationTypeSchema,
})

export type NotificationDto = v.InferOutput<typeof NotificationDtoSchema>

export const NotificationUpdateAllDtoSchema = v.object({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
    v.description('Notification IDs to update'),
  ),
  readAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date when notifications were read'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
})

export type NotificationUpdateAllDto = v.InferOutput<typeof NotificationUpdateAllDtoSchema>

export const NotificationUpdateDtoSchema = v.partial(
  v.object({
    readAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date when notification was read'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  }),
)

export type NotificationUpdateDto = v.InferOutput<typeof NotificationUpdateDtoSchema>

export const OAuthAuthorizeResponseDtoSchema = v.object({
  url: v.pipe(v.string(), v.description('OAuth authorization URL')),
})

export type OAuthAuthorizeResponseDto = v.InferOutput<typeof OAuthAuthorizeResponseDtoSchema>

export const OAuthBackchannelLogoutDtoSchema = v.object({
  logout_token: v.pipe(v.string(), v.description('OAuth logout token')),
})

export type OAuthBackchannelLogoutDto = v.InferOutput<typeof OAuthBackchannelLogoutDtoSchema>

export const OAuthCallbackDtoSchema = v.object({
  codeVerifier: v.optional(v.pipe(v.string(), v.description('OAuth code verifier (PKCE)'))),
  state: v.optional(v.pipe(v.string(), v.description('OAuth state parameter'))),
  url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OAuth callback URL')),
})

export type OAuthCallbackDto = v.InferOutput<typeof OAuthCallbackDtoSchema>

export const OAuthConfigDtoSchema = v.object({
  codeChallenge: v.optional(v.pipe(v.string(), v.description('OAuth code challenge (PKCE)'))),
  redirectUri: v.pipe(v.string(), v.description('OAuth redirect URI')),
  state: v.optional(v.pipe(v.string(), v.description('OAuth state parameter'))),
})

export type OAuthConfigDto = v.InferOutput<typeof OAuthConfigDtoSchema>

export const OnboardingDtoSchema = v.object({
  isOnboarded: v.pipe(v.boolean(), v.description('Is user onboarded')),
})

export type OnboardingDto = v.InferOutput<typeof OnboardingDtoSchema>

export const OnboardingResponseDtoSchema = v.object({
  isOnboarded: v.pipe(v.boolean(), v.description('Is user onboarded')),
})

export type OnboardingResponseDto = v.InferOutput<typeof OnboardingResponseDtoSchema>

export const PartnerCreateDtoSchema = v.object({
  sharedWithId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID to share with'),
  ),
})

export type PartnerCreateDto = v.InferOutput<typeof PartnerCreateDtoSchema>

export const PartnerDirectionSchema = v.pipe(
  v.picklist(['shared-by', 'shared-with']),
  v.description('Partner direction'),
)

export type PartnerDirection = v.InferOutput<typeof PartnerDirectionSchema>

export const PartnerResponseDtoSchema = v.pipe(
  v.object({
    avatarColor: UserAvatarColorSchema,
    email: v.pipe(
      v.pipe(
        v.string(),
        v.email(),
        v.regex(
          /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
        ),
      ),
      v.description('User email'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('User ID'),
    ),
    inTimeline: v.optional(v.pipe(v.boolean(), v.description('Show in timeline'))),
    name: v.pipe(v.nullable(v.string()), v.description('User name')),
    profileChangedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Profile change date'),
    ),
    profileImagePath: v.pipe(v.nullable(v.string()), v.description('Profile image path')),
  }),
  v.description('Partner response'),
)

export type PartnerResponseDto = v.InferOutput<typeof PartnerResponseDtoSchema>

export const PartnerUpdateDtoSchema = v.object({
  inTimeline: v.pipe(v.boolean(), v.description('Show partner assets in timeline')),
})

export type PartnerUpdateDto = v.InferOutput<typeof PartnerUpdateDtoSchema>

export const PasskeyAuthenticationFinishDtoSchema = v.object({
  response: v.pipe(
    v.pipe(
      v.looseObject({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9_-]*$/),
            v.regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
          ),
          v.description('Credential ID'),
        ),
        response: v.pipe(
          v.partial(
            v.looseObject({
              userHandle: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[A-Za-z0-9_-]*$/),
                  v.regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
                ),
                v.description('User handle'),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) => ['userHandle'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
      }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) => ['id', 'response'].includes(key) || v.safeParse(v.any(), value).success,
        ),
      ),
    ),
    v.description("Response returned by @simplewebauthn/browser's `startAuthentication()`"),
  ),
})

export type PasskeyAuthenticationFinishDto = v.InferOutput<
  typeof PasskeyAuthenticationFinishDtoSchema
>

export const PasskeyAuthenticationOptionsDtoSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.description("Response returned by @simplewebauthn/server's `generateAuthenticationOptions`"),
)

export type PasskeyAuthenticationOptionsDto = v.InferOutput<
  typeof PasskeyAuthenticationOptionsDtoSchema
>

export const PasskeyRegistrationFinishDtoSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Passkey name'))),
  response: v.pipe(
    v.any(),
    v.description("Response returned by @simplewebauthn/browser's `startAuthentication()`"),
  ),
})

export type PasskeyRegistrationFinishDto = v.InferOutput<typeof PasskeyRegistrationFinishDtoSchema>

export const PasskeyRegistrationOptionsDtoSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.description("Response returned by @simplewebauthn/server's `generateRegistrationOptions`"),
)

export type PasskeyRegistrationOptionsDto = v.InferOutput<
  typeof PasskeyRegistrationOptionsDtoSchema
>

export const PasskeyResponseDtoSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Passkey ID'),
  ),
  name: v.pipe(v.nullable(v.string()), v.description('Passkey name')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  usedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Last used date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type PasskeyResponseDto = v.InferOutput<typeof PasskeyResponseDtoSchema>

export const PasskeyUpdateDtoSchema = v.object({
  name: v.pipe(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), v.description('Passkey name')),
})

export type PasskeyUpdateDto = v.InferOutput<typeof PasskeyUpdateDtoSchema>

export const PeopleDeleteDtoSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('IDs to process'),
  ),
  userId: v.optional(v.string()),
})

export type PeopleDeleteDto = v.InferOutput<typeof PeopleDeleteDtoSchema>

export const PersonUpdateStrategySchema = v.pipe(
  v.picklist(['self', 'everyone']),
  v.description('Which person records to update when editing a person'),
)

export type PersonUpdateStrategy = v.InferOutput<typeof PersonUpdateStrategySchema>

export const PeopleResponseSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether people are enabled')),
  minimumFaces: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('People face threshold'),
    ),
  ),
  sidebarWeb: v.pipe(v.boolean(), v.description('Whether people appear in web sidebar')),
  updateStrategy: PersonUpdateStrategySchema,
})

export type PeopleResponse = v.InferOutput<typeof PeopleResponseSchema>

export const PeopleResponseDtoSchema = v.pipe(
  v.object({
    hasNextPage: v.optional(v.pipe(v.boolean(), v.description('Whether there are more pages'))),
    hidden: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('Number of hidden people'),
    ),
    people: v.array(PersonResponseDtoSchema),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      v.description('Total number of people'),
    ),
  }),
  v.description('People response'),
)

export type PeopleResponseDto = v.InferOutput<typeof PeopleResponseDtoSchema>

export const PeopleUpdateSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether people are enabled')),
    minimumFaces: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('People face threshold'),
    ),
    sidebarWeb: v.pipe(v.boolean(), v.description('Whether people appear in web sidebar')),
    updateStrategy: PersonUpdateStrategySchema,
  }),
)

export type PeopleUpdate = v.InferOutput<typeof PeopleUpdateSchema>

export const PeopleUpdateItemSchema = v.object({
  birthDate: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Person date of birth'),
    ),
  ),
  color: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
        ),
      ),
      v.description('Person color (hex)'),
    ),
  ),
  featureFaceAssetId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Asset ID used for feature face thumbnail'),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
  isFavorite: v.optional(v.pipe(v.boolean(), v.description('Mark as favorite'))),
  isHidden: v.optional(v.pipe(v.boolean(), v.description('Person visibility (hidden)'))),
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('Person name'))),
  userId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Restrict the update to the person record of this User ID'),
    ),
  ),
})

export type PeopleUpdateItem = v.InferOutput<typeof PeopleUpdateItemSchema>

export const PeopleUpdateDtoSchema = v.object({
  people: v.pipe(v.array(PeopleUpdateItemSchema), v.description('People to update')),
})

export type PeopleUpdateDto = v.InferOutput<typeof PeopleUpdateDtoSchema>

export const PeopleUsersUpsertTypeSchema = v.pipe(
  v.literal('everyone'),
  v.description('Which people to update when personIds is omitted'),
)

export type PeopleUsersUpsertType = v.InferOutput<typeof PeopleUsersUpsertTypeSchema>

export const PeopleUsersUpsertDtoSchema = v.object({
  personIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Person IDs, required when type is omitted'),
    ),
  ),
  role: v.pipe(PersonUserRoleSchema, v.description('Role that should be applied')),
  sharedWithIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('User IDs that should be given access to the person'),
  ),
  type: v.optional(PeopleUsersUpsertTypeSchema),
})

export type PeopleUsersUpsertDto = v.InferOutput<typeof PeopleUsersUpsertDtoSchema>

export const PersonCreateDtoSchema = v.partial(
  v.object({
    birthDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Person date of birth'),
    ),
    color: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
        ),
      ),
      v.description('Person color (hex)'),
    ),
    isFavorite: v.pipe(v.boolean(), v.description('Mark as favorite')),
    isHidden: v.pipe(v.boolean(), v.description('Person visibility (hidden)')),
    name: v.pipe(v.nullable(v.string()), v.description('Person name')),
  }),
)

export type PersonCreateDto = v.InferOutput<typeof PersonCreateDtoSchema>

export const PersonDeleteDtoSchema = v.optional(v.partial(v.object({ userId: v.string() })), {})

export type PersonDeleteDto = v.InferOutput<typeof PersonDeleteDtoSchema>

export const PersonStatisticsResponseDtoSchema = v.object({
  assets: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of assets'),
  ),
})

export type PersonStatisticsResponseDto = v.InferOutput<typeof PersonStatisticsResponseDtoSchema>

export const PersonUpdateDtoSchema = v.partial(
  v.object({
    birthDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Person date of birth'),
    ),
    color: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
        ),
      ),
      v.description('Person color (hex)'),
    ),
    featureFaceAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Asset ID used for feature face thumbnail'),
    ),
    isFavorite: v.pipe(v.boolean(), v.description('Mark as favorite')),
    isHidden: v.pipe(v.boolean(), v.description('Person visibility (hidden)')),
    name: v.pipe(v.nullable(v.string()), v.description('Person name')),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Restrict the update to the person record of this User ID'),
    ),
  }),
)

export type PersonUpdateDto = v.InferOutput<typeof PersonUpdateDtoSchema>

export const PersonUsersDeleteDtoSchema = v.array(
  v.object({
    personId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Person ID'),
    ),
    sharedById: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('User ID of the user that gave access to the person'),
      ),
    ),
    sharedWithId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the user that was given access to the person'),
    ),
  }),
)

export type PersonUsersDeleteDto = v.InferOutput<typeof PersonUsersDeleteDtoSchema>

export const PersonUsersResponseDtoSchema = v.array(
  v.object({
    personId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Person ID'),
    ),
    role: v.pipe(PersonUserRoleSchema, v.description('Access role')),
    sharedBy: v.pipe(
      UserResponseDtoSchema,
      v.description('The user that gave access to this person'),
    ),
    sharedById: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the user that gave access to this person'),
    ),
    sharedWith: v.pipe(
      UserResponseDtoSchema,
      v.description('The user that was given access to this person'),
    ),
    sharedWithId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the user that was given access to this person'),
    ),
  }),
)

export type PersonUsersResponseDto = v.InferOutput<typeof PersonUsersResponseDtoSchema>

export const PinCodeChangeDtoSchema = v.object({
  newPinCode: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{6}$/)),
    v.description('New PIN code (4-6 digits)'),
  ),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description('User password (required if PIN code is not provided)'),
      v.metadata({ examples: ['password'] }),
    ),
  ),
  pinCode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^\d{6}$/)),
      v.description('New PIN code (4-6 digits)'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
})

export type PinCodeChangeDto = v.InferOutput<typeof PinCodeChangeDtoSchema>

export const PinCodeResetDtoSchema = v.partial(
  v.object({
    password: v.pipe(
      v.string(),
      v.description('User password (required if PIN code is not provided)'),
      v.metadata({ examples: ['password'] }),
    ),
    pinCode: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{6}$/)),
      v.description('New PIN code (4-6 digits)'),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
)

export type PinCodeResetDto = v.InferOutput<typeof PinCodeResetDtoSchema>

export const PinCodeSetupDtoSchema = v.object({
  pinCode: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{6}$/)),
    v.description('PIN code (4-6 digits)'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type PinCodeSetupDto = v.InferOutput<typeof PinCodeSetupDtoSchema>

export const PlacesResponseDtoSchema = v.object({
  admin1name: v.optional(
    v.pipe(v.string(), v.description('Administrative level 1 name (state/province)')),
  ),
  admin2name: v.optional(
    v.pipe(v.string(), v.description('Administrative level 2 name (county/district)')),
  ),
  latitude: v.pipe(v.number(), v.description('Latitude coordinate')),
  longitude: v.pipe(v.number(), v.description('Longitude coordinate')),
  name: v.pipe(v.string(), v.description('Place name')),
})

export type PlacesResponseDto = v.InferOutput<typeof PlacesResponseDtoSchema>

export const WorkflowTypeSchema = v.pipe(v.literal('AssetV1'), v.description('Workflow type'))

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const PluginMethodResponseDtoSchema = v.object({
  description: v.pipe(v.string(), v.description('Description')),
  hostFunctions: v.boolean(),
  key: v.pipe(v.string(), v.description('Key')),
  name: v.pipe(v.string(), v.description('Name')),
  schema: v.optional(v.partial(v.object({}))),
  title: v.pipe(v.string(), v.description('Title')),
  types: v.pipe(v.array(WorkflowTypeSchema), v.description('Workflow types')),
  uiHints: v.pipe(v.array(v.string()), v.description('Ui hints')),
})

export type PluginMethodResponseDto = v.InferOutput<typeof PluginMethodResponseDtoSchema>

export const PluginResponseDtoSchema = v.object({
  author: v.pipe(v.string(), v.description('Plugin author')),
  createdAt: v.pipe(v.string(), v.description('Creation date')),
  description: v.pipe(v.string(), v.description('Plugin description')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Plugin ID'),
  ),
  methods: v.pipe(v.array(PluginMethodResponseDtoSchema), v.description('Plugin methods')),
  name: v.pipe(v.string(), v.description('Plugin name')),
  title: v.pipe(v.string(), v.description('Plugin title')),
  updatedAt: v.pipe(v.string(), v.description('Last update date')),
  version: v.pipe(v.string(), v.description('Plugin version')),
})

export type PluginResponseDto = v.InferOutput<typeof PluginResponseDtoSchema>

export const PluginTemplateStepResponseDtoSchema = v.object({
  config: v.pipe(
    v.union([v.record(v.string(), v.any()), v.null()]),
    v.description('Step configuration'),
  ),
  enabled: v.optional(v.pipe(v.boolean(), v.description('Whether the step is enabled'))),
  method: v.pipe(v.string(), v.description('Step plugin method')),
})

export type PluginTemplateStepResponseDto = v.InferOutput<
  typeof PluginTemplateStepResponseDtoSchema
>

export const WorkflowTriggerSchema = v.pipe(
  v.picklist(['AssetCreate', 'AssetMetadataExtraction', 'AssetOcrExtraction', 'AssetTagged']),
  v.description('Plugin trigger type'),
)

export type WorkflowTrigger = v.InferOutput<typeof WorkflowTriggerSchema>

export const PluginTemplateResponseDtoSchema = v.object({
  description: v.pipe(v.string(), v.description('Template description')),
  key: v.pipe(v.string(), v.description('Template key (unique across all templates)')),
  steps: v.pipe(v.array(PluginTemplateStepResponseDtoSchema), v.description('Workflow steps')),
  title: v.pipe(v.string(), v.description('Template title')),
  trigger: v.pipe(WorkflowTriggerSchema, v.description('Workflow trigger')),
  uiHints: v.pipe(v.array(v.string()), v.description('Ui hints, for example "smart-album"')),
})

export type PluginTemplateResponseDto = v.InferOutput<typeof PluginTemplateResponseDtoSchema>

export const PublicConfigFFmpegRealtimeDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enable real-time HLS transcoding (alpha)')),
})

export type PublicConfigFFmpegRealtimeDto = v.InferOutput<
  typeof PublicConfigFFmpegRealtimeDtoSchema
>

export const PublicConfigFFmpegDtoSchema = v.object({
  realtime: PublicConfigFFmpegRealtimeDtoSchema,
})

export type PublicConfigFFmpegDto = v.InferOutput<typeof PublicConfigFFmpegDtoSchema>

export const PublicConfigMapDtoSchema = v.object({
  darkStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Dark map style URL')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  lightStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Light map style URL')),
})

export type PublicConfigMapDto = v.InferOutput<typeof PublicConfigMapDtoSchema>

export const PublicConfigOAuthDtoSchema = v.object({
  autoLaunch: v.pipe(v.boolean(), v.description('Auto launch')),
  buttonText: v.pipe(v.string(), v.description('Button text')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type PublicConfigOAuthDto = v.InferOutput<typeof PublicConfigOAuthDtoSchema>

export const PublicConfigPasskeyDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type PublicConfigPasskeyDto = v.InferOutput<typeof PublicConfigPasskeyDtoSchema>

export const PublicConfigPasswordLoginDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type PublicConfigPasswordLoginDto = v.InferOutput<typeof PublicConfigPasswordLoginDtoSchema>

export const PublicConfigServerDtoSchema = v.object({
  loginPageMessage: v.pipe(v.string(), v.description('Login page message')),
})

export type PublicConfigServerDto = v.InferOutput<typeof PublicConfigServerDtoSchema>

export const PublicConfigDtoSchema = v.pipe(
  v.object({
    ffmpeg: PublicConfigFFmpegDtoSchema,
    map: PublicConfigMapDtoSchema,
    oauth: PublicConfigOAuthDtoSchema,
    passkey: PublicConfigPasskeyDtoSchema,
    passwordLogin: PublicConfigPasswordLoginDtoSchema,
    server: PublicConfigServerDtoSchema,
  }),
  v.description('Configuration properties that are visible to everyone'),
)

export type PublicConfigDto = v.InferOutput<typeof PublicConfigDtoSchema>

export const PurchaseResponseSchema = v.object({
  hideBuyButtonUntil: v.pipe(v.string(), v.description('Date until which to hide buy button')),
  showSupportBadge: v.pipe(v.boolean(), v.description('Whether to show support badge')),
})

export type PurchaseResponse = v.InferOutput<typeof PurchaseResponseSchema>

export const PurchaseUpdateSchema = v.partial(
  v.object({
    hideBuyButtonUntil: v.pipe(v.string(), v.description('Date until which to hide buy button')),
    showSupportBadge: v.pipe(v.boolean(), v.description('Whether to show support badge')),
  }),
)

export type PurchaseUpdate = v.InferOutput<typeof PurchaseUpdateSchema>

export const QueueCommandSchema = v.pipe(
  v.picklist(['start', 'pause', 'resume', 'empty', 'clear-failed']),
  v.description('Queue command to execute'),
)

export type QueueCommand = v.InferOutput<typeof QueueCommandSchema>

export const QueueCommandDtoSchema = v.object({
  command: QueueCommandSchema,
  force: v.optional(
    v.pipe(v.boolean(), v.description('Force the command execution (if applicable)')),
  ),
})

export type QueueCommandDto = v.InferOutput<typeof QueueCommandDtoSchema>

export const QueueDeleteDtoSchema = v.partial(
  v.object({
    failed: v.pipe(
      v.boolean(),
      v.description('If true, will also remove failed jobs from the queue.'),
    ),
  }),
)

export type QueueDeleteDto = v.InferOutput<typeof QueueDeleteDtoSchema>

export const QueueJobResponseDtoSchema = v.object({
  data: v.pipe(v.record(v.string(), v.any()), v.description('Job data payload')),
  id: v.optional(v.pipe(v.string(), v.description('Job ID'))),
  name: JobNameSchema,
  timestamp: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Job creation timestamp'),
  ),
})

export type QueueJobResponseDto = v.InferOutput<typeof QueueJobResponseDtoSchema>

export const QueueJobStatusSchema = v.pipe(
  v.picklist(['active', 'failed', 'completed', 'delayed', 'waiting']),
  v.description('Queue job status'),
)

export type QueueJobStatus = v.InferOutput<typeof QueueJobStatusSchema>

export const QueueNameSchema = v.pipe(
  v.picklist([
    'thumbnailGeneration',
    'metadataExtraction',
    'videoConversion',
    'faceDetection',
    'facialRecognition',
    'smartSearch',
    'duplicateDetection',
    'backgroundTask',
    'storageTemplateMigration',
    'migration',
    'search',
    'sidecar',
    'library',
    'notifications',
    'backupDatabase',
    'ocr',
    'workflow',
    'integrityCheck',
    'editor',
  ]),
  v.description('Queue name'),
)

export type QueueName = v.InferOutput<typeof QueueNameSchema>

export const QueueStatisticsDtoSchema = v.object({
  active: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of active jobs'),
  ),
  completed: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of completed jobs'),
  ),
  delayed: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of delayed jobs'),
  ),
  failed: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of failed jobs'),
  ),
  paused: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of paused jobs'),
  ),
  waiting: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of waiting jobs'),
  ),
})

export type QueueStatisticsDto = v.InferOutput<typeof QueueStatisticsDtoSchema>

export const QueueResponseDtoSchema = v.object({
  isPaused: v.pipe(v.boolean(), v.description('Whether the queue is paused')),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export type QueueResponseDto = v.InferOutput<typeof QueueResponseDtoSchema>

export const QueueStatusLegacyDtoSchema = v.object({
  isActive: v.pipe(
    v.boolean(),
    v.description('Whether the queue is currently active (has running jobs)'),
  ),
  isPaused: v.pipe(v.boolean(), v.description('Whether the queue is paused')),
})

export type QueueStatusLegacyDto = v.InferOutput<typeof QueueStatusLegacyDtoSchema>

export const QueueResponseLegacyDtoSchema = v.object({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export type QueueResponseLegacyDto = v.InferOutput<typeof QueueResponseLegacyDtoSchema>

export const QueueUpdateDtoSchema = v.partial(
  v.object({ isPaused: v.pipe(v.boolean(), v.description('Whether to pause the queue')) }),
)

export type QueueUpdateDto = v.InferOutput<typeof QueueUpdateDtoSchema>

export const QueuesResponseLegacyDtoSchema = v.object({
  backgroundTask: QueueResponseLegacyDtoSchema,
  backupDatabase: QueueResponseLegacyDtoSchema,
  duplicateDetection: QueueResponseLegacyDtoSchema,
  editor: QueueResponseLegacyDtoSchema,
  faceDetection: QueueResponseLegacyDtoSchema,
  facialRecognition: QueueResponseLegacyDtoSchema,
  integrityCheck: QueueResponseLegacyDtoSchema,
  library: QueueResponseLegacyDtoSchema,
  metadataExtraction: QueueResponseLegacyDtoSchema,
  migration: QueueResponseLegacyDtoSchema,
  notifications: QueueResponseLegacyDtoSchema,
  ocr: QueueResponseLegacyDtoSchema,
  search: QueueResponseLegacyDtoSchema,
  sidecar: QueueResponseLegacyDtoSchema,
  smartSearch: QueueResponseLegacyDtoSchema,
  storageTemplateMigration: QueueResponseLegacyDtoSchema,
  thumbnailGeneration: QueueResponseLegacyDtoSchema,
  videoConversion: QueueResponseLegacyDtoSchema,
  workflow: QueueResponseLegacyDtoSchema,
})

export type QueuesResponseLegacyDto = v.InferOutput<typeof QueuesResponseLegacyDtoSchema>

export const RandomSearchDtoSchema = v.object({
  albumIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by album IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by city name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by country name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  createdAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  createdBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  filter: v.optional(SearchFilterSchema),
  isEncoded: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by encoded status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isFavorite: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by favorite status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isMotion: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by motion photo status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isNotInAlbum: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter assets not in any album'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isOffline: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by offline status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  lensModel: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by lens model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  libraryId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Library ID to filter by'),
      v.metadata({ deprecated: true }),
    ),
  ),
  make: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera make'),
      v.metadata({ deprecated: true }),
    ),
  ),
  model: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  ocr: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by OCR text content'),
      v.metadata({ deprecated: true }),
    ),
  ),
  personIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by person IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  rating: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))),
      v.description('Filter by rating [1-5], or null for unrated'),
      v.metadata({ deprecated: true }),
    ),
  ),
  size: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 250),
    v.description('Number of results to return'),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by state/province name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  tagIds: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
      v.description('Filter by tag IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  takenAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  takenBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  trashedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  trashedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  type: v.optional(v.pipe(AssetTypeEnumSchema, v.metadata({ deprecated: true }))),
  updatedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  updatedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  visibility: v.optional(v.pipe(AssetVisibilitySchema, v.metadata({ deprecated: true }))),
  withDeleted: v.optional(
    v.pipe(v.boolean(), v.description('Include deleted assets'), v.metadata({ deprecated: true })),
  ),
  withExif: v.optional(v.pipe(v.boolean(), v.description('Include EXIF data in response'))),
  withPeople: v.optional(v.pipe(v.boolean(), v.description('Include people data in response'))),
  withStacked: v.optional(v.pipe(v.boolean(), v.description('Include stacked assets'))),
})

export type RandomSearchDto = v.InferOutput<typeof RandomSearchDtoSchema>

export const RatingsResponseSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether ratings are enabled')),
})

export type RatingsResponse = v.InferOutput<typeof RatingsResponseSchema>

export const RatingsUpdateSchema = v.partial(
  v.object({ enabled: v.pipe(v.boolean(), v.description('Whether ratings are enabled')) }),
)

export type RatingsUpdate = v.InferOutput<typeof RatingsUpdateSchema>

export const ReactionLevelSchema = v.pipe(
  v.picklist(['album', 'asset']),
  v.description('Reaction level'),
)

export type ReactionLevel = v.InferOutput<typeof ReactionLevelSchema>

export const RecentlyAddedResponseSchema = v.object({
  sidebarWeb: v.pipe(
    v.boolean(),
    v.description('Whether the recently added page appears in the web sidebar'),
  ),
})

export type RecentlyAddedResponse = v.InferOutput<typeof RecentlyAddedResponseSchema>

export const RecentlyAddedUpdateSchema = v.partial(
  v.object({
    sidebarWeb: v.pipe(
      v.boolean(),
      v.description('Whether the recently added page appears in the web sidebar'),
    ),
  }),
)

export type RecentlyAddedUpdate = v.InferOutput<typeof RecentlyAddedUpdateSchema>

export const ServerVersionResponseDtoSchema = v.object({
  featureLevel: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description(
      'Highest feature level supported by the server, which increments independently of the release version',
    ),
  ),
  major: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Major version number'),
  ),
  minor: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Minor version number'),
  ),
  patch: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Patch version number'),
  ),
  prerelease: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Pre-release version number'),
  ),
})

export type ServerVersionResponseDto = v.InferOutput<typeof ServerVersionResponseDtoSchema>

export const ReleaseTypeSchema = v.picklist([
  'major',
  'premajor',
  'minor',
  'preminor',
  'patch',
  'prepatch',
  'prerelease',
])

export type ReleaseType = v.InferOutput<typeof ReleaseTypeSchema>

export const ReleaseEventV1Schema = v.object({
  checkedAt: v.pipe(
    v.string(),
    v.description('When the server last checked for a latest version. As an ISO timestamp'),
  ),
  isAvailable: v.pipe(v.boolean(), v.description('Whether a new version is available')),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: v.pipe(v.union([ReleaseTypeSchema, v.null()]), v.description('Release type')),
})

export type ReleaseEventV1 = v.InferOutput<typeof ReleaseEventV1Schema>

export const ReverseGeocodingStateResponseDtoSchema = v.object({
  lastImportFileName: v.pipe(v.nullable(v.string()), v.description('Last import file name')),
  lastUpdate: v.pipe(v.nullable(v.string()), v.description('Last update timestamp')),
})

export type ReverseGeocodingStateResponseDto = v.InferOutput<
  typeof ReverseGeocodingStateResponseDtoSchema
>

export const SearchFacetCountResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of assets with this facet value'),
  ),
  value: v.pipe(v.string(), v.description('Facet value')),
})

export type SearchFacetCountResponseDto = v.InferOutput<typeof SearchFacetCountResponseDtoSchema>

export const SearchFacetResponseDtoSchema = v.object({
  counts: v.array(SearchFacetCountResponseDtoSchema),
  fieldName: v.pipe(v.string(), v.description('Facet field name')),
})

export type SearchFacetResponseDto = v.InferOutput<typeof SearchFacetResponseDtoSchema>

export const SearchAlbumResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of albums in this page'),
  ),
  facets: v.array(SearchFacetResponseDtoSchema),
  items: v.array(AlbumResponseDtoSchema),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Total number of matching albums'),
  ),
})

export type SearchAlbumResponseDto = v.InferOutput<typeof SearchAlbumResponseDtoSchema>

export const SearchAssetResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Number of assets in this page'),
  ),
  facets: v.array(SearchFacetResponseDtoSchema),
  items: v.array(AssetResponseDtoSchema),
  nextCursor: v.pipe(v.nullable(v.string()), v.description('Cursor for the next page of results')),
  nextPage: v.pipe(
    v.nullable(v.string()),
    v.description('Next page token'),
    v.metadata({ deprecated: true }),
  ),
})

export type SearchAssetResponseDto = v.InferOutput<typeof SearchAssetResponseDtoSchema>

export const SearchExploreItemSchema = v.object({
  data: AssetResponseDtoSchema,
  value: v.pipe(v.string(), v.description('Explore value')),
})

export type SearchExploreItem = v.InferOutput<typeof SearchExploreItemSchema>

export const SearchExploreResponseDtoSchema = v.object({
  fieldName: v.pipe(v.string(), v.description('Explore field name')),
  items: v.array(SearchExploreItemSchema),
})

export type SearchExploreResponseDto = v.InferOutput<typeof SearchExploreResponseDtoSchema>

export const SearchResponseDtoSchema = v.object({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export type SearchResponseDto = v.InferOutput<typeof SearchResponseDtoSchema>

export const SearchStatisticsResponseDtoSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of matching assets'),
  ),
})

export type SearchStatisticsResponseDto = v.InferOutput<typeof SearchStatisticsResponseDtoSchema>

export const SearchSuggestionTypeSchema = v.pipe(
  v.picklist(['country', 'state', 'city', 'camera-make', 'camera-model', 'camera-lens-model']),
  v.description('Suggestion type'),
)

export type SearchSuggestionType = v.InferOutput<typeof SearchSuggestionTypeSchema>

export const ServerAboutResponseDtoSchema = v.object({
  build: v.optional(v.pipe(v.string(), v.description('Build identifier'))),
  buildImage: v.optional(v.pipe(v.string(), v.description('Build image name'))),
  buildImageUrl: v.optional(v.pipe(v.string(), v.description('Build image URL'))),
  buildUrl: v.optional(v.pipe(v.string(), v.description('Build URL'))),
  exiftool: v.optional(v.pipe(v.string(), v.description('ExifTool version'))),
  ffmpeg: v.optional(v.pipe(v.string(), v.description('FFmpeg version'))),
  imagemagick: v.optional(v.pipe(v.string(), v.description('ImageMagick version'))),
  libvips: v.optional(v.pipe(v.string(), v.description('libvips version'))),
  licensed: v.pipe(v.boolean(), v.description('Whether the server is licensed')),
  nodejs: v.optional(v.pipe(v.string(), v.description('Node.js version'))),
  repository: v.optional(v.pipe(v.string(), v.description('Repository name'))),
  repositoryUrl: v.optional(v.pipe(v.string(), v.description('Repository URL'))),
  sourceCommit: v.optional(v.pipe(v.string(), v.description('Source commit hash'))),
  sourceRef: v.optional(v.pipe(v.string(), v.description('Source reference (branch/tag)'))),
  sourceUrl: v.optional(v.pipe(v.string(), v.description('Source URL'))),
  thirdPartyBugFeatureUrl: v.optional(
    v.pipe(v.string(), v.description('Third-party bug/feature URL')),
  ),
  thirdPartyDocumentationUrl: v.optional(
    v.pipe(v.string(), v.description('Third-party documentation URL')),
  ),
  thirdPartySourceUrl: v.optional(v.pipe(v.string(), v.description('Third-party source URL'))),
  thirdPartySupportUrl: v.optional(v.pipe(v.string(), v.description('Third-party support URL'))),
  version: v.pipe(v.string(), v.description('Server version')),
  versionUrl: v.pipe(v.string(), v.description('URL to version information')),
})

export type ServerAboutResponseDto = v.InferOutput<typeof ServerAboutResponseDtoSchema>

export const ServerApkLinksDtoSchema = v.object({
  arm64v8a: v.pipe(v.string(), v.description('APK download link for ARM64 v8a architecture')),
  armeabiv7a: v.pipe(v.string(), v.description('APK download link for ARM EABI v7a architecture')),
  universal: v.pipe(v.string(), v.description('APK download link for universal architecture')),
  x86_64: v.pipe(v.string(), v.description('APK download link for x86_64 architecture')),
})

export type ServerApkLinksDto = v.InferOutput<typeof ServerApkLinksDtoSchema>

export const ServerConfigDtoSchema = v.object({
  externalDomain: v.pipe(v.string(), v.description('External domain URL')),
  isInitialized: v.pipe(v.boolean(), v.description('Whether the server has been initialized')),
  isOnboarded: v.pipe(v.boolean(), v.description('Whether the admin has completed onboarding')),
  loginPageMessage: v.pipe(v.string(), v.description('Login page message')),
  maintenanceMode: v.pipe(v.boolean(), v.description('Whether maintenance mode is active')),
  mapDarkStyleUrl: v.pipe(v.string(), v.description('Map dark style URL')),
  mapLightStyleUrl: v.pipe(v.string(), v.description('Map light style URL')),
  minFaces: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('People min faces server default'),
  ),
  oauthAccountManagementUrl: v.pipe(
    v.optional(v.string(), ''),
    v.description('OAuth account management URL'),
  ),
  oauthButtonText: v.pipe(v.string(), v.description('OAuth button text')),
  publicUsers: v.pipe(v.boolean(), v.description('Whether public user registration is enabled')),
  trashDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of days before trashed assets are permanently deleted'),
  ),
  userDeleteDelay: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Delay in days before deleted users are permanently removed'),
  ),
})

export type ServerConfigDto = v.InferOutput<typeof ServerConfigDtoSchema>

export const ServerFeatureLevelSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Server feature level'),
)

export type ServerFeatureLevel = v.InferOutput<typeof ServerFeatureLevelSchema>

export const ServerFeaturesDtoSchema = v.object({
  backups: v.pipe(v.boolean(), v.description('Whether the backups feature is enabled')),
  configFile: v.pipe(v.boolean(), v.description('Whether config file is available')),
  duplicateDetection: v.pipe(v.boolean(), v.description('Whether duplicate detection is enabled')),
  email: v.pipe(v.boolean(), v.description('Whether email notifications are enabled')),
  facialRecognition: v.pipe(v.boolean(), v.description('Whether facial recognition is enabled')),
  importFaces: v.pipe(v.boolean(), v.description('Whether face import is enabled')),
  map: v.pipe(v.boolean(), v.description('Whether map feature is enabled')),
  oauth: v.pipe(v.boolean(), v.description('Whether OAuth is enabled')),
  oauthAutoLaunch: v.pipe(v.boolean(), v.description('Whether OAuth auto-launch is enabled')),
  ocr: v.pipe(v.boolean(), v.description('Whether OCR is enabled')),
  passwordLogin: v.pipe(v.boolean(), v.description('Whether password login is enabled')),
  realtimeTranscoding: v.pipe(
    v.boolean(),
    v.description('Whether real-time transcoding is enabled'),
  ),
  reverseGeocoding: v.pipe(v.boolean(), v.description('Whether reverse geocoding is enabled')),
  search: v.pipe(v.boolean(), v.description('Whether search is enabled')),
  sidecar: v.pipe(v.boolean(), v.description('Whether sidecar files are supported')),
  smartSearch: v.pipe(v.boolean(), v.description('Whether smart search is enabled')),
  trash: v.pipe(v.boolean(), v.description('Whether trash feature is enabled')),
})

export type ServerFeaturesDto = v.InferOutput<typeof ServerFeaturesDtoSchema>

export const ServerMediaTypesResponseDtoSchema = v.object({
  image: v.pipe(v.array(v.string()), v.description('Supported image MIME types')),
  sidecar: v.pipe(v.array(v.string()), v.description('Supported sidecar MIME types')),
  video: v.pipe(v.array(v.string()), v.description('Supported video MIME types')),
})

export type ServerMediaTypesResponseDto = v.InferOutput<typeof ServerMediaTypesResponseDtoSchema>

export const ServerPingResponseSchema = v.object({
  res: v.pipe(v.string(), v.metadata({ examples: ['pong'] })),
})

export type ServerPingResponse = v.InferOutput<typeof ServerPingResponseSchema>

export const UsageByUserDtoSchema = v.object({
  photos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of photos'),
  ),
  quotaSizeInBytes: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('User quota size in bytes (null if unlimited)'),
  ),
  usage: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total storage usage in bytes'),
  ),
  usagePhotos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Storage usage for photos in bytes'),
  ),
  usageVideos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Storage usage for videos in bytes'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  userName: v.pipe(v.string(), v.description('User name')),
  videos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of videos'),
  ),
})

export type UsageByUserDto = v.InferOutput<typeof UsageByUserDtoSchema>

export const ServerStatsResponseDtoSchema = v.object({
  photos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of photos'),
  ),
  usage: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total storage usage in bytes'),
  ),
  usageByUser: v.pipe(v.array(UsageByUserDtoSchema), v.description('Array of usage for each user')),
  usagePhotos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Storage usage for photos in bytes'),
  ),
  usageVideos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Storage usage for videos in bytes'),
  ),
  videos: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total number of videos'),
  ),
})

export type ServerStatsResponseDto = v.InferOutput<typeof ServerStatsResponseDtoSchema>

export const ServerStorageResponseDtoSchema = v.object({
  diskAvailable: v.pipe(v.string(), v.description('Available disk space (human-readable format)')),
  diskAvailableRaw: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Available disk space in bytes'),
  ),
  diskSize: v.pipe(v.string(), v.description('Total disk size (human-readable format)')),
  diskSizeRaw: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Total disk size in bytes'),
  ),
  diskUsagePercentage: v.pipe(v.number(), v.description('Disk usage percentage (0-100)')),
  diskUse: v.pipe(v.string(), v.description('Used disk space (human-readable format)')),
  diskUseRaw: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Used disk space in bytes'),
  ),
})

export type ServerStorageResponseDto = v.InferOutput<typeof ServerStorageResponseDtoSchema>

export const ServerVersionHistoryResponseDtoSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When this version was first seen'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Version history entry ID'),
  ),
  version: v.pipe(v.string(), v.description('Version string')),
})

export type ServerVersionHistoryResponseDto = v.InferOutput<
  typeof ServerVersionHistoryResponseDtoSchema
>

export const SessionCreateDtoSchema = v.partial(
  v.object({
    deviceOS: v.pipe(v.nullable(v.string()), v.description('Device OS')),
    deviceType: v.pipe(v.nullable(v.string()), v.description('Device type')),
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Session duration in seconds'),
    ),
  }),
)

export type SessionCreateDto = v.InferOutput<typeof SessionCreateDtoSchema>

export const SessionCreateResponseDtoSchema = v.object({
  appVersion: v.pipe(v.nullable(v.string()), v.description('App version')),
  createdAt: v.pipe(v.string(), v.description('Creation date')),
  current: v.pipe(v.boolean(), v.description('Is current session')),
  deviceOS: v.pipe(v.nullable(v.string()), v.description('Device OS')),
  deviceType: v.pipe(v.nullable(v.string()), v.description('Device type')),
  expiresAt: v.optional(v.pipe(v.string(), v.description('Expiration date'))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Session ID'),
  ),
  isPendingSyncReset: v.pipe(v.boolean(), v.description('Is pending sync reset')),
  token: v.pipe(v.string(), v.description('Session token')),
  updatedAt: v.pipe(v.string(), v.description('Last update date')),
})

export type SessionCreateResponseDto = v.InferOutput<typeof SessionCreateResponseDtoSchema>

export const SessionResponseDtoSchema = v.object({
  appVersion: v.pipe(v.nullable(v.string()), v.description('App version')),
  createdAt: v.pipe(v.string(), v.description('Creation date')),
  current: v.pipe(v.boolean(), v.description('Is current session')),
  deviceOS: v.pipe(v.nullable(v.string()), v.description('Device OS')),
  deviceType: v.pipe(v.nullable(v.string()), v.description('Device type')),
  expiresAt: v.optional(v.pipe(v.string(), v.description('Expiration date'))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Session ID'),
  ),
  isPendingSyncReset: v.pipe(v.boolean(), v.description('Is pending sync reset')),
  updatedAt: v.pipe(v.string(), v.description('Last update date')),
})

export type SessionResponseDto = v.InferOutput<typeof SessionResponseDtoSchema>

export const SessionUnlockDtoSchema = v.partial(
  v.object({
    password: v.pipe(
      v.string(),
      v.description('User password (required if PIN code is not provided)'),
      v.metadata({ examples: ['password'] }),
    ),
    pinCode: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{6}$/)),
      v.description('New PIN code (4-6 digits)'),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
)

export type SessionUnlockDto = v.InferOutput<typeof SessionUnlockDtoSchema>

export const SessionUpdateDtoSchema = v.partial(
  v.object({ isPendingSyncReset: v.pipe(v.boolean(), v.description('Reset pending sync state')) }),
)

export type SessionUpdateDto = v.InferOutput<typeof SessionUpdateDtoSchema>

export const SetMaintenanceModeDtoSchema = v.object({
  action: MaintenanceActionSchema,
  restoreBackupFilename: v.optional(v.pipe(v.string(), v.description('Restore backup filename'))),
  rollbackRepositoryId: v.optional(v.pipe(v.string(), v.description('Rollback repository ID'))),
  rollbackSnapshotId: v.optional(v.pipe(v.string(), v.description('Rollback snapshot ID'))),
})

export type SetMaintenanceModeDto = v.InferOutput<typeof SetMaintenanceModeDtoSchema>

export const SharedLinkTypeSchema = v.pipe(
  v.picklist(['ALBUM', 'INDIVIDUAL']),
  v.description('Shared link type'),
)

export type SharedLinkType = v.InferOutput<typeof SharedLinkTypeSchema>

export const SharedLinkCreateDtoSchema = v.object({
  albumId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Album ID (for album sharing)'),
    ),
  ),
  allowDownload: v.pipe(v.optional(v.boolean(), true), v.description('Allow downloads')),
  allowUpload: v.pipe(v.optional(v.boolean(), false), v.description('Allow uploads')),
  assetIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Asset IDs (for individual assets)'),
    ),
  ),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('Link description'))),
  expiresAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Expiration date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
  ),
  password: v.optional(v.pipe(v.nullable(v.string()), v.description('Link password'))),
  showMetadata: v.pipe(v.optional(v.boolean(), true), v.description('Show metadata')),
  slug: v.optional(v.pipe(v.nullable(v.string()), v.description('Custom URL slug'))),
  type: SharedLinkTypeSchema,
})

export type SharedLinkCreateDto = v.InferOutput<typeof SharedLinkCreateDtoSchema>

export const SharedLinkEditDtoSchema = v.partial(
  v.object({
    allowDownload: v.pipe(v.boolean(), v.description('Allow downloads')),
    allowUpload: v.pipe(v.boolean(), v.description('Allow uploads')),
    description: v.pipe(v.nullable(v.string()), v.description('Link description')),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Expiration date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    password: v.pipe(v.nullable(v.string()), v.description('Link password')),
    showMetadata: v.pipe(v.boolean(), v.description('Show metadata')),
    slug: v.pipe(v.nullable(v.string()), v.description('Custom URL slug')),
  }),
)

export type SharedLinkEditDto = v.InferOutput<typeof SharedLinkEditDtoSchema>

export const SharedLinkLoginDtoSchema = v.object({
  password: v.pipe(
    v.string(),
    v.description('Shared link password'),
    v.metadata({ examples: ['password'] }),
  ),
})

export type SharedLinkLoginDto = v.InferOutput<typeof SharedLinkLoginDtoSchema>

export const SharedLinkResponseDtoSchema = v.pipe(
  v.object({
    album: v.optional(AlbumResponseDtoSchema),
    allowDownload: v.pipe(v.boolean(), v.description('Allow downloads')),
    allowUpload: v.pipe(v.boolean(), v.description('Allow uploads')),
    assets: v.array(AssetResponseDtoSchema),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('Link description')),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Expiration date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Shared link ID'),
    ),
    key: v.pipe(v.string(), v.description('Encryption key (base64url)')),
    password: v.pipe(v.nullable(v.string()), v.description('Has password')),
    showMetadata: v.pipe(v.boolean(), v.description('Show metadata')),
    slug: v.pipe(v.nullable(v.string()), v.description('Custom URL slug')),
    type: SharedLinkTypeSchema,
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Owner user ID'),
    ),
  }),
  v.description('Shared link response'),
)

export type SharedLinkResponseDto = v.InferOutput<typeof SharedLinkResponseDtoSchema>

export const SharedLinksResponseSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether shared links are enabled')),
  sidebarWeb: v.pipe(v.boolean(), v.description('Whether shared links appear in web sidebar')),
})

export type SharedLinksResponse = v.InferOutput<typeof SharedLinksResponseSchema>

export const SharedLinksUpdateSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether shared links are enabled')),
    sidebarWeb: v.pipe(v.boolean(), v.description('Whether shared links appear in web sidebar')),
  }),
)

export type SharedLinksUpdate = v.InferOutput<typeof SharedLinksUpdateSchema>

export const SharingDirectionSchema = v.pipe(
  v.picklist(['shared-by', 'shared-with']),
  v.description('Sharing direction'),
)

export type SharingDirection = v.InferOutput<typeof SharingDirectionSchema>

export const SignUpDtoSchema = v.object({
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
    v.metadata({ examples: ['testuser@email.com'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('User name'),
    v.metadata({ examples: ['Admin'] }),
  ),
  password: v.pipe(
    v.string(),
    v.description('User password'),
    v.metadata({ examples: ['password'] }),
  ),
})

export type SignUpDto = v.InferOutput<typeof SignUpDtoSchema>

export const SmartSearchDtoSchema = v.object({
  albumIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by album IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by city name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by country name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  createdAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  createdBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  filter: v.optional(SearchFilterSchema),
  isEncoded: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by encoded status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isFavorite: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by favorite status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isMotion: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by motion photo status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isNotInAlbum: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter assets not in any album'),
      v.metadata({ deprecated: true }),
    ),
  ),
  isOffline: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Filter by offline status'),
      v.metadata({ deprecated: true }),
    ),
  ),
  language: v.optional(v.pipe(v.string(), v.description('Search language code'))),
  lensModel: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by lens model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  libraryId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Library ID to filter by'),
      v.metadata({ deprecated: true }),
    ),
  ),
  make: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera make'),
      v.metadata({ deprecated: true }),
    ),
  ),
  model: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera model'),
      v.metadata({ deprecated: true }),
    ),
  ),
  ocr: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter by OCR text content'),
      v.metadata({ deprecated: true }),
    ),
  ),
  page: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
      v.description('Page number'),
      v.metadata({ deprecated: true }),
    ),
  ),
  personIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by person IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  query: v.optional(v.pipe(v.string(), v.description('Natural language search query'))),
  queryAssetId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Asset ID to use as search reference'),
    ),
  ),
  rating: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))),
      v.description('Filter by rating [1-5], or null for unrated'),
      v.metadata({ deprecated: true }),
    ),
  ),
  size: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
    v.description('Number of results to return'),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Filter by state/province name'),
      v.metadata({ deprecated: true }),
    ),
  ),
  tagIds: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
      v.description('Filter by tag IDs'),
      v.metadata({ deprecated: true }),
    ),
  ),
  takenAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  takenBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  trashedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  trashedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  type: v.optional(v.pipe(AssetTypeEnumSchema, v.metadata({ deprecated: true }))),
  updatedAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  updatedBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
  ),
  visibility: v.optional(v.pipe(AssetVisibilitySchema, v.metadata({ deprecated: true }))),
  withDeleted: v.optional(
    v.pipe(v.boolean(), v.description('Include deleted assets'), v.metadata({ deprecated: true })),
  ),
  withExif: v.optional(v.pipe(v.boolean(), v.description('Include EXIF data in response'))),
})

export type SmartSearchDto = v.InferOutput<typeof SmartSearchDtoSchema>

export const StackCreateDtoSchema = v.object({
  assetIds: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.minLength(2),
    ),
    v.description('Asset IDs (first becomes primary, min 2)'),
  ),
})

export type StackCreateDto = v.InferOutput<typeof StackCreateDtoSchema>

export const StackResponseDtoSchema = v.pipe(
  v.object({
    assets: v.array(AssetResponseDtoSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Stack ID'),
    ),
    primaryAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Primary asset ID'),
    ),
  }),
  v.description('Stack response'),
)

export type StackResponseDto = v.InferOutput<typeof StackResponseDtoSchema>

export const StackUpdateDtoSchema = v.partial(
  v.object({
    primaryAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Primary asset ID'),
    ),
  }),
)

export type StackUpdateDto = v.InferOutput<typeof StackUpdateDtoSchema>

export const StatisticsSearchDtoSchema = v.partial(
  v.object({
    albumIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by album IDs'),
      v.metadata({ deprecated: true }),
    ),
    city: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by city name'),
      v.metadata({ deprecated: true }),
    ),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by country name'),
      v.metadata({ deprecated: true }),
    ),
    createdAfter: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    createdBefore: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by creation date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Filter by description text'),
      v.metadata({ deprecated: true }),
    ),
    filter: SearchFilterSchema,
    isEncoded: v.pipe(
      v.boolean(),
      v.description('Filter by encoded status'),
      v.metadata({ deprecated: true }),
    ),
    isFavorite: v.pipe(
      v.boolean(),
      v.description('Filter by favorite status'),
      v.metadata({ deprecated: true }),
    ),
    isMotion: v.pipe(
      v.boolean(),
      v.description('Filter by motion photo status'),
      v.metadata({ deprecated: true }),
    ),
    isNotInAlbum: v.pipe(
      v.boolean(),
      v.description('Filter assets not in any album'),
      v.metadata({ deprecated: true }),
    ),
    isOffline: v.pipe(
      v.boolean(),
      v.description('Filter by offline status'),
      v.metadata({ deprecated: true }),
    ),
    lensModel: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by lens model'),
      v.metadata({ deprecated: true }),
    ),
    libraryId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Library ID to filter by'),
      v.metadata({ deprecated: true }),
    ),
    make: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera make'),
      v.metadata({ deprecated: true }),
    ),
    model: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by camera model'),
      v.metadata({ deprecated: true }),
    ),
    ocr: v.pipe(
      v.string(),
      v.description('Filter by OCR text content'),
      v.metadata({ deprecated: true }),
    ),
    personIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Filter by person IDs'),
      v.metadata({ deprecated: true }),
    ),
    rating: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))),
      v.description('Filter by rating [1-5], or null for unrated'),
      v.metadata({ deprecated: true }),
    ),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('Filter by state/province name'),
      v.metadata({ deprecated: true }),
    ),
    tagIds: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
      v.description('Filter by tag IDs'),
      v.metadata({ deprecated: true }),
    ),
    takenAfter: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    takenBefore: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by taken date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    trashedAfter: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    trashedBefore: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by trash date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    type: v.pipe(AssetTypeEnumSchema, v.metadata({ deprecated: true })),
    updatedAfter: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (after)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    updatedBefore: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter by update date (before)'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
    ),
    visibility: v.pipe(AssetVisibilitySchema, v.metadata({ deprecated: true })),
  }),
)

export type StatisticsSearchDto = v.InferOutput<typeof StatisticsSearchDtoSchema>

export const StorageTemplatePresetDtoSchema = v.object({
  preview: v.pipe(v.string(), v.description('Example path rendered from the preset')),
  template: v.pipe(v.string(), v.description('Preset storage template')),
})

export type StorageTemplatePresetDto = v.InferOutput<typeof StorageTemplatePresetDtoSchema>

export const StorageTemplateOptionsResponseDtoSchema = v.object({
  dayOptions: v.pipe(
    v.array(v.string()),
    v.description('Available day format options for storage template'),
  ),
  hourOptions: v.pipe(
    v.array(v.string()),
    v.description('Available hour format options for storage template'),
  ),
  minuteOptions: v.pipe(
    v.array(v.string()),
    v.description('Available minute format options for storage template'),
  ),
  monthOptions: v.pipe(
    v.array(v.string()),
    v.description('Available month format options for storage template'),
  ),
  presets: v.pipe(
    v.array(StorageTemplatePresetDtoSchema),
    v.description('Preset storage templates with an example path'),
  ),
  secondOptions: v.pipe(
    v.array(v.string()),
    v.description('Available second format options for storage template'),
  ),
  weekOptions: v.pipe(
    v.array(v.string()),
    v.description('Available week format options for storage template'),
  ),
  yearOptions: v.pipe(
    v.array(v.string()),
    v.description('Available year format options for storage template'),
  ),
})

export type StorageTemplateOptionsResponseDto = v.InferOutput<
  typeof StorageTemplateOptionsResponseDtoSchema
>

export const StorageTemplatePreviewDtoSchema = v.object({
  template: v.pipe(v.string(), v.description('Storage template')),
})

export type StorageTemplatePreviewDto = v.InferOutput<typeof StorageTemplatePreviewDtoSchema>

export const StorageTemplatePreviewResponseDtoSchema = v.object({
  preview: v.pipe(v.string(), v.description('Example path rendered from the template')),
})

export type StorageTemplatePreviewResponseDto = v.InferOutput<
  typeof StorageTemplatePreviewResponseDtoSchema
>

export const SyncEntityTypeSchema = v.pipe(
  v.picklist([
    'AuthUserV1',
    'AuthUserV2',
    'UserV1',
    'UserDeleteV1',
    'AssetV1',
    'AssetV2',
    'AssetDeleteV1',
    'AssetExifV1',
    'AssetEditV1',
    'AssetEditDeleteV1',
    'AssetMetadataV1',
    'AssetMetadataDeleteV1',
    'AssetOcrV1',
    'AssetOcrDeleteV1',
    'PartnerV1',
    'PartnerDeleteV1',
    'PartnerAssetV1',
    'PartnerAssetV2',
    'PartnerAssetBackfillV1',
    'PartnerAssetBackfillV2',
    'PartnerAssetDeleteV1',
    'PartnerAssetExifV1',
    'PartnerAssetExifBackfillV1',
    'PartnerStackBackfillV1',
    'PartnerStackDeleteV1',
    'PartnerStackV1',
    'AlbumV1',
    'AlbumV2',
    'AlbumDeleteV1',
    'AlbumUserV1',
    'AlbumUserBackfillV1',
    'AlbumUserDeleteV1',
    'AlbumAssetCreateV1',
    'AlbumAssetCreateV2',
    'AlbumAssetUpdateV1',
    'AlbumAssetUpdateV2',
    'AlbumAssetBackfillV1',
    'AlbumAssetBackfillV2',
    'AlbumAssetExifCreateV1',
    'AlbumAssetExifUpdateV1',
    'AlbumAssetExifBackfillV1',
    'AlbumToAssetV1',
    'AlbumToAssetDeleteV1',
    'AlbumToAssetBackfillV1',
    'MemoryV1',
    'MemoryV2',
    'MemoryDeleteV1',
    'MemoryToAssetV1',
    'MemoryToAssetV2',
    'MemoryToAssetDeleteV1',
    'StackV1',
    'StackDeleteV1',
    'PersonV1',
    'PersonDeleteV1',
    'AssetFaceV1',
    'AssetFaceV2',
    'AssetFaceV3',
    'AssetFaceDeleteV1',
    'UserMetadataV1',
    'UserMetadataDeleteV1',
    'SyncAckV1',
    'SyncResetV1',
    'SyncCompleteV1',
    'SyncPendingResetV1',
  ]),
  v.description('Sync entity type'),
)

export type SyncEntityType = v.InferOutput<typeof SyncEntityTypeSchema>

export const SyncAckDeleteDtoSchema = v.partial(
  v.object({
    types: v.pipe(
      v.array(SyncEntityTypeSchema),
      v.description('Sync entity types to delete acks for'),
    ),
  }),
)

export type SyncAckDeleteDto = v.InferOutput<typeof SyncAckDeleteDtoSchema>

export const SyncAckDtoSchema = v.object({
  ack: v.pipe(v.string(), v.description('Acknowledgment ID')),
  type: SyncEntityTypeSchema,
})

export type SyncAckDto = v.InferOutput<typeof SyncAckDtoSchema>

export const SyncAckSetDtoSchema = v.object({
  acks: v.pipe(
    v.pipe(v.array(v.string()), v.maxLength(1000)),
    v.description('Acknowledgment IDs (max 1000)'),
  ),
})

export type SyncAckSetDto = v.InferOutput<typeof SyncAckSetDtoSchema>

export const SyncAckV1Schema = v.partial(v.object({}))

export type SyncAckV1 = v.InferOutput<typeof SyncAckV1Schema>

export const SyncAlbumDeleteV1Schema = v.object({
  albumId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
})

export type SyncAlbumDeleteV1 = v.InferOutput<typeof SyncAlbumDeleteV1Schema>

export const SyncAlbumToAssetDeleteV1Schema = v.object({
  albumId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
})

export type SyncAlbumToAssetDeleteV1 = v.InferOutput<typeof SyncAlbumToAssetDeleteV1Schema>

export const SyncAlbumToAssetV1Schema = v.object({
  albumId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
})

export type SyncAlbumToAssetV1 = v.InferOutput<typeof SyncAlbumToAssetV1Schema>

export const SyncAlbumUserDeleteV1Schema = v.object({
  albumId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type SyncAlbumUserDeleteV1 = v.InferOutput<typeof SyncAlbumUserDeleteV1Schema>

export const SyncAlbumUserV1Schema = v.object({
  albumId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  role: AlbumUserRoleSchema,
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type SyncAlbumUserV1 = v.InferOutput<typeof SyncAlbumUserV1Schema>

export const SyncAlbumV1Schema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  description: v.pipe(v.string(), v.description('Album description')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  isActivityEnabled: v.pipe(v.boolean(), v.description('Is activity enabled')),
  name: v.pipe(v.string(), v.description('Album name')),
  order: AssetOrderSchema,
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  thumbnailAssetId: v.pipe(v.nullable(v.string()), v.description('Thumbnail asset ID')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncAlbumV1 = v.InferOutput<typeof SyncAlbumV1Schema>

export const SyncAlbumV2Schema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  description: v.pipe(v.string(), v.description('Album description')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Album ID'),
  ),
  isActivityEnabled: v.pipe(v.boolean(), v.description('Is activity enabled')),
  name: v.pipe(v.string(), v.description('Album name')),
  order: AssetOrderSchema,
  thumbnailAssetId: v.pipe(v.nullable(v.string()), v.description('Thumbnail asset ID')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncAlbumV2 = v.InferOutput<typeof SyncAlbumV2Schema>

export const SyncAssetDeleteV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
})

export type SyncAssetDeleteV1 = v.InferOutput<typeof SyncAssetDeleteV1Schema>

export const SyncAssetEditDeleteV1Schema = v.object({
  editId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Edit ID'),
  ),
})

export type SyncAssetEditDeleteV1 = v.InferOutput<typeof SyncAssetEditDeleteV1Schema>

export const SyncAssetEditV1Schema = v.object({
  action: AssetEditActionSchema,
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Edit ID'),
  ),
  parameters: v.pipe(v.record(v.string(), v.any()), v.description('Edit parameters')),
  sequence: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Edit sequence'),
  ),
})

export type SyncAssetEditV1 = v.InferOutput<typeof SyncAssetEditV1Schema>

export const SyncAssetExifV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  city: v.pipe(v.nullable(v.string()), v.description('City')),
  country: v.pipe(v.nullable(v.string()), v.description('Country')),
  dateTimeOriginal: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Date time original'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  description: v.pipe(v.nullable(v.string()), v.description('Description')),
  exifImageHeight: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Exif image height'),
  ),
  exifImageWidth: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Exif image width'),
  ),
  exposureTime: v.pipe(v.nullable(v.string()), v.description('Exposure time')),
  fNumber: v.pipe(v.nullable(v.number()), v.description('F number')),
  fileSizeInByte: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('File size in byte'),
  ),
  focalLength: v.pipe(v.nullable(v.number()), v.description('Focal length')),
  fps: v.pipe(v.nullable(v.number()), v.description('FPS')),
  iso: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('ISO'),
  ),
  latitude: v.pipe(v.nullable(v.number()), v.description('Latitude')),
  lensModel: v.pipe(v.nullable(v.string()), v.description('Lens model')),
  longitude: v.pipe(v.nullable(v.number()), v.description('Longitude')),
  make: v.pipe(v.nullable(v.string()), v.description('Make')),
  model: v.pipe(v.nullable(v.string()), v.description('Model')),
  modifyDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Modify date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  orientation: v.pipe(v.nullable(v.string()), v.description('Orientation')),
  profileDescription: v.pipe(v.nullable(v.string()), v.description('Profile description')),
  projectionType: v.pipe(v.nullable(v.string()), v.description('Projection type')),
  rating: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Rating'),
  ),
  state: v.pipe(v.nullable(v.string()), v.description('State')),
  timeZone: v.pipe(v.nullable(v.string()), v.description('Time zone')),
})

export type SyncAssetExifV1 = v.InferOutput<typeof SyncAssetExifV1Schema>

export const SyncAssetFaceDeleteV1Schema = v.object({
  assetFaceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset face ID'),
  ),
})

export type SyncAssetFaceDeleteV1 = v.InferOutput<typeof SyncAssetFaceDeleteV1Schema>

export const SyncAssetFaceV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  boundingBoxX1: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box X1'),
  ),
  boundingBoxX2: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box X2'),
  ),
  boundingBoxY1: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box Y1'),
  ),
  boundingBoxY2: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box Y2'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset face ID'),
  ),
  imageHeight: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image height'),
  ),
  imageWidth: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image width'),
  ),
  personId: v.pipe(v.nullable(v.string()), v.description('Person ID')),
  sourceType: v.pipe(v.string(), v.description('Source type')),
})

export type SyncAssetFaceV1 = v.InferOutput<typeof SyncAssetFaceV1Schema>

export const SyncAssetFaceV3Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  boundingBoxX1: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box X1'),
  ),
  boundingBoxX2: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box X2'),
  ),
  boundingBoxY1: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box Y1'),
  ),
  boundingBoxY2: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Bounding box Y2'),
  ),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Face deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset face ID'),
  ),
  imageHeight: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image height'),
  ),
  imageWidth: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Image width'),
  ),
  isVisible: v.pipe(v.boolean(), v.description('Is the face visible in the asset')),
  personId: v.pipe(v.nullable(v.string()), v.description('Person ID')),
  sourceType: v.pipe(v.string(), v.description('Source type')),
})

export type SyncAssetFaceV3 = v.InferOutput<typeof SyncAssetFaceV3Schema>

export const SyncAssetMetadataDeleteV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  key: v.pipe(v.string(), v.description('Key')),
})

export type SyncAssetMetadataDeleteV1 = v.InferOutput<typeof SyncAssetMetadataDeleteV1Schema>

export const SyncAssetMetadataV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  key: v.pipe(v.string(), v.description('Key')),
  value: v.pipe(v.record(v.string(), v.any()), v.description('Value')),
})

export type SyncAssetMetadataV1 = v.InferOutput<typeof SyncAssetMetadataV1Schema>

export const SyncAssetOcrDeleteV1Schema = v.object({
  assetId: v.pipe(v.string(), v.description('Original asset ID of the deleted OCR entry')),
  deletedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the OCR entry was deleted'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(v.string(), v.description('Audit row ID of the deleted OCR entry')),
})

export type SyncAssetOcrDeleteV1 = v.InferOutput<typeof SyncAssetOcrDeleteV1Schema>

export const SyncAssetOcrV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  boxScore: v.pipe(v.number(), v.description('Confidence score of the bounding box')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('OCR entry ID'),
  ),
  isVisible: v.pipe(v.boolean(), v.description('Whether the OCR entry is visible')),
  text: v.pipe(v.string(), v.description('Recognized text content')),
  textScore: v.pipe(v.number(), v.description('Confidence score of the recognized text')),
  x1: v.pipe(v.number(), v.description('Top-left X coordinate (normalized 0–1)')),
  x2: v.pipe(v.number(), v.description('Top-right X coordinate (normalized 0–1)')),
  x3: v.pipe(v.number(), v.description('Bottom-right X coordinate (normalized 0–1)')),
  x4: v.pipe(v.number(), v.description('Bottom-left X coordinate (normalized 0–1)')),
  y1: v.pipe(v.number(), v.description('Top-left Y coordinate (normalized 0–1)')),
  y2: v.pipe(v.number(), v.description('Top-right Y coordinate (normalized 0–1)')),
  y3: v.pipe(v.number(), v.description('Bottom-right Y coordinate (normalized 0–1)')),
  y4: v.pipe(v.number(), v.description('Bottom-left Y coordinate (normalized 0–1)')),
})

export type SyncAssetOcrV1 = v.InferOutput<typeof SyncAssetOcrV1Schema>

export const SyncAssetV1Schema = v.object({
  checksum: v.pipe(v.string(), v.description('Checksum')),
  createdAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Uploaded to Immich at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  duration: v.pipe(v.nullable(v.string()), v.description('Duration')),
  fileCreatedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('File created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  fileModifiedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('File modified at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  height: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Asset height'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  isEdited: v.pipe(v.boolean(), v.description('Is edited')),
  isFavorite: v.pipe(v.boolean(), v.description('Is favorite')),
  libraryId: v.pipe(v.nullable(v.string()), v.description('Library ID')),
  livePhotoVideoId: v.pipe(v.nullable(v.string()), v.description('Live photo video ID')),
  localDateTime: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Local date time'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  originalFileName: v.pipe(v.string(), v.description('Original file name')),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  stackId: v.pipe(v.nullable(v.string()), v.description('Stack ID')),
  thumbhash: v.pipe(v.nullable(v.string()), v.description('Thumbhash')),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Asset width'),
  ),
})

export type SyncAssetV1 = v.InferOutput<typeof SyncAssetV1Schema>

export const SyncAssetV2Schema = v.object({
  checksum: v.pipe(v.string(), v.description('Checksum')),
  createdAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Uploaded to Immich at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  duration: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    v.description('Duration'),
  ),
  fileCreatedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('File created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  fileModifiedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('File modified at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  height: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Asset height'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  isEdited: v.pipe(v.boolean(), v.description('Is edited')),
  isFavorite: v.pipe(v.boolean(), v.description('Is favorite')),
  libraryId: v.pipe(v.nullable(v.string()), v.description('Library ID')),
  livePhotoVideoId: v.pipe(v.nullable(v.string()), v.description('Live photo video ID')),
  localDateTime: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Local date time'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  originalFileName: v.pipe(v.string(), v.description('Original file name')),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  stackId: v.pipe(v.nullable(v.string()), v.description('Stack ID')),
  thumbhash: v.pipe(v.nullable(v.string()), v.description('Thumbhash')),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Asset width'),
  ),
})

export type SyncAssetV2 = v.InferOutput<typeof SyncAssetV2Schema>

export const SyncAuthUserV1Schema = v.object({
  avatarColor: v.optional(v.union([UserAvatarColorSchema, v.null()])),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('User deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  email: v.pipe(v.string(), v.description('User email')),
  hasProfileImage: v.pipe(v.boolean(), v.description('User has profile image')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  isAdmin: v.pipe(v.boolean(), v.description('User is admin')),
  name: v.pipe(v.string(), v.description('User name')),
  oauthId: v.pipe(v.string(), v.description('User OAuth ID')),
  pinCode: v.pipe(v.nullable(v.string()), v.description('User pin code')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('User profile changed at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  quotaSizeInBytes: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Quota size in bytes'),
  ),
  quotaUsageInBytes: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Quota usage in bytes'),
  ),
  storageLabel: v.pipe(v.nullable(v.string()), v.description('User storage label')),
})

export type SyncAuthUserV1 = v.InferOutput<typeof SyncAuthUserV1Schema>

export const SyncAuthUserV2Schema = v.object({
  avatarColor: v.optional(v.union([UserAvatarColorSchema, v.null()])),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('User deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  email: v.pipe(v.string(), v.description('User email')),
  hasProfileImage: v.pipe(v.boolean(), v.description('User has profile image')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  isAdmin: v.pipe(v.boolean(), v.description('User is admin')),
  name: v.pipe(v.string(), v.description('User name')),
  oauthId: v.pipe(v.nullable(v.string()), v.description('User OAuth ID')),
  pinCode: v.pipe(v.nullable(v.string()), v.description('User pin code')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('User profile changed at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  quotaSizeInBytes: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('Quota size in bytes'),
  ),
  quotaUsageInBytes: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Quota usage in bytes'),
  ),
  storageLabel: v.pipe(v.nullable(v.string()), v.description('User storage label')),
})

export type SyncAuthUserV2 = v.InferOutput<typeof SyncAuthUserV2Schema>

export const SyncCompleteV1Schema = v.partial(v.object({}))

export type SyncCompleteV1 = v.InferOutput<typeof SyncCompleteV1Schema>

export const SyncMemoryAssetDeleteV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  memoryId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
})

export type SyncMemoryAssetDeleteV1 = v.InferOutput<typeof SyncMemoryAssetDeleteV1Schema>

export const SyncMemoryAssetV1Schema = v.object({
  assetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Asset ID'),
  ),
  memoryId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
})

export type SyncMemoryAssetV1 = v.InferOutput<typeof SyncMemoryAssetV1Schema>

export const SyncMemoryDeleteV1Schema = v.object({
  memoryId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
})

export type SyncMemoryDeleteV1 = v.InferOutput<typeof SyncMemoryDeleteV1Schema>

export const SyncMemoryV1Schema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  data: v.pipe(v.record(v.string(), v.any()), v.description('Data')),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  hideAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Hide at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
  isSaved: v.pipe(v.boolean(), v.description('Is saved')),
  memoryAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Memory at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  seenAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Seen at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  showAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Show at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  type: MemoryTypeV1Schema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncMemoryV1 = v.InferOutput<typeof SyncMemoryV1Schema>

export const SyncMemoryV2Schema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  data: v.pipe(v.record(v.string(), v.any()), v.description('Data')),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  hideAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Hide at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Memory ID'),
  ),
  isSaved: v.pipe(v.boolean(), v.description('Is saved')),
  memoryAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Memory at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  seenAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Seen at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  showAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Show at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  type: MemoryTypeSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncMemoryV2 = v.InferOutput<typeof SyncMemoryV2Schema>

export const SyncPartnerDeleteV1Schema = v.object({
  sharedById: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Shared by ID'),
  ),
  sharedWithId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Shared with ID'),
  ),
})

export type SyncPartnerDeleteV1 = v.InferOutput<typeof SyncPartnerDeleteV1Schema>

export const SyncPartnerV1Schema = v.object({
  inTimeline: v.pipe(v.boolean(), v.description('In timeline')),
  sharedById: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Shared by ID'),
  ),
  sharedWithId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Shared with ID'),
  ),
})

export type SyncPartnerV1 = v.InferOutput<typeof SyncPartnerV1Schema>

export const SyncRequestTypeSchema = v.pipe(
  v.picklist([
    'AlbumsV2',
    'AlbumUsersV1',
    'AlbumToAssetsV1',
    'AlbumAssetsV2',
    'AlbumAssetExifsV1',
    'AssetsV2',
    'AssetExifsV1',
    'AssetEditsV1',
    'AssetMetadataV1',
    'AssetOcrV1',
    'AuthUsersV1',
    'AuthUsersV2',
    'MemoriesV1',
    'MemoriesV2',
    'MemoryToAssetsV1',
    'MemoryToAssetsV2',
    'PartnersV1',
    'PartnerAssetsV2',
    'PartnerAssetExifsV1',
    'PartnerStacksV1',
    'StacksV1',
    'UsersV1',
    'PeopleV1',
    'AssetFacesV2',
    'AssetFacesV3',
    'UserMetadataV1',
    'PendingResetV1',
  ]),
  v.description('Sync request type'),
)

export type SyncRequestType = v.InferOutput<typeof SyncRequestTypeSchema>

export const SyncPendingResetV1Schema = v.object({
  type: v.pipe(SyncRequestTypeSchema, v.description('Sync request type to reset')),
})

export type SyncPendingResetV1 = v.InferOutput<typeof SyncPendingResetV1Schema>

export const SyncPersonDeleteV1Schema = v.object({
  personId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
})

export type SyncPersonDeleteV1 = v.InferOutput<typeof SyncPersonDeleteV1Schema>

export const SyncPersonV1Schema = v.object({
  birthDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Birth date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  color: v.pipe(v.nullable(v.string()), v.description('Color')),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  faceAssetId: v.pipe(v.nullable(v.string()), v.description('Face asset ID')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Person ID'),
  ),
  isFavorite: v.pipe(v.boolean(), v.description('Is favorite')),
  isHidden: v.pipe(v.boolean(), v.description('Is hidden')),
  name: v.pipe(v.string(), v.description('Person name')),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncPersonV1 = v.InferOutput<typeof SyncPersonV1Schema>

export const SyncResetV1Schema = v.partial(v.object({}))

export type SyncResetV1 = v.InferOutput<typeof SyncResetV1Schema>

export const SyncStackDeleteV1Schema = v.object({
  stackId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Stack ID'),
  ),
})

export type SyncStackDeleteV1 = v.InferOutput<typeof SyncStackDeleteV1Schema>

export const SyncStackV1Schema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Stack ID'),
  ),
  ownerId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Owner ID'),
  ),
  primaryAssetId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Primary asset ID'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Updated at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncStackV1 = v.InferOutput<typeof SyncStackV1Schema>

export const SyncStreamDtoSchema = v.object({
  reset: v.optional(v.pipe(v.boolean(), v.description('Reset sync state'))),
  types: v.pipe(v.array(SyncRequestTypeSchema), v.description('Sync request types')),
})

export type SyncStreamDto = v.InferOutput<typeof SyncStreamDtoSchema>

export const SyncUserDeleteV1Schema = v.object({
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type SyncUserDeleteV1 = v.InferOutput<typeof SyncUserDeleteV1Schema>

export const UserMetadataKeySchema = v.pipe(
  v.picklist(['preferences', 'license', 'onboarding']),
  v.description('User metadata key'),
)

export type UserMetadataKey = v.InferOutput<typeof UserMetadataKeySchema>

export const SyncUserMetadataDeleteV1Schema = v.object({
  key: UserMetadataKeySchema,
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
})

export type SyncUserMetadataDeleteV1 = v.InferOutput<typeof SyncUserMetadataDeleteV1Schema>

export const SyncUserMetadataV1Schema = v.object({
  key: UserMetadataKeySchema,
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  value: v.pipe(v.record(v.string(), v.any()), v.description('User metadata value')),
})

export type SyncUserMetadataV1 = v.InferOutput<typeof SyncUserMetadataV1Schema>

export const SyncUserV1Schema = v.object({
  avatarColor: v.optional(v.union([UserAvatarColorSchema, v.null()])),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('User deleted at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  email: v.pipe(v.string(), v.description('User email')),
  hasProfileImage: v.pipe(v.boolean(), v.description('User has profile image')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  name: v.pipe(v.string(), v.description('User name')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('User profile changed at'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type SyncUserV1 = v.InferOutput<typeof SyncUserV1Schema>

export const SystemConfigTemplateStorageOptionDtoSchema = v.object({
  dayOptions: v.pipe(
    v.array(v.string()),
    v.description('Available day format options for storage template'),
  ),
  hourOptions: v.pipe(
    v.array(v.string()),
    v.description('Available hour format options for storage template'),
  ),
  minuteOptions: v.pipe(
    v.array(v.string()),
    v.description('Available minute format options for storage template'),
  ),
  monthOptions: v.pipe(
    v.array(v.string()),
    v.description('Available month format options for storage template'),
  ),
  presetOptions: v.pipe(v.array(v.string()), v.description('Available preset template options')),
  secondOptions: v.pipe(
    v.array(v.string()),
    v.description('Available second format options for storage template'),
  ),
  weekOptions: v.pipe(
    v.array(v.string()),
    v.description('Available week format options for storage template'),
  ),
  yearOptions: v.pipe(
    v.array(v.string()),
    v.description('Available year format options for storage template'),
  ),
})

export type SystemConfigTemplateStorageOptionDto = v.InferOutput<
  typeof SystemConfigTemplateStorageOptionDtoSchema
>

export const TagBulkAssetsDtoSchema = v.object({
  assetIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Asset IDs'),
  ),
  tagIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    v.description('Tag IDs'),
  ),
})

export type TagBulkAssetsDto = v.InferOutput<typeof TagBulkAssetsDtoSchema>

export const TagBulkAssetsResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of assets tagged'),
  ),
})

export type TagBulkAssetsResponseDto = v.InferOutput<typeof TagBulkAssetsResponseDtoSchema>

export const TagCreateDtoSchema = v.object({
  color: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
        ),
      ),
      v.description('Tag color (hex)'),
    ),
  ),
  name: v.pipe(v.pipe(v.string(), v.regex(/^[^\/]*$/)), v.description('Tag name')),
  parentId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Parent tag ID'),
    ),
  ),
})

export type TagCreateDto = v.InferOutput<typeof TagCreateDtoSchema>

export const TagUpdateDtoSchema = v.partial(
  v.object({
    color: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
        ),
      ),
      v.description('Tag color (hex)'),
    ),
    name: v.pipe(v.pipe(v.string(), v.regex(/^[^\/]*$/)), v.description('Tag name')),
  }),
)

export type TagUpdateDto = v.InferOutput<typeof TagUpdateDtoSchema>

export const TagUpsertDtoSchema = v.object({
  tags: v.pipe(v.array(v.string()), v.description('Tag names to upsert')),
})

export type TagUpsertDto = v.InferOutput<typeof TagUpsertDtoSchema>

export const TagsResponseSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether tags are enabled')),
  sidebarWeb: v.pipe(v.boolean(), v.description('Whether tags appear in web sidebar')),
})

export type TagsResponse = v.InferOutput<typeof TagsResponseSchema>

export const TagsUpdateSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether tags are enabled')),
    sidebarWeb: v.pipe(v.boolean(), v.description('Whether tags appear in web sidebar')),
  }),
)

export type TagsUpdate = v.InferOutput<typeof TagsUpdateSchema>

export const TemplateDtoSchema = v.object({
  template: v.pipe(v.string(), v.description('Template name')),
})

export type TemplateDto = v.InferOutput<typeof TemplateDtoSchema>

export const TemplateResponseDtoSchema = v.object({
  html: v.pipe(v.string(), v.description('Template HTML content')),
  name: v.pipe(v.string(), v.description('Template name')),
})

export type TemplateResponseDto = v.InferOutput<typeof TemplateResponseDtoSchema>

export const TestEmailResponseDtoSchema = v.object({
  messageId: v.pipe(v.string(), v.description('Email message ID')),
})

export type TestEmailResponseDto = v.InferOutput<typeof TestEmailResponseDtoSchema>

export const TimeBucketAssetResponseDtoSchema = v.object({
  city: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('Array of city names extracted from EXIF GPS data'),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description('Array of country names extracted from EXIF GPS data'),
    ),
  ),
  createdAt: v.pipe(
    v.array(v.string()),
    v.description('Array of UTC timestamps when each asset was originally uploaded to Immich'),
  ),
  duration: v.pipe(
    v.array(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)))),
    v.description('Array of video/gif durations in milliseconds (null for static images)'),
  ),
  fileCreatedAt: v.pipe(
    v.array(v.string()),
    v.description('Array of file creation timestamps in UTC'),
  ),
  id: v.pipe(v.array(v.string()), v.description('Array of asset IDs in the time bucket')),
  isFavorite: v.pipe(
    v.array(v.boolean()),
    v.description('Array indicating whether each asset is favorited'),
  ),
  isImage: v.pipe(
    v.array(v.boolean()),
    v.description('Array indicating whether each asset is an image (false for videos)'),
  ),
  isTrashed: v.pipe(
    v.array(v.boolean()),
    v.description('Array indicating whether each asset is in the trash'),
  ),
  latitude: v.optional(
    v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Array of latitude coordinates extracted from EXIF GPS data'),
    ),
  ),
  livePhotoVideoId: v.pipe(
    v.array(v.nullable(v.string())),
    v.description('Array of live photo video asset IDs (null for non-live photos)'),
  ),
  localOffsetHours: v.pipe(
    v.array(v.number()),
    v.description(
      "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
    ),
  ),
  longitude: v.optional(
    v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Array of longitude coordinates extracted from EXIF GPS data'),
    ),
  ),
  ownerId: v.pipe(v.array(v.string()), v.description('Array of owner IDs for each asset')),
  projectionType: v.pipe(
    v.array(v.nullable(v.string())),
    v.description(
      'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
    ),
  ),
  ratio: v.pipe(
    v.array(v.number()),
    v.description('Array of aspect ratios (width/height) for each asset'),
  ),
  stack: v.optional(
    v.pipe(
      v.array(v.nullable(v.pipe(v.array(v.string()), v.length(2)))),
      v.description(
        'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
      ),
    ),
  ),
  thumbhash: v.pipe(
    v.array(v.nullable(v.string())),
    v.description('Array of BlurHash strings for generating asset previews (base64 encoded)'),
  ),
  visibility: v.pipe(
    v.array(AssetVisibilitySchema),
    v.description(
      'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
    ),
  ),
})

export type TimeBucketAssetResponseDto = v.InferOutput<typeof TimeBucketAssetResponseDtoSchema>

export const TimeBucketsResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of assets in this time bucket'),
    v.metadata({ examples: [42] }),
  ),
  timeBucket: v.pipe(
    v.string(),
    v.description(
      'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
    ),
    v.metadata({ examples: ['2024-01-01'] }),
  ),
})

export type TimeBucketsResponseDto = v.InferOutput<typeof TimeBucketsResponseDtoSchema>

export const TrashResponseDtoSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    v.description('Number of items in trash'),
  ),
})

export type TrashResponseDto = v.InferOutput<typeof TrashResponseDtoSchema>

export const UpdateAlbumDtoSchema = v.partial(
  v.object({
    albumName: v.pipe(v.string(), v.description('Album name')),
    albumThumbnailAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Album thumbnail asset ID'),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('Album description')),
    isActivityEnabled: v.pipe(v.boolean(), v.description('Enable activity feed')),
    order: AssetOrderSchema,
  }),
)

export type UpdateAlbumDto = v.InferOutput<typeof UpdateAlbumDtoSchema>

export const UpdateAlbumUserDtoSchema = v.object({ role: AlbumUserRoleSchema })

export type UpdateAlbumUserDto = v.InferOutput<typeof UpdateAlbumUserDtoSchema>

export const UpdateAssetDtoSchema = v.partial(
  v.object({
    dateTimeOriginal: v.pipe(v.string(), v.description('Original date and time')),
    description: v.pipe(v.nullable(v.string()), v.description('Asset description')),
    isFavorite: v.pipe(v.boolean(), v.description('Mark as favorite')),
    latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
      v.description('Latitude coordinate'),
    ),
    livePhotoVideoId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      v.description('Live photo video ID'),
    ),
    longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
      v.description('Longitude coordinate'),
    ),
    rating: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(5))),
      v.description('Rating in range [1-5] (starred), -1 (rejected), or null (unrated)'),
    ),
    visibility: AssetVisibilitySchema,
  }),
)

export type UpdateAssetDto = v.InferOutput<typeof UpdateAssetDtoSchema>

export const UpdateLibraryDtoSchema = v.partial(
  v.object({
    exclusionPatterns: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(128)),
      v.description('Exclusion patterns (max 128)'),
    ),
    importPaths: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(128)),
      v.description('Import paths (max 128)'),
    ),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Library name')),
  }),
)

export type UpdateLibraryDto = v.InferOutput<typeof UpdateLibraryDtoSchema>

export const UserAdminCreateDtoSchema = v.object({
  avatarColor: v.optional(v.union([UserAvatarColorSchema, v.null()])),
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
  ),
  isAdmin: v.optional(v.pipe(v.boolean(), v.description('Grant admin privileges'))),
  name: v.pipe(v.nullable(v.string()), v.description('User name')),
  notify: v.optional(v.pipe(v.boolean(), v.description('Send notification email'))),
  password: v.pipe(v.string(), v.description('User password')),
  pinCode: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d{6}$/))),
      v.description('PIN code'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  quotaSizeInBytes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
      v.description('Storage quota in bytes'),
    ),
  ),
  shouldChangePassword: v.optional(
    v.pipe(v.boolean(), v.description('Require password change on next login')),
  ),
  storageLabel: v.optional(v.pipe(v.nullable(v.string()), v.description('Storage label'))),
})

export type UserAdminCreateDto = v.InferOutput<typeof UserAdminCreateDtoSchema>

export const UserAdminDeleteDtoSchema = v.partial(
  v.object({ force: v.pipe(v.boolean(), v.description('Force delete even if user has assets')) }),
)

export type UserAdminDeleteDto = v.InferOutput<typeof UserAdminDeleteDtoSchema>

export const UserStatusSchema = v.pipe(
  v.picklist(['active', 'removing', 'deleted']),
  v.description('User status'),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const UserAdminResponseDtoSchema = v.object({
  avatarColor: UserAvatarColorSchema,
  clusterGroupId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Cluster group the user is a member of'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  deletedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Deletion date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  email: v.pipe(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ),
    v.description('User email'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('User ID'),
  ),
  isAdmin: v.pipe(v.boolean(), v.description('Is admin user')),
  license: v.union([UserLicenseSchema, v.null()]),
  name: v.pipe(v.nullable(v.string()), v.description('User name')),
  oauthId: v.pipe(v.nullable(v.string()), v.description('OAuth ID')),
  profileChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Profile change date'),
  ),
  profileImagePath: v.pipe(v.nullable(v.string()), v.description('Profile image path')),
  quotaSizeInBytes: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Storage quota in bytes'),
  ),
  quotaUsageInBytes: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
    v.description('Storage usage in bytes'),
  ),
  shouldChangePassword: v.pipe(v.boolean(), v.description('Require password change on next login')),
  status: UserStatusSchema,
  storageLabel: v.pipe(v.nullable(v.string()), v.description('Storage label')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update date'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type UserAdminResponseDto = v.InferOutput<typeof UserAdminResponseDtoSchema>

export const UserAdminUpdateDtoSchema = v.partial(
  v.object({
    avatarColor: v.union([UserAvatarColorSchema, v.null()]),
    email: v.pipe(
      v.pipe(
        v.string(),
        v.email(),
        v.regex(
          /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
        ),
      ),
      v.description('User email'),
    ),
    isAdmin: v.pipe(v.boolean(), v.description('Grant admin privileges')),
    name: v.pipe(v.nullable(v.string()), v.description('User name')),
    password: v.pipe(v.string(), v.description('User password')),
    pinCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d{6}$/))),
      v.description('PIN code'),
      v.metadata({ examples: ['123456'] }),
    ),
    quotaSizeInBytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
      v.description('Storage quota in bytes'),
    ),
    shouldChangePassword: v.pipe(
      v.boolean(),
      v.description('Require password change on next login'),
    ),
    storageLabel: v.pipe(v.nullable(v.string()), v.description('Storage label')),
  }),
)

export type UserAdminUpdateDto = v.InferOutput<typeof UserAdminUpdateDtoSchema>

export const UserConfigClipDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
})

export type UserConfigClipDto = v.InferOutput<typeof UserConfigClipDtoSchema>

export const UserConfigFFmpegRealtimeDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enable real-time HLS transcoding (alpha)')),
  resolutions: v.pipe(
    v.array(HlsVideoResolutionSchema),
    v.description('Resolutions to use for real-time HLS transcoding'),
  ),
  videoCodecs: v.pipe(
    v.array(VideoCodecSchema),
    v.description('Video codecs to use for real-time HLS transcoding'),
  ),
})

export type UserConfigFFmpegRealtimeDto = v.InferOutput<typeof UserConfigFFmpegRealtimeDtoSchema>

export const UserConfigFFmpegDtoSchema = v.object({ realtime: UserConfigFFmpegRealtimeDtoSchema })

export type UserConfigFFmpegDto = v.InferOutput<typeof UserConfigFFmpegDtoSchema>

export const UserConfigGeneratedFullsizeImageDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigGeneratedFullsizeImageDto = v.InferOutput<
  typeof UserConfigGeneratedFullsizeImageDtoSchema
>

export const UserConfigGeneratedImageDtoSchema = v.object({
  size: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Size'),
  ),
})

export type UserConfigGeneratedImageDto = v.InferOutput<typeof UserConfigGeneratedImageDtoSchema>

export const UserConfigImageDtoSchema = v.object({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export type UserConfigImageDto = v.InferOutput<typeof UserConfigImageDtoSchema>

export const UserConfigDuplicateDetectionDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
})

export type UserConfigDuplicateDetectionDto = v.InferOutput<
  typeof UserConfigDuplicateDetectionDtoSchema
>

export const UserConfigFacialRecognitionDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
  minFaces: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Minimum number of faces required for recognition'),
  ),
})

export type UserConfigFacialRecognitionDto = v.InferOutput<
  typeof UserConfigFacialRecognitionDtoSchema
>

export const UserConfigOcrDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the task is enabled')),
})

export type UserConfigOcrDto = v.InferOutput<typeof UserConfigOcrDtoSchema>

export const UserConfigMachineLearningDtoSchema = v.object({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export type UserConfigMachineLearningDto = v.InferOutput<typeof UserConfigMachineLearningDtoSchema>

export const UserConfigMapDtoSchema = v.object({
  darkStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Dark map style URL')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
  lightStyle: v.pipe(v.pipe(v.string(), v.url()), v.description('Light map style URL')),
})

export type UserConfigMapDto = v.InferOutput<typeof UserConfigMapDtoSchema>

export const UserConfigSmtpDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether SMTP email notifications are enabled')),
})

export type UserConfigSmtpDto = v.InferOutput<typeof UserConfigSmtpDtoSchema>

export const UserConfigNotificationsDtoSchema = v.object({ smtp: UserConfigSmtpDtoSchema })

export type UserConfigNotificationsDto = v.InferOutput<typeof UserConfigNotificationsDtoSchema>

export const UserConfigOAuthDtoSchema = v.object({
  accountManagementUrl: v.pipe(v.optional(v.string(), ''), v.description('Account management URL')),
  autoLaunch: v.pipe(v.boolean(), v.description('Auto launch')),
  buttonText: v.pipe(v.string(), v.description('Button text')),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigOAuthDto = v.InferOutput<typeof UserConfigOAuthDtoSchema>

export const UserConfigPasskeyDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigPasskeyDto = v.InferOutput<typeof UserConfigPasskeyDtoSchema>

export const UserConfigPasswordLoginDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigPasswordLoginDto = v.InferOutput<typeof UserConfigPasswordLoginDtoSchema>

export const UserConfigReverseGeocodingDtoSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigReverseGeocodingDto = v.InferOutput<
  typeof UserConfigReverseGeocodingDtoSchema
>

export const UserConfigServerDtoSchema = v.object({
  externalDomain: v.pipe(v.string(), v.description('External domain')),
  loginPageMessage: v.pipe(v.string(), v.description('Login page message')),
  publicUsers: v.pipe(v.boolean(), v.description('Public users')),
})

export type UserConfigServerDto = v.InferOutput<typeof UserConfigServerDtoSchema>

export const UserConfigTrashDtoSchema = v.object({
  days: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    v.description('Days'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Enabled')),
})

export type UserConfigTrashDto = v.InferOutput<typeof UserConfigTrashDtoSchema>

export const UserConfigUserDtoSchema = v.object({
  deleteDelay: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
    v.description('Delete delay'),
  ),
})

export type UserConfigUserDto = v.InferOutput<typeof UserConfigUserDtoSchema>

export const UserConfigDtoSchema = v.pipe(
  v.object({
    ffmpeg: UserConfigFFmpegDtoSchema,
    image: UserConfigImageDtoSchema,
    machineLearning: UserConfigMachineLearningDtoSchema,
    map: UserConfigMapDtoSchema,
    notifications: UserConfigNotificationsDtoSchema,
    oauth: UserConfigOAuthDtoSchema,
    passkey: UserConfigPasskeyDtoSchema,
    passwordLogin: UserConfigPasswordLoginDtoSchema,
    reverseGeocoding: UserConfigReverseGeocodingDtoSchema,
    server: UserConfigServerDtoSchema,
    trash: UserConfigTrashDtoSchema,
    user: UserConfigUserDtoSchema,
  }),
  v.description('Configuration properties that are visible to a logged user'),
)

export type UserConfigDto = v.InferOutput<typeof UserConfigDtoSchema>

export const UserPreferencesResponseDtoSchema = v.object({
  albums: AlbumsResponseSchema,
  cast: CastResponseSchema,
  download: DownloadResponseSchema,
  emailNotifications: EmailNotificationsResponseSchema,
  folders: FoldersResponseSchema,
  memories: MemoriesResponseSchema,
  people: PeopleResponseSchema,
  purchase: PurchaseResponseSchema,
  ratings: RatingsResponseSchema,
  recentlyAdded: RecentlyAddedResponseSchema,
  sharedLinks: SharedLinksResponseSchema,
  tags: TagsResponseSchema,
})

export type UserPreferencesResponseDto = v.InferOutput<typeof UserPreferencesResponseDtoSchema>

export const UserPreferencesUpdateDtoSchema = v.partial(
  v.object({
    albums: AlbumsUpdateSchema,
    avatar: AvatarUpdateSchema,
    cast: CastUpdateSchema,
    download: DownloadUpdateSchema,
    emailNotifications: EmailNotificationsUpdateSchema,
    folders: FoldersUpdateSchema,
    memories: MemoriesUpdateSchema,
    people: PeopleUpdateSchema,
    purchase: PurchaseUpdateSchema,
    ratings: RatingsUpdateSchema,
    recentlyAdded: RecentlyAddedUpdateSchema,
    sharedLinks: SharedLinksUpdateSchema,
    tags: TagsUpdateSchema,
  }),
)

export type UserPreferencesUpdateDto = v.InferOutput<typeof UserPreferencesUpdateDtoSchema>

export const UserUpdateMeDtoSchema = v.partial(
  v.object({
    avatarColor: v.union([UserAvatarColorSchema, v.null()]),
    email: v.pipe(
      v.pipe(
        v.string(),
        v.email(),
        v.regex(
          /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
        ),
      ),
      v.description('User email'),
    ),
    name: v.pipe(v.nullable(v.string()), v.description('User name')),
  }),
)

export type UserUpdateMeDto = v.InferOutput<typeof UserUpdateMeDtoSchema>

export const ValidateAccessTokenResponseDtoSchema = v.object({
  authStatus: v.pipe(v.boolean(), v.description('Authentication status')),
})

export type ValidateAccessTokenResponseDto = v.InferOutput<
  typeof ValidateAccessTokenResponseDtoSchema
>

export const ValidateLibraryDtoSchema = v.partial(
  v.object({
    exclusionPatterns: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(128)),
      v.description('Exclusion patterns (max 128)'),
    ),
    importPaths: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(128)),
      v.description('Import paths to validate (max 128)'),
    ),
  }),
)

export type ValidateLibraryDto = v.InferOutput<typeof ValidateLibraryDtoSchema>

export const ValidateLibraryImportPathResponseDtoSchema = v.object({
  importPath: v.pipe(v.string(), v.description('Import path')),
  isValid: v.pipe(v.boolean(), v.description('Is valid')),
  message: v.optional(v.pipe(v.string(), v.description('Validation message'))),
})

export type ValidateLibraryImportPathResponseDto = v.InferOutput<
  typeof ValidateLibraryImportPathResponseDtoSchema
>

export const ValidateLibraryResponseDtoSchema = v.partial(
  v.object({
    importPaths: v.pipe(
      v.array(ValidateLibraryImportPathResponseDtoSchema),
      v.description('Validation results for import paths'),
    ),
  }),
)

export type ValidateLibraryResponseDto = v.InferOutput<typeof ValidateLibraryResponseDtoSchema>

export const VersionCheckStateResponseDtoSchema = v.object({
  checkedAt: v.pipe(v.nullable(v.string()), v.description('Last check timestamp')),
  releaseVersion: v.pipe(v.nullable(v.string()), v.description('Release version')),
})

export type VersionCheckStateResponseDto = v.InferOutput<typeof VersionCheckStateResponseDtoSchema>

export const WorkflowStepDtoSchema = v.object({
  config: v.pipe(
    v.union([v.record(v.string(), v.any()), v.null()]),
    v.description('Step configuration'),
  ),
  enabled: v.optional(v.pipe(v.boolean(), v.description('Step is enabled'))),
  method: v.pipe(v.string(), v.description('Step plugin method')),
})

export type WorkflowStepDto = v.InferOutput<typeof WorkflowStepDtoSchema>

export const WorkflowCreateDtoSchema = v.object({
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('Workflow description'))),
  enabled: v.optional(v.pipe(v.boolean(), v.description('Workflow enabled'))),
  logging: v.optional(v.pipe(v.boolean(), v.description('Workflow logs run results'))),
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('Workflow name'))),
  steps: v.optional(v.array(WorkflowStepDtoSchema)),
  trigger: v.pipe(WorkflowTriggerSchema, v.description('Workflow trigger type')),
})

export type WorkflowCreateDto = v.InferOutput<typeof WorkflowCreateDtoSchema>

export const WorkflowResultSchema = v.pipe(
  v.picklist(['completed', 'halted', 'error']),
  v.description('Workflow run result'),
)

export type WorkflowResult = v.InferOutput<typeof WorkflowResultSchema>

export const WorkflowLogEntryDtoSchema = v.object({
  at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Workflow run date/time'),
    v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Workflow log entry ID'),
  ),
  lastStep: v.optional(
    v.pipe(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          v.description('Index of the step in the workflow'),
        ),
        method: v.pipe(v.string(), v.description('Method of the step')),
      }),
      v.description('Last step ran, if the workflow ended early'),
    ),
  ),
  result: WorkflowResultSchema,
  triggerDataId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workflow trigger data ID'),
    ),
  ),
})

export type WorkflowLogEntryDto = v.InferOutput<typeof WorkflowLogEntryDtoSchema>

export const WorkflowResponseDtoSchema = v.object({
  createdAt: v.pipe(v.string(), v.description('Creation date')),
  description: v.pipe(v.nullable(v.string()), v.description('Workflow description')),
  enabled: v.pipe(v.boolean(), v.description('Workflow enabled')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('Workflow ID'),
  ),
  logging: v.pipe(v.boolean(), v.description('Workflow logs run results')),
  name: v.pipe(v.nullable(v.string()), v.description('Workflow name')),
  steps: v.pipe(v.array(WorkflowStepDtoSchema), v.description('Workflow steps')),
  trigger: v.pipe(WorkflowTriggerSchema, v.description('Workflow trigger type')),
  updatedAt: v.pipe(v.string(), v.description('Update date')),
})

export type WorkflowResponseDto = v.InferOutput<typeof WorkflowResponseDtoSchema>

export const WorkflowShareStepDtoSchema = v.object({
  config: v.pipe(
    v.union([v.record(v.string(), v.any()), v.null()]),
    v.description('Step configuration'),
  ),
  enabled: v.optional(v.pipe(v.boolean(), v.description('Step is enabled'))),
  method: v.pipe(v.string(), v.description('Step plugin method')),
})

export type WorkflowShareStepDto = v.InferOutput<typeof WorkflowShareStepDtoSchema>

export const WorkflowShareResponseDtoSchema = v.object({
  description: v.pipe(v.nullable(v.string()), v.description('Workflow description')),
  name: v.pipe(v.nullable(v.string()), v.description('Workflow name')),
  steps: v.pipe(v.array(WorkflowShareStepDtoSchema), v.description('Workflow steps')),
  trigger: v.pipe(WorkflowTriggerSchema, v.description('Workflow trigger type')),
})

export type WorkflowShareResponseDto = v.InferOutput<typeof WorkflowShareResponseDtoSchema>

export const WorkflowTriggerResponseDtoSchema = v.object({
  trigger: v.pipe(WorkflowTriggerSchema, v.description('Trigger type')),
  types: v.pipe(v.array(WorkflowTypeSchema), v.description('Workflow types')),
})

export type WorkflowTriggerResponseDto = v.InferOutput<typeof WorkflowTriggerResponseDtoSchema>

export const WorkflowUpdateDtoSchema = v.partial(
  v.object({
    description: v.pipe(v.nullable(v.string()), v.description('Workflow description')),
    enabled: v.pipe(v.boolean(), v.description('Workflow enabled')),
    logging: v.pipe(v.boolean(), v.description('Workflow logs run results')),
    name: v.pipe(v.nullable(v.string()), v.description('Workflow name')),
    steps: v.array(WorkflowStepDtoSchema),
    trigger: v.pipe(WorkflowTriggerSchema, v.description('Workflow trigger type')),
  }),
)

export type WorkflowUpdateDto = v.InferOutput<typeof WorkflowUpdateDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  in: 'header',
  scheme: 'Bearer',
  type: 'http',
}
export const CookieSecurityScheme = { in: 'cookie', name: 'immich_access_token', type: 'apiKey' }

export const getActivitiesHandler = defineHandler({
  query: v.object({
    albumId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    assetId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    level: v.optional(ReactionLevelSchema),
    type: v.optional(ReactionTypeSchema),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  }),
  response: v.array(ActivityResponseDtoSchema),
})

export const postActivitiesHandler = defineHandler({
  json: ActivityCreateDtoSchema,
  response: ActivityResponseDtoSchema,
})

export const getActivitiesStatisticsHandler = defineHandler({
  query: v.object({
    albumId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    assetId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  }),
  response: ActivityStatisticsResponseDtoSchema,
})

export const deleteActivitiesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postAdminAuthUnlinkAllHandler = defineHandler({})

export const getAdminConfigHandler = defineHandler({ response: AdminConfigDtoSchema })

export const putAdminConfigHandler = defineHandler({
  json: AdminConfigDtoSchema,
  response: AdminConfigDtoSchema,
})

export const getAdminConfigDefaultsHandler = defineHandler({ response: AdminConfigDtoSchema })

export const getAdminConfigStorageTemplateHandler = defineHandler({
  response: StorageTemplateOptionsResponseDtoSchema,
})

export const postAdminConfigStorageTemplatePreviewHandler = defineHandler({
  json: StorageTemplatePreviewDtoSchema,
  response: StorageTemplatePreviewResponseDtoSchema,
})

export const getAdminDatabaseBackupsHandler = defineHandler({
  response: DatabaseBackupListResponseDtoSchema,
})

export const deleteAdminDatabaseBackupsHandler = defineHandler({
  json: DatabaseBackupDeleteDtoSchema,
})

export const postAdminDatabaseBackupsStartRestoreHandler = defineHandler({})

export const postAdminDatabaseBackupsUploadHandler = defineHandler({
  form: DatabaseBackupUploadDtoSchema,
})

export const getAdminDatabaseBackupsFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]+$/)) }),
})

export const getAdminIntegrityReportHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    type: IntegrityReportSchema,
  }),
  response: IntegrityReportResponseDtoSchema,
})

export const deleteAdminIntegrityReportIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getAdminIntegrityReportIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getAdminIntegrityReportTypeCsvHandler = defineHandler({
  param: v.object({ type: IntegrityReportSchema }),
})

export const getAdminIntegritySummaryHandler = defineHandler({
  response: IntegrityReportSummaryResponseDtoSchema,
})

export const postAdminMaintenanceHandler = defineHandler({ json: SetMaintenanceModeDtoSchema })

export const getAdminMaintenanceDetectInstallHandler = defineHandler({
  response: MaintenanceDetectInstallResponseDtoSchema,
})

export const postAdminMaintenanceLoginHandler = defineHandler({
  json: MaintenanceLoginDtoSchema,
  response: MaintenanceAuthDtoSchema,
})

export const getAdminMaintenanceStatusHandler = defineHandler({
  response: MaintenanceStatusResponseDtoSchema,
})

export const postAdminNotificationsHandler = defineHandler({
  json: NotificationCreateDtoSchema,
  response: NotificationDtoSchema,
})

export const postAdminNotificationsTemplatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: TemplateDtoSchema,
  response: TemplateResponseDtoSchema,
})

export const postAdminNotificationsTemplatesNamePreviewHandler = defineHandler({
  param: v.object({ name: EmailTemplateSchema }),
  json: TemplateDtoSchema,
})

export const postAdminNotificationsTestEmailHandler = defineHandler({
  json: AdminConfigSmtpDtoSchema,
  response: TestEmailResponseDtoSchema,
})

export const getAdminUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      withDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(UserAdminResponseDtoSchema),
})

export const postAdminUsersHandler = defineHandler({
  json: UserAdminCreateDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: UserAdminResponseDtoSchema,
})

export const putAdminUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UserAdminUpdateDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const deleteAdminUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UserAdminDeleteDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdCalendarHeatmapHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.object({
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    type: v.optional(CalendarHeatmapTypeSchema, 'Upload'),
  }),
  response: CalendarHeatmapResponseDtoSchema,
})

export const getAdminUsersIdPreferencesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: UserPreferencesResponseDtoSchema,
})

export const putAdminUsersIdPreferencesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UserPreferencesUpdateDtoSchema,
  response: UserPreferencesResponseDtoSchema,
})

export const postAdminUsersIdRestoreHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdSessionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(SessionResponseDtoSchema),
})

export const getAdminUsersIdStatisticsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isTrashed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      visibility: AssetVisibilitySchema,
    }),
  ),
  response: AssetStatsResponseDtoSchema,
})

export const getAlbumsHandler = defineHandler({
  query: v.partial(
    v.object({
      assetId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      isOwned: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isShared: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
    }),
  ),
  response: v.array(AlbumResponseDtoSchema),
})

export const postAlbumsHandler = defineHandler({
  json: CreateAlbumDtoSchema,
  response: AlbumResponseDtoSchema,
})

export const putAlbumsAssetsHandler = defineHandler({
  json: AlbumsAddAssetsDtoSchema,
  response: AlbumsAddAssetsResponseDtoSchema,
})

export const getAlbumsStatisticsHandler = defineHandler({
  response: AlbumStatisticsResponseDtoSchema,
})

export const getAlbumsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  response: AlbumResponseDtoSchema,
})

export const deleteAlbumsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const patchAlbumsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UpdateAlbumDtoSchema,
  response: AlbumResponseDtoSchema,
})

export const putAlbumsIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const deleteAlbumsIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const getAlbumsIdMapMarkersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  response: v.array(MapMarkerResponseDtoSchema),
})

export const putAlbumsIdUserUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    userId: v.string(),
  }),
  json: UpdateAlbumUserDtoSchema,
})

export const deleteAlbumsIdUserUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    userId: v.string(),
  }),
})

export const putAlbumsIdUsersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AddUsersDtoSchema,
  response: AlbumResponseDtoSchema,
})

export const getApiKeysHandler = defineHandler({ response: v.array(ApiKeyResponseDtoSchema) })

export const postApiKeysHandler = defineHandler({
  json: ApiKeyCreateDtoSchema,
  response: ApiKeyCreateResponseDtoSchema,
})

export const getApiKeysMeHandler = defineHandler({ response: ApiKeyResponseDtoSchema })

export const getApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: ApiKeyResponseDtoSchema,
})

export const putApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: ApiKeyUpdateDtoSchema,
  response: ApiKeyResponseDtoSchema,
})

export const deleteApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postApiKeysIdRotateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: ApiKeyCreateResponseDtoSchema,
})

export const getAssetFilesHandler = defineHandler({
  query: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    isEdited: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isProgressive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isTransparent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    type: v.optional(AssetFileTypeSchema),
  }),
  response: v.array(AssetFileResponseDtoSchema),
})

export const getAssetFilesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: AssetFileResponseDtoSchema,
})

export const deleteAssetFilesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getAssetFilesIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const putAssetsHandler = defineHandler({ json: AssetBulkUpdateDtoSchema })

export const postAssetsHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  header: v.partial(v.object({ 'x-immich-checksum': v.string() })),
  form: v.object({
    assetData: v.pipe(v.file(), v.description('Asset file data')),
    duration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9007199254740991),
        ),
        v.description('Duration in milliseconds (for videos)'),
      ),
    ),
    fileCreatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('File creation date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    fileModifiedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('File modification date'),
      v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
    ),
    filename: v.optional(v.pipe(v.string(), v.description('Filename'))),
    isFavorite: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Mark as favorite'),
      ),
    ),
    livePhotoVideoId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('Live photo video ID'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AssetMetadataUpsertItemDtoSchema),
        ),
        v.description('Asset metadata items'),
      ),
    ),
    sidecarData: v.optional(v.pipe(v.file(), v.description('Sidecar file data'))),
    visibility: v.optional(AssetVisibilitySchema),
  }),
  response: AssetMediaResponseDtoSchema,
})

export const deleteAssetsHandler = defineHandler({ json: AssetBulkDeleteDtoSchema })

export const postAssetsBulkUploadCheckHandler = defineHandler({
  json: AssetBulkUploadCheckDtoSchema,
  response: AssetBulkUploadCheckResponseDtoSchema,
})

export const putAssetsCopyHandler = defineHandler({ json: AssetCopyDtoSchema })

export const postAssetsJobsHandler = defineHandler({ json: AssetJobsDtoSchema })

export const putAssetsMetadataHandler = defineHandler({
  json: AssetMetadataBulkUpsertDtoSchema,
  response: v.array(AssetMetadataBulkResponseDtoSchema),
})

export const deleteAssetsMetadataHandler = defineHandler({ json: AssetMetadataBulkDeleteDtoSchema })

export const getAssetsStatisticsHandler = defineHandler({
  query: v.partial(
    v.object({
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isTrashed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      visibility: AssetVisibilitySchema,
    }),
  ),
  response: AssetStatsResponseDtoSchema,
})

export const getAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  response: AssetResponseDtoSchema,
})

export const putAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UpdateAssetDtoSchema,
  response: AssetResponseDtoSchema,
})

export const getAssetsIdEditsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: AssetEditsResponseDtoSchema,
})

export const putAssetsIdEditsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetEditsCreateDtoSchema,
  response: AssetEditsResponseDtoSchema,
})

export const deleteAssetsIdEditsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getAssetsIdMetadataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(AssetMetadataResponseDtoSchema),
})

export const putAssetsIdMetadataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetMetadataUpsertDtoSchema,
  response: v.array(AssetMetadataResponseDtoSchema),
})

export const getAssetsIdMetadataKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    key: v.string(),
  }),
  response: AssetMetadataResponseDtoSchema,
})

export const deleteAssetsIdMetadataKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    key: v.string(),
  }),
})

export const getAssetsIdOcrHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(AssetOcrResponseDtoSchema),
})

export const getAssetsIdOriginalHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      edited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      key: v.string(),
      slug: v.string(),
    }),
  ),
})

export const getAssetsIdThumbnailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      edited: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      key: v.string(),
      size: AssetMediaSizeSchema,
      slug: v.string(),
    }),
  ),
})

export const getAssetsIdVideoPlaybackHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
})

export const getAssetsIdVideoStreamMainM3u8Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
})

export const deleteAssetsIdVideoStreamSessionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    sessionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
})

export const getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    sessionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    variantIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(9007199254740991),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  header: v.partial(
    v.object({
      'x-immich-hls-pos': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(0),
      ),
    }),
  ),
})

export const getAssetsIdVideoStreamSessionIdVariantIndexFilenameHandler = defineHandler({
  param: v.object({
    filename: v.pipe(v.string(), v.regex(/^(init\.mp4|seg_\d+\.m4s)$/)),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    sessionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    variantIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(9007199254740991),
    ),
  }),
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  header: v.partial(
    v.object({
      'x-immich-hls-msn': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(9007199254740991),
      ),
    }),
  ),
})

export const postAuthAdminSignUpHandler = defineHandler({
  json: SignUpDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const postAuthChangePasswordHandler = defineHandler({
  json: ChangePasswordDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const postAuthCodeHandler = defineHandler({
  json: AuthCodeCreateDtoSchema,
  response: AuthCodeResponseDtoSchema,
})

export const postAuthExchangeHandler = defineHandler({
  json: AuthCodeExchangeDtoSchema,
  response: LoginResponseDtoSchema,
})

export const postAuthLoginHandler = defineHandler({
  json: LoginCredentialDtoSchema,
  response: LoginResponseDtoSchema,
})

export const postAuthLogoutHandler = defineHandler({ response: LogoutResponseDtoSchema })

export const putAuthPinCodeHandler = defineHandler({ json: PinCodeChangeDtoSchema })

export const postAuthPinCodeHandler = defineHandler({ json: PinCodeSetupDtoSchema })

export const deleteAuthPinCodeHandler = defineHandler({ json: PinCodeResetDtoSchema })

export const postAuthSessionLockHandler = defineHandler({})

export const postAuthSessionUnlockHandler = defineHandler({ json: SessionUnlockDtoSchema })

export const getAuthStatusHandler = defineHandler({ response: AuthStatusResponseDtoSchema })

export const postAuthValidateTokenHandler = defineHandler({
  response: ValidateAccessTokenResponseDtoSchema,
})

export const getClusterGroupsRequestsHandler = defineHandler({
  response: v.array(ClusterGroupRequestResponseDtoSchema),
})

export const deleteClusterGroupsRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postClusterGroupsRequestsIdAcceptHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postClusterGroupsIdLeaveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postClusterGroupsIdRegeneratePeopleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getClusterGroupsIdRequestsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(ClusterGroupRequestResponseDtoSchema),
})

export const putClusterGroupsIdRequestsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: ClusterGroupRequestCreateDtoSchema,
  response: ClusterGroupRequestResponseDtoSchema,
})

export const getClusterGroupsIdUsersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(UserResponseDtoSchema),
})

export const getConfigHandler = defineHandler({ response: UserConfigDtoSchema })

export const getConfigDefaultsHandler = defineHandler({ response: UserConfigDtoSchema })

export const postDownloadArchiveHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  json: DownloadArchiveDtoSchema,
})

export const postDownloadInfoHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  json: DownloadInfoDtoSchema,
  response: DownloadResponseDtoSchema,
})

export const getDuplicatesHandler = defineHandler({ response: v.array(DuplicateResponseDtoSchema) })

export const deleteDuplicatesHandler = defineHandler({ json: BulkIdsDtoSchema })

export const postDuplicatesResolveHandler = defineHandler({
  json: DuplicateResolveDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const deleteDuplicatesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getFacesHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.array(AssetFaceResponseDtoSchema),
})

export const postFacesHandler = defineHandler({ json: AssetFaceCreateDtoSchema })

export const putFacesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: FaceDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deleteFacesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetFaceDeleteDtoSchema,
})

export const getJobsHandler = defineHandler({ response: QueuesResponseLegacyDtoSchema })

export const postJobsHandler = defineHandler({ json: JobCreateDtoSchema })

export const putJobsNameHandler = defineHandler({
  param: v.object({ name: QueueNameSchema }),
  json: QueueCommandDtoSchema,
  response: QueueResponseLegacyDtoSchema,
})

export const getLibrariesHandler = defineHandler({ response: v.array(LibraryResponseDtoSchema) })

export const postLibrariesHandler = defineHandler({
  json: CreateLibraryDtoSchema,
  response: LibraryResponseDtoSchema,
})

export const getLibrariesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: LibraryResponseDtoSchema,
})

export const putLibrariesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: UpdateLibraryDtoSchema,
  response: LibraryResponseDtoSchema,
})

export const deleteLibrariesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postLibrariesIdScanHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getLibrariesIdStatisticsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: LibraryStatsResponseDtoSchema,
})

export const postLibrariesIdValidateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: ValidateLibraryDtoSchema,
  response: ValidateLibraryResponseDtoSchema,
})

export const getMapMarkersHandler = defineHandler({
  query: v.partial(
    v.object({
      fileCreatedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
      fileCreatedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
      isArchived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      withPartners: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      withSharedAlbums: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(MapMarkerResponseDtoSchema),
})

export const getMapReverseGeocodeHandler = defineHandler({
  query: v.object({
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.array(MapReverseGeocodeResponseDtoSchema),
})

export const getMemoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      for: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      isSaved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isTrashed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isUpcoming: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      order: MemorySearchOrderSchema,
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9007199254740991),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9007199254740991),
      ),
      type: MemoryTypeSchema,
    }),
  ),
  response: v.array(MemoryResponseDtoSchema),
})

export const postMemoriesHandler = defineHandler({
  json: MemoryCreateDtoSchema,
  response: MemoryResponseDtoSchema,
})

export const getMemoriesStatisticsHandler = defineHandler({
  query: v.partial(
    v.object({
      for: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      isSaved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isTrashed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isUpcoming: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      order: MemorySearchOrderSchema,
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9007199254740991),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9007199254740991),
      ),
      type: MemoryTypeSchema,
    }),
  ),
  response: MemoryStatisticsResponseDtoSchema,
})

export const getMemoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: MemoryResponseDtoSchema,
})

export const putMemoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: MemoryUpdateDtoSchema,
  response: MemoryResponseDtoSchema,
})

export const deleteMemoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const putMemoriesIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const deleteMemoriesIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const getNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      level: NotificationLevelSchema,
      type: NotificationTypeSchema,
      unread: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(NotificationDtoSchema),
})

export const putNotificationsHandler = defineHandler({ json: NotificationUpdateAllDtoSchema })

export const deleteNotificationsHandler = defineHandler({ json: NotificationDeleteAllDtoSchema })

export const getNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: NotificationDtoSchema,
})

export const putNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: NotificationUpdateDtoSchema,
  response: NotificationDtoSchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postOauthAuthorizeHandler = defineHandler({
  json: OAuthConfigDtoSchema,
  response: OAuthAuthorizeResponseDtoSchema,
})

export const postOauthBackchannelLogoutHandler = defineHandler({
  form: OAuthBackchannelLogoutDtoSchema,
})

export const postOauthCallbackHandler = defineHandler({
  json: OAuthCallbackDtoSchema,
  response: LoginResponseDtoSchema,
})

export const postOauthLinkHandler = defineHandler({
  json: OAuthCallbackDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getOauthMobileRedirectHandler = defineHandler({})

export const postOauthUnlinkHandler = defineHandler({ response: UserAdminResponseDtoSchema })

export const getPartnersHandler = defineHandler({
  query: v.object({ direction: PartnerDirectionSchema }),
  response: v.array(PartnerResponseDtoSchema),
})

export const postPartnersHandler = defineHandler({
  json: PartnerCreateDtoSchema,
  response: PartnerResponseDtoSchema,
})

export const putPartnersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: PartnerUpdateDtoSchema,
  response: PartnerResponseDtoSchema,
})

export const deletePartnersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getPasskeysHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: v.array(PasskeyResponseDtoSchema),
})

export const postPasskeysAuthenticationFinishHandler = defineHandler({
  json: PasskeyAuthenticationFinishDtoSchema,
  response: LoginResponseDtoSchema,
})

export const postPasskeysAuthenticationStartHandler = defineHandler({
  response: PasskeyAuthenticationOptionsDtoSchema,
})

export const postPasskeysRegistrationFinishHandler = defineHandler({
  json: PasskeyRegistrationFinishDtoSchema,
  response: PasskeyResponseDtoSchema,
})

export const postPasskeysRegistrationStartHandler = defineHandler({
  response: PasskeyRegistrationOptionsDtoSchema,
})

export const getPasskeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: PasskeyResponseDtoSchema,
})

export const deletePasskeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const patchPasskeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: PasskeyUpdateDtoSchema,
  response: PasskeyResponseDtoSchema,
})

export const getPeopleHandler = defineHandler({
  query: v.object({
    closestAssetId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    closestPersonId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isHidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    name: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(9007199254740991),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sharedById: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    sharedWithId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    withHidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: PeopleResponseDtoSchema,
})

export const putPeopleHandler = defineHandler({
  json: PeopleUpdateDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const postPeopleHandler = defineHandler({
  json: PersonCreateDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deletePeopleHandler = defineHandler({ json: PeopleDeleteDtoSchema })

export const postPeopleMergeHandler = defineHandler({
  json: MergePersonDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const getPeopleUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: SharingDirectionSchema,
      personId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      role: PersonUserRoleSchema,
      sharedById: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      sharedWithId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: PersonUsersResponseDtoSchema,
})

export const putPeopleUsersHandler = defineHandler({ json: PeopleUsersUpsertDtoSchema })

export const deletePeopleUsersHandler = defineHandler({ json: PersonUsersDeleteDtoSchema })

export const getPeopleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: PersonResponseDtoSchema,
})

export const putPeopleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: PersonUpdateDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deletePeopleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: PersonDeleteDtoSchema,
})

export const postPeopleIdMergeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: MergePersonDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const putPeopleIdReassignHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetFaceUpdateDtoSchema,
  response: v.array(PersonResponseDtoSchema),
})

export const getPeopleIdStatisticsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: PersonStatisticsResponseDtoSchema,
})

export const getPeopleIdThumbnailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getPluginsHandler = defineHandler({
  query: v.partial(
    v.object({
      description: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      name: v.string(),
      title: v.string(),
      version: v.string(),
    }),
  ),
  response: v.array(PluginResponseDtoSchema),
})

export const getPluginsMethodsHandler = defineHandler({
  query: v.partial(
    v.object({
      description: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      name: v.string(),
      pluginName: v.string(),
      pluginVersion: v.string(),
      title: v.string(),
      trigger: WorkflowTriggerSchema,
      type: WorkflowTypeSchema,
    }),
  ),
  response: v.array(PluginMethodResponseDtoSchema),
})

export const getPluginsTemplatesHandler = defineHandler({
  response: v.array(PluginTemplateResponseDtoSchema),
})

export const getPluginsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: PluginResponseDtoSchema,
})

export const getPublicConfigHandler = defineHandler({ response: PublicConfigDtoSchema })

export const getPublicConfigDefaultsHandler = defineHandler({ response: PublicConfigDtoSchema })

export const getQueuesHandler = defineHandler({ response: v.array(QueueResponseDtoSchema) })

export const getQueuesNameHandler = defineHandler({
  param: v.object({ name: QueueNameSchema }),
  response: QueueResponseDtoSchema,
})

export const putQueuesNameHandler = defineHandler({
  param: v.object({ name: QueueNameSchema }),
  json: QueueUpdateDtoSchema,
  response: QueueResponseDtoSchema,
})

export const getQueuesNameJobsHandler = defineHandler({
  param: v.object({ name: QueueNameSchema }),
  query: v.partial(
    v.object({
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(QueueJobStatusSchema),
      ),
    }),
  ),
  response: v.array(QueueJobResponseDtoSchema),
})

export const deleteQueuesNameJobsHandler = defineHandler({
  param: v.object({ name: QueueNameSchema }),
  json: QueueDeleteDtoSchema,
})

export const getSearchCitiesHandler = defineHandler({ response: v.array(AssetResponseDtoSchema) })

export const getSearchExploreHandler = defineHandler({
  response: v.array(SearchExploreResponseDtoSchema),
})

export const postSearchLargeAssetsHandler = defineHandler({
  query: v.object({
    albumIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
    ),
    city: v.optional(v.nullable(v.string())),
    country: v.optional(v.nullable(v.string())),
    createdAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    isEncoded: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isMotion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNotInAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isOffline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lensModel: v.optional(v.nullable(v.string())),
    libraryId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ),
    make: v.optional(v.nullable(v.string())),
    minFileSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(9007199254740991),
      ),
    ),
    model: v.optional(v.nullable(v.string())),
    ocr: v.optional(v.string()),
    personIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      ),
    ),
    rating: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(5),
          ),
        ),
      ),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
    state: v.optional(v.nullable(v.string())),
    tagIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    takenAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    takenBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    trashedAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    trashedBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    type: v.optional(AssetTypeEnumSchema),
    updatedAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    visibility: v.optional(AssetVisibilitySchema),
    withDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    withExif: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(AssetResponseDtoSchema),
})

export const postSearchMetadataHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  json: MetadataSearchDtoSchema,
  response: SearchResponseDtoSchema,
})

export const getSearchPersonHandler = defineHandler({
  query: v.object({
    name: v.string(),
    withHidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(PersonResponseDtoSchema),
})

export const getSearchPlacesHandler = defineHandler({
  query: v.object({ name: v.string() }),
  response: v.array(PlacesResponseDtoSchema),
})

export const postSearchRandomHandler = defineHandler({
  json: RandomSearchDtoSchema,
  response: v.array(AssetResponseDtoSchema),
})

export const postSearchSmartHandler = defineHandler({
  json: SmartSearchDtoSchema,
  response: SearchResponseDtoSchema,
})

export const postSearchStatisticsHandler = defineHandler({
  json: StatisticsSearchDtoSchema,
  response: SearchStatisticsResponseDtoSchema,
})

export const getSearchSuggestionsHandler = defineHandler({
  query: v.object({
    country: v.optional(v.string()),
    includeNull: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lensModel: v.optional(v.string()),
    make: v.optional(v.string()),
    model: v.optional(v.string()),
    state: v.optional(v.string()),
    type: SearchSuggestionTypeSchema,
  }),
  response: v.array(v.string()),
})

export const getServerAboutHandler = defineHandler({ response: ServerAboutResponseDtoSchema })

export const getServerApkLinksHandler = defineHandler({ response: ServerApkLinksDtoSchema })

export const getServerConfigHandler = defineHandler({ response: ServerConfigDtoSchema })

export const getServerFeaturesHandler = defineHandler({ response: ServerFeaturesDtoSchema })

export const getServerLicenseHandler = defineHandler({ response: UserLicenseSchema })

export const putServerLicenseHandler = defineHandler({
  json: LicenseKeyDtoSchema,
  response: UserLicenseSchema,
})

export const deleteServerLicenseHandler = defineHandler({})

export const getServerMediaTypesHandler = defineHandler({
  response: ServerMediaTypesResponseDtoSchema,
})

export const getServerPingHandler = defineHandler({ response: ServerPingResponseSchema })

export const getServerStatisticsHandler = defineHandler({ response: ServerStatsResponseDtoSchema })

export const getServerStorageHandler = defineHandler({ response: ServerStorageResponseDtoSchema })

export const getServerVersionHandler = defineHandler({ response: ServerVersionResponseDtoSchema })

export const getServerVersionCheckHandler = defineHandler({
  response: VersionCheckStateResponseDtoSchema,
})

export const getServerVersionHistoryHandler = defineHandler({
  response: v.array(ServerVersionHistoryResponseDtoSchema),
})

export const getSessionsHandler = defineHandler({ response: v.array(SessionResponseDtoSchema) })

export const postSessionsHandler = defineHandler({
  json: SessionCreateDtoSchema,
  response: SessionCreateResponseDtoSchema,
})

export const deleteSessionsHandler = defineHandler({})

export const putSessionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: SessionUpdateDtoSchema,
  response: SessionResponseDtoSchema,
})

export const deleteSessionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postSessionsIdLockHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getSharedLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      albumId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: v.array(SharedLinkResponseDtoSchema),
})

export const postSharedLinksHandler = defineHandler({
  json: SharedLinkCreateDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const postSharedLinksLoginHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  json: SharedLinkLoginDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const getSharedLinksMeHandler = defineHandler({
  query: v.partial(v.object({ key: v.string(), slug: v.string() })),
  response: SharedLinkResponseDtoSchema,
})

export const getSharedLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: SharedLinkResponseDtoSchema,
})

export const deleteSharedLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const patchSharedLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: SharedLinkEditDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const putSharedLinksIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetIdsDtoSchema,
  response: v.array(AssetIdsResponseDtoSchema),
})

export const deleteSharedLinksIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: AssetIdsDtoSchema,
  response: v.array(AssetIdsResponseDtoSchema),
})

export const getStacksHandler = defineHandler({
  query: v.partial(
    v.object({
      primaryAssetId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: v.array(StackResponseDtoSchema),
})

export const postStacksHandler = defineHandler({
  json: StackCreateDtoSchema,
  response: StackResponseDtoSchema,
})

export const deleteStacksHandler = defineHandler({ json: BulkIdsDtoSchema })

export const getStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: StackResponseDtoSchema,
})

export const putStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: StackUpdateDtoSchema,
  response: StackResponseDtoSchema,
})

export const deleteStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const deleteStacksIdAssetsAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getSyncAckHandler = defineHandler({ response: v.array(SyncAckDtoSchema) })

export const postSyncAckHandler = defineHandler({ json: SyncAckSetDtoSchema })

export const deleteSyncAckHandler = defineHandler({ json: SyncAckDeleteDtoSchema })

export const postSyncStreamHandler = defineHandler({ json: SyncStreamDtoSchema })

export const getSystemConfigHandler = defineHandler({ response: AdminConfigDtoSchema })

export const putSystemConfigHandler = defineHandler({
  json: AdminConfigDtoSchema,
  response: AdminConfigDtoSchema,
})

export const getSystemConfigDefaultsHandler = defineHandler({ response: AdminConfigDtoSchema })

export const getSystemConfigStorageTemplateOptionsHandler = defineHandler({
  response: SystemConfigTemplateStorageOptionDtoSchema,
})

export const getSystemMetadataAdminOnboardingHandler = defineHandler({
  response: AdminOnboardingUpdateDtoSchema,
})

export const postSystemMetadataAdminOnboardingHandler = defineHandler({
  json: AdminOnboardingUpdateDtoSchema,
})

export const getSystemMetadataReverseGeocodingStateHandler = defineHandler({
  response: ReverseGeocodingStateResponseDtoSchema,
})

export const getSystemMetadataVersionCheckStateHandler = defineHandler({
  response: VersionCheckStateResponseDtoSchema,
})

export const getTagsHandler = defineHandler({ response: v.array(TagResponseDtoSchema) })

export const putTagsHandler = defineHandler({
  json: TagUpsertDtoSchema,
  response: v.array(TagResponseDtoSchema),
})

export const postTagsHandler = defineHandler({
  json: TagCreateDtoSchema,
  response: TagResponseDtoSchema,
})

export const putTagsAssetsHandler = defineHandler({
  json: TagBulkAssetsDtoSchema,
  response: TagBulkAssetsResponseDtoSchema,
})

export const getTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: TagResponseDtoSchema,
})

export const putTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: TagUpdateDtoSchema,
  response: TagResponseDtoSchema,
})

export const deleteTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const putTagsIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const deleteTagsIdAssetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: BulkIdsDtoSchema,
  response: v.array(BulkIdResponseDtoSchema),
})

export const getTimelineBucketHandler = defineHandler({
  query: v.object({
    albumId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    bbox: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['11.075683,49.416711,11.117589,49.454875'] })),
    ),
    hasCoordinates: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isTrashed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    key: v.optional(v.string()),
    order: v.optional(AssetOrderSchema),
    orderBy: v.optional(AssetOrderBySchema),
    personId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    slug: v.optional(v.string()),
    tagId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    timeBucket: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] })),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    visibility: v.optional(AssetVisibilitySchema),
    withCoordinates: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    withPartners: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    withStacked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: TimeBucketAssetResponseDtoSchema,
})

export const getTimelineBucketsHandler = defineHandler({
  query: v.partial(
    v.object({
      albumId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      bbox: v.pipe(
        v.string(),
        v.metadata({ examples: ['11.075683,49.416711,11.117589,49.454875'] }),
      ),
      hasCoordinates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isTrashed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      key: v.string(),
      order: AssetOrderSchema,
      orderBy: AssetOrderBySchema,
      personId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      slug: v.string(),
      tagId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      visibility: AssetVisibilitySchema,
      withCoordinates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      withPartners: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      withStacked: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TimeBucketsResponseDtoSchema),
})

export const postTrashEmptyHandler = defineHandler({ response: TrashResponseDtoSchema })

export const postTrashRestoreHandler = defineHandler({ response: TrashResponseDtoSchema })

export const postTrashRestoreAssetsHandler = defineHandler({
  json: BulkIdsDtoSchema,
  response: TrashResponseDtoSchema,
})

export const getUsersHandler = defineHandler({ response: v.array(UserResponseDtoSchema) })

export const getUsersMeHandler = defineHandler({ response: UserAdminResponseDtoSchema })

export const putUsersMeHandler = defineHandler({
  json: UserUpdateMeDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getUsersMeCalendarHeatmapHandler = defineHandler({
  query: v.object({
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    type: v.optional(CalendarHeatmapTypeSchema, 'Upload'),
  }),
  response: CalendarHeatmapResponseDtoSchema,
})

export const getUsersMeLicenseHandler = defineHandler({ response: UserLicenseSchema })

export const putUsersMeLicenseHandler = defineHandler({
  json: LicenseKeyDtoSchema,
  response: UserLicenseSchema,
})

export const deleteUsersMeLicenseHandler = defineHandler({})

export const getUsersMeOnboardingHandler = defineHandler({ response: OnboardingResponseDtoSchema })

export const putUsersMeOnboardingHandler = defineHandler({
  json: OnboardingDtoSchema,
  response: OnboardingResponseDtoSchema,
})

export const deleteUsersMeOnboardingHandler = defineHandler({})

export const getUsersMePreferencesHandler = defineHandler({
  response: UserPreferencesResponseDtoSchema,
})

export const putUsersMePreferencesHandler = defineHandler({
  json: UserPreferencesUpdateDtoSchema,
  response: UserPreferencesResponseDtoSchema,
})

export const postUsersProfileImageHandler = defineHandler({
  form: CreateProfileImageDtoSchema,
  response: CreateProfileImageResponseDtoSchema,
})

export const deleteUsersProfileImageHandler = defineHandler({})

export const getUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: UserResponseDtoSchema,
})

export const getUsersIdProfileImageHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getViewFolderHandler = defineHandler({
  query: v.object({ path: v.string() }),
  response: v.array(AssetResponseDtoSchema),
})

export const getViewFolderUniquePathsHandler = defineHandler({ response: v.array(v.string()) })

export const getWorkflowsHandler = defineHandler({
  query: v.partial(
    v.object({
      description: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      logging: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      trigger: WorkflowTriggerSchema,
    }),
  ),
  response: v.array(WorkflowResponseDtoSchema),
})

export const postWorkflowsHandler = defineHandler({
  json: WorkflowCreateDtoSchema,
  response: WorkflowResponseDtoSchema,
})

export const getWorkflowsTriggersHandler = defineHandler({
  response: v.array(WorkflowTriggerResponseDtoSchema),
})

export const getWorkflowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: WorkflowResponseDtoSchema,
})

export const putWorkflowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: WorkflowUpdateDtoSchema,
  response: WorkflowResponseDtoSchema,
})

export const deleteWorkflowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const getWorkflowsIdLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  query: v.object({
    before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    result: v.optional(WorkflowResultSchema),
  }),
  response: v.array(WorkflowLogEntryDtoSchema),
})

export const getWorkflowsIdShareHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: WorkflowShareResponseDtoSchema,
})
