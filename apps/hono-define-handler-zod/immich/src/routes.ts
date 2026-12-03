import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ReactionTypeSchema = z.enum(['comment', 'like']).meta({ description: 'Reaction type' })

export type ReactionType = z.infer<typeof ReactionTypeSchema>

export const ActivityCreateDtoSchema = z
  .object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Album ID' }),
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Asset ID (if activity is for an asset)' })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Comment text (required if type is comment)' })
      .exactOptional(),
    type: ReactionTypeSchema,
  })
  .meta({ description: 'Activity create' })

export type ActivityCreateDto = z.infer<typeof ActivityCreateDtoSchema>

export const UserAvatarColorSchema = z
  .enum(['primary', 'pink', 'red', 'yellow', 'blue', 'green', 'purple', 'orange', 'gray', 'amber'])
  .meta({ description: 'User avatar color' })

export type UserAvatarColor = z.infer<typeof UserAvatarColorSchema>

export const UserResponseDtoSchema = z.object({
  avatarColor: UserAvatarColorSchema,
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  name: z.string().nullable().meta({ description: 'User name' }),
  profileChangedAt: z.iso.datetime({ offset: true }).meta({ description: 'Profile change date' }),
  profileImagePath: z.string().nullable().meta({ description: 'Profile image path' }),
})

export type UserResponseDto = z.infer<typeof UserResponseDtoSchema>

export const ActivityResponseDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Asset ID (if activity is for an asset)' }),
  comment: z
    .string()
    .nullable()
    .meta({ description: 'Comment text (for comment activities)' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Activity ID' }),
  type: ReactionTypeSchema,
  user: UserResponseDtoSchema,
})

export type ActivityResponseDto = z.infer<typeof ActivityResponseDtoSchema>

export const ActivityStatisticsResponseDtoSchema = z.object({
  comments: z.int().min(0).max(9007199254740991).meta({ description: 'Number of comments' }),
  likes: z.int().min(0).max(9007199254740991).meta({ description: 'Number of likes' }),
})

export type ActivityStatisticsResponseDto = z.infer<typeof ActivityStatisticsResponseDtoSchema>

export const AlbumUserRoleSchema = z
  .enum(['editor', 'owner', 'viewer'])
  .meta({ description: 'Album user role' })

export type AlbumUserRole = z.infer<typeof AlbumUserRoleSchema>

export const AlbumUserAddDtoSchema = z.object({
  role: AlbumUserRoleSchema.default('editor')
    .meta({ description: 'Album user role' })
    .exactOptional(),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type AlbumUserAddDto = z.infer<typeof AlbumUserAddDtoSchema>

export const AddUsersDtoSchema = z.object({
  albumUsers: z.array(AlbumUserAddDtoSchema).min(1).meta({ description: 'Album users to add' }),
})

export type AddUsersDto = z.infer<typeof AddUsersDtoSchema>

export const AdminConfigDatabaseBackupDtoSchema = z.object({
  cronExpression: z.string().meta({ description: 'Cron expression' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
  keepLastAmount: z.int().min(1).max(9007199254740991).meta({ description: 'Keep last amount' }),
})

export type AdminConfigDatabaseBackupDto = z.infer<typeof AdminConfigDatabaseBackupDtoSchema>

export const AdminConfigBackupsDtoSchema = z.object({
  beta: z.boolean().meta({ description: 'Whether the backups feature is enabled' }).exactOptional(),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export type AdminConfigBackupsDto = z.infer<typeof AdminConfigBackupsDtoSchema>

export const AdminConfigClipDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
  modelName: z.string().meta({ description: 'Name of the model to use' }),
})

export type AdminConfigClipDto = z.infer<typeof AdminConfigClipDtoSchema>

export const TranscodeHWAccelSchema = z
  .enum(['nvenc', 'qsv', 'vaapi', 'rkmpp', 'disabled'])
  .meta({ description: 'Transcode hardware acceleration' })

export type TranscodeHWAccel = z.infer<typeof TranscodeHWAccelSchema>

export const AudioCodecSchema = z
  .enum(['mp3', 'aac', 'opus', 'pcm_s16le'])
  .meta({ description: 'Target audio codec' })

export type AudioCodec = z.infer<typeof AudioCodecSchema>

export const VideoContainerSchema = z
  .enum(['mov', 'mp4', 'ogg', 'webm'])
  .meta({ description: 'Accepted video containers' })

export type VideoContainer = z.infer<typeof VideoContainerSchema>

export const VideoCodecSchema = z
  .enum(['h264', 'hevc', 'vp9', 'av1'])
  .meta({ description: 'Target video codec' })

export type VideoCodec = z.infer<typeof VideoCodecSchema>

export const CQModeSchema = z.enum(['auto', 'cqp', 'icq']).meta({ description: 'CQ mode' })

export type CQMode = z.infer<typeof CQModeSchema>

export const HlsVideoResolutionSchema = z
  .union([z.literal(480), z.literal(720), z.literal(1080), z.literal(1440), z.literal(2160)])
  .meta({ description: 'HLS video resolution' })

export type HlsVideoResolution = z.infer<typeof HlsVideoResolutionSchema>

export const AdminConfigFFmpegRealtimeDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: z
    .array(HlsVideoResolutionSchema)
    .meta({ description: 'Resolutions to use for real-time HLS transcoding' }),
  videoCodecs: z
    .array(VideoCodecSchema)
    .meta({ description: 'Video codecs to use for real-time HLS transcoding' }),
})

export type AdminConfigFFmpegRealtimeDto = z.infer<typeof AdminConfigFFmpegRealtimeDtoSchema>

export const ToneMappingSchema = z
  .enum(['hable', 'mobius', 'reinhard', 'disabled'])
  .meta({ description: 'Tone mapping' })

export type ToneMapping = z.infer<typeof ToneMappingSchema>

export const TranscodePolicySchema = z
  .enum(['all', 'optimal', 'bitrate', 'required', 'disabled'])
  .meta({ description: 'Transcode policy' })

export type TranscodePolicy = z.infer<typeof TranscodePolicySchema>

export const AdminConfigFFmpegDtoSchema = z.object({
  accel: TranscodeHWAccelSchema,
  accelDecode: z.boolean().meta({ description: 'Accelerated decode' }),
  acceptedAudioCodecs: z.array(AudioCodecSchema).meta({ description: 'Accepted audio codecs' }),
  acceptedContainers: z.array(VideoContainerSchema).meta({ description: 'Accepted containers' }),
  acceptedVideoCodecs: z.array(VideoCodecSchema).meta({ description: 'Accepted video codecs' }),
  bframes: z.int().min(-1).max(16).meta({ description: 'B-frames' }),
  cqMode: CQModeSchema,
  crf: z.int().min(0).max(51).meta({ description: 'CRF' }),
  gopSize: z.int().min(0).max(9007199254740991).meta({ description: 'GOP size' }),
  maxBitrate: z.string().meta({ description: 'Max bitrate' }),
  preferredHwDevice: z.string().meta({ description: 'Preferred hardware device' }),
  preset: z.string().meta({ description: 'Preset' }),
  realtime: AdminConfigFFmpegRealtimeDtoSchema,
  refs: z.int().min(0).max(6).meta({ description: 'References' }),
  targetAudioCodec: AudioCodecSchema,
  targetResolution: z.string().meta({ description: 'Target resolution' }),
  targetVideoCodec: VideoCodecSchema,
  temporalAQ: z.boolean().meta({ description: 'Temporal AQ' }),
  threads: z.int().min(0).max(9007199254740991).meta({ description: 'Threads' }),
  tonemap: ToneMappingSchema,
  transcode: TranscodePolicySchema,
  twoPass: z.boolean().meta({ description: 'Two pass' }),
})

export type AdminConfigFFmpegDto = z.infer<typeof AdminConfigFFmpegDtoSchema>

export const ColorspaceSchema = z.enum(['srgb', 'p3']).meta({ description: 'Colorspace' })

export type Colorspace = z.infer<typeof ColorspaceSchema>

export const ImageEffortSchema = z
  .enum(['low', 'medium', 'high', 'max'])
  .meta({ description: 'Image effort' })

export type ImageEffort = z.infer<typeof ImageEffortSchema>

export const ImageFormatSchema = z
  .enum(['jpeg', 'jxl', 'webp'])
  .meta({ description: 'Image format' })

export type ImageFormat = z.infer<typeof ImageFormatSchema>

export const AdminConfigGeneratedFullsizeImageDtoSchema = z.object({
  effort: ImageEffortSchema,
  enabled: z.boolean().meta({ description: 'Enabled' }),
  format: ImageFormatSchema,
  progressive: z.boolean().meta({ description: 'Progressive' }).exactOptional(),
  quality: z.int().min(1).max(100).meta({ description: 'Quality' }),
})

export type AdminConfigGeneratedFullsizeImageDto = z.infer<
  typeof AdminConfigGeneratedFullsizeImageDtoSchema
>

export const AdminConfigGeneratedImageDtoSchema = z.object({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  progressive: z.boolean().meta({ description: 'Progressive' }).exactOptional(),
  quality: z.int().min(1).max(100).meta({ description: 'Quality' }),
  size: z.int().min(1).max(9007199254740991).meta({ description: 'Size' }),
})

export type AdminConfigGeneratedImageDto = z.infer<typeof AdminConfigGeneratedImageDtoSchema>

export const AdminConfigImageDtoSchema = z.object({
  colorspace: ColorspaceSchema,
  extractEmbedded: z.boolean().meta({ description: 'Extract embedded' }),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export type AdminConfigImageDto = z.infer<typeof AdminConfigImageDtoSchema>

export const AdminConfigIntegrityChecksumJobDtoSchema = z
  .object({
    cronExpression: z
      .string()
      .meta({ description: 'Cron expression for when the integrity check should run' }),
    enabled: z.boolean().meta({ description: 'Enabled' }),
    percentageLimit: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'Percentage limit of the integrity checksum job' }),
    timeLimit: z
      .int()
      .min(0)
      .max(9007199254740991)
      .meta({ description: 'How long the integrity checksum job may run for' }),
  })
  .meta({ description: 'Integrity checksum job config' })

export type AdminConfigIntegrityChecksumJobDto = z.infer<
  typeof AdminConfigIntegrityChecksumJobDtoSchema
>

export const AdminConfigIntegrityJobDtoSchema = z
  .object({
    cronExpression: z
      .string()
      .meta({ description: 'Cron expression for when the integrity check should run' }),
    enabled: z.boolean().meta({ description: 'Enabled' }),
  })
  .meta({ description: 'Integrity job config' })

export type AdminConfigIntegrityJobDto = z.infer<typeof AdminConfigIntegrityJobDtoSchema>

export const AdminConfigIntegrityChecksDtoSchema = z
  .object({
    checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
    missingFiles: AdminConfigIntegrityJobDtoSchema,
    untrackedFiles: AdminConfigIntegrityJobDtoSchema,
  })
  .meta({ description: 'Integrity checks config' })

export type AdminConfigIntegrityChecksDto = z.infer<typeof AdminConfigIntegrityChecksDtoSchema>

export const AdminConfigJobSettingsDtoSchema = z.object({
  concurrency: z.int().min(1).max(9007199254740991).meta({ description: 'Concurrency' }),
})

export type AdminConfigJobSettingsDto = z.infer<typeof AdminConfigJobSettingsDtoSchema>

export const AdminConfigJobDtoSchema = z.object({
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

export type AdminConfigJobDto = z.infer<typeof AdminConfigJobDtoSchema>

export const AdminConfigLibraryScanDtoSchema = z.object({
  cronExpression: z.string().meta({ description: 'Cron expression' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigLibraryScanDto = z.infer<typeof AdminConfigLibraryScanDtoSchema>

export const AdminConfigLibraryWatchDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigLibraryWatchDto = z.infer<typeof AdminConfigLibraryWatchDtoSchema>

export const AdminConfigLibraryDtoSchema = z.object({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export type AdminConfigLibraryDto = z.infer<typeof AdminConfigLibraryDtoSchema>

export const LogLevelSchema = z
  .enum(['verbose', 'debug', 'log', 'warn', 'error', 'fatal'])
  .meta({ description: 'Log level' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const AdminConfigLoggingDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
  level: LogLevelSchema,
})

export type AdminConfigLoggingDto = z.infer<typeof AdminConfigLoggingDtoSchema>

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
  interval: z.int().min(-9007199254740991).max(9007199254740991),
  timeout: z.int().min(-9007199254740991).max(9007199254740991),
})

export type AdminConfigMachineLearningAvailabilityChecksDto = z.infer<
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema
>

export const AdminConfigDuplicateDetectionDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
  maxDistance: z
    .number()
    .min(0.001)
    .max(0.1)
    .meta({ description: 'Maximum distance threshold for duplicate detection' }),
})

export type AdminConfigDuplicateDetectionDto = z.infer<
  typeof AdminConfigDuplicateDetectionDtoSchema
>

export const AdminConfigFacialRecognitionDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
  maxDistance: z
    .number()
    .min(0.1)
    .max(2)
    .meta({ description: 'Maximum distance threshold for face recognition' }),
  minFaces: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Minimum number of faces required for recognition' }),
  minScore: z
    .number()
    .min(0.1)
    .max(1)
    .meta({ description: 'Minimum confidence score for face detection' }),
  modelName: z.string().meta({ description: 'Name of the model to use' }),
})

export type AdminConfigFacialRecognitionDto = z.infer<typeof AdminConfigFacialRecognitionDtoSchema>

export const AdminConfigOcrDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
  maxResolution: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Maximum resolution for OCR processing' }),
  minDetectionScore: z
    .number()
    .min(0.1)
    .max(1)
    .meta({ description: 'Minimum confidence score for text detection' }),
  minRecognitionScore: z
    .number()
    .min(0.1)
    .max(1)
    .meta({ description: 'Minimum confidence score for text recognition' }),
  modelName: z.string().meta({ description: 'Name of the model to use' }),
})

export type AdminConfigOcrDto = z.infer<typeof AdminConfigOcrDtoSchema>

export const AdminConfigMachineLearningDtoSchema = z.object({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: z.boolean().meta({ description: 'Enabled' }),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: z.array(z.string()).min(1).meta({ description: 'ML service URLs' }),
})

export type AdminConfigMachineLearningDto = z.infer<typeof AdminConfigMachineLearningDtoSchema>

export const AdminConfigMapDtoSchema = z.object({
  darkStyle: z.url().meta({ description: 'Dark map style URL' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
  lightStyle: z.url().meta({ description: 'Light map style URL' }),
})

export type AdminConfigMapDto = z.infer<typeof AdminConfigMapDtoSchema>

export const AdminConfigFacesDtoSchema = z.object({
  import: z.boolean().meta({ description: 'Import' }),
})

export type AdminConfigFacesDto = z.infer<typeof AdminConfigFacesDtoSchema>

export const AdminConfigMetadataDtoSchema = z.object({ faces: AdminConfigFacesDtoSchema })

export type AdminConfigMetadataDto = z.infer<typeof AdminConfigMetadataDtoSchema>

export const ReleaseChannelSchema = z
  .enum(['stable', 'releaseCandidate'])
  .meta({ description: 'Release channel' })

export type ReleaseChannel = z.infer<typeof ReleaseChannelSchema>

export const AdminConfigNewVersionCheckDtoSchema = z.object({
  channel: ReleaseChannelSchema,
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigNewVersionCheckDto = z.infer<typeof AdminConfigNewVersionCheckDtoSchema>

export const AdminConfigNightlyTasksDtoSchema = z.object({
  clusterNewFaces: z.boolean().meta({ description: 'Cluster new faces' }),
  databaseCleanup: z.boolean().meta({ description: 'Database cleanup' }),
  generateMemories: z.boolean().meta({ description: 'Generate memories' }),
  missingThumbnails: z.boolean().meta({ description: 'Missing thumbnails' }),
  startTime: z
    .string()
    .regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/)
    .meta({ description: 'Start time (HH:MM)' }),
  syncQuotaUsage: z.boolean().meta({ description: 'Sync quota usage' }),
})

export type AdminConfigNightlyTasksDto = z.infer<typeof AdminConfigNightlyTasksDtoSchema>

export const AdminConfigSmtpTransportDtoSchema = z.object({
  host: z.string().meta({ description: 'SMTP server hostname' }),
  ignoreCert: z.boolean().meta({ description: 'Whether to ignore SSL certificate errors' }),
  password: z.string().meta({ description: 'SMTP password' }),
  port: z.int().min(0).max(65535).meta({ description: 'SMTP server port' }),
  secure: z.boolean().meta({ description: 'Whether to use secure connection (TLS/SSL)' }),
  username: z.string().meta({ description: 'SMTP username' }),
})

export type AdminConfigSmtpTransportDto = z.infer<typeof AdminConfigSmtpTransportDtoSchema>

export const AdminConfigSmtpDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether SMTP email notifications are enabled' }),
  from: z.string().meta({ description: 'Email address to send from' }),
  replyTo: z.string().meta({ description: 'Email address for replies' }),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export type AdminConfigSmtpDto = z.infer<typeof AdminConfigSmtpDtoSchema>

export const AdminConfigNotificationsDtoSchema = z.object({ smtp: AdminConfigSmtpDtoSchema })

export type AdminConfigNotificationsDto = z.infer<typeof AdminConfigNotificationsDtoSchema>

export const OAuthTokenEndpointAuthMethodSchema = z
  .enum(['client_secret_post', 'client_secret_basic'])
  .meta({ description: 'OAuth token endpoint auth method' })

export type OAuthTokenEndpointAuthMethod = z.infer<typeof OAuthTokenEndpointAuthMethodSchema>

export const AdminConfigOAuthDtoSchema = z.object({
  accountManagementUrl: z
    .string()
    .default('')
    .meta({ description: 'Account management URL' })
    .exactOptional(),
  allowInsecureRequests: z.boolean().meta({ description: 'Allow insecure requests' }),
  autoLaunch: z.boolean().meta({ description: 'Auto launch' }),
  autoRegister: z.boolean().meta({ description: 'Auto register' }),
  buttonText: z.string().meta({ description: 'Button text' }),
  clientId: z.string().meta({ description: 'Client ID' }),
  clientSecret: z.string().meta({ description: 'Client secret' }),
  defaultStorageQuota: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Default storage quota' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
  endSessionEndpoint: z.string().meta({ description: 'End session endpoint' }),
  issuerUrl: z.string().meta({ description: 'Issuer URL' }),
  mobileOverrideEnabled: z.boolean().meta({ description: 'Mobile override enabled' }),
  mobileRedirectUri: z
    .string()
    .meta({ description: 'Mobile redirect URI (set to empty string to disable)' }),
  profileSigningAlgorithm: z.string().meta({ description: 'Profile signing algorithm' }),
  prompt: z
    .string()
    .meta({ description: 'OAuth prompt parameter (e.g. select_account, login, consent)' }),
  roleClaim: z.string().meta({ description: 'Role claim' }),
  scope: z.string().meta({ description: 'Scope' }),
  signingAlgorithm: z.string().meta({ description: 'Signing algorithm' }),
  storageLabelClaim: z.string().meta({ description: 'Storage label claim' }),
  storageQuotaClaim: z.string().meta({ description: 'Storage quota claim' }),
  timeout: z.int().min(1).max(9007199254740991).meta({ description: 'Timeout' }),
  tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
})

export type AdminConfigOAuthDto = z.infer<typeof AdminConfigOAuthDtoSchema>

export const AdminConfigPasskeyDtoSchema = z.object({
  additionalDomains: z.array(z.url()).meta({ description: 'Additional domains' }),
  domain: z.url().nullable().meta({ description: 'Passkey domain' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigPasskeyDto = z.infer<typeof AdminConfigPasskeyDtoSchema>

export const AdminConfigPasswordLoginDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigPasswordLoginDto = z.infer<typeof AdminConfigPasswordLoginDtoSchema>

export const AdminConfigReverseGeocodingDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigReverseGeocodingDto = z.infer<typeof AdminConfigReverseGeocodingDtoSchema>

export const AdminConfigServerDtoSchema = z.object({
  externalDomain: z.string().meta({ description: 'External domain' }),
  loginPageMessage: z.string().meta({ description: 'Login page message' }),
  publicUsers: z.boolean().meta({ description: 'Public users' }),
})

export type AdminConfigServerDto = z.infer<typeof AdminConfigServerDtoSchema>

export const AdminConfigStorageTemplateDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
  hashVerificationEnabled: z.boolean().meta({ description: 'Hash verification enabled' }),
  template: z.string().meta({ description: 'Template' }),
})

export type AdminConfigStorageTemplateDto = z.infer<typeof AdminConfigStorageTemplateDtoSchema>

export const AdminConfigTemplateEmailsDtoSchema = z.object({
  albumInviteTemplate: z.string().meta({ description: 'Album invite template' }),
  albumUpdateTemplate: z.string().meta({ description: 'Album update template' }),
  welcomeTemplate: z.string().meta({ description: 'Welcome template' }),
})

export type AdminConfigTemplateEmailsDto = z.infer<typeof AdminConfigTemplateEmailsDtoSchema>

export const AdminConfigTemplatesDtoSchema = z.object({ email: AdminConfigTemplateEmailsDtoSchema })

export type AdminConfigTemplatesDto = z.infer<typeof AdminConfigTemplatesDtoSchema>

export const AdminConfigThemeDtoSchema = z.object({
  customCss: z.string().meta({ description: 'Custom CSS for theming' }),
})

export type AdminConfigThemeDto = z.infer<typeof AdminConfigThemeDtoSchema>

export const AdminConfigTrashDtoSchema = z.object({
  days: z.int().min(0).max(9007199254740991).meta({ description: 'Days' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type AdminConfigTrashDto = z.infer<typeof AdminConfigTrashDtoSchema>

export const AdminConfigUserDtoSchema = z.object({
  deleteDelay: z.int().min(1).max(9007199254740991).meta({ description: 'Delete delay' }),
})

export type AdminConfigUserDto = z.infer<typeof AdminConfigUserDtoSchema>

export const AdminConfigDtoSchema = z
  .object({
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
  })
  .meta({ description: 'Configuration properties that are visible to the admin' })

export type AdminConfigDto = z.infer<typeof AdminConfigDtoSchema>

export const AdminOnboardingUpdateDtoSchema = z.object({
  isOnboarded: z.boolean().meta({ description: 'Is admin onboarded' }),
})

export type AdminOnboardingUpdateDto = z.infer<typeof AdminOnboardingUpdateDtoSchema>

export const AlbumUserResponseDtoSchema = z.object({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export type AlbumUserResponseDto = z.infer<typeof AlbumUserResponseDtoSchema>

export const ContributorCountResponseDtoSchema = z.object({
  assetCount: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of assets contributed' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type ContributorCountResponseDto = z.infer<typeof ContributorCountResponseDtoSchema>

export const AssetOrderSchema = z.enum(['asc', 'desc']).meta({ description: 'Asset sort order' })

export type AssetOrder = z.infer<typeof AssetOrderSchema>

export const AlbumResponseDtoSchema = z.object({
  albumName: z.string().meta({ description: 'Album name' }),
  albumThumbnailAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Thumbnail asset ID' }),
  albumUsers: z
    .array(AlbumUserResponseDtoSchema)
    .min(1)
    .meta({
      description:
        'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
    }),
  assetCount: z.int().min(0).max(9007199254740991).meta({ description: 'Number of assets' }),
  contributorCounts: z.array(ContributorCountResponseDtoSchema).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
  description: z.string().nullable().meta({ description: 'Album description' }),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC representation of (local) end date (latest asset)' })
    .exactOptional(),
  hasSharedLink: z.boolean().meta({ description: 'Has shared link' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  isActivityEnabled: z.boolean().meta({ description: 'Activity feed enabled' }),
  lastModifiedAssetTimestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last modified asset timestamp' })
    .exactOptional(),
  order: AssetOrderSchema.exactOptional(),
  shared: z.boolean().meta({ description: 'Is shared album' }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC representation of (local) start date (earliest asset)' })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update date' }),
})

export type AlbumResponseDto = z.infer<typeof AlbumResponseDtoSchema>

export const AlbumStatisticsResponseDtoSchema = z.object({
  notShared: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of non-shared albums' }),
  owned: z.int().min(0).max(9007199254740991).meta({ description: 'Number of owned albums' }),
  shared: z.int().min(0).max(9007199254740991).meta({ description: 'Number of shared albums' }),
})

export type AlbumStatisticsResponseDto = z.infer<typeof AlbumStatisticsResponseDtoSchema>

export const AlbumUserCreateDtoSchema = z.object({
  role: AlbumUserRoleSchema,
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type AlbumUserCreateDto = z.infer<typeof AlbumUserCreateDtoSchema>

export const AlbumsAddAssetsDtoSchema = z.object({
  albumIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Album IDs' }),
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs' }),
})

export type AlbumsAddAssetsDto = z.infer<typeof AlbumsAddAssetsDtoSchema>

export const BulkIdErrorReasonSchema = z
  .enum(['duplicate', 'no_permission', 'not_found', 'unknown', 'validation'])
  .meta({ description: 'Error reason' })

export type BulkIdErrorReason = z.infer<typeof BulkIdErrorReasonSchema>

export const AlbumsAddAssetsResponseDtoSchema = z.object({
  error: BulkIdErrorReasonSchema.exactOptional(),
  success: z.boolean().meta({ description: 'Operation success' }),
})

export type AlbumsAddAssetsResponseDto = z.infer<typeof AlbumsAddAssetsResponseDtoSchema>

export const AlbumsResponseSchema = z.object({ defaultAssetOrder: AssetOrderSchema })

export type AlbumsResponse = z.infer<typeof AlbumsResponseSchema>

export const AlbumsUpdateSchema = z
  .object({ defaultAssetOrder: AssetOrderSchema.exactOptional() })
  .meta({ description: 'Album preferences' })

export type AlbumsUpdate = z.infer<typeof AlbumsUpdateSchema>

export const PermissionSchema = z
  .enum([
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
  ])
  .meta({ description: 'List of permissions' })

export type Permission = z.infer<typeof PermissionSchema>

export const ApiKeyCreateDtoSchema = z.object({
  name: z.string().meta({ description: 'API key name' }).exactOptional(),
  permissions: z.array(PermissionSchema).min(1).meta({ description: 'List of permissions' }),
})

export type ApiKeyCreateDto = z.infer<typeof ApiKeyCreateDtoSchema>

export const ApiKeyResponseDtoSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'API key ID' }),
  name: z.string().meta({ description: 'API key name' }),
  permissions: z.array(PermissionSchema).meta({ description: 'List of permissions' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type ApiKeyResponseDto = z.infer<typeof ApiKeyResponseDtoSchema>

export const ApiKeyCreateResponseDtoSchema = z.object({
  apiKey: ApiKeyResponseDtoSchema,
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'API key ID' }),
  name: z.string().meta({ description: 'API key name' }),
  permissions: z.array(PermissionSchema).meta({ description: 'List of permissions' }),
  secret: z.string().meta({ description: 'API key secret (only shown once)' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type ApiKeyCreateResponseDto = z.infer<typeof ApiKeyCreateResponseDtoSchema>

export const ApiKeyUpdateDtoSchema = z.object({
  name: z.string().meta({ description: 'API key name' }).exactOptional(),
  permissions: z
    .array(PermissionSchema)
    .min(1)
    .meta({ description: 'List of permissions' })
    .exactOptional(),
})

export type ApiKeyUpdateDto = z.infer<typeof ApiKeyUpdateDtoSchema>

export const AssetBulkDeleteDtoSchema = z.object({
  force: z.boolean().meta({ description: 'Force delete even if in use' }).exactOptional(),
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'IDs to process' }),
})

export type AssetBulkDeleteDto = z.infer<typeof AssetBulkDeleteDtoSchema>

export const AssetVisibilitySchema = z
  .enum(['archive', 'timeline', 'hidden', 'locked'])
  .meta({ description: 'Asset visibility' })

export type AssetVisibility = z.infer<typeof AssetVisibilitySchema>

export const AssetBulkUpdateDtoSchema = z.object({
  dateTimeOriginal: z.string().meta({ description: 'Original date and time' }).exactOptional(),
  dateTimeRelative: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Relative time offset in minutes' })
    .exactOptional(),
  description: z.string().nullable().meta({ description: 'Asset description' }).exactOptional(),
  duplicateId: z.string().nullable().meta({ description: 'Duplicate ID' }).exactOptional(),
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs to update' }),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  latitude: z
    .number()
    .min(-90)
    .max(90)
    .meta({ description: 'Latitude coordinate' })
    .exactOptional(),
  longitude: z
    .number()
    .min(-180)
    .max(180)
    .meta({ description: 'Longitude coordinate' })
    .exactOptional(),
  rating: z
    .int()
    .min(-1)
    .max(5)
    .nullable()
    .meta({ description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)' })
    .exactOptional(),
  timeZone: z.string().meta({ description: 'Time zone (IANA timezone)' }).exactOptional(),
  visibility: AssetVisibilitySchema.exactOptional(),
})

export type AssetBulkUpdateDto = z.infer<typeof AssetBulkUpdateDtoSchema>

export const AssetBulkUploadCheckItemSchema = z.object({
  checksum: z.string().meta({ description: 'Base64 or hex encoded SHA1 hash' }),
  id: z
    .string()
    .meta({
      description:
        'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
    }),
})

export type AssetBulkUploadCheckItem = z.infer<typeof AssetBulkUploadCheckItemSchema>

export const AssetBulkUploadCheckDtoSchema = z.object({
  assets: z.array(AssetBulkUploadCheckItemSchema).meta({ description: 'Assets to check' }),
})

export type AssetBulkUploadCheckDto = z.infer<typeof AssetBulkUploadCheckDtoSchema>

export const AssetUploadActionSchema = z
  .enum(['accept', 'reject'])
  .meta({ description: 'Upload action' })

export type AssetUploadAction = z.infer<typeof AssetUploadActionSchema>

export const AssetRejectReasonSchema = z
  .enum(['duplicate', 'unsupported-format'])
  .meta({ description: 'Rejection reason if rejected' })

export type AssetRejectReason = z.infer<typeof AssetRejectReasonSchema>

export const AssetBulkUploadCheckResultSchema = z.object({
  action: AssetUploadActionSchema,
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Existing asset ID if duplicate' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Client-side identifier echoed from the request to match results to inputs',
    }),
  isTrashed: z.boolean().meta({ description: 'Whether existing asset is trashed' }).exactOptional(),
  reason: AssetRejectReasonSchema.exactOptional(),
})

export type AssetBulkUploadCheckResult = z.infer<typeof AssetBulkUploadCheckResultSchema>

export const AssetBulkUploadCheckResponseDtoSchema = z.object({
  results: z.array(AssetBulkUploadCheckResultSchema).meta({ description: 'Upload check results' }),
})

export type AssetBulkUploadCheckResponseDto = z.infer<typeof AssetBulkUploadCheckResponseDtoSchema>

export const AssetCopyDtoSchema = z.object({
  albums: z
    .boolean()
    .default(true)
    .meta({ description: 'Copy album associations' })
    .exactOptional(),
  favorite: z.boolean().default(true).meta({ description: 'Copy favorite status' }).exactOptional(),
  sharedLinks: z.boolean().default(true).meta({ description: 'Copy shared links' }).exactOptional(),
  sidecar: z.boolean().default(true).meta({ description: 'Copy sidecar file' }).exactOptional(),
  sourceId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Source asset ID' }),
  stack: z.boolean().default(true).meta({ description: 'Copy stack association' }).exactOptional(),
  targetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Target asset ID' }),
})

export type AssetCopyDto = z.infer<typeof AssetCopyDtoSchema>

export const AssetEditActionSchema = z
  .enum(['crop', 'rotate', 'mirror'])
  .meta({ description: 'Type of edit action to perform' })

export type AssetEditAction = z.infer<typeof AssetEditActionSchema>

export const CropParametersSchema = z.object({
  height: z.int().min(1).max(9007199254740991).meta({ description: 'Height of the crop' }),
  width: z.int().min(1).max(9007199254740991).meta({ description: 'Width of the crop' }),
  x: z.int().min(0).max(9007199254740991).meta({ description: 'Top-Left X coordinate of crop' }),
  y: z.int().min(0).max(9007199254740991).meta({ description: 'Top-Left Y coordinate of crop' }),
})

export type CropParameters = z.infer<typeof CropParametersSchema>

export const RotateParametersSchema = z.object({
  angle: z.int().min(0).max(270).meta({ description: 'Rotation angle in degrees' }),
})

export type RotateParameters = z.infer<typeof RotateParametersSchema>

export const MirrorAxisSchema = z
  .enum(['horizontal', 'vertical'])
  .meta({ description: 'Axis to mirror along' })

export type MirrorAxis = z.infer<typeof MirrorAxisSchema>

export const MirrorParametersSchema = z.object({ axis: MirrorAxisSchema })

export type MirrorParameters = z.infer<typeof MirrorParametersSchema>

export const AssetEditActionItemDtoSchema = z.object({
  action: AssetEditActionSchema,
  parameters: z
    .union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema])
    .meta({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditActionItemDto = z.infer<typeof AssetEditActionItemDtoSchema>

export const AssetEditActionItemResponseDtoSchema = z.object({
  action: AssetEditActionSchema,
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset edit ID' }),
  parameters: z
    .union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema])
    .meta({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditActionItemResponseDto = z.infer<typeof AssetEditActionItemResponseDtoSchema>

export const AssetEditsCreateDtoSchema = z.object({
  edits: z
    .array(AssetEditActionItemDtoSchema)
    .min(1)
    .meta({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditsCreateDto = z.infer<typeof AssetEditsCreateDtoSchema>

export const AssetEditsResponseDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID these edits belong to' }),
  edits: z
    .array(AssetEditActionItemResponseDtoSchema)
    .meta({ description: 'List of edit actions applied to the asset' }),
})

export type AssetEditsResponseDto = z.infer<typeof AssetEditsResponseDtoSchema>

export const AssetFaceCreateDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  height: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Face bounding box height' }),
  imageHeight: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image height in pixels' }),
  imageWidth: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image width in pixels' }),
  personId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' })
    .exactOptional(),
  width: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Face bounding box width' }),
  x: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Face bounding box X coordinate' }),
  y: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Face bounding box Y coordinate' }),
})

export type AssetFaceCreateDto = z.infer<typeof AssetFaceCreateDtoSchema>

export const AssetFaceDeleteDtoSchema = z.object({
  force: z.boolean().meta({ description: 'Force delete even if person has other faces' }),
})

export type AssetFaceDeleteDto = z.infer<typeof AssetFaceDeleteDtoSchema>

export const PersonUserRoleSchema = z
  .enum(['read', 'write', 'admin'])
  .meta({
    description: 'Levels of access for managing people resources on behalf of another user.',
  })

export type PersonUserRole = z.infer<typeof PersonUserRoleSchema>

export const PersonOtherResponseDtoSchema = z.object({
  birthDate: z.string().nullable(),
  name: z.string().nullable(),
  role: PersonUserRoleSchema,
  sharedById: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
})

export type PersonOtherResponseDto = z.infer<typeof PersonOtherResponseDtoSchema>

export const PeopleUserResponseDtoSchema = z.object({
  avatarColor: UserAvatarColorSchema,
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  name: z.string().nullable().meta({ description: 'User name' }),
  profileChangedAt: z.iso.datetime({ offset: true }).meta({ description: 'Profile change date' }),
  profileImagePath: z.string().nullable().meta({ description: 'Profile image path' }),
  role: PersonUserRoleSchema.meta({ description: 'Access role' }),
})

export type PeopleUserResponseDto = z.infer<typeof PeopleUserResponseDtoSchema>

export const PersonResponseDtoSchema = z.object({
  birthDate: z.iso.date().nullable().meta({ description: 'Person date of birth' }),
  color: z.string().meta({ description: 'Person color (hex)' }).exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
  isFavorite: z.boolean().meta({ description: 'Is favorite' }).exactOptional(),
  isHidden: z.boolean().meta({ description: 'Is hidden' }),
  name: z.string().nullable().meta({ description: 'Person name' }),
  otherPeople: z.array(PersonOtherResponseDtoSchema),
  sharedBy: z
    .array(PeopleUserResponseDtoSchema)
    .meta({ description: 'Users that gave the current user access to this person' }),
  sharedWith: z
    .array(PeopleUserResponseDtoSchema)
    .meta({ description: 'Users the current user gave access to this person' }),
  thumbnailPath: z.string().nullable().meta({ description: 'Thumbnail path' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update date' })
    .exactOptional(),
})

export type PersonResponseDto = z.infer<typeof PersonResponseDtoSchema>

export const SourceTypeSchema = z
  .enum(['machine-learning', 'exif', 'manual'])
  .meta({ description: 'Face detection source type' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const AssetFaceResponseDtoSchema = z
  .object({
    boundingBoxX1: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .meta({ description: 'Bounding box X1 coordinate' }),
    boundingBoxX2: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .meta({ description: 'Bounding box X2 coordinate' }),
    boundingBoxY1: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .meta({ description: 'Bounding box Y1 coordinate' }),
    boundingBoxY2: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .meta({ description: 'Bounding box Y2 coordinate' }),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Face ID' }),
    imageHeight: z
      .int()
      .min(0)
      .max(9007199254740991)
      .meta({ description: 'Image height in pixels' }),
    imageWidth: z.int().min(0).max(9007199254740991).meta({ description: 'Image width in pixels' }),
    person: z.union([PersonResponseDtoSchema, z.null()]),
    sourceType: SourceTypeSchema.exactOptional(),
  })
  .meta({ description: 'Asset face with person' })

export type AssetFaceResponseDto = z.infer<typeof AssetFaceResponseDtoSchema>

export const AssetFaceUpdateItemSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  personId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' })
    .exactOptional(),
})

export type AssetFaceUpdateItem = z.infer<typeof AssetFaceUpdateItemSchema>

export const AssetFaceUpdateDtoSchema = z.object({
  data: z.array(AssetFaceUpdateItemSchema).meta({ description: 'Face update items' }),
})

export type AssetFaceUpdateDto = z.infer<typeof AssetFaceUpdateDtoSchema>

export const AssetFileTypeSchema = z
  .enum(['fullsize', 'preview', 'thumbnail', 'sidecar', 'encoded_video'])
  .meta({ description: 'Type of file' })

export type AssetFileType = z.infer<typeof AssetFileTypeSchema>

export const AssetFileResponseDtoSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset file ID' }),
  isEdited: z.boolean().meta({ description: 'The file was generated from an edit' }),
  isProgressive: z.boolean().meta({ description: 'The file is a progressively encoded JPEG' }),
  isTransparent: z.boolean().meta({ description: 'The file is transparent' }),
  path: z.string().meta({ description: 'File path' }),
  type: AssetFileTypeSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type AssetFileResponseDto = z.infer<typeof AssetFileResponseDtoSchema>

export const AssetIdErrorReasonSchema = z
  .enum(['duplicate', 'no_permission', 'not_found'])
  .meta({ description: 'Error reason if failed' })

export type AssetIdErrorReason = z.infer<typeof AssetIdErrorReasonSchema>

export const AssetIdsDtoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs' }),
})

export type AssetIdsDto = z.infer<typeof AssetIdsDtoSchema>

export const AssetIdsResponseDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  error: AssetIdErrorReasonSchema.exactOptional(),
  success: z.boolean().meta({ description: 'Whether operation succeeded' }),
})

export type AssetIdsResponseDto = z.infer<typeof AssetIdsResponseDtoSchema>

export const AssetJobNameSchema = z
  .enum(['refresh-faces', 'refresh-metadata', 'regenerate-thumbnail', 'transcode-video'])
  .meta({ description: 'Job name' })

export type AssetJobName = z.infer<typeof AssetJobNameSchema>

export const AssetJobsDtoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs' }),
  name: AssetJobNameSchema,
})

export type AssetJobsDto = z.infer<typeof AssetJobsDtoSchema>

export const AssetMetadataUpsertItemDtoSchema = z.object({
  key: z.string().meta({ description: 'Metadata key' }),
  value: z.record(z.string(), z.any()).meta({ description: 'Metadata value (object)' }),
})

export type AssetMetadataUpsertItemDto = z.infer<typeof AssetMetadataUpsertItemDtoSchema>

export const AssetMediaCreateDtoSchema = z.object({
  assetData: z.file().meta({ description: 'Asset file data' }),
  duration: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Duration in milliseconds (for videos)' })
    .exactOptional(),
  fileCreatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'File creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  fileModifiedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'File modification date', examples: ['2024-01-01T00:00:00.000Z'] }),
  filename: z.string().meta({ description: 'Filename' }).exactOptional(),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  livePhotoVideoId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Live photo video ID' })
    .exactOptional(),
  metadata: z
    .array(AssetMetadataUpsertItemDtoSchema)
    .meta({ description: 'Asset metadata items' })
    .exactOptional(),
  sidecarData: z.file().meta({ description: 'Sidecar file data' }).exactOptional(),
  visibility: AssetVisibilitySchema.exactOptional(),
})

export type AssetMediaCreateDto = z.infer<typeof AssetMediaCreateDtoSchema>

export const AssetMediaStatusSchema = z
  .enum(['created', 'duplicate'])
  .meta({ description: 'Upload status' })

export type AssetMediaStatus = z.infer<typeof AssetMediaStatusSchema>

export const AssetMediaResponseDtoSchema = z.object({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset media ID' }),
  status: AssetMediaStatusSchema,
})

export type AssetMediaResponseDto = z.infer<typeof AssetMediaResponseDtoSchema>

export const AssetMediaSizeSchema = z
  .enum(['fullsize', 'preview', 'thumbnail'])
  .meta({ description: 'Asset media size' })

export type AssetMediaSize = z.infer<typeof AssetMediaSizeSchema>

export const AssetMetadataBulkDeleteItemDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  key: z.string().meta({ description: 'Metadata key' }),
})

export type AssetMetadataBulkDeleteItemDto = z.infer<typeof AssetMetadataBulkDeleteItemDtoSchema>

export const AssetMetadataBulkDeleteDtoSchema = z.object({
  items: z
    .array(AssetMetadataBulkDeleteItemDtoSchema)
    .meta({ description: 'Metadata items to delete' }),
})

export type AssetMetadataBulkDeleteDto = z.infer<typeof AssetMetadataBulkDeleteDtoSchema>

export const AssetMetadataBulkResponseDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  key: z.string().meta({ description: 'Metadata key' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
  value: z.record(z.string(), z.any()).meta({ description: 'Metadata value (object)' }),
})

export type AssetMetadataBulkResponseDto = z.infer<typeof AssetMetadataBulkResponseDtoSchema>

export const AssetMetadataBulkUpsertItemDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  key: z.string().meta({ description: 'Metadata key' }),
  value: z.record(z.string(), z.any()).meta({ description: 'Metadata value (object)' }),
})

export type AssetMetadataBulkUpsertItemDto = z.infer<typeof AssetMetadataBulkUpsertItemDtoSchema>

export const AssetMetadataBulkUpsertDtoSchema = z.object({
  items: z
    .array(AssetMetadataBulkUpsertItemDtoSchema)
    .meta({ description: 'Metadata items to upsert' }),
})

export type AssetMetadataBulkUpsertDto = z.infer<typeof AssetMetadataBulkUpsertDtoSchema>

export const AssetMetadataResponseDtoSchema = z.object({
  key: z.string().meta({ description: 'Metadata key' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
  value: z.record(z.string(), z.any()).meta({ description: 'Metadata value (object)' }),
})

export type AssetMetadataResponseDto = z.infer<typeof AssetMetadataResponseDtoSchema>

export const AssetMetadataUpsertDtoSchema = z.object({
  items: z
    .array(AssetMetadataUpsertItemDtoSchema)
    .meta({ description: 'Metadata items to upsert' }),
})

export type AssetMetadataUpsertDto = z.infer<typeof AssetMetadataUpsertDtoSchema>

export const AssetOcrResponseDtoSchema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  boxScore: z.number().meta({ description: 'Confidence score for text detection box' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  text: z.string().meta({ description: 'Recognized text' }),
  textScore: z.number().meta({ description: 'Confidence score for text recognition' }),
  x1: z.number().meta({ description: 'Normalized x coordinate of box corner 1 (0-1)' }),
  x2: z.number().meta({ description: 'Normalized x coordinate of box corner 2 (0-1)' }),
  x3: z.number().meta({ description: 'Normalized x coordinate of box corner 3 (0-1)' }),
  x4: z.number().meta({ description: 'Normalized x coordinate of box corner 4 (0-1)' }),
  y1: z.number().meta({ description: 'Normalized y coordinate of box corner 1 (0-1)' }),
  y2: z.number().meta({ description: 'Normalized y coordinate of box corner 2 (0-1)' }),
  y3: z.number().meta({ description: 'Normalized y coordinate of box corner 3 (0-1)' }),
  y4: z.number().meta({ description: 'Normalized y coordinate of box corner 4 (0-1)' }),
})

export type AssetOcrResponseDto = z.infer<typeof AssetOcrResponseDtoSchema>

export const AssetOrderBySchema = z
  .enum(['takenAt', 'createdAt'])
  .meta({ description: 'Asset sorting property' })

export type AssetOrderBy = z.infer<typeof AssetOrderBySchema>

export const ExifResponseDtoSchema = z
  .object({
    city: z.string().nullable().default(null).meta({ description: 'City name' }).exactOptional(),
    country: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Country name' })
      .exactOptional(),
    dateTimeOriginal: z.iso
      .datetime({ offset: true })
      .nullable()
      .default(null)
      .meta({ description: 'Original date/time' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Image description' })
      .exactOptional(),
    exifImageHeight: z
      .int()
      .min(0)
      .max(9007199254740991)
      .nullable()
      .default(null)
      .meta({ description: 'Image height in pixels' })
      .exactOptional(),
    exifImageWidth: z
      .int()
      .min(0)
      .max(9007199254740991)
      .nullable()
      .default(null)
      .meta({ description: 'Image width in pixels' })
      .exactOptional(),
    exposureTime: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Exposure time' })
      .exactOptional(),
    fNumber: z
      .number()
      .nullable()
      .default(null)
      .meta({ description: 'F-number (aperture)' })
      .exactOptional(),
    fileSizeInByte: z
      .int()
      .min(0)
      .max(9007199254740991)
      .nullable()
      .default(null)
      .meta({ description: 'File size in bytes' })
      .exactOptional(),
    focalLength: z
      .number()
      .nullable()
      .default(null)
      .meta({ description: 'Focal length in mm' })
      .exactOptional(),
    iso: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .default(null)
      .meta({ description: 'ISO sensitivity' })
      .exactOptional(),
    latitude: z
      .number()
      .nullable()
      .default(null)
      .meta({ description: 'GPS latitude' })
      .exactOptional(),
    lensModel: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Lens model' })
      .exactOptional(),
    longitude: z
      .number()
      .nullable()
      .default(null)
      .meta({ description: 'GPS longitude' })
      .exactOptional(),
    make: z.string().nullable().default(null).meta({ description: 'Camera make' }).exactOptional(),
    model: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Camera model' })
      .exactOptional(),
    modifyDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .default(null)
      .meta({ description: 'Modification date/time' })
      .exactOptional(),
    orientation: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Image orientation' })
      .exactOptional(),
    projectionType: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Projection type' })
      .exactOptional(),
    rating: z
      .int()
      .min(1)
      .max(5)
      .nullable()
      .default(null)
      .meta({ description: 'Rating' })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'State/province name' })
      .exactOptional(),
    timeZone: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Time zone' })
      .exactOptional(),
  })
  .meta({ description: 'EXIF response' })

export type ExifResponseDto = z.infer<typeof ExifResponseDtoSchema>

export const AssetStackResponseDtoSchema = z.object({
  assetCount: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of assets in stack' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Stack ID' }),
  primaryAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Primary asset ID' }),
})

export type AssetStackResponseDto = z.infer<typeof AssetStackResponseDtoSchema>

export const TagResponseDtoSchema = z.object({
  color: z.string().meta({ description: 'Tag color (hex)' }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Tag ID' }),
  name: z.string().meta({ description: 'Tag name' }),
  parentId: z.string().meta({ description: 'Parent tag ID' }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update date' }),
  value: z.string().meta({ description: 'Tag value (full path)' }),
})

export type TagResponseDto = z.infer<typeof TagResponseDtoSchema>

export const AssetTypeEnumSchema = z
  .enum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'])
  .meta({ description: 'Asset type' })

export type AssetTypeEnum = z.infer<typeof AssetTypeEnumSchema>

export const AssetResponseDtoSchema = z.object({
  checksum: z.string().meta({ description: 'Base64 encoded SHA1 hash' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC timestamp when the asset was originally uploaded to Immich.' }),
  duplicateId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Duplicate group ID' })
    .exactOptional(),
  duration: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: 'Video/gif duration in milliseconds (null for static images)' }),
  exifInfo: ExifResponseDtoSchema.exactOptional(),
  fileCreatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
    }),
  fileModifiedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
    }),
  hasMetadata: z.boolean().meta({ description: 'Whether asset has metadata' }),
  height: z.int().min(0).max(9007199254740991).nullable().meta({ description: 'Asset height' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  isArchived: z.boolean().meta({ description: 'Is archived' }),
  isEdited: z.boolean().meta({ description: 'Is edited' }),
  isFavorite: z.boolean().meta({ description: 'Is favorite' }),
  isOffline: z.boolean().meta({ description: 'Is offline' }),
  isTrashed: z.boolean().meta({ description: 'Is trashed' }),
  libraryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Library ID' })
    .exactOptional(),
  livePhotoVideoId: z
    .string()
    .nullable()
    .meta({ description: 'Live photo video ID' })
    .exactOptional(),
  localDateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
    }),
  originalFileName: z.string().meta({ description: 'Original file name' }),
  originalMimeType: z.string().meta({ description: 'Original MIME type' }).exactOptional(),
  originalPath: z.string().meta({ description: 'Original file path' }),
  owner: UserResponseDtoSchema.exactOptional(),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner user ID' }),
  people: z.array(PersonResponseDtoSchema).exactOptional(),
  stack: z.union([AssetStackResponseDtoSchema, z.null()]).exactOptional(),
  tags: z.array(TagResponseDtoSchema).exactOptional(),
  thumbhash: z
    .string()
    .nullable()
    .meta({
      description:
        'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
    }),
  type: AssetTypeEnumSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
    }),
  visibility: AssetVisibilitySchema,
  width: z.int().min(0).max(9007199254740991).nullable().meta({ description: 'Asset width' }),
})

export type AssetResponseDto = z.infer<typeof AssetResponseDtoSchema>

export const AssetStatsResponseDtoSchema = z.object({
  images: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of images' }),
  total: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of assets' }),
  videos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of videos' }),
})

export type AssetStatsResponseDto = z.infer<typeof AssetStatsResponseDtoSchema>

export const AuthCodeCreateDtoSchema = z.object({
  codeChallenge: z
    .string()
    .regex(/^[A-Za-z0-9_-]{43}$/)
    .meta({ description: 'PKCE code challenge (S256, base64url)' }),
})

export type AuthCodeCreateDto = z.infer<typeof AuthCodeCreateDtoSchema>

export const AuthCodeExchangeDtoSchema = z.object({
  code: z.string().min(1).meta({ description: 'One-time code' }),
  codeVerifier: z
    .base64url()
    .regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
    .min(43)
    .max(128)
    .meta({ description: 'PKCE code verifier (base64url)' }),
})

export type AuthCodeExchangeDto = z.infer<typeof AuthCodeExchangeDtoSchema>

export const AuthCodeResponseDtoSchema = z.object({
  code: z.string().meta({ description: 'One-time code' }),
})

export type AuthCodeResponseDto = z.infer<typeof AuthCodeResponseDtoSchema>

export const AuthStatusResponseDtoSchema = z.object({
  expiresAt: z.string().meta({ description: 'Session expiration date' }).exactOptional(),
  isElevated: z.boolean().meta({ description: 'Is elevated session' }),
  password: z.boolean().meta({ description: 'Has password set' }),
  pinCode: z.boolean().meta({ description: 'Has PIN code set' }),
  pinExpiresAt: z.string().meta({ description: 'PIN expiration date' }).exactOptional(),
})

export type AuthStatusResponseDto = z.infer<typeof AuthStatusResponseDtoSchema>

export const AvatarUpdateSchema = z.object({ color: UserAvatarColorSchema.exactOptional() })

export type AvatarUpdate = z.infer<typeof AvatarUpdateSchema>

export const BoolFilterSchema = z.object({ eq: z.boolean() })

export type BoolFilter = z.infer<typeof BoolFilterSchema>

export const BulkIdResponseDtoSchema = z.object({
  error: BulkIdErrorReasonSchema.exactOptional(),
  errorMessage: z.string().exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'ID' }),
  success: z.boolean().meta({ description: 'Whether operation succeeded' }),
})

export type BulkIdResponseDto = z.infer<typeof BulkIdResponseDtoSchema>

export const BulkIdsDtoSchema = z.object({
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'IDs to process' }),
})

export type BulkIdsDto = z.infer<typeof BulkIdsDtoSchema>

export const CalendarHeatmapResponseDtoSchema = z.object({
  from: z.string().meta({ description: 'Start date in UTC', examples: ['2024-01-01'] }),
  series: z.array(
    z.object({
      count: z.int().min(0).max(9007199254740991).meta({ description: 'Activity count' }),
      date: z.string().meta({ description: 'Date in UTC', examples: ['2024-01-01'] }),
    }),
  ),
  to: z.string().meta({ description: 'End date in UTC', examples: ['2024-12-31'] }),
  totalCount: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Total activity count over the period' }),
})

export type CalendarHeatmapResponseDto = z.infer<typeof CalendarHeatmapResponseDtoSchema>

export const CalendarHeatmapTypeSchema = z
  .enum(['Upload', 'Taken'])
  .meta({ description: 'Type of calendar heatmap' })

export type CalendarHeatmapType = z.infer<typeof CalendarHeatmapTypeSchema>

export const CastResponseSchema = z.object({
  gCastEnabled: z.boolean().meta({ description: 'Whether Google Cast is enabled' }),
})

export type CastResponse = z.infer<typeof CastResponseSchema>

export const CastUpdateSchema = z.object({
  gCastEnabled: z.boolean().meta({ description: 'Whether Google Cast is enabled' }).exactOptional(),
})

export type CastUpdate = z.infer<typeof CastUpdateSchema>

export const ChangePasswordDtoSchema = z.object({
  invalidateSessions: z
    .boolean()
    .default(false)
    .meta({ description: 'Invalidate all other sessions' })
    .exactOptional(),
  newPassword: z
    .string()
    .min(8)
    .meta({ description: 'New password (min 8 characters)', examples: ['password'] }),
  password: z.string().meta({ description: 'Current password', examples: ['password'] }),
})

export type ChangePasswordDto = z.infer<typeof ChangePasswordDtoSchema>

export const ClusterGroupRequestCreateDtoSchema = z.object({
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User to invite into the cluster group' }),
})

export type ClusterGroupRequestCreateDto = z.infer<typeof ClusterGroupRequestCreateDtoSchema>

export const ClusterGroupRequestResponseDtoSchema = z.object({
  clusterGroupId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Cluster group the user is invited to join' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Request ID' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User the request was created for' }),
})

export type ClusterGroupRequestResponseDto = z.infer<typeof ClusterGroupRequestResponseDtoSchema>

export const CreateAlbumDtoSchema = z.object({
  albumName: z.string().meta({ description: 'Album name' }),
  albumUsers: z
    .array(AlbumUserCreateDtoSchema)
    .meta({ description: 'Album users' })
    .exactOptional(),
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Initial asset IDs' })
    .exactOptional(),
  description: z.string().nullable().meta({ description: 'Album description' }).exactOptional(),
})

export type CreateAlbumDto = z.infer<typeof CreateAlbumDtoSchema>

export const CreateLibraryDtoSchema = z.object({
  exclusionPatterns: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Exclusion patterns (max 128)' })
    .exactOptional(),
  importPaths: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Import paths (max 128)' })
    .exactOptional(),
  name: z.string().min(1).meta({ description: 'Library name' }).exactOptional(),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner user ID' }),
})

export type CreateLibraryDto = z.infer<typeof CreateLibraryDtoSchema>

export const CreateProfileImageDtoSchema = z.object({
  file: z.file().meta({ description: 'Profile image file' }),
})

export type CreateProfileImageDto = z.infer<typeof CreateProfileImageDtoSchema>

export const CreateProfileImageResponseDtoSchema = z.object({
  profileChangedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Profile image change date', examples: ['2024-01-01T00:00:00.000Z'] }),
  profileImagePath: z.string().meta({ description: 'Profile image file path' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type CreateProfileImageResponseDto = z.infer<typeof CreateProfileImageResponseDtoSchema>

export const DatabaseBackupDeleteDtoSchema = z.object({
  backups: z.array(z.string()).meta({ description: 'Backup filenames to delete' }),
})

export type DatabaseBackupDeleteDto = z.infer<typeof DatabaseBackupDeleteDtoSchema>

export const DatabaseBackupDtoSchema = z.object({
  filename: z.string().meta({ description: 'Backup filename' }),
  filesize: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Backup file size' }),
  timezone: z.string().meta({ description: 'Backup timezone' }),
})

export type DatabaseBackupDto = z.infer<typeof DatabaseBackupDtoSchema>

export const DatabaseBackupListResponseDtoSchema = z.object({
  backups: z.array(DatabaseBackupDtoSchema).meta({ description: 'List of backups' }),
})

export type DatabaseBackupListResponseDto = z.infer<typeof DatabaseBackupListResponseDtoSchema>

export const DatabaseBackupUploadDtoSchema = z.object({
  file: z.file().meta({ description: 'Database backup file' }).exactOptional(),
})

export type DatabaseBackupUploadDto = z.infer<typeof DatabaseBackupUploadDtoSchema>

export const DateFilterSchema = z.object({
  eq: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  gt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  gte: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  lt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  lte: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  ne: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
})

export type DateFilter = z.infer<typeof DateFilterSchema>

export const DateFilterNullableSchema = z.object({
  eq: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  gt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  gte: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  lt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  lte: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  ne: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
})

export type DateFilterNullable = z.infer<typeof DateFilterNullableSchema>

export const DownloadArchiveDtoSchema = z.object({
  archiveName: z
    .string()
    .meta({ description: 'The name of the archive to download, without extension' })
    .exactOptional(),
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs' }),
  edited: z.boolean().meta({ description: 'Download edited asset if available' }).exactOptional(),
})

export type DownloadArchiveDto = z.infer<typeof DownloadArchiveDtoSchema>

export const DownloadArchiveInfoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs in this archive' }),
  size: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Archive size in bytes' }),
})

export type DownloadArchiveInfo = z.infer<typeof DownloadArchiveInfoSchema>

export const DownloadInfoDtoSchema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID to download' })
    .exactOptional(),
  archiveSize: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Archive size limit in bytes' })
    .exactOptional(),
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs to download' })
    .exactOptional(),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID to download assets from' })
    .exactOptional(),
})

export type DownloadInfoDto = z.infer<typeof DownloadInfoDtoSchema>

export const DownloadResponseSchema = z.object({
  archiveSize: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Maximum archive size in bytes' }),
  includeEmbeddedVideos: z
    .boolean()
    .meta({ description: 'Whether to include embedded videos in downloads' }),
})

export type DownloadResponse = z.infer<typeof DownloadResponseSchema>

export const DownloadResponseDtoSchema = z.object({
  archives: z.array(DownloadArchiveInfoSchema).meta({ description: 'Archive information' }),
  totalSize: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total size in bytes' }),
})

export type DownloadResponseDto = z.infer<typeof DownloadResponseDtoSchema>

export const DownloadUpdateSchema = z.object({
  archiveSize: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Maximum archive size in bytes' })
    .exactOptional(),
  includeEmbeddedVideos: z
    .boolean()
    .meta({ description: 'Whether to include embedded videos in downloads' })
    .exactOptional(),
})

export type DownloadUpdate = z.infer<typeof DownloadUpdateSchema>

export const DuplicateResolveGroupDtoSchema = z.object({
  duplicateId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  keepAssetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs to keep' }),
  trashAssetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs to trash or delete' }),
})

export type DuplicateResolveGroupDto = z.infer<typeof DuplicateResolveGroupDtoSchema>

export const DuplicateResolveDtoSchema = z.object({
  groups: z
    .array(DuplicateResolveGroupDtoSchema)
    .min(1)
    .meta({ description: 'List of duplicate groups to resolve' }),
})

export type DuplicateResolveDto = z.infer<typeof DuplicateResolveDtoSchema>

export const DuplicateResponseDtoSchema = z.object({
  assets: z.array(AssetResponseDtoSchema).meta({ description: 'Duplicate assets' }),
  duplicateId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Duplicate group ID' }),
  suggestedKeepAssetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Suggested asset IDs to keep based on file size and EXIF data' }),
})

export type DuplicateResponseDto = z.infer<typeof DuplicateResponseDtoSchema>

export const EmailNotificationsResponseSchema = z.object({
  albumInvite: z
    .boolean()
    .meta({ description: 'Whether to receive email notifications for album invites' }),
  albumUpdate: z
    .boolean()
    .meta({ description: 'Whether to receive email notifications for album updates' }),
  enabled: z.boolean().meta({ description: 'Whether email notifications are enabled' }),
})

export type EmailNotificationsResponse = z.infer<typeof EmailNotificationsResponseSchema>

export const EmailNotificationsUpdateSchema = z.object({
  albumInvite: z
    .boolean()
    .meta({ description: 'Whether to receive email notifications for album invites' })
    .exactOptional(),
  albumUpdate: z
    .boolean()
    .meta({ description: 'Whether to receive email notifications for album updates' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Whether email notifications are enabled' })
    .exactOptional(),
})

export type EmailNotificationsUpdate = z.infer<typeof EmailNotificationsUpdateSchema>

export const EmailTemplateSchema = z
  .enum(['test', 'welcome', 'reset-password', 'album-invite', 'album-update'])
  .meta({ description: 'Email template name' })

export type EmailTemplate = z.infer<typeof EmailTemplateSchema>

export const EnumFilterAssetTypeSchema = z.object({
  eq: AssetTypeEnumSchema.exactOptional(),
  in: z.array(AssetTypeEnumSchema).min(1).exactOptional(),
  ne: AssetTypeEnumSchema.exactOptional(),
  notIn: z.array(AssetTypeEnumSchema).min(1).exactOptional(),
})

export type EnumFilterAssetType = z.infer<typeof EnumFilterAssetTypeSchema>

export const EnumFilterAssetVisibilitySchema = z.object({
  eq: AssetVisibilitySchema.exactOptional(),
  in: z.array(AssetVisibilitySchema).min(1).exactOptional(),
  ne: AssetVisibilitySchema.exactOptional(),
  notIn: z.array(AssetVisibilitySchema).min(1).exactOptional(),
})

export type EnumFilterAssetVisibility = z.infer<typeof EnumFilterAssetVisibilitySchema>

export const FaceDtoSchema = z.object({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Face ID' }),
})

export type FaceDto = z.infer<typeof FaceDtoSchema>

export const FoldersResponseSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether folders are enabled' }),
  sidebarWeb: z.boolean().meta({ description: 'Whether folders appear in web sidebar' }),
})

export type FoldersResponse = z.infer<typeof FoldersResponseSchema>

export const FoldersUpdateSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether folders are enabled' }).exactOptional(),
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether folders appear in web sidebar' })
    .exactOptional(),
})

export type FoldersUpdate = z.infer<typeof FoldersUpdateSchema>

export const IdFilterSchema = z.object({
  eq: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .exactOptional(),
  ne: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .exactOptional(),
})

export type IdFilter = z.infer<typeof IdFilterSchema>

export const IdFilterNullableSchema = z.object({
  eq: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .exactOptional(),
  ne: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .exactOptional(),
})

export type IdFilterNullable = z.infer<typeof IdFilterNullableSchema>

export const IdsFilterSchema = z.object({
  all: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(1)
    .exactOptional(),
  any: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(1)
    .exactOptional(),
  none: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(1)
    .exactOptional(),
})

export type IdsFilter = z.infer<typeof IdsFilterSchema>

export const IntegrityReportSchema = z
  .enum(['untracked_file', 'missing_file', 'checksum_mismatch'])
  .meta({ description: 'Integrity report type' })

export type IntegrityReport = z.infer<typeof IntegrityReportSchema>

export const IntegrityReportResponseDtoSchema = z.object({
  items: z.array(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'Integrity report item id' }),
      path: z.string().meta({ description: 'Integrity report item path' }),
      type: IntegrityReportSchema,
    }),
  ),
  nextCursor: z.string().exactOptional(),
})

export type IntegrityReportResponseDto = z.infer<typeof IntegrityReportResponseDtoSchema>

export const IntegrityReportSummaryResponseDtoSchema = z.object({
  checksum_mismatch: z.int().min(0).max(9007199254740991),
  missing_file: z.int().min(0).max(9007199254740991),
  untracked_file: z.int().min(0).max(9007199254740991),
})

export type IntegrityReportSummaryResponseDto = z.infer<
  typeof IntegrityReportSummaryResponseDtoSchema
>

export const ManualJobNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'Manual job name' })

export type ManualJobName = z.infer<typeof ManualJobNameSchema>

export const JobCreateDtoSchema = z.object({ name: ManualJobNameSchema })

export type JobCreateDto = z.infer<typeof JobCreateDtoSchema>

export const JobNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'Job name' })

export type JobName = z.infer<typeof JobNameSchema>

export const LibraryResponseDtoSchema = z.object({
  assetCount: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of assets' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  exclusionPatterns: z.array(z.string()).meta({ description: 'Exclusion patterns' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Library ID' }),
  importPaths: z.array(z.string()).meta({ description: 'Import paths' }),
  name: z.string().meta({ description: 'Library name' }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner user ID' }),
  refreshedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Last refresh date', examples: ['2024-01-01T00:00:00.000Z'] }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type LibraryResponseDto = z.infer<typeof LibraryResponseDtoSchema>

export const LibraryStatsResponseDtoSchema = z.object({
  photos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of photos' }),
  total: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of assets' }),
  usage: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Storage usage in bytes' }),
  videos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of videos' }),
})

export type LibraryStatsResponseDto = z.infer<typeof LibraryStatsResponseDtoSchema>

export const LicenseKeyDtoSchema = z.object({
  activationKey: z.string().meta({ description: 'Activation key' }),
  licenseKey: z
    .string()
    .regex(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)
    .meta({ description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)' }),
})

export type LicenseKeyDto = z.infer<typeof LicenseKeyDtoSchema>

export const UserLicenseSchema = z.object({
  activatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Activation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  activationKey: z.string().meta({ description: 'Activation key' }),
  licenseKey: z
    .string()
    .regex(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)
    .meta({ description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)' }),
})

export type UserLicense = z.infer<typeof UserLicenseSchema>

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDto = z.infer<typeof LicenseResponseDtoSchema>

export const LoginCredentialDtoSchema = z.object({
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email', examples: ['testuser@email.com'] }),
  password: z.string().meta({ description: 'User password', examples: ['password'] }),
})

export type LoginCredentialDto = z.infer<typeof LoginCredentialDtoSchema>

export const LoginResponseDtoSchema = z.object({
  accessToken: z.string().meta({ description: 'Access token' }),
  isAdmin: z.boolean().meta({ description: 'Is admin user' }),
  isOnboarded: z.boolean().meta({ description: 'Is onboarded' }),
  name: z.string().nullable().meta({ description: 'User name' }),
  profileImagePath: z.string().nullable().meta({ description: 'Profile image path' }),
  shouldChangePassword: z.boolean().meta({ description: 'Should change password' }),
  userEmail: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type LoginResponseDto = z.infer<typeof LoginResponseDtoSchema>

export const LogoutResponseDtoSchema = z.object({
  redirectUri: z.string().meta({ description: 'Redirect URI' }),
  successful: z.boolean().meta({ description: 'Logout successful' }),
})

export type LogoutResponseDto = z.infer<typeof LogoutResponseDtoSchema>

export const MaintenanceActionSchema = z
  .enum(['start', 'end', 'select_database_restore', 'restore_database', 'rollback'])
  .meta({ description: 'Maintenance action' })

export type MaintenanceAction = z.infer<typeof MaintenanceActionSchema>

export const MaintenanceAuthDtoSchema = z.object({
  username: z.string().meta({ description: 'Maintenance username' }),
})

export type MaintenanceAuthDto = z.infer<typeof MaintenanceAuthDtoSchema>

export const StorageFolderSchema = z
  .enum(['encoded-video', 'library', 'upload', 'profile', 'thumbs', 'backups'])
  .meta({ description: 'Storage folder' })

export type StorageFolder = z.infer<typeof StorageFolderSchema>

export const MaintenanceDetectInstallStorageFolderDtoSchema = z.object({
  files: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of files in the folder' }),
  folder: StorageFolderSchema,
  readable: z.boolean().meta({ description: 'Whether the folder is readable' }),
  writable: z.boolean().meta({ description: 'Whether the folder is writable' }),
})

export type MaintenanceDetectInstallStorageFolderDto = z.infer<
  typeof MaintenanceDetectInstallStorageFolderDtoSchema
>

export const MaintenanceDetectInstallResponseDtoSchema = z.object({
  storage: z.array(MaintenanceDetectInstallStorageFolderDtoSchema),
})

export type MaintenanceDetectInstallResponseDto = z.infer<
  typeof MaintenanceDetectInstallResponseDtoSchema
>

export const MaintenanceLoginDtoSchema = z.object({
  token: z.string().meta({ description: 'Maintenance token' }).exactOptional(),
})

export type MaintenanceLoginDto = z.infer<typeof MaintenanceLoginDtoSchema>

export const MaintenanceStatusResponseDtoSchema = z.object({
  action: MaintenanceActionSchema,
  active: z.boolean(),
  error: z.string().exactOptional(),
  futoBackupsJobId: z.string().meta({ description: 'FUTO Backups job ID' }).exactOptional(),
  progress: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
  task: z.string().exactOptional(),
})

export type MaintenanceStatusResponseDto = z.infer<typeof MaintenanceStatusResponseDtoSchema>

export const MapMarkerResponseDtoSchema = z.object({
  city: z.string().nullable().meta({ description: 'City name' }),
  country: z.string().nullable().meta({ description: 'Country name' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  lat: z.number().meta({ description: 'Latitude' }),
  lon: z.number().meta({ description: 'Longitude' }),
  state: z.string().nullable().meta({ description: 'State/Province name' }),
})

export type MapMarkerResponseDto = z.infer<typeof MapMarkerResponseDtoSchema>

export const MapReverseGeocodeResponseDtoSchema = z.object({
  city: z.string().nullable().meta({ description: 'City name' }),
  country: z.string().nullable().meta({ description: 'Country name' }),
  state: z.string().nullable().meta({ description: 'State/Province name' }),
})

export type MapReverseGeocodeResponseDto = z.infer<typeof MapReverseGeocodeResponseDtoSchema>

export const MemoriesResponseSchema = z.object({
  duration: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Memory duration in seconds' }),
  enabled: z.boolean().meta({ description: 'Whether memories are enabled' }),
  sidebarWeb: z.boolean().meta({ description: 'Whether memories appear in web sidebar' }),
})

export type MemoriesResponse = z.infer<typeof MemoriesResponseSchema>

export const MemoriesUpdateSchema = z.object({
  duration: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Memory duration in seconds' })
    .exactOptional(),
  enabled: z.boolean().meta({ description: 'Whether memories are enabled' }).exactOptional(),
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether memories appear in web sidebar' })
    .exactOptional(),
})

export type MemoriesUpdate = z.infer<typeof MemoriesUpdateSchema>

export const MemoryDataDtoSchema = z.object({
  personId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID (birthday memories)' })
    .exactOptional(),
  personName: z
    .string()
    .meta({ description: 'Name of the person when the memory was created (birthday memories)' })
    .exactOptional(),
  year: z.int().min(1000).max(9999).meta({ description: 'Year of the memory' }),
})

export type MemoryDataDto = z.infer<typeof MemoryDataDtoSchema>

export const MemoryTypeSchema = z
  .enum(['on_this_day', 'birthday'])
  .meta({ description: 'Memory type' })

export type MemoryType = z.infer<typeof MemoryTypeSchema>

export const MemoryCreateDtoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs to associate with memory' })
    .exactOptional(),
  data: MemoryDataDtoSchema,
  hideAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Date when memory should be hidden',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  isSaved: z.boolean().meta({ description: 'Is memory saved' }).exactOptional(),
  memoryAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Memory date', examples: ['2024-01-01T00:00:00.000Z'] }),
  seenAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Date when memory was seen', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  showAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Date when memory should be shown',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  type: MemoryTypeSchema,
})

export type MemoryCreateDto = z.infer<typeof MemoryCreateDtoSchema>

export const MemoryResponseDtoSchema = z.object({
  assets: z.array(AssetResponseDtoSchema),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  data: MemoryDataDtoSchema,
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Deletion date', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  hideAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Date when memory should be hidden',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
  isSaved: z.boolean().meta({ description: 'Is memory saved' }),
  memoryAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Memory date', examples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner user ID' }),
  seenAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Date when memory was seen', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  showAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Date when memory should be shown',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  type: MemoryTypeSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type MemoryResponseDto = z.infer<typeof MemoryResponseDtoSchema>

export const MemorySearchOrderSchema = z
  .enum(['asc', 'desc', 'random'])
  .meta({ description: 'Sort order' })

export type MemorySearchOrder = z.infer<typeof MemorySearchOrderSchema>

export const MemoryStatisticsResponseDtoSchema = z.object({
  total: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of memories' }),
})

export type MemoryStatisticsResponseDto = z.infer<typeof MemoryStatisticsResponseDtoSchema>

export const MemoryTypeV1Schema = z.literal('on_this_day')

export type MemoryTypeV1 = z.infer<typeof MemoryTypeV1Schema>

export const MemoryUpdateDtoSchema = z.object({
  isSaved: z.boolean().meta({ description: 'Is memory saved' }).exactOptional(),
  memoryAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Memory date', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  seenAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Date when memory was seen', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
})

export type MemoryUpdateDto = z.infer<typeof MemoryUpdateDtoSchema>

export const MergePersonDtoSchema = z.object({
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Person IDs to merge' }),
})

export type MergePersonDto = z.infer<typeof MergePersonDtoSchema>

export const StringFilterSchema = z.object({
  eq: z.string().exactOptional(),
  in: z.array(z.string()).min(1).exactOptional(),
  ne: z.string().exactOptional(),
  notIn: z.array(z.string()).min(1).exactOptional(),
})

export type StringFilter = z.infer<typeof StringFilterSchema>

export const StringFilterNullableSchema = z.object({
  eq: z.string().nullable().exactOptional(),
  in: z.array(z.string()).min(1).exactOptional(),
  ne: z.string().nullable().exactOptional(),
  notIn: z.array(z.string()).min(1).exactOptional(),
})

export type StringFilterNullable = z.infer<typeof StringFilterNullableSchema>

export const StringPatternFilterSchema = z.object({
  endsWith: z.string().min(1).exactOptional(),
  eq: z.string().nullable().exactOptional(),
  in: z.array(z.string()).min(1).exactOptional(),
  like: z.string().min(1).exactOptional(),
  ne: z.string().nullable().exactOptional(),
  notIn: z.array(z.string()).min(1).exactOptional(),
  notLike: z.string().min(1).exactOptional(),
  startsWith: z.string().min(1).exactOptional(),
})

export type StringPatternFilter = z.infer<typeof StringPatternFilterSchema>

export const NumberFilterSchema = z.object({
  eq: z.number().exactOptional(),
  gt: z.number().exactOptional(),
  gte: z.number().exactOptional(),
  in: z.array(z.number()).min(1).exactOptional(),
  lt: z.number().exactOptional(),
  lte: z.number().exactOptional(),
  ne: z.number().exactOptional(),
  notIn: z.array(z.number()).min(1).exactOptional(),
})

export type NumberFilter = z.infer<typeof NumberFilterSchema>

export const StringSimilarityFilterSchema = z.object({ matches: z.string().min(1) })

export type StringSimilarityFilter = z.infer<typeof StringSimilarityFilterSchema>

export const NumberFilterNullableSchema = z.object({
  eq: z.number().nullable().exactOptional(),
  gt: z.number().exactOptional(),
  gte: z.number().exactOptional(),
  in: z.array(z.number()).min(1).exactOptional(),
  lt: z.number().exactOptional(),
  lte: z.number().exactOptional(),
  ne: z.number().nullable().exactOptional(),
  notIn: z.array(z.number()).min(1).exactOptional(),
})

export type NumberFilterNullable = z.infer<typeof NumberFilterNullableSchema>

export const SearchFilterBranchSchema = z.strictObject({
  albumIds: IdsFilterSchema.exactOptional(),
  checksum: StringFilterSchema.exactOptional(),
  city: StringFilterNullableSchema.exactOptional(),
  country: StringFilterNullableSchema.exactOptional(),
  createdAt: DateFilterSchema.exactOptional(),
  description: StringPatternFilterSchema.exactOptional(),
  encodedVideoPath: StringFilterSchema.exactOptional(),
  fileSizeInBytes: NumberFilterSchema.exactOptional(),
  hasAlbums: BoolFilterSchema.exactOptional(),
  hasPeople: BoolFilterSchema.exactOptional(),
  hasTags: BoolFilterSchema.exactOptional(),
  id: IdFilterSchema.exactOptional(),
  isEncoded: BoolFilterSchema.exactOptional(),
  isFavorite: BoolFilterSchema.exactOptional(),
  isMotion: BoolFilterSchema.exactOptional(),
  isOffline: BoolFilterSchema.exactOptional(),
  lensModel: StringFilterNullableSchema.exactOptional(),
  libraryId: IdFilterNullableSchema.exactOptional(),
  make: StringFilterNullableSchema.exactOptional(),
  model: StringFilterNullableSchema.exactOptional(),
  ocr: StringSimilarityFilterSchema.exactOptional(),
  originalFileName: StringPatternFilterSchema.exactOptional(),
  originalPath: StringPatternFilterSchema.exactOptional(),
  personIds: IdsFilterSchema.exactOptional(),
  rating: NumberFilterNullableSchema.exactOptional(),
  state: StringFilterNullableSchema.exactOptional(),
  tagIds: IdsFilterSchema.exactOptional(),
  takenAt: DateFilterSchema.exactOptional(),
  trashedAt: DateFilterNullableSchema.exactOptional(),
  type: EnumFilterAssetTypeSchema.exactOptional(),
  updatedAt: DateFilterSchema.exactOptional(),
  visibility: EnumFilterAssetVisibilitySchema.exactOptional(),
})

export type SearchFilterBranch = z.infer<typeof SearchFilterBranchSchema>

export const SearchFilterSchema = z.strictObject({
  albumIds: IdsFilterSchema.exactOptional(),
  checksum: StringFilterSchema.exactOptional(),
  city: StringFilterNullableSchema.exactOptional(),
  country: StringFilterNullableSchema.exactOptional(),
  createdAt: DateFilterSchema.exactOptional(),
  description: StringPatternFilterSchema.exactOptional(),
  encodedVideoPath: StringFilterSchema.exactOptional(),
  fileSizeInBytes: NumberFilterSchema.exactOptional(),
  hasAlbums: BoolFilterSchema.exactOptional(),
  hasPeople: BoolFilterSchema.exactOptional(),
  hasTags: BoolFilterSchema.exactOptional(),
  id: IdFilterSchema.exactOptional(),
  isEncoded: BoolFilterSchema.exactOptional(),
  isFavorite: BoolFilterSchema.exactOptional(),
  isMotion: BoolFilterSchema.exactOptional(),
  isOffline: BoolFilterSchema.exactOptional(),
  lensModel: StringFilterNullableSchema.exactOptional(),
  libraryId: IdFilterNullableSchema.exactOptional(),
  make: StringFilterNullableSchema.exactOptional(),
  model: StringFilterNullableSchema.exactOptional(),
  ocr: StringSimilarityFilterSchema.exactOptional(),
  or: z.array(SearchFilterBranchSchema).min(1).exactOptional(),
  originalFileName: StringPatternFilterSchema.exactOptional(),
  originalPath: StringPatternFilterSchema.exactOptional(),
  personIds: IdsFilterSchema.exactOptional(),
  rating: NumberFilterNullableSchema.exactOptional(),
  state: StringFilterNullableSchema.exactOptional(),
  tagIds: IdsFilterSchema.exactOptional(),
  takenAt: DateFilterSchema.exactOptional(),
  trashedAt: DateFilterNullableSchema.exactOptional(),
  type: EnumFilterAssetTypeSchema.exactOptional(),
  updatedAt: DateFilterSchema.exactOptional(),
  visibility: EnumFilterAssetVisibilitySchema.exactOptional(),
})

export type SearchFilter = z.infer<typeof SearchFilterSchema>

export const SearchOrderFieldSchema = z.enum([
  'fileCreatedAt',
  'localDateTime',
  'fileSizeInBytes',
  'rating',
])

export type SearchOrderField = z.infer<typeof SearchOrderFieldSchema>

export const SearchOrderSchema = z.object({
  direction: AssetOrderSchema.default('desc').exactOptional(),
  field: SearchOrderFieldSchema.default('fileCreatedAt').exactOptional(),
})

export type SearchOrder = z.infer<typeof SearchOrderSchema>

export const MetadataSearchDtoSchema = z.object({
  albumIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by album IDs', deprecated: true })
    .exactOptional(),
  checksum: z
    .string()
    .meta({ description: 'Filter by file checksum', deprecated: true })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'Filter by city name', deprecated: true })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'Filter by country name', deprecated: true })
    .exactOptional(),
  createdAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  createdBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  cursor: z
    .string()
    .min(1)
    .meta({ description: 'Cursor for the next page of results' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Filter by description text', deprecated: true })
    .exactOptional(),
  encodedVideoPath: z
    .string()
    .meta({ description: 'Filter by encoded video file path', deprecated: true })
    .exactOptional(),
  filter: SearchFilterSchema.exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Filter by asset ID', deprecated: true })
    .exactOptional(),
  isEncoded: z
    .boolean()
    .meta({ description: 'Filter by encoded status', deprecated: true })
    .exactOptional(),
  isFavorite: z
    .boolean()
    .meta({ description: 'Filter by favorite status', deprecated: true })
    .exactOptional(),
  isMotion: z
    .boolean()
    .meta({ description: 'Filter by motion photo status', deprecated: true })
    .exactOptional(),
  isNotInAlbum: z
    .boolean()
    .meta({ description: 'Filter assets not in any album', deprecated: true })
    .exactOptional(),
  isOffline: z
    .boolean()
    .meta({ description: 'Filter by offline status', deprecated: true })
    .exactOptional(),
  lensModel: z
    .string()
    .nullable()
    .meta({ description: 'Filter by lens model', deprecated: true })
    .exactOptional(),
  libraryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Library ID to filter by', deprecated: true })
    .exactOptional(),
  make: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera make', deprecated: true })
    .exactOptional(),
  model: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera model', deprecated: true })
    .exactOptional(),
  ocr: z
    .string()
    .meta({ description: 'Filter by OCR text content', deprecated: true })
    .exactOptional(),
  order: AssetOrderSchema.meta({ description: 'Sort order', deprecated: true }).exactOptional(),
  orderBy: SearchOrderSchema.exactOptional(),
  originalFileName: z
    .string()
    .meta({ description: 'Filter by original file name', deprecated: true })
    .exactOptional(),
  originalPath: z
    .string()
    .meta({ description: 'Filter by original file path', deprecated: true })
    .exactOptional(),
  page: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Page number', deprecated: true })
    .exactOptional(),
  personIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by person IDs', deprecated: true })
    .exactOptional(),
  previewPath: z
    .string()
    .meta({ description: 'Filter by preview file path', deprecated: true })
    .exactOptional(),
  rating: z
    .int()
    .min(1)
    .max(5)
    .nullable()
    .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
    .exactOptional(),
  size: z
    .int()
    .min(1)
    .max(1000)
    .default(250)
    .meta({ description: 'Number of results to return' })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Filter by state/province name', deprecated: true })
    .exactOptional(),
  tagIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .nullable()
    .meta({ description: 'Filter by tag IDs', deprecated: true })
    .exactOptional(),
  takenAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  takenBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  thumbnailPath: z
    .string()
    .meta({ description: 'Filter by thumbnail file path', deprecated: true })
    .exactOptional(),
  trashedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  type: AssetTypeEnumSchema.meta({ deprecated: true }).exactOptional(),
  updatedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  updatedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  visibility: AssetVisibilitySchema.meta({ deprecated: true }).exactOptional(),
  withDeleted: z
    .boolean()
    .meta({ description: 'Include deleted assets', deprecated: true })
    .exactOptional(),
  withExif: z.boolean().meta({ description: 'Include EXIF data in response' }).exactOptional(),
  withPeople: z.boolean().meta({ description: 'Include people data in response' }).exactOptional(),
  withStacked: z.boolean().meta({ description: 'Include stacked assets' }).exactOptional(),
})

export type MetadataSearchDto = z.infer<typeof MetadataSearchDtoSchema>

export const NotificationLevelSchema = z
  .enum(['success', 'error', 'warning', 'info'])
  .meta({ description: 'Notification level' })

export type NotificationLevel = z.infer<typeof NotificationLevelSchema>

export const NotificationTypeSchema = z
  .enum([
    'JobFailed',
    'BackupFailed',
    'SystemMessage',
    'AlbumInvite',
    'AlbumUpdate',
    'ClusterGroupRequest',
    'Custom',
  ])
  .meta({ description: 'Notification type' })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const NotificationCreateDtoSchema = z.object({
  data: z
    .record(z.string(), z.any())
    .meta({ description: 'Additional notification data' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Notification description' })
    .exactOptional(),
  level: NotificationLevelSchema.exactOptional(),
  readAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({
      description: 'Date when notification was read',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Notification title' }),
  type: NotificationTypeSchema.exactOptional(),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID to send notification to' }),
})

export type NotificationCreateDto = z.infer<typeof NotificationCreateDtoSchema>

export const NotificationDeleteAllDtoSchema = z.object({
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(1)
    .meta({ description: 'Notification IDs to delete' }),
})

export type NotificationDeleteAllDto = z.infer<typeof NotificationDeleteAllDtoSchema>

export const NotificationDtoSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  data: z
    .record(z.string(), z.any())
    .meta({ description: 'Additional notification data' })
    .exactOptional(),
  description: z.string().meta({ description: 'Notification description' }).exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Notification ID' }),
  level: NotificationLevelSchema,
  readAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Date when notification was read',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Notification title' }),
  type: NotificationTypeSchema,
})

export type NotificationDto = z.infer<typeof NotificationDtoSchema>

export const NotificationUpdateAllDtoSchema = z.object({
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(1)
    .meta({ description: 'Notification IDs to update' }),
  readAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({
      description: 'Date when notifications were read',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
})

export type NotificationUpdateAllDto = z.infer<typeof NotificationUpdateAllDtoSchema>

export const NotificationUpdateDtoSchema = z.object({
  readAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({
      description: 'Date when notification was read',
      examples: ['2024-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
})

export type NotificationUpdateDto = z.infer<typeof NotificationUpdateDtoSchema>

export const OAuthAuthorizeResponseDtoSchema = z.object({
  url: z.string().meta({ description: 'OAuth authorization URL' }),
})

export type OAuthAuthorizeResponseDto = z.infer<typeof OAuthAuthorizeResponseDtoSchema>

export const OAuthBackchannelLogoutDtoSchema = z.object({
  logout_token: z.string().meta({ description: 'OAuth logout token' }),
})

export type OAuthBackchannelLogoutDto = z.infer<typeof OAuthBackchannelLogoutDtoSchema>

export const OAuthCallbackDtoSchema = z.object({
  codeVerifier: z.string().meta({ description: 'OAuth code verifier (PKCE)' }).exactOptional(),
  state: z.string().meta({ description: 'OAuth state parameter' }).exactOptional(),
  url: z.string().min(1).meta({ description: 'OAuth callback URL' }),
})

export type OAuthCallbackDto = z.infer<typeof OAuthCallbackDtoSchema>

export const OAuthConfigDtoSchema = z.object({
  codeChallenge: z.string().meta({ description: 'OAuth code challenge (PKCE)' }).exactOptional(),
  redirectUri: z.string().meta({ description: 'OAuth redirect URI' }),
  state: z.string().meta({ description: 'OAuth state parameter' }).exactOptional(),
})

export type OAuthConfigDto = z.infer<typeof OAuthConfigDtoSchema>

export const OnboardingDtoSchema = z.object({
  isOnboarded: z.boolean().meta({ description: 'Is user onboarded' }),
})

export type OnboardingDto = z.infer<typeof OnboardingDtoSchema>

export const OnboardingResponseDtoSchema = z.object({
  isOnboarded: z.boolean().meta({ description: 'Is user onboarded' }),
})

export type OnboardingResponseDto = z.infer<typeof OnboardingResponseDtoSchema>

export const PartnerCreateDtoSchema = z.object({
  sharedWithId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID to share with' }),
})

export type PartnerCreateDto = z.infer<typeof PartnerCreateDtoSchema>

export const PartnerDirectionSchema = z
  .enum(['shared-by', 'shared-with'])
  .meta({ description: 'Partner direction' })

export type PartnerDirection = z.infer<typeof PartnerDirectionSchema>

export const PartnerResponseDtoSchema = z
  .object({
    avatarColor: UserAvatarColorSchema,
    email: z
      .email()
      .regex(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      )
      .meta({ description: 'User email' }),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'User ID' }),
    inTimeline: z.boolean().meta({ description: 'Show in timeline' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'User name' }),
    profileChangedAt: z.iso.datetime({ offset: true }).meta({ description: 'Profile change date' }),
    profileImagePath: z.string().nullable().meta({ description: 'Profile image path' }),
  })
  .meta({ description: 'Partner response' })

export type PartnerResponseDto = z.infer<typeof PartnerResponseDtoSchema>

export const PartnerUpdateDtoSchema = z.object({
  inTimeline: z.boolean().meta({ description: 'Show partner assets in timeline' }),
})

export type PartnerUpdateDto = z.infer<typeof PartnerUpdateDtoSchema>

export const PasskeyAuthenticationFinishDtoSchema = z.object({
  response: z
    .looseObject({
      id: z
        .base64url()
        .regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
        .meta({ description: 'Credential ID' }),
      response: z
        .looseObject({
          userHandle: z
            .base64url()
            .regex(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
            .meta({ description: 'User handle' })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) => ['userHandle'].includes(key) || z.any().safeParse(value).success,
          ),
        ),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['id', 'response'].includes(key) || z.any().safeParse(value).success,
      ),
    )
    .meta({
      description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
    }),
})

export type PasskeyAuthenticationFinishDto = z.infer<typeof PasskeyAuthenticationFinishDtoSchema>

export const PasskeyAuthenticationOptionsDtoSchema = z
  .record(z.string(), z.any())
  .meta({
    description: "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
  })

export type PasskeyAuthenticationOptionsDto = z.infer<typeof PasskeyAuthenticationOptionsDtoSchema>

export const PasskeyRegistrationFinishDtoSchema = z.object({
  name: z.string().meta({ description: 'Passkey name' }).exactOptional(),
  response: z
    .any()
    .meta({
      description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
    }),
})

export type PasskeyRegistrationFinishDto = z.infer<typeof PasskeyRegistrationFinishDtoSchema>

export const PasskeyRegistrationOptionsDtoSchema = z
  .record(z.string(), z.any())
  .meta({
    description: "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
  })

export type PasskeyRegistrationOptionsDto = z.infer<typeof PasskeyRegistrationOptionsDtoSchema>

export const PasskeyResponseDtoSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Passkey ID' }),
  name: z.string().nullable().meta({ description: 'Passkey name' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
  usedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Last used date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type PasskeyResponseDto = z.infer<typeof PasskeyResponseDtoSchema>

export const PasskeyUpdateDtoSchema = z.object({
  name: z.string().min(1).nullable().meta({ description: 'Passkey name' }),
})

export type PasskeyUpdateDto = z.infer<typeof PasskeyUpdateDtoSchema>

export const PeopleDeleteDtoSchema = z.object({
  ids: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'IDs to process' }),
  userId: z.string().exactOptional(),
})

export type PeopleDeleteDto = z.infer<typeof PeopleDeleteDtoSchema>

export const PersonUpdateStrategySchema = z
  .enum(['self', 'everyone'])
  .meta({ description: 'Which person records to update when editing a person' })

export type PersonUpdateStrategy = z.infer<typeof PersonUpdateStrategySchema>

export const PeopleResponseSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether people are enabled' }),
  minimumFaces: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'People face threshold' })
    .exactOptional(),
  sidebarWeb: z.boolean().meta({ description: 'Whether people appear in web sidebar' }),
  updateStrategy: PersonUpdateStrategySchema,
})

export type PeopleResponse = z.infer<typeof PeopleResponseSchema>

export const PeopleResponseDtoSchema = z
  .object({
    hasNextPage: z.boolean().meta({ description: 'Whether there are more pages' }).exactOptional(),
    hidden: z.int().min(0).max(9007199254740991).meta({ description: 'Number of hidden people' }),
    people: z.array(PersonResponseDtoSchema),
    total: z.int().min(0).max(9007199254740991).meta({ description: 'Total number of people' }),
  })
  .meta({ description: 'People response' })

export type PeopleResponseDto = z.infer<typeof PeopleResponseDtoSchema>

export const PeopleUpdateSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether people are enabled' }).exactOptional(),
  minimumFaces: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'People face threshold' })
    .exactOptional(),
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether people appear in web sidebar' })
    .exactOptional(),
  updateStrategy: PersonUpdateStrategySchema.exactOptional(),
})

export type PeopleUpdate = z.infer<typeof PeopleUpdateSchema>

export const PeopleUpdateItemSchema = z.object({
  birthDate: z.iso
    .date()
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
    .nullable()
    .meta({ description: 'Person date of birth' })
    .exactOptional(),
  color: z
    .string()
    .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
    .nullable()
    .meta({ description: 'Person color (hex)' })
    .exactOptional(),
  featureFaceAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID used for feature face thumbnail' })
    .exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  isHidden: z.boolean().meta({ description: 'Person visibility (hidden)' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'Person name' }).exactOptional(),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .meta({ description: 'Restrict the update to the person record of this User ID' })
    .exactOptional(),
})

export type PeopleUpdateItem = z.infer<typeof PeopleUpdateItemSchema>

export const PeopleUpdateDtoSchema = z.object({
  people: z.array(PeopleUpdateItemSchema).meta({ description: 'People to update' }),
})

export type PeopleUpdateDto = z.infer<typeof PeopleUpdateDtoSchema>

export const PeopleUsersUpsertTypeSchema = z
  .literal('everyone')
  .meta({ description: 'Which people to update when personIds is omitted' })

export type PeopleUsersUpsertType = z.infer<typeof PeopleUsersUpsertTypeSchema>

export const PeopleUsersUpsertDtoSchema = z.object({
  personIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
    )
    .meta({ description: 'Person IDs, required when type is omitted' })
    .exactOptional(),
  role: PersonUserRoleSchema.meta({ description: 'Role that should be applied' }),
  sharedWithIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
    )
    .meta({ description: 'User IDs that should be given access to the person' }),
  type: PeopleUsersUpsertTypeSchema.exactOptional(),
})

export type PeopleUsersUpsertDto = z.infer<typeof PeopleUsersUpsertDtoSchema>

export const PersonCreateDtoSchema = z.object({
  birthDate: z.iso
    .date()
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
    .nullable()
    .meta({ description: 'Person date of birth' })
    .exactOptional(),
  color: z
    .string()
    .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
    .nullable()
    .meta({ description: 'Person color (hex)' })
    .exactOptional(),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  isHidden: z.boolean().meta({ description: 'Person visibility (hidden)' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'Person name' }).exactOptional(),
})

export type PersonCreateDto = z.infer<typeof PersonCreateDtoSchema>

export const PersonDeleteDtoSchema = z.object({ userId: z.string().exactOptional() }).default({})

export type PersonDeleteDto = z.infer<typeof PersonDeleteDtoSchema>

export const PersonStatisticsResponseDtoSchema = z.object({
  assets: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of assets' }),
})

export type PersonStatisticsResponseDto = z.infer<typeof PersonStatisticsResponseDtoSchema>

export const PersonUpdateDtoSchema = z.object({
  birthDate: z.iso
    .date()
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
    .nullable()
    .meta({ description: 'Person date of birth' })
    .exactOptional(),
  color: z
    .string()
    .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
    .nullable()
    .meta({ description: 'Person color (hex)' })
    .exactOptional(),
  featureFaceAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID used for feature face thumbnail' })
    .exactOptional(),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  isHidden: z.boolean().meta({ description: 'Person visibility (hidden)' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'Person name' }).exactOptional(),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .meta({ description: 'Restrict the update to the person record of this User ID' })
    .exactOptional(),
})

export type PersonUpdateDto = z.infer<typeof PersonUpdateDtoSchema>

export const PersonUsersDeleteDtoSchema = z.array(
  z.object({
    personId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'Person ID' }),
    sharedById: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'User ID of the user that gave access to the person' })
      .exactOptional(),
    sharedWithId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'User ID of the user that was given access to the person' }),
  }),
)

export type PersonUsersDeleteDto = z.infer<typeof PersonUsersDeleteDtoSchema>

export const PersonUsersResponseDtoSchema = z.array(
  z.object({
    personId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'Person ID' }),
    role: PersonUserRoleSchema.meta({ description: 'Access role' }),
    sharedBy: UserResponseDtoSchema.meta({
      description: 'The user that gave access to this person',
    }),
    sharedById: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'User ID of the user that gave access to this person' }),
    sharedWith: UserResponseDtoSchema.meta({
      description: 'The user that was given access to this person',
    }),
    sharedWithId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .meta({ description: 'User ID of the user that was given access to this person' }),
  }),
)

export type PersonUsersResponseDto = z.infer<typeof PersonUsersResponseDtoSchema>

export const PinCodeChangeDtoSchema = z.object({
  newPinCode: z
    .string()
    .regex(/^\d{6}$/)
    .meta({ description: 'New PIN code (4-6 digits)' }),
  password: z
    .string()
    .meta({
      description: 'User password (required if PIN code is not provided)',
      examples: ['password'],
    })
    .exactOptional(),
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .meta({ description: 'New PIN code (4-6 digits)', examples: ['123456'] })
    .exactOptional(),
})

export type PinCodeChangeDto = z.infer<typeof PinCodeChangeDtoSchema>

export const PinCodeResetDtoSchema = z.object({
  password: z
    .string()
    .meta({
      description: 'User password (required if PIN code is not provided)',
      examples: ['password'],
    })
    .exactOptional(),
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .meta({ description: 'New PIN code (4-6 digits)', examples: ['123456'] })
    .exactOptional(),
})

export type PinCodeResetDto = z.infer<typeof PinCodeResetDtoSchema>

export const PinCodeSetupDtoSchema = z.object({
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .meta({ description: 'PIN code (4-6 digits)', examples: ['123456'] }),
})

export type PinCodeSetupDto = z.infer<typeof PinCodeSetupDtoSchema>

export const PlacesResponseDtoSchema = z.object({
  admin1name: z
    .string()
    .meta({ description: 'Administrative level 1 name (state/province)' })
    .exactOptional(),
  admin2name: z
    .string()
    .meta({ description: 'Administrative level 2 name (county/district)' })
    .exactOptional(),
  latitude: z.number().meta({ description: 'Latitude coordinate' }),
  longitude: z.number().meta({ description: 'Longitude coordinate' }),
  name: z.string().meta({ description: 'Place name' }),
})

export type PlacesResponseDto = z.infer<typeof PlacesResponseDtoSchema>

export const WorkflowTypeSchema = z.literal('AssetV1').meta({ description: 'Workflow type' })

export type WorkflowType = z.infer<typeof WorkflowTypeSchema>

export const PluginMethodResponseDtoSchema = z.object({
  description: z.string().meta({ description: 'Description' }),
  hostFunctions: z.boolean(),
  key: z.string().meta({ description: 'Key' }),
  name: z.string().meta({ description: 'Name' }),
  schema: z.object({}).exactOptional(),
  title: z.string().meta({ description: 'Title' }),
  types: z.array(WorkflowTypeSchema).meta({ description: 'Workflow types' }),
  uiHints: z.array(z.string()).meta({ description: 'Ui hints' }),
})

export type PluginMethodResponseDto = z.infer<typeof PluginMethodResponseDtoSchema>

export const PluginResponseDtoSchema = z.object({
  author: z.string().meta({ description: 'Plugin author' }),
  createdAt: z.string().meta({ description: 'Creation date' }),
  description: z.string().meta({ description: 'Plugin description' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Plugin ID' }),
  methods: z.array(PluginMethodResponseDtoSchema).meta({ description: 'Plugin methods' }),
  name: z.string().meta({ description: 'Plugin name' }),
  title: z.string().meta({ description: 'Plugin title' }),
  updatedAt: z.string().meta({ description: 'Last update date' }),
  version: z.string().meta({ description: 'Plugin version' }),
})

export type PluginResponseDto = z.infer<typeof PluginResponseDtoSchema>

export const PluginTemplateStepResponseDtoSchema = z.object({
  config: z
    .union([z.record(z.string(), z.any()), z.null()])
    .meta({ description: 'Step configuration' }),
  enabled: z.boolean().meta({ description: 'Whether the step is enabled' }).exactOptional(),
  method: z.string().meta({ description: 'Step plugin method' }),
})

export type PluginTemplateStepResponseDto = z.infer<typeof PluginTemplateStepResponseDtoSchema>

export const WorkflowTriggerSchema = z
  .enum(['AssetCreate', 'AssetMetadataExtraction', 'AssetOcrExtraction', 'AssetTagged'])
  .meta({ description: 'Plugin trigger type' })

export type WorkflowTrigger = z.infer<typeof WorkflowTriggerSchema>

export const PluginTemplateResponseDtoSchema = z.object({
  description: z.string().meta({ description: 'Template description' }),
  key: z.string().meta({ description: 'Template key (unique across all templates)' }),
  steps: z.array(PluginTemplateStepResponseDtoSchema).meta({ description: 'Workflow steps' }),
  title: z.string().meta({ description: 'Template title' }),
  trigger: WorkflowTriggerSchema.meta({ description: 'Workflow trigger' }),
  uiHints: z.array(z.string()).meta({ description: 'Ui hints, for example "smart-album"' }),
})

export type PluginTemplateResponseDto = z.infer<typeof PluginTemplateResponseDtoSchema>

export const PublicConfigFFmpegRealtimeDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enable real-time HLS transcoding (alpha)' }),
})

export type PublicConfigFFmpegRealtimeDto = z.infer<typeof PublicConfigFFmpegRealtimeDtoSchema>

export const PublicConfigFFmpegDtoSchema = z.object({
  realtime: PublicConfigFFmpegRealtimeDtoSchema,
})

export type PublicConfigFFmpegDto = z.infer<typeof PublicConfigFFmpegDtoSchema>

export const PublicConfigMapDtoSchema = z.object({
  darkStyle: z.url().meta({ description: 'Dark map style URL' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
  lightStyle: z.url().meta({ description: 'Light map style URL' }),
})

export type PublicConfigMapDto = z.infer<typeof PublicConfigMapDtoSchema>

export const PublicConfigOAuthDtoSchema = z.object({
  autoLaunch: z.boolean().meta({ description: 'Auto launch' }),
  buttonText: z.string().meta({ description: 'Button text' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type PublicConfigOAuthDto = z.infer<typeof PublicConfigOAuthDtoSchema>

export const PublicConfigPasskeyDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type PublicConfigPasskeyDto = z.infer<typeof PublicConfigPasskeyDtoSchema>

export const PublicConfigPasswordLoginDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type PublicConfigPasswordLoginDto = z.infer<typeof PublicConfigPasswordLoginDtoSchema>

export const PublicConfigServerDtoSchema = z.object({
  loginPageMessage: z.string().meta({ description: 'Login page message' }),
})

export type PublicConfigServerDto = z.infer<typeof PublicConfigServerDtoSchema>

export const PublicConfigDtoSchema = z
  .object({
    ffmpeg: PublicConfigFFmpegDtoSchema,
    map: PublicConfigMapDtoSchema,
    oauth: PublicConfigOAuthDtoSchema,
    passkey: PublicConfigPasskeyDtoSchema,
    passwordLogin: PublicConfigPasswordLoginDtoSchema,
    server: PublicConfigServerDtoSchema,
  })
  .meta({ description: 'Configuration properties that are visible to everyone' })

export type PublicConfigDto = z.infer<typeof PublicConfigDtoSchema>

export const PurchaseResponseSchema = z.object({
  hideBuyButtonUntil: z.string().meta({ description: 'Date until which to hide buy button' }),
  showSupportBadge: z.boolean().meta({ description: 'Whether to show support badge' }),
})

export type PurchaseResponse = z.infer<typeof PurchaseResponseSchema>

export const PurchaseUpdateSchema = z.object({
  hideBuyButtonUntil: z
    .string()
    .meta({ description: 'Date until which to hide buy button' })
    .exactOptional(),
  showSupportBadge: z
    .boolean()
    .meta({ description: 'Whether to show support badge' })
    .exactOptional(),
})

export type PurchaseUpdate = z.infer<typeof PurchaseUpdateSchema>

export const QueueCommandSchema = z
  .enum(['start', 'pause', 'resume', 'empty', 'clear-failed'])
  .meta({ description: 'Queue command to execute' })

export type QueueCommand = z.infer<typeof QueueCommandSchema>

export const QueueCommandDtoSchema = z.object({
  command: QueueCommandSchema,
  force: z
    .boolean()
    .meta({ description: 'Force the command execution (if applicable)' })
    .exactOptional(),
})

export type QueueCommandDto = z.infer<typeof QueueCommandDtoSchema>

export const QueueDeleteDtoSchema = z.object({
  failed: z
    .boolean()
    .meta({ description: 'If true, will also remove failed jobs from the queue.' })
    .exactOptional(),
})

export type QueueDeleteDto = z.infer<typeof QueueDeleteDtoSchema>

export const QueueJobResponseDtoSchema = z.object({
  data: z.record(z.string(), z.any()).meta({ description: 'Job data payload' }),
  id: z.string().meta({ description: 'Job ID' }).exactOptional(),
  name: JobNameSchema,
  timestamp: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Job creation timestamp' }),
})

export type QueueJobResponseDto = z.infer<typeof QueueJobResponseDtoSchema>

export const QueueJobStatusSchema = z
  .enum(['active', 'failed', 'completed', 'delayed', 'waiting'])
  .meta({ description: 'Queue job status' })

export type QueueJobStatus = z.infer<typeof QueueJobStatusSchema>

export const QueueNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'Queue name' })

export type QueueName = z.infer<typeof QueueNameSchema>

export const QueueStatisticsDtoSchema = z.object({
  active: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of active jobs' }),
  completed: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of completed jobs' }),
  delayed: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of delayed jobs' }),
  failed: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of failed jobs' }),
  paused: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of paused jobs' }),
  waiting: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of waiting jobs' }),
})

export type QueueStatisticsDto = z.infer<typeof QueueStatisticsDtoSchema>

export const QueueResponseDtoSchema = z.object({
  isPaused: z.boolean().meta({ description: 'Whether the queue is paused' }),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export type QueueResponseDto = z.infer<typeof QueueResponseDtoSchema>

export const QueueStatusLegacyDtoSchema = z.object({
  isActive: z
    .boolean()
    .meta({ description: 'Whether the queue is currently active (has running jobs)' }),
  isPaused: z.boolean().meta({ description: 'Whether the queue is paused' }),
})

export type QueueStatusLegacyDto = z.infer<typeof QueueStatusLegacyDtoSchema>

export const QueueResponseLegacyDtoSchema = z.object({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export type QueueResponseLegacyDto = z.infer<typeof QueueResponseLegacyDtoSchema>

export const QueueUpdateDtoSchema = z.object({
  isPaused: z.boolean().meta({ description: 'Whether to pause the queue' }).exactOptional(),
})

export type QueueUpdateDto = z.infer<typeof QueueUpdateDtoSchema>

export const QueuesResponseLegacyDtoSchema = z.object({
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

export type QueuesResponseLegacyDto = z.infer<typeof QueuesResponseLegacyDtoSchema>

export const RandomSearchDtoSchema = z.object({
  albumIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by album IDs', deprecated: true })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'Filter by city name', deprecated: true })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'Filter by country name', deprecated: true })
    .exactOptional(),
  createdAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  createdBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  filter: SearchFilterSchema.exactOptional(),
  isEncoded: z
    .boolean()
    .meta({ description: 'Filter by encoded status', deprecated: true })
    .exactOptional(),
  isFavorite: z
    .boolean()
    .meta({ description: 'Filter by favorite status', deprecated: true })
    .exactOptional(),
  isMotion: z
    .boolean()
    .meta({ description: 'Filter by motion photo status', deprecated: true })
    .exactOptional(),
  isNotInAlbum: z
    .boolean()
    .meta({ description: 'Filter assets not in any album', deprecated: true })
    .exactOptional(),
  isOffline: z
    .boolean()
    .meta({ description: 'Filter by offline status', deprecated: true })
    .exactOptional(),
  lensModel: z
    .string()
    .nullable()
    .meta({ description: 'Filter by lens model', deprecated: true })
    .exactOptional(),
  libraryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Library ID to filter by', deprecated: true })
    .exactOptional(),
  make: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera make', deprecated: true })
    .exactOptional(),
  model: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera model', deprecated: true })
    .exactOptional(),
  ocr: z
    .string()
    .meta({ description: 'Filter by OCR text content', deprecated: true })
    .exactOptional(),
  personIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by person IDs', deprecated: true })
    .exactOptional(),
  rating: z
    .int()
    .min(1)
    .max(5)
    .nullable()
    .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
    .exactOptional(),
  size: z
    .int()
    .min(1)
    .max(1000)
    .default(250)
    .meta({ description: 'Number of results to return' })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Filter by state/province name', deprecated: true })
    .exactOptional(),
  tagIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .nullable()
    .meta({ description: 'Filter by tag IDs', deprecated: true })
    .exactOptional(),
  takenAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  takenBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  type: AssetTypeEnumSchema.meta({ deprecated: true }).exactOptional(),
  updatedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  updatedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  visibility: AssetVisibilitySchema.meta({ deprecated: true }).exactOptional(),
  withDeleted: z
    .boolean()
    .meta({ description: 'Include deleted assets', deprecated: true })
    .exactOptional(),
  withExif: z.boolean().meta({ description: 'Include EXIF data in response' }).exactOptional(),
  withPeople: z.boolean().meta({ description: 'Include people data in response' }).exactOptional(),
  withStacked: z.boolean().meta({ description: 'Include stacked assets' }).exactOptional(),
})

export type RandomSearchDto = z.infer<typeof RandomSearchDtoSchema>

export const RatingsResponseSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether ratings are enabled' }),
})

export type RatingsResponse = z.infer<typeof RatingsResponseSchema>

export const RatingsUpdateSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether ratings are enabled' }).exactOptional(),
})

export type RatingsUpdate = z.infer<typeof RatingsUpdateSchema>

export const ReactionLevelSchema = z
  .enum(['album', 'asset'])
  .meta({ description: 'Reaction level' })

export type ReactionLevel = z.infer<typeof ReactionLevelSchema>

export const RecentlyAddedResponseSchema = z.object({
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether the recently added page appears in the web sidebar' }),
})

export type RecentlyAddedResponse = z.infer<typeof RecentlyAddedResponseSchema>

export const RecentlyAddedUpdateSchema = z.object({
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether the recently added page appears in the web sidebar' })
    .exactOptional(),
})

export type RecentlyAddedUpdate = z.infer<typeof RecentlyAddedUpdateSchema>

export const ServerVersionResponseDtoSchema = z.object({
  featureLevel: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({
      description:
        'Highest feature level supported by the server, which increments independently of the release version',
    }),
  major: z.int().min(0).max(9007199254740991).meta({ description: 'Major version number' }),
  minor: z.int().min(0).max(9007199254740991).meta({ description: 'Minor version number' }),
  patch: z.int().min(0).max(9007199254740991).meta({ description: 'Patch version number' }),
  prerelease: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Pre-release version number' }),
})

export type ServerVersionResponseDto = z.infer<typeof ServerVersionResponseDtoSchema>

export const ReleaseTypeSchema = z.enum([
  'major',
  'premajor',
  'minor',
  'preminor',
  'patch',
  'prepatch',
  'prerelease',
])

export type ReleaseType = z.infer<typeof ReleaseTypeSchema>

export const ReleaseEventV1Schema = z.object({
  checkedAt: z
    .string()
    .meta({
      description: 'When the server last checked for a latest version. As an ISO timestamp',
    }),
  isAvailable: z.boolean().meta({ description: 'Whether a new version is available' }),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: z.union([ReleaseTypeSchema, z.null()]).meta({ description: 'Release type' }),
})

export type ReleaseEventV1 = z.infer<typeof ReleaseEventV1Schema>

export const ReverseGeocodingStateResponseDtoSchema = z.object({
  lastImportFileName: z.string().nullable().meta({ description: 'Last import file name' }),
  lastUpdate: z.string().nullable().meta({ description: 'Last update timestamp' }),
})

export type ReverseGeocodingStateResponseDto = z.infer<
  typeof ReverseGeocodingStateResponseDtoSchema
>

export const SearchFacetCountResponseDtoSchema = z.object({
  count: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of assets with this facet value' }),
  value: z.string().meta({ description: 'Facet value' }),
})

export type SearchFacetCountResponseDto = z.infer<typeof SearchFacetCountResponseDtoSchema>

export const SearchFacetResponseDtoSchema = z.object({
  counts: z.array(SearchFacetCountResponseDtoSchema),
  fieldName: z.string().meta({ description: 'Facet field name' }),
})

export type SearchFacetResponseDto = z.infer<typeof SearchFacetResponseDtoSchema>

export const SearchAlbumResponseDtoSchema = z.object({
  count: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of albums in this page' }),
  facets: z.array(SearchFacetResponseDtoSchema),
  items: z.array(AlbumResponseDtoSchema),
  total: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Total number of matching albums' }),
})

export type SearchAlbumResponseDto = z.infer<typeof SearchAlbumResponseDtoSchema>

export const SearchAssetResponseDtoSchema = z.object({
  count: z
    .int()
    .min(0)
    .max(9007199254740991)
    .meta({ description: 'Number of assets in this page' }),
  facets: z.array(SearchFacetResponseDtoSchema),
  items: z.array(AssetResponseDtoSchema),
  nextCursor: z.string().nullable().meta({ description: 'Cursor for the next page of results' }),
  nextPage: z.string().nullable().meta({ description: 'Next page token', deprecated: true }),
})

export type SearchAssetResponseDto = z.infer<typeof SearchAssetResponseDtoSchema>

export const SearchExploreItemSchema = z.object({
  data: AssetResponseDtoSchema,
  value: z.string().meta({ description: 'Explore value' }),
})

export type SearchExploreItem = z.infer<typeof SearchExploreItemSchema>

export const SearchExploreResponseDtoSchema = z.object({
  fieldName: z.string().meta({ description: 'Explore field name' }),
  items: z.array(SearchExploreItemSchema),
})

export type SearchExploreResponseDto = z.infer<typeof SearchExploreResponseDtoSchema>

export const SearchResponseDtoSchema = z.object({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export type SearchResponseDto = z.infer<typeof SearchResponseDtoSchema>

export const SearchStatisticsResponseDtoSchema = z.object({
  total: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of matching assets' }),
})

export type SearchStatisticsResponseDto = z.infer<typeof SearchStatisticsResponseDtoSchema>

export const SearchSuggestionTypeSchema = z
  .enum(['country', 'state', 'city', 'camera-make', 'camera-model', 'camera-lens-model'])
  .meta({ description: 'Suggestion type' })

export type SearchSuggestionType = z.infer<typeof SearchSuggestionTypeSchema>

export const ServerAboutResponseDtoSchema = z.object({
  build: z.string().meta({ description: 'Build identifier' }).exactOptional(),
  buildImage: z.string().meta({ description: 'Build image name' }).exactOptional(),
  buildImageUrl: z.string().meta({ description: 'Build image URL' }).exactOptional(),
  buildUrl: z.string().meta({ description: 'Build URL' }).exactOptional(),
  exiftool: z.string().meta({ description: 'ExifTool version' }).exactOptional(),
  ffmpeg: z.string().meta({ description: 'FFmpeg version' }).exactOptional(),
  imagemagick: z.string().meta({ description: 'ImageMagick version' }).exactOptional(),
  libvips: z.string().meta({ description: 'libvips version' }).exactOptional(),
  licensed: z.boolean().meta({ description: 'Whether the server is licensed' }),
  nodejs: z.string().meta({ description: 'Node.js version' }).exactOptional(),
  repository: z.string().meta({ description: 'Repository name' }).exactOptional(),
  repositoryUrl: z.string().meta({ description: 'Repository URL' }).exactOptional(),
  sourceCommit: z.string().meta({ description: 'Source commit hash' }).exactOptional(),
  sourceRef: z.string().meta({ description: 'Source reference (branch/tag)' }).exactOptional(),
  sourceUrl: z.string().meta({ description: 'Source URL' }).exactOptional(),
  thirdPartyBugFeatureUrl: z
    .string()
    .meta({ description: 'Third-party bug/feature URL' })
    .exactOptional(),
  thirdPartyDocumentationUrl: z
    .string()
    .meta({ description: 'Third-party documentation URL' })
    .exactOptional(),
  thirdPartySourceUrl: z.string().meta({ description: 'Third-party source URL' }).exactOptional(),
  thirdPartySupportUrl: z.string().meta({ description: 'Third-party support URL' }).exactOptional(),
  version: z.string().meta({ description: 'Server version' }),
  versionUrl: z.string().meta({ description: 'URL to version information' }),
})

export type ServerAboutResponseDto = z.infer<typeof ServerAboutResponseDtoSchema>

export const ServerApkLinksDtoSchema = z.object({
  arm64v8a: z.string().meta({ description: 'APK download link for ARM64 v8a architecture' }),
  armeabiv7a: z.string().meta({ description: 'APK download link for ARM EABI v7a architecture' }),
  universal: z.string().meta({ description: 'APK download link for universal architecture' }),
  x86_64: z.string().meta({ description: 'APK download link for x86_64 architecture' }),
})

export type ServerApkLinksDto = z.infer<typeof ServerApkLinksDtoSchema>

export const ServerConfigDtoSchema = z.object({
  externalDomain: z.string().meta({ description: 'External domain URL' }),
  isInitialized: z.boolean().meta({ description: 'Whether the server has been initialized' }),
  isOnboarded: z.boolean().meta({ description: 'Whether the admin has completed onboarding' }),
  loginPageMessage: z.string().meta({ description: 'Login page message' }),
  maintenanceMode: z.boolean().meta({ description: 'Whether maintenance mode is active' }),
  mapDarkStyleUrl: z.string().meta({ description: 'Map dark style URL' }),
  mapLightStyleUrl: z.string().meta({ description: 'Map light style URL' }),
  minFaces: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'People min faces server default' }),
  oauthAccountManagementUrl: z
    .string()
    .default('')
    .meta({ description: 'OAuth account management URL' })
    .exactOptional(),
  oauthButtonText: z.string().meta({ description: 'OAuth button text' }),
  publicUsers: z.boolean().meta({ description: 'Whether public user registration is enabled' }),
  trashDays: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of days before trashed assets are permanently deleted' }),
  userDeleteDelay: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Delay in days before deleted users are permanently removed' }),
})

export type ServerConfigDto = z.infer<typeof ServerConfigDtoSchema>

export const ServerFeatureLevelSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Server feature level' })

export type ServerFeatureLevel = z.infer<typeof ServerFeatureLevelSchema>

export const ServerFeaturesDtoSchema = z.object({
  backups: z.boolean().meta({ description: 'Whether the backups feature is enabled' }),
  configFile: z.boolean().meta({ description: 'Whether config file is available' }),
  duplicateDetection: z.boolean().meta({ description: 'Whether duplicate detection is enabled' }),
  email: z.boolean().meta({ description: 'Whether email notifications are enabled' }),
  facialRecognition: z.boolean().meta({ description: 'Whether facial recognition is enabled' }),
  importFaces: z.boolean().meta({ description: 'Whether face import is enabled' }),
  map: z.boolean().meta({ description: 'Whether map feature is enabled' }),
  oauth: z.boolean().meta({ description: 'Whether OAuth is enabled' }),
  oauthAutoLaunch: z.boolean().meta({ description: 'Whether OAuth auto-launch is enabled' }),
  ocr: z.boolean().meta({ description: 'Whether OCR is enabled' }),
  passwordLogin: z.boolean().meta({ description: 'Whether password login is enabled' }),
  realtimeTranscoding: z
    .boolean()
    .meta({ description: 'Whether real-time transcoding is enabled' }),
  reverseGeocoding: z.boolean().meta({ description: 'Whether reverse geocoding is enabled' }),
  search: z.boolean().meta({ description: 'Whether search is enabled' }),
  sidecar: z.boolean().meta({ description: 'Whether sidecar files are supported' }),
  smartSearch: z.boolean().meta({ description: 'Whether smart search is enabled' }),
  trash: z.boolean().meta({ description: 'Whether trash feature is enabled' }),
})

export type ServerFeaturesDto = z.infer<typeof ServerFeaturesDtoSchema>

export const ServerMediaTypesResponseDtoSchema = z.object({
  image: z.array(z.string()).meta({ description: 'Supported image MIME types' }),
  sidecar: z.array(z.string()).meta({ description: 'Supported sidecar MIME types' }),
  video: z.array(z.string()).meta({ description: 'Supported video MIME types' }),
})

export type ServerMediaTypesResponseDto = z.infer<typeof ServerMediaTypesResponseDtoSchema>

export const ServerPingResponseSchema = z.object({ res: z.string().meta({ examples: ['pong'] }) })

export type ServerPingResponse = z.infer<typeof ServerPingResponseSchema>

export const UsageByUserDtoSchema = z.object({
  photos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of photos' }),
  quotaSizeInBytes: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'User quota size in bytes (null if unlimited)' }),
  usage: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total storage usage in bytes' }),
  usagePhotos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Storage usage for photos in bytes' }),
  usageVideos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Storage usage for videos in bytes' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  userName: z.string().meta({ description: 'User name' }),
  videos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of videos' }),
})

export type UsageByUserDto = z.infer<typeof UsageByUserDtoSchema>

export const ServerStatsResponseDtoSchema = z.object({
  photos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of photos' }),
  usage: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total storage usage in bytes' }),
  usageByUser: z.array(UsageByUserDtoSchema).meta({ description: 'Array of usage for each user' }),
  usagePhotos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Storage usage for photos in bytes' }),
  usageVideos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Storage usage for videos in bytes' }),
  videos: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total number of videos' }),
})

export type ServerStatsResponseDto = z.infer<typeof ServerStatsResponseDtoSchema>

export const ServerStorageResponseDtoSchema = z.object({
  diskAvailable: z.string().meta({ description: 'Available disk space (human-readable format)' }),
  diskAvailableRaw: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Available disk space in bytes' }),
  diskSize: z.string().meta({ description: 'Total disk size (human-readable format)' }),
  diskSizeRaw: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Total disk size in bytes' }),
  diskUsagePercentage: z.number().meta({ description: 'Disk usage percentage (0-100)' }),
  diskUse: z.string().meta({ description: 'Used disk space (human-readable format)' }),
  diskUseRaw: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Used disk space in bytes' }),
})

export type ServerStorageResponseDto = z.infer<typeof ServerStorageResponseDtoSchema>

export const ServerVersionHistoryResponseDtoSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'When this version was first seen',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Version history entry ID' }),
  version: z.string().meta({ description: 'Version string' }),
})

export type ServerVersionHistoryResponseDto = z.infer<typeof ServerVersionHistoryResponseDtoSchema>

export const SessionCreateDtoSchema = z.object({
  deviceOS: z.string().nullable().meta({ description: 'Device OS' }).exactOptional(),
  deviceType: z.string().nullable().meta({ description: 'Device type' }).exactOptional(),
  duration: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Session duration in seconds' })
    .exactOptional(),
})

export type SessionCreateDto = z.infer<typeof SessionCreateDtoSchema>

export const SessionCreateResponseDtoSchema = z.object({
  appVersion: z.string().nullable().meta({ description: 'App version' }),
  createdAt: z.string().meta({ description: 'Creation date' }),
  current: z.boolean().meta({ description: 'Is current session' }),
  deviceOS: z.string().nullable().meta({ description: 'Device OS' }),
  deviceType: z.string().nullable().meta({ description: 'Device type' }),
  expiresAt: z.string().meta({ description: 'Expiration date' }).exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Session ID' }),
  isPendingSyncReset: z.boolean().meta({ description: 'Is pending sync reset' }),
  token: z.string().meta({ description: 'Session token' }),
  updatedAt: z.string().meta({ description: 'Last update date' }),
})

export type SessionCreateResponseDto = z.infer<typeof SessionCreateResponseDtoSchema>

export const SessionResponseDtoSchema = z.object({
  appVersion: z.string().nullable().meta({ description: 'App version' }),
  createdAt: z.string().meta({ description: 'Creation date' }),
  current: z.boolean().meta({ description: 'Is current session' }),
  deviceOS: z.string().nullable().meta({ description: 'Device OS' }),
  deviceType: z.string().nullable().meta({ description: 'Device type' }),
  expiresAt: z.string().meta({ description: 'Expiration date' }).exactOptional(),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Session ID' }),
  isPendingSyncReset: z.boolean().meta({ description: 'Is pending sync reset' }),
  updatedAt: z.string().meta({ description: 'Last update date' }),
})

export type SessionResponseDto = z.infer<typeof SessionResponseDtoSchema>

export const SessionUnlockDtoSchema = z.object({
  password: z
    .string()
    .meta({
      description: 'User password (required if PIN code is not provided)',
      examples: ['password'],
    })
    .exactOptional(),
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .meta({ description: 'New PIN code (4-6 digits)', examples: ['123456'] })
    .exactOptional(),
})

export type SessionUnlockDto = z.infer<typeof SessionUnlockDtoSchema>

export const SessionUpdateDtoSchema = z.object({
  isPendingSyncReset: z.boolean().meta({ description: 'Reset pending sync state' }).exactOptional(),
})

export type SessionUpdateDto = z.infer<typeof SessionUpdateDtoSchema>

export const SetMaintenanceModeDtoSchema = z.object({
  action: MaintenanceActionSchema,
  restoreBackupFilename: z
    .string()
    .meta({ description: 'Restore backup filename' })
    .exactOptional(),
  rollbackRepositoryId: z.string().meta({ description: 'Rollback repository ID' }).exactOptional(),
  rollbackSnapshotId: z.string().meta({ description: 'Rollback snapshot ID' }).exactOptional(),
})

export type SetMaintenanceModeDto = z.infer<typeof SetMaintenanceModeDtoSchema>

export const SharedLinkTypeSchema = z
  .enum(['ALBUM', 'INDIVIDUAL'])
  .meta({ description: 'Shared link type' })

export type SharedLinkType = z.infer<typeof SharedLinkTypeSchema>

export const SharedLinkCreateDtoSchema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID (for album sharing)' })
    .exactOptional(),
  allowDownload: z.boolean().default(true).meta({ description: 'Allow downloads' }).exactOptional(),
  allowUpload: z.boolean().default(false).meta({ description: 'Allow uploads' }).exactOptional(),
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs (for individual assets)' })
    .exactOptional(),
  description: z.string().nullable().meta({ description: 'Link description' }).exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  password: z.string().nullable().meta({ description: 'Link password' }).exactOptional(),
  showMetadata: z.boolean().default(true).meta({ description: 'Show metadata' }).exactOptional(),
  slug: z.string().nullable().meta({ description: 'Custom URL slug' }).exactOptional(),
  type: SharedLinkTypeSchema,
})

export type SharedLinkCreateDto = z.infer<typeof SharedLinkCreateDtoSchema>

export const SharedLinkEditDtoSchema = z.object({
  allowDownload: z.boolean().meta({ description: 'Allow downloads' }).exactOptional(),
  allowUpload: z.boolean().meta({ description: 'Allow uploads' }).exactOptional(),
  description: z.string().nullable().meta({ description: 'Link description' }).exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] })
    .exactOptional(),
  password: z.string().nullable().meta({ description: 'Link password' }).exactOptional(),
  showMetadata: z.boolean().meta({ description: 'Show metadata' }).exactOptional(),
  slug: z.string().nullable().meta({ description: 'Custom URL slug' }).exactOptional(),
})

export type SharedLinkEditDto = z.infer<typeof SharedLinkEditDtoSchema>

export const SharedLinkLoginDtoSchema = z.object({
  password: z.string().meta({ description: 'Shared link password', examples: ['password'] }),
})

export type SharedLinkLoginDto = z.infer<typeof SharedLinkLoginDtoSchema>

export const SharedLinkResponseDtoSchema = z
  .object({
    album: AlbumResponseDtoSchema.exactOptional(),
    allowDownload: z.boolean().meta({ description: 'Allow downloads' }),
    allowUpload: z.boolean().meta({ description: 'Allow uploads' }),
    assets: z.array(AssetResponseDtoSchema),
    createdAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
    description: z.string().nullable().meta({ description: 'Link description' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable()
      .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] }),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Shared link ID' }),
    key: z.string().meta({ description: 'Encryption key (base64url)' }),
    password: z.string().nullable().meta({ description: 'Has password' }),
    showMetadata: z.boolean().meta({ description: 'Show metadata' }),
    slug: z.string().nullable().meta({ description: 'Custom URL slug' }),
    type: SharedLinkTypeSchema,
    userId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Owner user ID' }),
  })
  .meta({ description: 'Shared link response' })

export type SharedLinkResponseDto = z.infer<typeof SharedLinkResponseDtoSchema>

export const SharedLinksResponseSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether shared links are enabled' }),
  sidebarWeb: z.boolean().meta({ description: 'Whether shared links appear in web sidebar' }),
})

export type SharedLinksResponse = z.infer<typeof SharedLinksResponseSchema>

export const SharedLinksUpdateSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether shared links are enabled' }).exactOptional(),
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether shared links appear in web sidebar' })
    .exactOptional(),
})

export type SharedLinksUpdate = z.infer<typeof SharedLinksUpdateSchema>

export const SharingDirectionSchema = z
  .enum(['shared-by', 'shared-with'])
  .meta({ description: 'Sharing direction' })

export type SharingDirection = z.infer<typeof SharingDirectionSchema>

export const SignUpDtoSchema = z.object({
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email', examples: ['testuser@email.com'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'User name', examples: ['Admin'] }),
  password: z.string().meta({ description: 'User password', examples: ['password'] }),
})

export type SignUpDto = z.infer<typeof SignUpDtoSchema>

export const SmartSearchDtoSchema = z.object({
  albumIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by album IDs', deprecated: true })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'Filter by city name', deprecated: true })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'Filter by country name', deprecated: true })
    .exactOptional(),
  createdAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  createdBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  filter: SearchFilterSchema.exactOptional(),
  isEncoded: z
    .boolean()
    .meta({ description: 'Filter by encoded status', deprecated: true })
    .exactOptional(),
  isFavorite: z
    .boolean()
    .meta({ description: 'Filter by favorite status', deprecated: true })
    .exactOptional(),
  isMotion: z
    .boolean()
    .meta({ description: 'Filter by motion photo status', deprecated: true })
    .exactOptional(),
  isNotInAlbum: z
    .boolean()
    .meta({ description: 'Filter assets not in any album', deprecated: true })
    .exactOptional(),
  isOffline: z
    .boolean()
    .meta({ description: 'Filter by offline status', deprecated: true })
    .exactOptional(),
  language: z.string().meta({ description: 'Search language code' }).exactOptional(),
  lensModel: z
    .string()
    .nullable()
    .meta({ description: 'Filter by lens model', deprecated: true })
    .exactOptional(),
  libraryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Library ID to filter by', deprecated: true })
    .exactOptional(),
  make: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera make', deprecated: true })
    .exactOptional(),
  model: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera model', deprecated: true })
    .exactOptional(),
  ocr: z
    .string()
    .meta({ description: 'Filter by OCR text content', deprecated: true })
    .exactOptional(),
  page: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Page number', deprecated: true })
    .exactOptional(),
  personIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by person IDs', deprecated: true })
    .exactOptional(),
  query: z.string().meta({ description: 'Natural language search query' }).exactOptional(),
  queryAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID to use as search reference' })
    .exactOptional(),
  rating: z
    .int()
    .min(1)
    .max(5)
    .nullable()
    .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
    .exactOptional(),
  size: z
    .int()
    .min(1)
    .max(1000)
    .default(100)
    .meta({ description: 'Number of results to return' })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Filter by state/province name', deprecated: true })
    .exactOptional(),
  tagIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .nullable()
    .meta({ description: 'Filter by tag IDs', deprecated: true })
    .exactOptional(),
  takenAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  takenBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  type: AssetTypeEnumSchema.meta({ deprecated: true }).exactOptional(),
  updatedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  updatedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  visibility: AssetVisibilitySchema.meta({ deprecated: true }).exactOptional(),
  withDeleted: z
    .boolean()
    .meta({ description: 'Include deleted assets', deprecated: true })
    .exactOptional(),
  withExif: z.boolean().meta({ description: 'Include EXIF data in response' }).exactOptional(),
})

export type SmartSearchDto = z.infer<typeof SmartSearchDtoSchema>

export const StackCreateDtoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .min(2)
    .meta({ description: 'Asset IDs (first becomes primary, min 2)' }),
})

export type StackCreateDto = z.infer<typeof StackCreateDtoSchema>

export const StackResponseDtoSchema = z
  .object({
    assets: z.array(AssetResponseDtoSchema),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Stack ID' }),
    primaryAssetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Primary asset ID' }),
  })
  .meta({ description: 'Stack response' })

export type StackResponseDto = z.infer<typeof StackResponseDtoSchema>

export const StackUpdateDtoSchema = z.object({
  primaryAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Primary asset ID' })
    .exactOptional(),
})

export type StackUpdateDto = z.infer<typeof StackUpdateDtoSchema>

export const StatisticsSearchDtoSchema = z.object({
  albumIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by album IDs', deprecated: true })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'Filter by city name', deprecated: true })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'Filter by country name', deprecated: true })
    .exactOptional(),
  createdAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  createdBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by creation date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Filter by description text', deprecated: true })
    .exactOptional(),
  filter: SearchFilterSchema.exactOptional(),
  isEncoded: z
    .boolean()
    .meta({ description: 'Filter by encoded status', deprecated: true })
    .exactOptional(),
  isFavorite: z
    .boolean()
    .meta({ description: 'Filter by favorite status', deprecated: true })
    .exactOptional(),
  isMotion: z
    .boolean()
    .meta({ description: 'Filter by motion photo status', deprecated: true })
    .exactOptional(),
  isNotInAlbum: z
    .boolean()
    .meta({ description: 'Filter assets not in any album', deprecated: true })
    .exactOptional(),
  isOffline: z
    .boolean()
    .meta({ description: 'Filter by offline status', deprecated: true })
    .exactOptional(),
  lensModel: z
    .string()
    .nullable()
    .meta({ description: 'Filter by lens model', deprecated: true })
    .exactOptional(),
  libraryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Library ID to filter by', deprecated: true })
    .exactOptional(),
  make: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera make', deprecated: true })
    .exactOptional(),
  model: z
    .string()
    .nullable()
    .meta({ description: 'Filter by camera model', deprecated: true })
    .exactOptional(),
  ocr: z
    .string()
    .meta({ description: 'Filter by OCR text content', deprecated: true })
    .exactOptional(),
  personIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Filter by person IDs', deprecated: true })
    .exactOptional(),
  rating: z
    .int()
    .min(1)
    .max(5)
    .nullable()
    .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Filter by state/province name', deprecated: true })
    .exactOptional(),
  tagIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .nullable()
    .meta({ description: 'Filter by tag IDs', deprecated: true })
    .exactOptional(),
  takenAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  takenBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by taken date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  trashedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by trash date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  type: AssetTypeEnumSchema.meta({ deprecated: true }).exactOptional(),
  updatedAfter: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (after)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  updatedBefore: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Filter by update date (before)',
      examples: ['2024-01-01T00:00:00.000Z'],
      deprecated: true,
    })
    .exactOptional(),
  visibility: AssetVisibilitySchema.meta({ deprecated: true }).exactOptional(),
})

export type StatisticsSearchDto = z.infer<typeof StatisticsSearchDtoSchema>

export const StorageTemplatePresetDtoSchema = z.object({
  preview: z.string().meta({ description: 'Example path rendered from the preset' }),
  template: z.string().meta({ description: 'Preset storage template' }),
})

export type StorageTemplatePresetDto = z.infer<typeof StorageTemplatePresetDtoSchema>

export const StorageTemplateOptionsResponseDtoSchema = z.object({
  dayOptions: z
    .array(z.string())
    .meta({ description: 'Available day format options for storage template' }),
  hourOptions: z
    .array(z.string())
    .meta({ description: 'Available hour format options for storage template' }),
  minuteOptions: z
    .array(z.string())
    .meta({ description: 'Available minute format options for storage template' }),
  monthOptions: z
    .array(z.string())
    .meta({ description: 'Available month format options for storage template' }),
  presets: z
    .array(StorageTemplatePresetDtoSchema)
    .meta({ description: 'Preset storage templates with an example path' }),
  secondOptions: z
    .array(z.string())
    .meta({ description: 'Available second format options for storage template' }),
  weekOptions: z
    .array(z.string())
    .meta({ description: 'Available week format options for storage template' }),
  yearOptions: z
    .array(z.string())
    .meta({ description: 'Available year format options for storage template' }),
})

export type StorageTemplateOptionsResponseDto = z.infer<
  typeof StorageTemplateOptionsResponseDtoSchema
>

export const StorageTemplatePreviewDtoSchema = z.object({
  template: z.string().meta({ description: 'Storage template' }),
})

export type StorageTemplatePreviewDto = z.infer<typeof StorageTemplatePreviewDtoSchema>

export const StorageTemplatePreviewResponseDtoSchema = z.object({
  preview: z.string().meta({ description: 'Example path rendered from the template' }),
})

export type StorageTemplatePreviewResponseDto = z.infer<
  typeof StorageTemplatePreviewResponseDtoSchema
>

export const SyncEntityTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Sync entity type' })

export type SyncEntityType = z.infer<typeof SyncEntityTypeSchema>

export const SyncAckDeleteDtoSchema = z.object({
  types: z
    .array(SyncEntityTypeSchema)
    .meta({ description: 'Sync entity types to delete acks for' })
    .exactOptional(),
})

export type SyncAckDeleteDto = z.infer<typeof SyncAckDeleteDtoSchema>

export const SyncAckDtoSchema = z.object({
  ack: z.string().meta({ description: 'Acknowledgment ID' }),
  type: SyncEntityTypeSchema,
})

export type SyncAckDto = z.infer<typeof SyncAckDtoSchema>

export const SyncAckSetDtoSchema = z.object({
  acks: z.array(z.string()).max(1000).meta({ description: 'Acknowledgment IDs (max 1000)' }),
})

export type SyncAckSetDto = z.infer<typeof SyncAckSetDtoSchema>

export const SyncAckV1Schema = z.object({})

export type SyncAckV1 = z.infer<typeof SyncAckV1Schema>

export const SyncAlbumDeleteV1Schema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
})

export type SyncAlbumDeleteV1 = z.infer<typeof SyncAlbumDeleteV1Schema>

export const SyncAlbumToAssetDeleteV1Schema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
})

export type SyncAlbumToAssetDeleteV1 = z.infer<typeof SyncAlbumToAssetDeleteV1Schema>

export const SyncAlbumToAssetV1Schema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
})

export type SyncAlbumToAssetV1 = z.infer<typeof SyncAlbumToAssetV1Schema>

export const SyncAlbumUserDeleteV1Schema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type SyncAlbumUserDeleteV1 = z.infer<typeof SyncAlbumUserDeleteV1Schema>

export const SyncAlbumUserV1Schema = z.object({
  albumId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  role: AlbumUserRoleSchema,
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type SyncAlbumUserV1 = z.infer<typeof SyncAlbumUserV1Schema>

export const SyncAlbumV1Schema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  description: z.string().meta({ description: 'Album description' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  isActivityEnabled: z.boolean().meta({ description: 'Is activity enabled' }),
  name: z.string().meta({ description: 'Album name' }),
  order: AssetOrderSchema,
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  thumbnailAssetId: z.string().nullable().meta({ description: 'Thumbnail asset ID' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncAlbumV1 = z.infer<typeof SyncAlbumV1Schema>

export const SyncAlbumV2Schema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  description: z.string().meta({ description: 'Album description' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album ID' }),
  isActivityEnabled: z.boolean().meta({ description: 'Is activity enabled' }),
  name: z.string().meta({ description: 'Album name' }),
  order: AssetOrderSchema,
  thumbnailAssetId: z.string().nullable().meta({ description: 'Thumbnail asset ID' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncAlbumV2 = z.infer<typeof SyncAlbumV2Schema>

export const SyncAssetDeleteV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
})

export type SyncAssetDeleteV1 = z.infer<typeof SyncAssetDeleteV1Schema>

export const SyncAssetEditDeleteV1Schema = z.object({
  editId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Edit ID' }),
})

export type SyncAssetEditDeleteV1 = z.infer<typeof SyncAssetEditDeleteV1Schema>

export const SyncAssetEditV1Schema = z.object({
  action: AssetEditActionSchema,
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Edit ID' }),
  parameters: z.record(z.string(), z.any()).meta({ description: 'Edit parameters' }),
  sequence: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Edit sequence' }),
})

export type SyncAssetEditV1 = z.infer<typeof SyncAssetEditV1Schema>

export const SyncAssetExifV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  city: z.string().nullable().meta({ description: 'City' }),
  country: z.string().nullable().meta({ description: 'Country' }),
  dateTimeOriginal: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Date time original', examples: ['2024-01-01T00:00:00.000Z'] }),
  description: z.string().nullable().meta({ description: 'Description' }),
  exifImageHeight: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Exif image height' }),
  exifImageWidth: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Exif image width' }),
  exposureTime: z.string().nullable().meta({ description: 'Exposure time' }),
  fNumber: z.number().nullable().meta({ description: 'F number' }),
  fileSizeInByte: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'File size in byte' }),
  focalLength: z.number().nullable().meta({ description: 'Focal length' }),
  fps: z.number().nullable().meta({ description: 'FPS' }),
  iso: z.int().min(-9007199254740991).max(9007199254740991).nullable().meta({ description: 'ISO' }),
  latitude: z.number().nullable().meta({ description: 'Latitude' }),
  lensModel: z.string().nullable().meta({ description: 'Lens model' }),
  longitude: z.number().nullable().meta({ description: 'Longitude' }),
  make: z.string().nullable().meta({ description: 'Make' }),
  model: z.string().nullable().meta({ description: 'Model' }),
  modifyDate: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Modify date', examples: ['2024-01-01T00:00:00.000Z'] }),
  orientation: z.string().nullable().meta({ description: 'Orientation' }),
  profileDescription: z.string().nullable().meta({ description: 'Profile description' }),
  projectionType: z.string().nullable().meta({ description: 'Projection type' }),
  rating: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Rating' }),
  state: z.string().nullable().meta({ description: 'State' }),
  timeZone: z.string().nullable().meta({ description: 'Time zone' }),
})

export type SyncAssetExifV1 = z.infer<typeof SyncAssetExifV1Schema>

export const SyncAssetFaceDeleteV1Schema = z.object({
  assetFaceId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset face ID' }),
})

export type SyncAssetFaceDeleteV1 = z.infer<typeof SyncAssetFaceDeleteV1Schema>

export const SyncAssetFaceV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  boundingBoxX1: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box X1' }),
  boundingBoxX2: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box X2' }),
  boundingBoxY1: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box Y1' }),
  boundingBoxY2: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box Y2' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset face ID' }),
  imageHeight: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image height' }),
  imageWidth: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image width' }),
  personId: z.string().nullable().meta({ description: 'Person ID' }),
  sourceType: z.string().meta({ description: 'Source type' }),
})

export type SyncAssetFaceV1 = z.infer<typeof SyncAssetFaceV1Schema>

export const SyncAssetFaceV3Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  boundingBoxX1: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box X1' }),
  boundingBoxX2: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box X2' }),
  boundingBoxY1: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box Y1' }),
  boundingBoxY2: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Bounding box Y2' }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Face deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset face ID' }),
  imageHeight: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image height' }),
  imageWidth: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Image width' }),
  isVisible: z.boolean().meta({ description: 'Is the face visible in the asset' }),
  personId: z.string().nullable().meta({ description: 'Person ID' }),
  sourceType: z.string().meta({ description: 'Source type' }),
})

export type SyncAssetFaceV3 = z.infer<typeof SyncAssetFaceV3Schema>

export const SyncAssetMetadataDeleteV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  key: z.string().meta({ description: 'Key' }),
})

export type SyncAssetMetadataDeleteV1 = z.infer<typeof SyncAssetMetadataDeleteV1Schema>

export const SyncAssetMetadataV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  key: z.string().meta({ description: 'Key' }),
  value: z.record(z.string(), z.any()).meta({ description: 'Value' }),
})

export type SyncAssetMetadataV1 = z.infer<typeof SyncAssetMetadataV1Schema>

export const SyncAssetOcrDeleteV1Schema = z.object({
  assetId: z.string().meta({ description: 'Original asset ID of the deleted OCR entry' }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({
      description: 'Timestamp when the OCR entry was deleted',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  id: z.string().meta({ description: 'Audit row ID of the deleted OCR entry' }),
})

export type SyncAssetOcrDeleteV1 = z.infer<typeof SyncAssetOcrDeleteV1Schema>

export const SyncAssetOcrV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  boxScore: z.number().meta({ description: 'Confidence score of the bounding box' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'OCR entry ID' }),
  isVisible: z.boolean().meta({ description: 'Whether the OCR entry is visible' }),
  text: z.string().meta({ description: 'Recognized text content' }),
  textScore: z.number().meta({ description: 'Confidence score of the recognized text' }),
  x1: z.number().meta({ description: 'Top-left X coordinate (normalized 0–1)' }),
  x2: z.number().meta({ description: 'Top-right X coordinate (normalized 0–1)' }),
  x3: z.number().meta({ description: 'Bottom-right X coordinate (normalized 0–1)' }),
  x4: z.number().meta({ description: 'Bottom-left X coordinate (normalized 0–1)' }),
  y1: z.number().meta({ description: 'Top-left Y coordinate (normalized 0–1)' }),
  y2: z.number().meta({ description: 'Top-right Y coordinate (normalized 0–1)' }),
  y3: z.number().meta({ description: 'Bottom-right Y coordinate (normalized 0–1)' }),
  y4: z.number().meta({ description: 'Bottom-left Y coordinate (normalized 0–1)' }),
})

export type SyncAssetOcrV1 = z.infer<typeof SyncAssetOcrV1Schema>

export const SyncAssetV1Schema = z.object({
  checksum: z.string().meta({ description: 'Checksum' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Uploaded to Immich at', examples: ['2024-01-01T00:00:00.000Z'] }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  duration: z.string().nullable().meta({ description: 'Duration' }),
  fileCreatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'File created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  fileModifiedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'File modified at', examples: ['2024-01-01T00:00:00.000Z'] }),
  height: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Asset height' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  isEdited: z.boolean().meta({ description: 'Is edited' }),
  isFavorite: z.boolean().meta({ description: 'Is favorite' }),
  libraryId: z.string().nullable().meta({ description: 'Library ID' }),
  livePhotoVideoId: z.string().nullable().meta({ description: 'Live photo video ID' }),
  localDateTime: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Local date time', examples: ['2024-01-01T00:00:00.000Z'] }),
  originalFileName: z.string().meta({ description: 'Original file name' }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  stackId: z.string().nullable().meta({ description: 'Stack ID' }),
  thumbhash: z.string().nullable().meta({ description: 'Thumbhash' }),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Asset width' }),
})

export type SyncAssetV1 = z.infer<typeof SyncAssetV1Schema>

export const SyncAssetV2Schema = z.object({
  checksum: z.string().meta({ description: 'Checksum' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Uploaded to Immich at', examples: ['2024-01-01T00:00:00.000Z'] }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  duration: z.int().min(0).max(2147483647).nullable().meta({ description: 'Duration' }),
  fileCreatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'File created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  fileModifiedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'File modified at', examples: ['2024-01-01T00:00:00.000Z'] }),
  height: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Asset height' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  isEdited: z.boolean().meta({ description: 'Is edited' }),
  isFavorite: z.boolean().meta({ description: 'Is favorite' }),
  libraryId: z.string().nullable().meta({ description: 'Library ID' }),
  livePhotoVideoId: z.string().nullable().meta({ description: 'Live photo video ID' }),
  localDateTime: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Local date time', examples: ['2024-01-01T00:00:00.000Z'] }),
  originalFileName: z.string().meta({ description: 'Original file name' }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  stackId: z.string().nullable().meta({ description: 'Stack ID' }),
  thumbhash: z.string().nullable().meta({ description: 'Thumbhash' }),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Asset width' }),
})

export type SyncAssetV2 = z.infer<typeof SyncAssetV2Schema>

export const SyncAuthUserV1Schema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'User deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  email: z.string().meta({ description: 'User email' }),
  hasProfileImage: z.boolean().meta({ description: 'User has profile image' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  isAdmin: z.boolean().meta({ description: 'User is admin' }),
  name: z.string().meta({ description: 'User name' }),
  oauthId: z.string().meta({ description: 'User OAuth ID' }),
  pinCode: z.string().nullable().meta({ description: 'User pin code' }),
  profileChangedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'User profile changed at', examples: ['2024-01-01T00:00:00.000Z'] }),
  quotaSizeInBytes: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Quota size in bytes' }),
  quotaUsageInBytes: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Quota usage in bytes' }),
  storageLabel: z.string().nullable().meta({ description: 'User storage label' }),
})

export type SyncAuthUserV1 = z.infer<typeof SyncAuthUserV1Schema>

export const SyncAuthUserV2Schema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'User deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  email: z.string().meta({ description: 'User email' }),
  hasProfileImage: z.boolean().meta({ description: 'User has profile image' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  isAdmin: z.boolean().meta({ description: 'User is admin' }),
  name: z.string().meta({ description: 'User name' }),
  oauthId: z.string().nullable().meta({ description: 'User OAuth ID' }),
  pinCode: z.string().nullable().meta({ description: 'User pin code' }),
  profileChangedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'User profile changed at', examples: ['2024-01-01T00:00:00.000Z'] }),
  quotaSizeInBytes: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Quota size in bytes' }),
  quotaUsageInBytes: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Quota usage in bytes' }),
  storageLabel: z.string().nullable().meta({ description: 'User storage label' }),
})

export type SyncAuthUserV2 = z.infer<typeof SyncAuthUserV2Schema>

export const SyncCompleteV1Schema = z.object({})

export type SyncCompleteV1 = z.infer<typeof SyncCompleteV1Schema>

export const SyncMemoryAssetDeleteV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  memoryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
})

export type SyncMemoryAssetDeleteV1 = z.infer<typeof SyncMemoryAssetDeleteV1Schema>

export const SyncMemoryAssetV1Schema = z.object({
  assetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Asset ID' }),
  memoryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
})

export type SyncMemoryAssetV1 = z.infer<typeof SyncMemoryAssetV1Schema>

export const SyncMemoryDeleteV1Schema = z.object({
  memoryId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
})

export type SyncMemoryDeleteV1 = z.infer<typeof SyncMemoryDeleteV1Schema>

export const SyncMemoryV1Schema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  data: z.record(z.string(), z.any()).meta({ description: 'Data' }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  hideAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Hide at', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
  isSaved: z.boolean().meta({ description: 'Is saved' }),
  memoryAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Memory at', examples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  seenAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Seen at', examples: ['2024-01-01T00:00:00.000Z'] }),
  showAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Show at', examples: ['2024-01-01T00:00:00.000Z'] }),
  type: MemoryTypeV1Schema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncMemoryV1 = z.infer<typeof SyncMemoryV1Schema>

export const SyncMemoryV2Schema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  data: z.record(z.string(), z.any()).meta({ description: 'Data' }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  hideAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Hide at', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Memory ID' }),
  isSaved: z.boolean().meta({ description: 'Is saved' }),
  memoryAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Memory at', examples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  seenAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Seen at', examples: ['2024-01-01T00:00:00.000Z'] }),
  showAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Show at', examples: ['2024-01-01T00:00:00.000Z'] }),
  type: MemoryTypeSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncMemoryV2 = z.infer<typeof SyncMemoryV2Schema>

export const SyncPartnerDeleteV1Schema = z.object({
  sharedById: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Shared by ID' }),
  sharedWithId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Shared with ID' }),
})

export type SyncPartnerDeleteV1 = z.infer<typeof SyncPartnerDeleteV1Schema>

export const SyncPartnerV1Schema = z.object({
  inTimeline: z.boolean().meta({ description: 'In timeline' }),
  sharedById: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Shared by ID' }),
  sharedWithId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Shared with ID' }),
})

export type SyncPartnerV1 = z.infer<typeof SyncPartnerV1Schema>

export const SyncRequestTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Sync request type' })

export type SyncRequestType = z.infer<typeof SyncRequestTypeSchema>

export const SyncPendingResetV1Schema = z.object({
  type: SyncRequestTypeSchema.meta({ description: 'Sync request type to reset' }),
})

export type SyncPendingResetV1 = z.infer<typeof SyncPendingResetV1Schema>

export const SyncPersonDeleteV1Schema = z.object({
  personId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
})

export type SyncPersonDeleteV1 = z.infer<typeof SyncPersonDeleteV1Schema>

export const SyncPersonV1Schema = z.object({
  birthDate: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Birth date', examples: ['2024-01-01T00:00:00.000Z'] }),
  color: z.string().nullable().meta({ description: 'Color' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  faceAssetId: z.string().nullable().meta({ description: 'Face asset ID' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Person ID' }),
  isFavorite: z.boolean().meta({ description: 'Is favorite' }),
  isHidden: z.boolean().meta({ description: 'Is hidden' }),
  name: z.string().meta({ description: 'Person name' }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncPersonV1 = z.infer<typeof SyncPersonV1Schema>

export const SyncResetV1Schema = z.object({})

export type SyncResetV1 = z.infer<typeof SyncResetV1Schema>

export const SyncStackDeleteV1Schema = z.object({
  stackId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Stack ID' }),
})

export type SyncStackDeleteV1 = z.infer<typeof SyncStackDeleteV1Schema>

export const SyncStackV1Schema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Created at', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Stack ID' }),
  ownerId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Owner ID' }),
  primaryAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Primary asset ID' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Updated at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncStackV1 = z.infer<typeof SyncStackV1Schema>

export const SyncStreamDtoSchema = z.object({
  reset: z.boolean().meta({ description: 'Reset sync state' }).exactOptional(),
  types: z.array(SyncRequestTypeSchema).meta({ description: 'Sync request types' }),
})

export type SyncStreamDto = z.infer<typeof SyncStreamDtoSchema>

export const SyncUserDeleteV1Schema = z.object({
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type SyncUserDeleteV1 = z.infer<typeof SyncUserDeleteV1Schema>

export const UserMetadataKeySchema = z
  .enum(['preferences', 'license', 'onboarding'])
  .meta({ description: 'User metadata key' })

export type UserMetadataKey = z.infer<typeof UserMetadataKeySchema>

export const SyncUserMetadataDeleteV1Schema = z.object({
  key: UserMetadataKeySchema,
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
})

export type SyncUserMetadataDeleteV1 = z.infer<typeof SyncUserMetadataDeleteV1Schema>

export const SyncUserMetadataV1Schema = z.object({
  key: UserMetadataKeySchema,
  userId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  value: z.record(z.string(), z.any()).meta({ description: 'User metadata value' }),
})

export type SyncUserMetadataV1 = z.infer<typeof SyncUserMetadataV1Schema>

export const SyncUserV1Schema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'User deleted at', examples: ['2024-01-01T00:00:00.000Z'] }),
  email: z.string().meta({ description: 'User email' }),
  hasProfileImage: z.boolean().meta({ description: 'User has profile image' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  name: z.string().meta({ description: 'User name' }),
  profileChangedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'User profile changed at', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncUserV1 = z.infer<typeof SyncUserV1Schema>

export const SystemConfigTemplateStorageOptionDtoSchema = z.object({
  dayOptions: z
    .array(z.string())
    .meta({ description: 'Available day format options for storage template' }),
  hourOptions: z
    .array(z.string())
    .meta({ description: 'Available hour format options for storage template' }),
  minuteOptions: z
    .array(z.string())
    .meta({ description: 'Available minute format options for storage template' }),
  monthOptions: z
    .array(z.string())
    .meta({ description: 'Available month format options for storage template' }),
  presetOptions: z.array(z.string()).meta({ description: 'Available preset template options' }),
  secondOptions: z
    .array(z.string())
    .meta({ description: 'Available second format options for storage template' }),
  weekOptions: z
    .array(z.string())
    .meta({ description: 'Available week format options for storage template' }),
  yearOptions: z
    .array(z.string())
    .meta({ description: 'Available year format options for storage template' }),
})

export type SystemConfigTemplateStorageOptionDto = z.infer<
  typeof SystemConfigTemplateStorageOptionDtoSchema
>

export const TagBulkAssetsDtoSchema = z.object({
  assetIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Asset IDs' }),
  tagIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    )
    .meta({ description: 'Tag IDs' }),
})

export type TagBulkAssetsDto = z.infer<typeof TagBulkAssetsDtoSchema>

export const TagBulkAssetsResponseDtoSchema = z.object({
  count: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of assets tagged' }),
})

export type TagBulkAssetsResponseDto = z.infer<typeof TagBulkAssetsResponseDtoSchema>

export const TagCreateDtoSchema = z.object({
  color: z
    .string()
    .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
    .nullable()
    .meta({ description: 'Tag color (hex)' })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[^\/]*$/)
    .meta({ description: 'Tag name' }),
  parentId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Parent tag ID' })
    .exactOptional(),
})

export type TagCreateDto = z.infer<typeof TagCreateDtoSchema>

export const TagUpdateDtoSchema = z.object({
  color: z
    .string()
    .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
    .nullable()
    .meta({ description: 'Tag color (hex)' })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[^\/]*$/)
    .meta({ description: 'Tag name' })
    .exactOptional(),
})

export type TagUpdateDto = z.infer<typeof TagUpdateDtoSchema>

export const TagUpsertDtoSchema = z.object({
  tags: z.array(z.string()).meta({ description: 'Tag names to upsert' }),
})

export type TagUpsertDto = z.infer<typeof TagUpsertDtoSchema>

export const TagsResponseSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether tags are enabled' }),
  sidebarWeb: z.boolean().meta({ description: 'Whether tags appear in web sidebar' }),
})

export type TagsResponse = z.infer<typeof TagsResponseSchema>

export const TagsUpdateSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether tags are enabled' }).exactOptional(),
  sidebarWeb: z
    .boolean()
    .meta({ description: 'Whether tags appear in web sidebar' })
    .exactOptional(),
})

export type TagsUpdate = z.infer<typeof TagsUpdateSchema>

export const TemplateDtoSchema = z.object({
  template: z.string().meta({ description: 'Template name' }),
})

export type TemplateDto = z.infer<typeof TemplateDtoSchema>

export const TemplateResponseDtoSchema = z.object({
  html: z.string().meta({ description: 'Template HTML content' }),
  name: z.string().meta({ description: 'Template name' }),
})

export type TemplateResponseDto = z.infer<typeof TemplateResponseDtoSchema>

export const TestEmailResponseDtoSchema = z.object({
  messageId: z.string().meta({ description: 'Email message ID' }),
})

export type TestEmailResponseDto = z.infer<typeof TestEmailResponseDtoSchema>

export const TimeBucketAssetResponseDtoSchema = z.object({
  city: z
    .array(z.string().nullable())
    .meta({ description: 'Array of city names extracted from EXIF GPS data' })
    .exactOptional(),
  country: z
    .array(z.string().nullable())
    .meta({ description: 'Array of country names extracted from EXIF GPS data' })
    .exactOptional(),
  createdAt: z
    .array(z.string())
    .meta({
      description: 'Array of UTC timestamps when each asset was originally uploaded to Immich',
    }),
  duration: z
    .array(z.int().min(0).max(2147483647).nullable())
    .meta({ description: 'Array of video/gif durations in milliseconds (null for static images)' }),
  fileCreatedAt: z
    .array(z.string())
    .meta({ description: 'Array of file creation timestamps in UTC' }),
  id: z.array(z.string()).meta({ description: 'Array of asset IDs in the time bucket' }),
  isFavorite: z
    .array(z.boolean())
    .meta({ description: 'Array indicating whether each asset is favorited' }),
  isImage: z
    .array(z.boolean())
    .meta({ description: 'Array indicating whether each asset is an image (false for videos)' }),
  isTrashed: z
    .array(z.boolean())
    .meta({ description: 'Array indicating whether each asset is in the trash' }),
  latitude: z
    .array(z.number().nullable())
    .meta({ description: 'Array of latitude coordinates extracted from EXIF GPS data' })
    .exactOptional(),
  livePhotoVideoId: z
    .array(z.string().nullable())
    .meta({ description: 'Array of live photo video asset IDs (null for non-live photos)' }),
  localOffsetHours: z
    .array(z.number())
    .meta({
      description:
        "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
    }),
  longitude: z
    .array(z.number().nullable())
    .meta({ description: 'Array of longitude coordinates extracted from EXIF GPS data' })
    .exactOptional(),
  ownerId: z.array(z.string()).meta({ description: 'Array of owner IDs for each asset' }),
  projectionType: z
    .array(z.string().nullable())
    .meta({
      description:
        'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
    }),
  ratio: z
    .array(z.number())
    .meta({ description: 'Array of aspect ratios (width/height) for each asset' }),
  stack: z
    .array(z.array(z.string()).length(2).nullable())
    .meta({
      description:
        'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
    })
    .exactOptional(),
  thumbhash: z
    .array(z.string().nullable())
    .meta({
      description: 'Array of BlurHash strings for generating asset previews (base64 encoded)',
    }),
  visibility: z
    .array(AssetVisibilitySchema)
    .meta({
      description:
        'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
    }),
})

export type TimeBucketAssetResponseDto = z.infer<typeof TimeBucketAssetResponseDtoSchema>

export const TimeBucketsResponseDtoSchema = z.object({
  count: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of assets in this time bucket', examples: [42] }),
  timeBucket: z
    .string()
    .meta({
      description:
        'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
      examples: ['2024-01-01'],
    }),
})

export type TimeBucketsResponseDto = z.infer<typeof TimeBucketsResponseDtoSchema>

export const TrashResponseDtoSchema = z.object({
  count: z
    .int()
    .min(-9007199254740991)
    .max(9007199254740991)
    .meta({ description: 'Number of items in trash' }),
})

export type TrashResponseDto = z.infer<typeof TrashResponseDtoSchema>

export const UpdateAlbumDtoSchema = z.object({
  albumName: z.string().meta({ description: 'Album name' }).exactOptional(),
  albumThumbnailAssetId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Album thumbnail asset ID' })
    .exactOptional(),
  description: z.string().nullable().meta({ description: 'Album description' }).exactOptional(),
  isActivityEnabled: z.boolean().meta({ description: 'Enable activity feed' }).exactOptional(),
  order: AssetOrderSchema.exactOptional(),
})

export type UpdateAlbumDto = z.infer<typeof UpdateAlbumDtoSchema>

export const UpdateAlbumUserDtoSchema = z.object({ role: AlbumUserRoleSchema })

export type UpdateAlbumUserDto = z.infer<typeof UpdateAlbumUserDtoSchema>

export const UpdateAssetDtoSchema = z.object({
  dateTimeOriginal: z.string().meta({ description: 'Original date and time' }).exactOptional(),
  description: z.string().nullable().meta({ description: 'Asset description' }).exactOptional(),
  isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
  latitude: z
    .number()
    .min(-90)
    .max(90)
    .meta({ description: 'Latitude coordinate' })
    .exactOptional(),
  livePhotoVideoId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .nullable()
    .meta({ description: 'Live photo video ID' })
    .exactOptional(),
  longitude: z
    .number()
    .min(-180)
    .max(180)
    .meta({ description: 'Longitude coordinate' })
    .exactOptional(),
  rating: z
    .int()
    .min(-1)
    .max(5)
    .nullable()
    .meta({ description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)' })
    .exactOptional(),
  visibility: AssetVisibilitySchema.exactOptional(),
})

export type UpdateAssetDto = z.infer<typeof UpdateAssetDtoSchema>

export const UpdateLibraryDtoSchema = z.object({
  exclusionPatterns: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Exclusion patterns (max 128)' })
    .exactOptional(),
  importPaths: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Import paths (max 128)' })
    .exactOptional(),
  name: z.string().min(1).meta({ description: 'Library name' }).exactOptional(),
})

export type UpdateLibraryDto = z.infer<typeof UpdateLibraryDtoSchema>

export const UserAdminCreateDtoSchema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' }),
  isAdmin: z.boolean().meta({ description: 'Grant admin privileges' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'User name' }),
  notify: z.boolean().meta({ description: 'Send notification email' }).exactOptional(),
  password: z.string().meta({ description: 'User password' }),
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .nullable()
    .meta({ description: 'PIN code', examples: ['123456'] })
    .exactOptional(),
  quotaSizeInBytes: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Storage quota in bytes' })
    .exactOptional(),
  shouldChangePassword: z
    .boolean()
    .meta({ description: 'Require password change on next login' })
    .exactOptional(),
  storageLabel: z.string().nullable().meta({ description: 'Storage label' }).exactOptional(),
})

export type UserAdminCreateDto = z.infer<typeof UserAdminCreateDtoSchema>

export const UserAdminDeleteDtoSchema = z.object({
  force: z.boolean().meta({ description: 'Force delete even if user has assets' }).exactOptional(),
})

export type UserAdminDeleteDto = z.infer<typeof UserAdminDeleteDtoSchema>

export const UserStatusSchema = z
  .enum(['active', 'removing', 'deleted'])
  .meta({ description: 'User status' })

export type UserStatus = z.infer<typeof UserStatusSchema>

export const UserAdminResponseDtoSchema = z.object({
  avatarColor: UserAvatarColorSchema,
  clusterGroupId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Cluster group the user is a member of' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
  deletedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .nullable()
    .meta({ description: 'Deletion date', examples: ['2024-01-01T00:00:00.000Z'] }),
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'User ID' }),
  isAdmin: z.boolean().meta({ description: 'Is admin user' }),
  license: z.union([UserLicenseSchema, z.null()]),
  name: z.string().nullable().meta({ description: 'User name' }),
  oauthId: z.string().nullable().meta({ description: 'OAuth ID' }),
  profileChangedAt: z.iso.datetime({ offset: true }).meta({ description: 'Profile change date' }),
  profileImagePath: z.string().nullable().meta({ description: 'Profile image path' }),
  quotaSizeInBytes: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Storage quota in bytes' }),
  quotaUsageInBytes: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Storage usage in bytes' }),
  shouldChangePassword: z.boolean().meta({ description: 'Require password change on next login' }),
  status: UserStatusSchema,
  storageLabel: z.string().nullable().meta({ description: 'Storage label' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Last update date', examples: ['2024-01-01T00:00:00.000Z'] }),
})

export type UserAdminResponseDto = z.infer<typeof UserAdminResponseDtoSchema>

export const UserAdminUpdateDtoSchema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' })
    .exactOptional(),
  isAdmin: z.boolean().meta({ description: 'Grant admin privileges' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'User name' }).exactOptional(),
  password: z.string().meta({ description: 'User password' }).exactOptional(),
  pinCode: z
    .string()
    .regex(/^\d{6}$/)
    .nullable()
    .meta({ description: 'PIN code', examples: ['123456'] })
    .exactOptional(),
  quotaSizeInBytes: z
    .int()
    .min(0)
    .max(9007199254740991)
    .nullable()
    .meta({ description: 'Storage quota in bytes' })
    .exactOptional(),
  shouldChangePassword: z
    .boolean()
    .meta({ description: 'Require password change on next login' })
    .exactOptional(),
  storageLabel: z.string().nullable().meta({ description: 'Storage label' }).exactOptional(),
})

export type UserAdminUpdateDto = z.infer<typeof UserAdminUpdateDtoSchema>

export const UserConfigClipDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
})

export type UserConfigClipDto = z.infer<typeof UserConfigClipDtoSchema>

export const UserConfigFFmpegRealtimeDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: z
    .array(HlsVideoResolutionSchema)
    .meta({ description: 'Resolutions to use for real-time HLS transcoding' }),
  videoCodecs: z
    .array(VideoCodecSchema)
    .meta({ description: 'Video codecs to use for real-time HLS transcoding' }),
})

export type UserConfigFFmpegRealtimeDto = z.infer<typeof UserConfigFFmpegRealtimeDtoSchema>

export const UserConfigFFmpegDtoSchema = z.object({ realtime: UserConfigFFmpegRealtimeDtoSchema })

export type UserConfigFFmpegDto = z.infer<typeof UserConfigFFmpegDtoSchema>

export const UserConfigGeneratedFullsizeImageDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigGeneratedFullsizeImageDto = z.infer<
  typeof UserConfigGeneratedFullsizeImageDtoSchema
>

export const UserConfigGeneratedImageDtoSchema = z.object({
  size: z.int().min(1).max(9007199254740991).meta({ description: 'Size' }),
})

export type UserConfigGeneratedImageDto = z.infer<typeof UserConfigGeneratedImageDtoSchema>

export const UserConfigImageDtoSchema = z.object({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export type UserConfigImageDto = z.infer<typeof UserConfigImageDtoSchema>

export const UserConfigDuplicateDetectionDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
})

export type UserConfigDuplicateDetectionDto = z.infer<typeof UserConfigDuplicateDetectionDtoSchema>

export const UserConfigFacialRecognitionDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
  minFaces: z
    .int()
    .min(1)
    .max(9007199254740991)
    .meta({ description: 'Minimum number of faces required for recognition' }),
})

export type UserConfigFacialRecognitionDto = z.infer<typeof UserConfigFacialRecognitionDtoSchema>

export const UserConfigOcrDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the task is enabled' }),
})

export type UserConfigOcrDto = z.infer<typeof UserConfigOcrDtoSchema>

export const UserConfigMachineLearningDtoSchema = z.object({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: z.boolean().meta({ description: 'Enabled' }),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export type UserConfigMachineLearningDto = z.infer<typeof UserConfigMachineLearningDtoSchema>

export const UserConfigMapDtoSchema = z.object({
  darkStyle: z.url().meta({ description: 'Dark map style URL' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
  lightStyle: z.url().meta({ description: 'Light map style URL' }),
})

export type UserConfigMapDto = z.infer<typeof UserConfigMapDtoSchema>

export const UserConfigSmtpDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether SMTP email notifications are enabled' }),
})

export type UserConfigSmtpDto = z.infer<typeof UserConfigSmtpDtoSchema>

export const UserConfigNotificationsDtoSchema = z.object({ smtp: UserConfigSmtpDtoSchema })

export type UserConfigNotificationsDto = z.infer<typeof UserConfigNotificationsDtoSchema>

export const UserConfigOAuthDtoSchema = z.object({
  accountManagementUrl: z
    .string()
    .default('')
    .meta({ description: 'Account management URL' })
    .exactOptional(),
  autoLaunch: z.boolean().meta({ description: 'Auto launch' }),
  buttonText: z.string().meta({ description: 'Button text' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigOAuthDto = z.infer<typeof UserConfigOAuthDtoSchema>

export const UserConfigPasskeyDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigPasskeyDto = z.infer<typeof UserConfigPasskeyDtoSchema>

export const UserConfigPasswordLoginDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigPasswordLoginDto = z.infer<typeof UserConfigPasswordLoginDtoSchema>

export const UserConfigReverseGeocodingDtoSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigReverseGeocodingDto = z.infer<typeof UserConfigReverseGeocodingDtoSchema>

export const UserConfigServerDtoSchema = z.object({
  externalDomain: z.string().meta({ description: 'External domain' }),
  loginPageMessage: z.string().meta({ description: 'Login page message' }),
  publicUsers: z.boolean().meta({ description: 'Public users' }),
})

export type UserConfigServerDto = z.infer<typeof UserConfigServerDtoSchema>

export const UserConfigTrashDtoSchema = z.object({
  days: z.int().min(0).max(9007199254740991).meta({ description: 'Days' }),
  enabled: z.boolean().meta({ description: 'Enabled' }),
})

export type UserConfigTrashDto = z.infer<typeof UserConfigTrashDtoSchema>

export const UserConfigUserDtoSchema = z.object({
  deleteDelay: z.int().min(1).max(9007199254740991).meta({ description: 'Delete delay' }),
})

export type UserConfigUserDto = z.infer<typeof UserConfigUserDtoSchema>

export const UserConfigDtoSchema = z
  .object({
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
  })
  .meta({ description: 'Configuration properties that are visible to a logged user' })

export type UserConfigDto = z.infer<typeof UserConfigDtoSchema>

export const UserPreferencesResponseDtoSchema = z.object({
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

export type UserPreferencesResponseDto = z.infer<typeof UserPreferencesResponseDtoSchema>

export const UserPreferencesUpdateDtoSchema = z.object({
  albums: AlbumsUpdateSchema.exactOptional(),
  avatar: AvatarUpdateSchema.exactOptional(),
  cast: CastUpdateSchema.exactOptional(),
  download: DownloadUpdateSchema.exactOptional(),
  emailNotifications: EmailNotificationsUpdateSchema.exactOptional(),
  folders: FoldersUpdateSchema.exactOptional(),
  memories: MemoriesUpdateSchema.exactOptional(),
  people: PeopleUpdateSchema.exactOptional(),
  purchase: PurchaseUpdateSchema.exactOptional(),
  ratings: RatingsUpdateSchema.exactOptional(),
  recentlyAdded: RecentlyAddedUpdateSchema.exactOptional(),
  sharedLinks: SharedLinksUpdateSchema.exactOptional(),
  tags: TagsUpdateSchema.exactOptional(),
})

export type UserPreferencesUpdateDto = z.infer<typeof UserPreferencesUpdateDtoSchema>

export const UserUpdateMeDtoSchema = z.object({
  avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
  email: z
    .email()
    .regex(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .meta({ description: 'User email' })
    .exactOptional(),
  name: z.string().nullable().meta({ description: 'User name' }).exactOptional(),
})

export type UserUpdateMeDto = z.infer<typeof UserUpdateMeDtoSchema>

export const ValidateAccessTokenResponseDtoSchema = z.object({
  authStatus: z.boolean().meta({ description: 'Authentication status' }),
})

export type ValidateAccessTokenResponseDto = z.infer<typeof ValidateAccessTokenResponseDtoSchema>

export const ValidateLibraryDtoSchema = z.object({
  exclusionPatterns: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Exclusion patterns (max 128)' })
    .exactOptional(),
  importPaths: z
    .array(z.string())
    .max(128)
    .meta({ description: 'Import paths to validate (max 128)' })
    .exactOptional(),
})

export type ValidateLibraryDto = z.infer<typeof ValidateLibraryDtoSchema>

export const ValidateLibraryImportPathResponseDtoSchema = z.object({
  importPath: z.string().meta({ description: 'Import path' }),
  isValid: z.boolean().meta({ description: 'Is valid' }),
  message: z.string().meta({ description: 'Validation message' }).exactOptional(),
})

export type ValidateLibraryImportPathResponseDto = z.infer<
  typeof ValidateLibraryImportPathResponseDtoSchema
>

export const ValidateLibraryResponseDtoSchema = z.object({
  importPaths: z
    .array(ValidateLibraryImportPathResponseDtoSchema)
    .meta({ description: 'Validation results for import paths' })
    .exactOptional(),
})

export type ValidateLibraryResponseDto = z.infer<typeof ValidateLibraryResponseDtoSchema>

export const VersionCheckStateResponseDtoSchema = z.object({
  checkedAt: z.string().nullable().meta({ description: 'Last check timestamp' }),
  releaseVersion: z.string().nullable().meta({ description: 'Release version' }),
})

export type VersionCheckStateResponseDto = z.infer<typeof VersionCheckStateResponseDtoSchema>

export const WorkflowStepDtoSchema = z.object({
  config: z
    .union([z.record(z.string(), z.any()), z.null()])
    .meta({ description: 'Step configuration' }),
  enabled: z.boolean().meta({ description: 'Step is enabled' }).exactOptional(),
  method: z.string().meta({ description: 'Step plugin method' }),
})

export type WorkflowStepDto = z.infer<typeof WorkflowStepDtoSchema>

export const WorkflowCreateDtoSchema = z.object({
  description: z.string().nullable().meta({ description: 'Workflow description' }).exactOptional(),
  enabled: z.boolean().meta({ description: 'Workflow enabled' }).exactOptional(),
  logging: z.boolean().meta({ description: 'Workflow logs run results' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'Workflow name' }).exactOptional(),
  steps: z.array(WorkflowStepDtoSchema).exactOptional(),
  trigger: WorkflowTriggerSchema.meta({ description: 'Workflow trigger type' }),
})

export type WorkflowCreateDto = z.infer<typeof WorkflowCreateDtoSchema>

export const WorkflowResultSchema = z
  .enum(['completed', 'halted', 'error'])
  .meta({ description: 'Workflow run result' })

export type WorkflowResult = z.infer<typeof WorkflowResultSchema>

export const WorkflowLogEntryDtoSchema = z.object({
  at: z.iso
    .datetime({ offset: true })
    .regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .meta({ description: 'Workflow run date/time', examples: ['2024-01-01T00:00:00.000Z'] }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Workflow log entry ID' }),
  lastStep: z
    .object({
      index: z
        .int()
        .gt(0)
        .max(9007199254740991)
        .meta({ description: 'Index of the step in the workflow' }),
      method: z.string().meta({ description: 'Method of the step' }),
    })
    .meta({ description: 'Last step ran, if the workflow ended early' })
    .exactOptional(),
  result: WorkflowResultSchema,
  triggerDataId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .meta({ description: 'Workflow trigger data ID' })
    .exactOptional(),
})

export type WorkflowLogEntryDto = z.infer<typeof WorkflowLogEntryDtoSchema>

export const WorkflowResponseDtoSchema = z.object({
  createdAt: z.string().meta({ description: 'Creation date' }),
  description: z.string().nullable().meta({ description: 'Workflow description' }),
  enabled: z.boolean().meta({ description: 'Workflow enabled' }),
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    )
    .meta({ description: 'Workflow ID' }),
  logging: z.boolean().meta({ description: 'Workflow logs run results' }),
  name: z.string().nullable().meta({ description: 'Workflow name' }),
  steps: z.array(WorkflowStepDtoSchema).meta({ description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema.meta({ description: 'Workflow trigger type' }),
  updatedAt: z.string().meta({ description: 'Update date' }),
})

export type WorkflowResponseDto = z.infer<typeof WorkflowResponseDtoSchema>

export const WorkflowShareStepDtoSchema = z.object({
  config: z
    .union([z.record(z.string(), z.any()), z.null()])
    .meta({ description: 'Step configuration' }),
  enabled: z.boolean().meta({ description: 'Step is enabled' }).exactOptional(),
  method: z.string().meta({ description: 'Step plugin method' }),
})

export type WorkflowShareStepDto = z.infer<typeof WorkflowShareStepDtoSchema>

export const WorkflowShareResponseDtoSchema = z.object({
  description: z.string().nullable().meta({ description: 'Workflow description' }),
  name: z.string().nullable().meta({ description: 'Workflow name' }),
  steps: z.array(WorkflowShareStepDtoSchema).meta({ description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema.meta({ description: 'Workflow trigger type' }),
})

export type WorkflowShareResponseDto = z.infer<typeof WorkflowShareResponseDtoSchema>

export const WorkflowTriggerResponseDtoSchema = z.object({
  trigger: WorkflowTriggerSchema.meta({ description: 'Trigger type' }),
  types: z.array(WorkflowTypeSchema).meta({ description: 'Workflow types' }),
})

export type WorkflowTriggerResponseDto = z.infer<typeof WorkflowTriggerResponseDtoSchema>

export const WorkflowUpdateDtoSchema = z.object({
  description: z.string().nullable().meta({ description: 'Workflow description' }).exactOptional(),
  enabled: z.boolean().meta({ description: 'Workflow enabled' }).exactOptional(),
  logging: z.boolean().meta({ description: 'Workflow logs run results' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'Workflow name' }).exactOptional(),
  steps: z.array(WorkflowStepDtoSchema).exactOptional(),
  trigger: WorkflowTriggerSchema.meta({ description: 'Workflow trigger type' }).exactOptional(),
})

export type WorkflowUpdateDto = z.infer<typeof WorkflowUpdateDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  in: 'header',
  scheme: 'Bearer',
  type: 'http',
}
export const CookieSecurityScheme = { in: 'cookie', name: 'immich_access_token', type: 'apiKey' }

export const getActivitiesHandler = defineHandler({
  query: z.object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    level: ReactionLevelSchema.exactOptional(),
    type: ReactionTypeSchema.exactOptional(),
    userId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
  }),
  response: z.array(ActivityResponseDtoSchema),
})

export const postActivitiesHandler = defineHandler({
  json: ActivityCreateDtoSchema,
  response: ActivityResponseDtoSchema,
})

export const getActivitiesStatisticsHandler = defineHandler({
  query: z.object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
  }),
  response: ActivityStatisticsResponseDtoSchema,
})

export const deleteActivitiesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
  param: z.object({ filename: z.string().regex(/^[a-zA-Z0-9_\-.]+$/) }),
})

export const getAdminIntegrityReportHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(9007199254740991),
      )
      .default(500)
      .exactOptional(),
    type: IntegrityReportSchema,
  }),
  response: IntegrityReportResponseDtoSchema,
})

export const deleteAdminIntegrityReportIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getAdminIntegrityReportIdFileHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getAdminIntegrityReportTypeCsvHandler = defineHandler({
  param: z.object({ type: IntegrityReportSchema }),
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
  param: z.object({ name: z.string() }),
  json: TemplateDtoSchema,
  response: TemplateResponseDtoSchema,
})

export const postAdminNotificationsTemplatesNamePreviewHandler = defineHandler({
  param: z.object({ name: EmailTemplateSchema }),
  json: TemplateDtoSchema,
})

export const postAdminNotificationsTestEmailHandler = defineHandler({
  json: AdminConfigSmtpDtoSchema,
  response: TestEmailResponseDtoSchema,
})

export const getAdminUsersHandler = defineHandler({
  query: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    withDeleted: z.stringbool().exactOptional(),
  }),
  response: z.array(UserAdminResponseDtoSchema),
})

export const postAdminUsersHandler = defineHandler({
  json: UserAdminCreateDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: UserAdminResponseDtoSchema,
})

export const putAdminUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UserAdminUpdateDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const deleteAdminUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UserAdminDeleteDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdCalendarHeatmapHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({
    from: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    to: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
  }),
  response: CalendarHeatmapResponseDtoSchema,
})

export const getAdminUsersIdPreferencesHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: UserPreferencesResponseDtoSchema,
})

export const putAdminUsersIdPreferencesHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UserPreferencesUpdateDtoSchema,
  response: UserPreferencesResponseDtoSchema,
})

export const postAdminUsersIdRestoreHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: UserAdminResponseDtoSchema,
})

export const getAdminUsersIdSessionsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(SessionResponseDtoSchema),
})

export const getAdminUsersIdStatisticsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({
    isFavorite: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
  }),
  response: AssetStatsResponseDtoSchema,
})

export const getAlbumsHandler = defineHandler({
  query: z.object({
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    isOwned: z.stringbool().exactOptional(),
    isShared: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: z.array(AlbumResponseDtoSchema),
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
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  response: AlbumResponseDtoSchema,
})

export const deleteAlbumsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const patchAlbumsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UpdateAlbumDtoSchema,
  response: AlbumResponseDtoSchema,
})

export const putAlbumsIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const deleteAlbumsIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const getAlbumsIdMapMarkersHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  response: z.array(MapMarkerResponseDtoSchema),
})

export const putAlbumsIdUserUserIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    userId: z.string(),
  }),
  json: UpdateAlbumUserDtoSchema,
})

export const deleteAlbumsIdUserUserIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    userId: z.string(),
  }),
})

export const putAlbumsIdUsersHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AddUsersDtoSchema,
  response: AlbumResponseDtoSchema,
})

export const getApiKeysHandler = defineHandler({ response: z.array(ApiKeyResponseDtoSchema) })

export const postApiKeysHandler = defineHandler({
  json: ApiKeyCreateDtoSchema,
  response: ApiKeyCreateResponseDtoSchema,
})

export const getApiKeysMeHandler = defineHandler({ response: ApiKeyResponseDtoSchema })

export const getApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: ApiKeyResponseDtoSchema,
})

export const putApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: ApiKeyUpdateDtoSchema,
  response: ApiKeyResponseDtoSchema,
})

export const deleteApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postApiKeysIdRotateHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: ApiKeyCreateResponseDtoSchema,
})

export const getAssetFilesHandler = defineHandler({
  query: z.object({
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    isEdited: z.stringbool().exactOptional(),
    isProgressive: z.stringbool().exactOptional(),
    isTransparent: z.stringbool().exactOptional(),
    type: AssetFileTypeSchema.exactOptional(),
  }),
  response: z.array(AssetFileResponseDtoSchema),
})

export const getAssetFilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: AssetFileResponseDtoSchema,
})

export const deleteAssetFilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getAssetFilesIdDownloadHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const putAssetsHandler = defineHandler({ json: AssetBulkUpdateDtoSchema })

export const postAssetsHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  header: z.object({ 'x-immich-checksum': z.string().exactOptional() }),
  form: z.object({
    assetData: z.file().meta({ description: 'Asset file data' }),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9007199254740991),
      )
      .meta({ description: 'Duration in milliseconds (for videos)' })
      .exactOptional(),
    fileCreatedAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ description: 'File creation date', examples: ['2024-01-01T00:00:00.000Z'] }),
    fileModifiedAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ description: 'File modification date', examples: ['2024-01-01T00:00:00.000Z'] }),
    filename: z.string().meta({ description: 'Filename' }).exactOptional(),
    isFavorite: z.stringbool().meta({ description: 'Mark as favorite' }).exactOptional(),
    livePhotoVideoId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .meta({ description: 'Live photo video ID' })
      .exactOptional(),
    metadata: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AssetMetadataUpsertItemDtoSchema),
      )
      .meta({ description: 'Asset metadata items' })
      .exactOptional(),
    sidecarData: z.file().meta({ description: 'Sidecar file data' }).exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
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
  response: z.array(AssetMetadataBulkResponseDtoSchema),
})

export const deleteAssetsMetadataHandler = defineHandler({ json: AssetMetadataBulkDeleteDtoSchema })

export const getAssetsStatisticsHandler = defineHandler({
  query: z.object({
    isFavorite: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
  }),
  response: AssetStatsResponseDtoSchema,
})

export const getAssetsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  response: AssetResponseDtoSchema,
})

export const putAssetsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UpdateAssetDtoSchema,
  response: AssetResponseDtoSchema,
})

export const getAssetsIdEditsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: AssetEditsResponseDtoSchema,
})

export const putAssetsIdEditsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetEditsCreateDtoSchema,
  response: AssetEditsResponseDtoSchema,
})

export const deleteAssetsIdEditsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getAssetsIdMetadataHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(AssetMetadataResponseDtoSchema),
})

export const putAssetsIdMetadataHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetMetadataUpsertDtoSchema,
  response: z.array(AssetMetadataResponseDtoSchema),
})

export const getAssetsIdMetadataKeyHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    key: z.string(),
  }),
  response: AssetMetadataResponseDtoSchema,
})

export const deleteAssetsIdMetadataKeyHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    key: z.string(),
  }),
})

export const getAssetsIdOcrHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(AssetOcrResponseDtoSchema),
})

export const getAssetsIdOriginalHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({
    edited: z.stringbool().exactOptional(),
    key: z.string().exactOptional(),
    slug: z.string().exactOptional(),
  }),
})

export const getAssetsIdThumbnailHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({
    edited: z.stringbool().exactOptional(),
    key: z.string().exactOptional(),
    size: AssetMediaSizeSchema.exactOptional(),
    slug: z.string().exactOptional(),
  }),
})

export const getAssetsIdVideoPlaybackHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
})

export const getAssetsIdVideoStreamMainM3u8Handler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
})

export const deleteAssetsIdVideoStreamSessionIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    sessionId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
})

export const getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8Handler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    sessionId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    variantIndex: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(9007199254740991),
    ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  header: z.object({
    'x-immich-hls-pos': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0),
      )
      .exactOptional(),
  }),
})

export const getAssetsIdVideoStreamSessionIdVariantIndexFilenameHandler = defineHandler({
  param: z.object({
    filename: z.string().regex(/^(init\.mp4|seg_\d+\.m4s)$/),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    sessionId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    variantIndex: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(9007199254740991),
    ),
  }),
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  header: z.object({
    'x-immich-hls-msn': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9007199254740991),
      )
      .exactOptional(),
  }),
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
  response: z.array(ClusterGroupRequestResponseDtoSchema),
})

export const deleteClusterGroupsRequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postClusterGroupsRequestsIdAcceptHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postClusterGroupsIdLeaveHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postClusterGroupsIdRegeneratePeopleHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getClusterGroupsIdRequestsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(ClusterGroupRequestResponseDtoSchema),
})

export const putClusterGroupsIdRequestsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: ClusterGroupRequestCreateDtoSchema,
  response: ClusterGroupRequestResponseDtoSchema,
})

export const getClusterGroupsIdUsersHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(UserResponseDtoSchema),
})

export const getConfigHandler = defineHandler({ response: UserConfigDtoSchema })

export const getConfigDefaultsHandler = defineHandler({ response: UserConfigDtoSchema })

export const postDownloadArchiveHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  json: DownloadArchiveDtoSchema,
})

export const postDownloadInfoHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  json: DownloadInfoDtoSchema,
  response: DownloadResponseDtoSchema,
})

export const getDuplicatesHandler = defineHandler({ response: z.array(DuplicateResponseDtoSchema) })

export const deleteDuplicatesHandler = defineHandler({ json: BulkIdsDtoSchema })

export const postDuplicatesResolveHandler = defineHandler({
  json: DuplicateResolveDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const deleteDuplicatesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getFacesHandler = defineHandler({
  query: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: z.array(AssetFaceResponseDtoSchema),
})

export const postFacesHandler = defineHandler({ json: AssetFaceCreateDtoSchema })

export const putFacesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: FaceDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deleteFacesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetFaceDeleteDtoSchema,
})

export const getJobsHandler = defineHandler({ response: QueuesResponseLegacyDtoSchema })

export const postJobsHandler = defineHandler({ json: JobCreateDtoSchema })

export const putJobsNameHandler = defineHandler({
  param: z.object({ name: QueueNameSchema }),
  json: QueueCommandDtoSchema,
  response: QueueResponseLegacyDtoSchema,
})

export const getLibrariesHandler = defineHandler({ response: z.array(LibraryResponseDtoSchema) })

export const postLibrariesHandler = defineHandler({
  json: CreateLibraryDtoSchema,
  response: LibraryResponseDtoSchema,
})

export const getLibrariesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: LibraryResponseDtoSchema,
})

export const putLibrariesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: UpdateLibraryDtoSchema,
  response: LibraryResponseDtoSchema,
})

export const deleteLibrariesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postLibrariesIdScanHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getLibrariesIdStatisticsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: LibraryStatsResponseDtoSchema,
})

export const postLibrariesIdValidateHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: ValidateLibraryDtoSchema,
  response: ValidateLibraryResponseDtoSchema,
})

export const getMapMarkersHandler = defineHandler({
  query: z.object({
    fileCreatedAfter: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    fileCreatedBefore: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    isArchived: z.stringbool().exactOptional(),
    isFavorite: z.stringbool().exactOptional(),
    withPartners: z.stringbool().exactOptional(),
    withSharedAlbums: z.stringbool().exactOptional(),
  }),
  response: z.array(MapMarkerResponseDtoSchema),
})

export const getMapReverseGeocodeHandler = defineHandler({
  query: z.object({
    lat: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    lon: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.array(MapReverseGeocodeResponseDtoSchema),
})

export const getMemoriesHandler = defineHandler({
  query: z.object({
    for: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    isSaved: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    isUpcoming: z.stringbool().exactOptional(),
    order: MemorySearchOrderSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9007199254740991),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9007199254740991),
      )
      .exactOptional(),
    type: MemoryTypeSchema.exactOptional(),
  }),
  response: z.array(MemoryResponseDtoSchema),
})

export const postMemoriesHandler = defineHandler({
  json: MemoryCreateDtoSchema,
  response: MemoryResponseDtoSchema,
})

export const getMemoriesStatisticsHandler = defineHandler({
  query: z.object({
    for: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    isSaved: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    isUpcoming: z.stringbool().exactOptional(),
    order: MemorySearchOrderSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9007199254740991),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9007199254740991),
      )
      .exactOptional(),
    type: MemoryTypeSchema.exactOptional(),
  }),
  response: MemoryStatisticsResponseDtoSchema,
})

export const getMemoriesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: MemoryResponseDtoSchema,
})

export const putMemoriesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: MemoryUpdateDtoSchema,
  response: MemoryResponseDtoSchema,
})

export const deleteMemoriesIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const putMemoriesIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const deleteMemoriesIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    level: NotificationLevelSchema.exactOptional(),
    type: NotificationTypeSchema.exactOptional(),
    unread: z.stringbool().exactOptional(),
  }),
  response: z.array(NotificationDtoSchema),
})

export const putNotificationsHandler = defineHandler({ json: NotificationUpdateAllDtoSchema })

export const deleteNotificationsHandler = defineHandler({ json: NotificationDeleteAllDtoSchema })

export const getNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: NotificationDtoSchema,
})

export const putNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: NotificationUpdateDtoSchema,
  response: NotificationDtoSchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
  query: z.object({ direction: PartnerDirectionSchema }),
  response: z.array(PartnerResponseDtoSchema),
})

export const postPartnersHandler = defineHandler({
  json: PartnerCreateDtoSchema,
  response: PartnerResponseDtoSchema,
})

export const putPartnersIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: PartnerUpdateDtoSchema,
  response: PartnerResponseDtoSchema,
})

export const deletePartnersIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getPasskeysHandler = defineHandler({
  query: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
  }),
  response: z.array(PasskeyResponseDtoSchema),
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
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: PasskeyResponseDtoSchema,
})

export const deletePasskeysIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const patchPasskeysIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: PasskeyUpdateDtoSchema,
  response: PasskeyResponseDtoSchema,
})

export const getPeopleHandler = defineHandler({
  query: z.object({
    closestAssetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    closestPersonId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    isFavorite: z.stringbool().exactOptional(),
    isHidden: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9007199254740991),
      )
      .default(1)
      .exactOptional(),
    sharedById: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    sharedWithId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(500)
      .exactOptional(),
    withHidden: z.stringbool().exactOptional(),
  }),
  response: PeopleResponseDtoSchema,
})

export const putPeopleHandler = defineHandler({
  json: PeopleUpdateDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const postPeopleHandler = defineHandler({
  json: PersonCreateDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deletePeopleHandler = defineHandler({ json: PeopleDeleteDtoSchema })

export const postPeopleMergeHandler = defineHandler({
  json: MergePersonDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const getPeopleUsersHandler = defineHandler({
  query: z.object({
    direction: SharingDirectionSchema.exactOptional(),
    personId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    role: PersonUserRoleSchema.exactOptional(),
    sharedById: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    sharedWithId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
  }),
  response: PersonUsersResponseDtoSchema,
})

export const putPeopleUsersHandler = defineHandler({ json: PeopleUsersUpsertDtoSchema })

export const deletePeopleUsersHandler = defineHandler({ json: PersonUsersDeleteDtoSchema })

export const getPeopleIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: PersonResponseDtoSchema,
})

export const putPeopleIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: PersonUpdateDtoSchema,
  response: PersonResponseDtoSchema,
})

export const deletePeopleIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: PersonDeleteDtoSchema,
})

export const postPeopleIdMergeHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: MergePersonDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const putPeopleIdReassignHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetFaceUpdateDtoSchema,
  response: z.array(PersonResponseDtoSchema),
})

export const getPeopleIdStatisticsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: PersonStatisticsResponseDtoSchema,
})

export const getPeopleIdThumbnailHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getPluginsHandler = defineHandler({
  query: z.object({
    description: z.string().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    title: z.string().exactOptional(),
    version: z.string().exactOptional(),
  }),
  response: z.array(PluginResponseDtoSchema),
})

export const getPluginsMethodsHandler = defineHandler({
  query: z.object({
    description: z.string().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    pluginName: z.string().exactOptional(),
    pluginVersion: z.string().exactOptional(),
    title: z.string().exactOptional(),
    trigger: WorkflowTriggerSchema.exactOptional(),
    type: WorkflowTypeSchema.exactOptional(),
  }),
  response: z.array(PluginMethodResponseDtoSchema),
})

export const getPluginsTemplatesHandler = defineHandler({
  response: z.array(PluginTemplateResponseDtoSchema),
})

export const getPluginsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: PluginResponseDtoSchema,
})

export const getPublicConfigHandler = defineHandler({ response: PublicConfigDtoSchema })

export const getPublicConfigDefaultsHandler = defineHandler({ response: PublicConfigDtoSchema })

export const getQueuesHandler = defineHandler({ response: z.array(QueueResponseDtoSchema) })

export const getQueuesNameHandler = defineHandler({
  param: z.object({ name: QueueNameSchema }),
  response: QueueResponseDtoSchema,
})

export const putQueuesNameHandler = defineHandler({
  param: z.object({ name: QueueNameSchema }),
  json: QueueUpdateDtoSchema,
  response: QueueResponseDtoSchema,
})

export const getQueuesNameJobsHandler = defineHandler({
  param: z.object({ name: QueueNameSchema }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(QueueJobStatusSchema),
      )
      .exactOptional(),
  }),
  response: z.array(QueueJobResponseDtoSchema),
})

export const deleteQueuesNameJobsHandler = defineHandler({
  param: z.object({ name: QueueNameSchema }),
  json: QueueDeleteDtoSchema,
})

export const getSearchCitiesHandler = defineHandler({ response: z.array(AssetResponseDtoSchema) })

export const getSearchExploreHandler = defineHandler({
  response: z.array(SearchExploreResponseDtoSchema),
})

export const postSearchLargeAssetsHandler = defineHandler({
  query: z.object({
    albumIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        ),
      )
      .exactOptional(),
    city: z.string().nullable().exactOptional(),
    country: z.string().nullable().exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    isEncoded: z.stringbool().exactOptional(),
    isFavorite: z.stringbool().exactOptional(),
    isMotion: z.stringbool().exactOptional(),
    isNotInAlbum: z.stringbool().exactOptional(),
    isOffline: z.stringbool().exactOptional(),
    lensModel: z.string().nullable().exactOptional(),
    libraryId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .nullable()
      .exactOptional(),
    make: z.string().nullable().exactOptional(),
    minFileSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9007199254740991),
      )
      .exactOptional(),
    model: z.string().nullable().exactOptional(),
    ocr: z.string().exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        ),
      )
      .exactOptional(),
    rating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5),
          )
          .nullable(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(250)
      .exactOptional(),
    state: z.string().nullable().exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .uuid()
                .regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    takenAfter: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    takenBefore: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    trashedAfter: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    trashedBefore: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    type: AssetTypeEnumSchema.exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
    withDeleted: z.stringbool().exactOptional(),
    withExif: z.stringbool().exactOptional(),
  }),
  response: z.array(AssetResponseDtoSchema),
})

export const postSearchMetadataHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  json: MetadataSearchDtoSchema,
  response: SearchResponseDtoSchema,
})

export const getSearchPersonHandler = defineHandler({
  query: z.object({ name: z.string(), withHidden: z.stringbool().exactOptional() }),
  response: z.array(PersonResponseDtoSchema),
})

export const getSearchPlacesHandler = defineHandler({
  query: z.object({ name: z.string() }),
  response: z.array(PlacesResponseDtoSchema),
})

export const postSearchRandomHandler = defineHandler({
  json: RandomSearchDtoSchema,
  response: z.array(AssetResponseDtoSchema),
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
  query: z.object({
    country: z.string().exactOptional(),
    includeNull: z.stringbool().exactOptional(),
    lensModel: z.string().exactOptional(),
    make: z.string().exactOptional(),
    model: z.string().exactOptional(),
    state: z.string().exactOptional(),
    type: SearchSuggestionTypeSchema,
  }),
  response: z.array(z.string()),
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
  response: z.array(ServerVersionHistoryResponseDtoSchema),
})

export const getSessionsHandler = defineHandler({ response: z.array(SessionResponseDtoSchema) })

export const postSessionsHandler = defineHandler({
  json: SessionCreateDtoSchema,
  response: SessionCreateResponseDtoSchema,
})

export const deleteSessionsHandler = defineHandler({})

export const putSessionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: SessionUpdateDtoSchema,
  response: SessionResponseDtoSchema,
})

export const deleteSessionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const postSessionsIdLockHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getSharedLinksHandler = defineHandler({
  query: z.object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
  }),
  response: z.array(SharedLinkResponseDtoSchema),
})

export const postSharedLinksHandler = defineHandler({
  json: SharedLinkCreateDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const postSharedLinksLoginHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  json: SharedLinkLoginDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const getSharedLinksMeHandler = defineHandler({
  query: z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
  response: SharedLinkResponseDtoSchema,
})

export const getSharedLinksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: SharedLinkResponseDtoSchema,
})

export const deleteSharedLinksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const patchSharedLinksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: SharedLinkEditDtoSchema,
  response: SharedLinkResponseDtoSchema,
})

export const putSharedLinksIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetIdsDtoSchema,
  response: z.array(AssetIdsResponseDtoSchema),
})

export const deleteSharedLinksIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: AssetIdsDtoSchema,
  response: z.array(AssetIdsResponseDtoSchema),
})

export const getStacksHandler = defineHandler({
  query: z.object({
    primaryAssetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
  }),
  response: z.array(StackResponseDtoSchema),
})

export const postStacksHandler = defineHandler({
  json: StackCreateDtoSchema,
  response: StackResponseDtoSchema,
})

export const deleteStacksHandler = defineHandler({ json: BulkIdsDtoSchema })

export const getStacksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: StackResponseDtoSchema,
})

export const putStacksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: StackUpdateDtoSchema,
  response: StackResponseDtoSchema,
})

export const deleteStacksIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const deleteStacksIdAssetsAssetIdHandler = defineHandler({
  param: z.object({
    assetId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getSyncAckHandler = defineHandler({ response: z.array(SyncAckDtoSchema) })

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

export const getTagsHandler = defineHandler({ response: z.array(TagResponseDtoSchema) })

export const putTagsHandler = defineHandler({
  json: TagUpsertDtoSchema,
  response: z.array(TagResponseDtoSchema),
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
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: TagResponseDtoSchema,
})

export const putTagsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: TagUpdateDtoSchema,
  response: TagResponseDtoSchema,
})

export const deleteTagsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const putTagsIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const deleteTagsIdAssetsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: BulkIdsDtoSchema,
  response: z.array(BulkIdResponseDtoSchema),
})

export const getTimelineBucketHandler = defineHandler({
  query: z.object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    bbox: z
      .string()
      .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
      .exactOptional(),
    hasCoordinates: z.stringbool().exactOptional(),
    isFavorite: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    key: z.string().exactOptional(),
    order: AssetOrderSchema.exactOptional(),
    orderBy: AssetOrderBySchema.exactOptional(),
    personId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    slug: z.string().exactOptional(),
    tagId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    timeBucket: z.string().meta({ examples: ['2024-01-01T00:00:00.000Z'] }),
    userId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
    withCoordinates: z.stringbool().exactOptional(),
    withPartners: z.stringbool().exactOptional(),
    withStacked: z.stringbool().exactOptional(),
  }),
  response: TimeBucketAssetResponseDtoSchema,
})

export const getTimelineBucketsHandler = defineHandler({
  query: z.object({
    albumId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    bbox: z
      .string()
      .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
      .exactOptional(),
    hasCoordinates: z.stringbool().exactOptional(),
    isFavorite: z.stringbool().exactOptional(),
    isTrashed: z.stringbool().exactOptional(),
    key: z.string().exactOptional(),
    order: AssetOrderSchema.exactOptional(),
    orderBy: AssetOrderBySchema.exactOptional(),
    personId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    slug: z.string().exactOptional(),
    tagId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    userId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    visibility: AssetVisibilitySchema.exactOptional(),
    withCoordinates: z.stringbool().exactOptional(),
    withPartners: z.stringbool().exactOptional(),
    withStacked: z.stringbool().exactOptional(),
  }),
  response: z.array(TimeBucketsResponseDtoSchema),
})

export const postTrashEmptyHandler = defineHandler({ response: TrashResponseDtoSchema })

export const postTrashRestoreHandler = defineHandler({ response: TrashResponseDtoSchema })

export const postTrashRestoreAssetsHandler = defineHandler({
  json: BulkIdsDtoSchema,
  response: TrashResponseDtoSchema,
})

export const getUsersHandler = defineHandler({ response: z.array(UserResponseDtoSchema) })

export const getUsersMeHandler = defineHandler({ response: UserAdminResponseDtoSchema })

export const putUsersMeHandler = defineHandler({
  json: UserUpdateMeDtoSchema,
  response: UserAdminResponseDtoSchema,
})

export const getUsersMeCalendarHeatmapHandler = defineHandler({
  query: z.object({
    from: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    to: z.iso
      .date()
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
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
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: UserResponseDtoSchema,
})

export const getUsersIdProfileImageHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getViewFolderHandler = defineHandler({
  query: z.object({ path: z.string() }),
  response: z.array(AssetResponseDtoSchema),
})

export const getViewFolderUniquePathsHandler = defineHandler({ response: z.array(z.string()) })

export const getWorkflowsHandler = defineHandler({
  query: z.object({
    description: z.string().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      )
      .exactOptional(),
    logging: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    trigger: WorkflowTriggerSchema.exactOptional(),
  }),
  response: z.array(WorkflowResponseDtoSchema),
})

export const postWorkflowsHandler = defineHandler({
  json: WorkflowCreateDtoSchema,
  response: WorkflowResponseDtoSchema,
})

export const getWorkflowsTriggersHandler = defineHandler({
  response: z.array(WorkflowTriggerResponseDtoSchema),
})

export const getWorkflowsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: WorkflowResponseDtoSchema,
})

export const putWorkflowsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  json: WorkflowUpdateDtoSchema,
  response: WorkflowResponseDtoSchema,
})

export const deleteWorkflowsIdHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
})

export const getWorkflowsIdLogsHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  query: z.object({
    before: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(9007199254740991),
      )
      .default(50)
      .exactOptional(),
    result: WorkflowResultSchema.exactOptional(),
  }),
  response: z.array(WorkflowLogEntryDtoSchema),
})

export const getWorkflowsIdShareHandler = defineHandler({
  param: z.object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
  }),
  response: WorkflowShareResponseDtoSchema,
})
