import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ReactionTypeSchema = type("'comment' | 'like'").describe('Reaction type')

export type ReactionType = typeof ReactionTypeSchema.infer

export const ActivityCreateDtoSchema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  'assetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID (if activity is for an asset)'),
  'comment?': type('string').describe('Comment text (required if type is comment)'),
  type: ReactionTypeSchema,
}).describe('Activity create')

export type ActivityCreateDto = typeof ActivityCreateDtoSchema.infer

export const UserAvatarColorSchema = type(
  "'primary' | 'pink' | 'red' | 'yellow' | 'blue' | 'green' | 'purple' | 'orange' | 'gray' | 'amber'",
).describe('User avatar color')

export type UserAvatarColor = typeof UserAvatarColorSchema.infer

export const UserResponseDtoSchema = type({
  avatarColor: UserAvatarColorSchema,
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  name: type('string | null').describe('User name'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Profile change date'),
  profileImagePath: type('string | null').describe('Profile image path'),
})

export type UserResponseDto = typeof UserResponseDtoSchema.infer

export const ActivityResponseDtoSchema = type({
  assetId: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Asset ID (if activity is for an asset)'),
  'comment?': type('string | null').describe('Comment text (for comment activities)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Activity ID'),
  type: ReactionTypeSchema,
  user: UserResponseDtoSchema,
})

export type ActivityResponseDto = typeof ActivityResponseDtoSchema.infer

export const ActivityStatisticsResponseDtoSchema = type({
  comments: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of comments',
  ),
  likes: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of likes',
  ),
})

export type ActivityStatisticsResponseDto = typeof ActivityStatisticsResponseDtoSchema.infer

export const AlbumUserRoleSchema = type("'editor' | 'owner' | 'viewer'").describe('Album user role')

export type AlbumUserRole = typeof AlbumUserRoleSchema.infer

export const AlbumUserAddDtoSchema = type({
  'role?': AlbumUserRoleSchema.describe('Album user role'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type AlbumUserAddDto = typeof AlbumUserAddDtoSchema.infer

export const AddUsersDtoSchema = type({
  albumUsers: type(type(AlbumUserAddDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Album users to add'),
})

export type AddUsersDto = typeof AddUsersDtoSchema.infer

export const AdminConfigDatabaseBackupDtoSchema = type({
  cronExpression: type('string').describe('Cron expression'),
  enabled: type('boolean').describe('Enabled'),
  keepLastAmount: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Keep last amount',
  ),
})

export type AdminConfigDatabaseBackupDto = typeof AdminConfigDatabaseBackupDtoSchema.infer

export const AdminConfigBackupsDtoSchema = type({
  'beta?': type('boolean').describe('Whether the backups feature is enabled'),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export type AdminConfigBackupsDto = typeof AdminConfigBackupsDtoSchema.infer

export const AdminConfigClipDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  modelName: type('string').describe('Name of the model to use'),
})

export type AdminConfigClipDto = typeof AdminConfigClipDtoSchema.infer

export const TranscodeHWAccelSchema = type(
  "'nvenc' | 'qsv' | 'vaapi' | 'rkmpp' | 'disabled'",
).describe('Transcode hardware acceleration')

export type TranscodeHWAccel = typeof TranscodeHWAccelSchema.infer

export const AudioCodecSchema = type("'mp3' | 'aac' | 'opus' | 'pcm_s16le'").describe(
  'Target audio codec',
)

export type AudioCodec = typeof AudioCodecSchema.infer

export const VideoContainerSchema = type("'mov' | 'mp4' | 'ogg' | 'webm'").describe(
  'Accepted video containers',
)

export type VideoContainer = typeof VideoContainerSchema.infer

export const VideoCodecSchema = type("'h264' | 'hevc' | 'vp9' | 'av1'").describe(
  'Target video codec',
)

export type VideoCodec = typeof VideoCodecSchema.infer

export const CQModeSchema = type("'auto' | 'cqp' | 'icq'").describe('CQ mode')

export type CQMode = typeof CQModeSchema.infer

export const HlsVideoResolutionSchema = type('480 | 720 | 1080 | 1440 | 2160').describe(
  'HLS video resolution',
)

export type HlsVideoResolution = typeof HlsVideoResolutionSchema.infer

export const AdminConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
  resolutions: type(HlsVideoResolutionSchema)
    .array()
    .describe('Resolutions to use for real-time HLS transcoding'),
  videoCodecs: type(VideoCodecSchema)
    .array()
    .describe('Video codecs to use for real-time HLS transcoding'),
})

export type AdminConfigFFmpegRealtimeDto = typeof AdminConfigFFmpegRealtimeDtoSchema.infer

export const ToneMappingSchema = type("'hable' | 'mobius' | 'reinhard' | 'disabled'").describe(
  'Tone mapping',
)

export type ToneMapping = typeof ToneMappingSchema.infer

export const TranscodePolicySchema = type(
  "'all' | 'optimal' | 'bitrate' | 'required' | 'disabled'",
).describe('Transcode policy')

export type TranscodePolicy = typeof TranscodePolicySchema.infer

export const AdminConfigFFmpegDtoSchema = type({
  accel: TranscodeHWAccelSchema,
  accelDecode: type('boolean').describe('Accelerated decode'),
  acceptedAudioCodecs: type(AudioCodecSchema).array().describe('Accepted audio codecs'),
  acceptedContainers: type(VideoContainerSchema).array().describe('Accepted containers'),
  acceptedVideoCodecs: type(VideoCodecSchema).array().describe('Accepted video codecs'),
  bframes: type('number.integer >= -1 & number.integer <= 16').describe('B-frames'),
  cqMode: CQModeSchema,
  crf: type('number.integer >= 0 & number.integer <= 51').describe('CRF'),
  gopSize: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('GOP size'),
  maxBitrate: type('string').describe('Max bitrate'),
  preferredHwDevice: type('string').describe('Preferred hardware device'),
  preset: type('string').describe('Preset'),
  realtime: AdminConfigFFmpegRealtimeDtoSchema,
  refs: type('number.integer >= 0 & number.integer <= 6').describe('References'),
  targetAudioCodec: AudioCodecSchema,
  targetResolution: type('string').describe('Target resolution'),
  targetVideoCodec: VideoCodecSchema,
  temporalAQ: type('boolean').describe('Temporal AQ'),
  threads: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('Threads'),
  tonemap: ToneMappingSchema,
  transcode: TranscodePolicySchema,
  twoPass: type('boolean').describe('Two pass'),
})

export type AdminConfigFFmpegDto = typeof AdminConfigFFmpegDtoSchema.infer

export const ColorspaceSchema = type("'srgb' | 'p3'").describe('Colorspace')

export type Colorspace = typeof ColorspaceSchema.infer

export const ImageEffortSchema = type("'low' | 'medium' | 'high' | 'max'").describe('Image effort')

export type ImageEffort = typeof ImageEffortSchema.infer

export const ImageFormatSchema = type("'jpeg' | 'jxl' | 'webp'").describe('Image format')

export type ImageFormat = typeof ImageFormatSchema.infer

export const AdminConfigGeneratedFullsizeImageDtoSchema = type({
  effort: ImageEffortSchema,
  enabled: type('boolean').describe('Enabled'),
  format: ImageFormatSchema,
  'progressive?': type('boolean').describe('Progressive'),
  quality: type('number.integer >= 1 & number.integer <= 100').describe('Quality'),
})

export type AdminConfigGeneratedFullsizeImageDto =
  typeof AdminConfigGeneratedFullsizeImageDtoSchema.infer

export const AdminConfigGeneratedImageDtoSchema = type({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  'progressive?': type('boolean').describe('Progressive'),
  quality: type('number.integer >= 1 & number.integer <= 100').describe('Quality'),
  size: type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Size'),
})

export type AdminConfigGeneratedImageDto = typeof AdminConfigGeneratedImageDtoSchema.infer

export const AdminConfigImageDtoSchema = type({
  colorspace: ColorspaceSchema,
  extractEmbedded: type('boolean').describe('Extract embedded'),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export type AdminConfigImageDto = typeof AdminConfigImageDtoSchema.infer

export const AdminConfigIntegrityChecksumJobDtoSchema = type({
  cronExpression: type('string').describe(
    'Cron expression for when the integrity check should run',
  ),
  enabled: type('boolean').describe('Enabled'),
  percentageLimit: type('number >= 0 & number <= 1').describe(
    'Percentage limit of the integrity checksum job',
  ),
  timeLimit: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'How long the integrity checksum job may run for',
  ),
}).describe('Integrity checksum job config')

export type AdminConfigIntegrityChecksumJobDto =
  typeof AdminConfigIntegrityChecksumJobDtoSchema.infer

export const AdminConfigIntegrityJobDtoSchema = type({
  cronExpression: type('string').describe(
    'Cron expression for when the integrity check should run',
  ),
  enabled: type('boolean').describe('Enabled'),
}).describe('Integrity job config')

export type AdminConfigIntegrityJobDto = typeof AdminConfigIntegrityJobDtoSchema.infer

export const AdminConfigIntegrityChecksDtoSchema = type({
  checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
  missingFiles: AdminConfigIntegrityJobDtoSchema,
  untrackedFiles: AdminConfigIntegrityJobDtoSchema,
}).describe('Integrity checks config')

export type AdminConfigIntegrityChecksDto = typeof AdminConfigIntegrityChecksDtoSchema.infer

export const AdminConfigJobSettingsDtoSchema = type({
  concurrency: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Concurrency',
  ),
})

export type AdminConfigJobSettingsDto = typeof AdminConfigJobSettingsDtoSchema.infer

export const AdminConfigJobDtoSchema = type({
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

export type AdminConfigJobDto = typeof AdminConfigJobDtoSchema.infer

export const AdminConfigLibraryScanDtoSchema = type({
  cronExpression: type('string').describe('Cron expression'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigLibraryScanDto = typeof AdminConfigLibraryScanDtoSchema.infer

export const AdminConfigLibraryWatchDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigLibraryWatchDto = typeof AdminConfigLibraryWatchDtoSchema.infer

export const AdminConfigLibraryDtoSchema = type({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export type AdminConfigLibraryDto = typeof AdminConfigLibraryDtoSchema.infer

export const LogLevelSchema = type(
  "'verbose' | 'debug' | 'log' | 'warn' | 'error' | 'fatal'",
).describe('Log level')

export type LogLevel = typeof LogLevelSchema.infer

export const AdminConfigLoggingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  level: LogLevelSchema,
})

export type AdminConfigLoggingDto = typeof AdminConfigLoggingDtoSchema.infer

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  interval: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  timeout: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
})

export type AdminConfigMachineLearningAvailabilityChecksDto =
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema.infer

export const AdminConfigDuplicateDetectionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  maxDistance: type('number >= 0.001 & number <= 0.1').describe(
    'Maximum distance threshold for duplicate detection',
  ),
})

export type AdminConfigDuplicateDetectionDto = typeof AdminConfigDuplicateDetectionDtoSchema.infer

export const AdminConfigFacialRecognitionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  maxDistance: type('number >= 0.1 & number <= 2').describe(
    'Maximum distance threshold for face recognition',
  ),
  minFaces: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Minimum number of faces required for recognition',
  ),
  minScore: type('number >= 0.1 & number <= 1').describe(
    'Minimum confidence score for face detection',
  ),
  modelName: type('string').describe('Name of the model to use'),
})

export type AdminConfigFacialRecognitionDto = typeof AdminConfigFacialRecognitionDtoSchema.infer

export const AdminConfigOcrDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  maxResolution: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Maximum resolution for OCR processing',
  ),
  minDetectionScore: type('number >= 0.1 & number <= 1').describe(
    'Minimum confidence score for text detection',
  ),
  minRecognitionScore: type('number >= 0.1 & number <= 1').describe(
    'Minimum confidence score for text recognition',
  ),
  modelName: type('string').describe('Name of the model to use'),
})

export type AdminConfigOcrDto = typeof AdminConfigOcrDtoSchema.infer

export const AdminConfigMachineLearningDtoSchema = type({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: type('boolean').describe('Enabled'),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: type('string[]').and(type('unknown[] >= 1')).describe('ML service URLs'),
})

export type AdminConfigMachineLearningDto = typeof AdminConfigMachineLearningDtoSchema.infer

export const AdminConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type AdminConfigMapDto = typeof AdminConfigMapDtoSchema.infer

export const AdminConfigFacesDtoSchema = type({ import: type('boolean').describe('Import') })

export type AdminConfigFacesDto = typeof AdminConfigFacesDtoSchema.infer

export const AdminConfigMetadataDtoSchema = type({ faces: AdminConfigFacesDtoSchema })

export type AdminConfigMetadataDto = typeof AdminConfigMetadataDtoSchema.infer

export const ReleaseChannelSchema = type("'stable' | 'releaseCandidate'").describe(
  'Release channel',
)

export type ReleaseChannel = typeof ReleaseChannelSchema.infer

export const AdminConfigNewVersionCheckDtoSchema = type({
  channel: ReleaseChannelSchema,
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigNewVersionCheckDto = typeof AdminConfigNewVersionCheckDtoSchema.infer

export const AdminConfigNightlyTasksDtoSchema = type({
  clusterNewFaces: type('boolean').describe('Cluster new faces'),
  databaseCleanup: type('boolean').describe('Database cleanup'),
  generateMemories: type('boolean').describe('Generate memories'),
  missingThumbnails: type('boolean').describe('Missing thumbnails'),
  startTime: type('string')
    .and(/^(?:[01]\d|2[0-3]):[0-5]\d$/)
    .describe('Start time (HH:MM)'),
  syncQuotaUsage: type('boolean').describe('Sync quota usage'),
})

export type AdminConfigNightlyTasksDto = typeof AdminConfigNightlyTasksDtoSchema.infer

export const AdminConfigSmtpTransportDtoSchema = type({
  host: type('string').describe('SMTP server hostname'),
  ignoreCert: type('boolean').describe('Whether to ignore SSL certificate errors'),
  password: type('string').describe('SMTP password'),
  port: type('number.integer >= 0 & number.integer <= 65535').describe('SMTP server port'),
  secure: type('boolean').describe('Whether to use secure connection (TLS/SSL)'),
  username: type('string').describe('SMTP username'),
})

export type AdminConfigSmtpTransportDto = typeof AdminConfigSmtpTransportDtoSchema.infer

export const AdminConfigSmtpDtoSchema = type({
  enabled: type('boolean').describe('Whether SMTP email notifications are enabled'),
  from: type('string').describe('Email address to send from'),
  replyTo: type('string').describe('Email address for replies'),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export type AdminConfigSmtpDto = typeof AdminConfigSmtpDtoSchema.infer

export const AdminConfigNotificationsDtoSchema = type({ smtp: AdminConfigSmtpDtoSchema })

export type AdminConfigNotificationsDto = typeof AdminConfigNotificationsDtoSchema.infer

export const OAuthTokenEndpointAuthMethodSchema = type(
  "'client_secret_post' | 'client_secret_basic'",
).describe('OAuth token endpoint auth method')

export type OAuthTokenEndpointAuthMethod = typeof OAuthTokenEndpointAuthMethodSchema.infer

export const AdminConfigOAuthDtoSchema = type({
  'accountManagementUrl?': type('string').describe('Account management URL'),
  allowInsecureRequests: type('boolean').describe('Allow insecure requests'),
  autoLaunch: type('boolean').describe('Auto launch'),
  autoRegister: type('boolean').describe('Auto register'),
  buttonText: type('string').describe('Button text'),
  clientId: type('string').describe('Client ID'),
  clientSecret: type('string').describe('Client secret'),
  defaultStorageQuota: type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Default storage quota'),
  enabled: type('boolean').describe('Enabled'),
  endSessionEndpoint: type('string').describe('End session endpoint'),
  issuerUrl: type('string').describe('Issuer URL'),
  mobileOverrideEnabled: type('boolean').describe('Mobile override enabled'),
  mobileRedirectUri: type('string').describe(
    'Mobile redirect URI (set to empty string to disable)',
  ),
  profileSigningAlgorithm: type('string').describe('Profile signing algorithm'),
  prompt: type('string').describe('OAuth prompt parameter (e.g. select_account, login, consent)'),
  roleClaim: type('string').describe('Role claim'),
  scope: type('string').describe('Scope'),
  signingAlgorithm: type('string').describe('Signing algorithm'),
  storageLabelClaim: type('string').describe('Storage label claim'),
  storageQuotaClaim: type('string').describe('Storage quota claim'),
  timeout: type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Timeout'),
  tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
})

export type AdminConfigOAuthDto = typeof AdminConfigOAuthDtoSchema.infer

export const AdminConfigPasskeyDtoSchema = type({
  additionalDomains: type('string.url[]').describe('Additional domains'),
  domain: type('string.url | null').describe('Passkey domain'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigPasskeyDto = typeof AdminConfigPasskeyDtoSchema.infer

export const AdminConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigPasswordLoginDto = typeof AdminConfigPasswordLoginDtoSchema.infer

export const AdminConfigReverseGeocodingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigReverseGeocodingDto = typeof AdminConfigReverseGeocodingDtoSchema.infer

export const AdminConfigServerDtoSchema = type({
  externalDomain: type('string').describe('External domain'),
  loginPageMessage: type('string').describe('Login page message'),
  publicUsers: type('boolean').describe('Public users'),
})

export type AdminConfigServerDto = typeof AdminConfigServerDtoSchema.infer

export const AdminConfigStorageTemplateDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  hashVerificationEnabled: type('boolean').describe('Hash verification enabled'),
  template: type('string').describe('Template'),
})

export type AdminConfigStorageTemplateDto = typeof AdminConfigStorageTemplateDtoSchema.infer

export const AdminConfigTemplateEmailsDtoSchema = type({
  albumInviteTemplate: type('string').describe('Album invite template'),
  albumUpdateTemplate: type('string').describe('Album update template'),
  welcomeTemplate: type('string').describe('Welcome template'),
})

export type AdminConfigTemplateEmailsDto = typeof AdminConfigTemplateEmailsDtoSchema.infer

export const AdminConfigTemplatesDtoSchema = type({ email: AdminConfigTemplateEmailsDtoSchema })

export type AdminConfigTemplatesDto = typeof AdminConfigTemplatesDtoSchema.infer

export const AdminConfigThemeDtoSchema = type({
  customCss: type('string').describe('Custom CSS for theming'),
})

export type AdminConfigThemeDto = typeof AdminConfigThemeDtoSchema.infer

export const AdminConfigTrashDtoSchema = type({
  days: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('Days'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigTrashDto = typeof AdminConfigTrashDtoSchema.infer

export const AdminConfigUserDtoSchema = type({
  deleteDelay: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Delete delay',
  ),
})

export type AdminConfigUserDto = typeof AdminConfigUserDtoSchema.infer

export const AdminConfigDtoSchema = type({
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
}).describe('Configuration properties that are visible to the admin')

export type AdminConfigDto = typeof AdminConfigDtoSchema.infer

export const AdminOnboardingUpdateDtoSchema = type({
  isOnboarded: type('boolean').describe('Is admin onboarded'),
})

export type AdminOnboardingUpdateDto = typeof AdminOnboardingUpdateDtoSchema.infer

export const AlbumUserResponseDtoSchema = type({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export type AlbumUserResponseDto = typeof AlbumUserResponseDtoSchema.infer

export const ContributorCountResponseDtoSchema = type({
  assetCount: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets contributed',
  ),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type ContributorCountResponseDto = typeof ContributorCountResponseDtoSchema.infer

export const AssetOrderSchema = type("'asc' | 'desc'").describe('Asset sort order')

export type AssetOrder = typeof AssetOrderSchema.infer

export const AlbumResponseDtoSchema = type({
  albumName: type('string').describe('Album name'),
  albumThumbnailAssetId: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Thumbnail asset ID'),
  albumUsers: type(type(AlbumUserResponseDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
    ),
  assetCount: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets',
  ),
  'contributorCounts?': type(ContributorCountResponseDtoSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  description: type('string | null').describe('Album description'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC representation of (local) end date (latest asset)'),
  hasSharedLink: type('boolean').describe('Has shared link'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  isActivityEnabled: type('boolean').describe('Activity feed enabled'),
  'lastModifiedAssetTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last modified asset timestamp'),
  'order?': AssetOrderSchema,
  shared: type('boolean').describe('Is shared album'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC representation of (local) start date (earliest asset)'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update date'),
})

export type AlbumResponseDto = typeof AlbumResponseDtoSchema.infer

export const AlbumStatisticsResponseDtoSchema = type({
  notShared: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of non-shared albums',
  ),
  owned: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of owned albums',
  ),
  shared: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of shared albums',
  ),
})

export type AlbumStatisticsResponseDto = typeof AlbumStatisticsResponseDtoSchema.infer

export const AlbumUserCreateDtoSchema = type({
  role: AlbumUserRoleSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type AlbumUserCreateDto = typeof AlbumUserCreateDtoSchema.infer

export const AlbumsAddAssetsDtoSchema = type({
  albumIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Album IDs'),
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
})

export type AlbumsAddAssetsDto = typeof AlbumsAddAssetsDtoSchema.infer

export const BulkIdErrorReasonSchema = type(
  "'duplicate' | 'no_permission' | 'not_found' | 'unknown' | 'validation'",
).describe('Error reason')

export type BulkIdErrorReason = typeof BulkIdErrorReasonSchema.infer

export const AlbumsAddAssetsResponseDtoSchema = type({
  'error?': BulkIdErrorReasonSchema,
  success: type('boolean').describe('Operation success'),
})

export type AlbumsAddAssetsResponseDto = typeof AlbumsAddAssetsResponseDtoSchema.infer

export const AlbumsResponseSchema = type({ defaultAssetOrder: AssetOrderSchema })

export type AlbumsResponse = typeof AlbumsResponseSchema.infer

export const AlbumsUpdateSchema = type({ 'defaultAssetOrder?': AssetOrderSchema }).describe(
  'Album preferences',
)

export type AlbumsUpdate = typeof AlbumsUpdateSchema.infer

export const PermissionSchema = type
  .enumerated(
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
  )
  .describe('List of permissions')

export type Permission = typeof PermissionSchema.infer

export const ApiKeyCreateDtoSchema = type({
  'name?': type('string').describe('API key name'),
  permissions: type(type(PermissionSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of permissions'),
})

export type ApiKeyCreateDto = typeof ApiKeyCreateDtoSchema.infer

export const ApiKeyResponseDtoSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('API key ID'),
  name: type('string').describe('API key name'),
  permissions: type(PermissionSchema).array().describe('List of permissions'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
})

export type ApiKeyResponseDto = typeof ApiKeyResponseDtoSchema.infer

export const ApiKeyCreateResponseDtoSchema = type({
  apiKey: ApiKeyResponseDtoSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('API key ID'),
  name: type('string').describe('API key name'),
  permissions: type(PermissionSchema).array().describe('List of permissions'),
  secret: type('string').describe('API key secret (only shown once)'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
})

export type ApiKeyCreateResponseDto = typeof ApiKeyCreateResponseDtoSchema.infer

export const ApiKeyUpdateDtoSchema = type({
  'name?': type('string').describe('API key name'),
  'permissions?': type(type(PermissionSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of permissions'),
})

export type ApiKeyUpdateDto = typeof ApiKeyUpdateDtoSchema.infer

export const AssetBulkDeleteDtoSchema = type({
  'force?': type('boolean').describe('Force delete even if in use'),
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('IDs to process'),
})

export type AssetBulkDeleteDto = typeof AssetBulkDeleteDtoSchema.infer

export const AssetVisibilitySchema = type("'archive' | 'timeline' | 'hidden' | 'locked'").describe(
  'Asset visibility',
)

export type AssetVisibility = typeof AssetVisibilitySchema.infer

export const AssetBulkUpdateDtoSchema = type({
  'dateTimeOriginal?': type('string').describe('Original date and time'),
  'dateTimeRelative?': type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Relative time offset in minutes'),
  'description?': type('string | null').describe('Asset description'),
  'duplicateId?': type('string | null').describe('Duplicate ID'),
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs to update'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'latitude?': type('number >= -90 & number <= 90').describe('Latitude coordinate'),
  'longitude?': type('number >= -180 & number <= 180').describe('Longitude coordinate'),
  'rating?': type('number.integer >= -1 & number.integer <= 5 | null').describe(
    'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
  ),
  'timeZone?': type('string').describe('Time zone (IANA timezone)'),
  'visibility?': AssetVisibilitySchema,
})

export type AssetBulkUpdateDto = typeof AssetBulkUpdateDtoSchema.infer

export const AssetBulkUploadCheckItemSchema = type({
  checksum: type('string').describe('Base64 or hex encoded SHA1 hash'),
  id: type('string').describe(
    'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
  ),
})

export type AssetBulkUploadCheckItem = typeof AssetBulkUploadCheckItemSchema.infer

export const AssetBulkUploadCheckDtoSchema = type({
  assets: type(AssetBulkUploadCheckItemSchema).array().describe('Assets to check'),
})

export type AssetBulkUploadCheckDto = typeof AssetBulkUploadCheckDtoSchema.infer

export const AssetUploadActionSchema = type("'accept' | 'reject'").describe('Upload action')

export type AssetUploadAction = typeof AssetUploadActionSchema.infer

export const AssetRejectReasonSchema = type("'duplicate' | 'unsupported-format'").describe(
  'Rejection reason if rejected',
)

export type AssetRejectReason = typeof AssetRejectReasonSchema.infer

export const AssetBulkUploadCheckResultSchema = type({
  action: AssetUploadActionSchema,
  'assetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Existing asset ID if duplicate'),
  id: type('string').describe(
    'Client-side identifier echoed from the request to match results to inputs',
  ),
  'isTrashed?': type('boolean').describe('Whether existing asset is trashed'),
  'reason?': AssetRejectReasonSchema,
})

export type AssetBulkUploadCheckResult = typeof AssetBulkUploadCheckResultSchema.infer

export const AssetBulkUploadCheckResponseDtoSchema = type({
  results: type(AssetBulkUploadCheckResultSchema).array().describe('Upload check results'),
})

export type AssetBulkUploadCheckResponseDto = typeof AssetBulkUploadCheckResponseDtoSchema.infer

export const AssetCopyDtoSchema = type({
  'albums?': type('boolean').describe('Copy album associations'),
  'favorite?': type('boolean').describe('Copy favorite status'),
  'sharedLinks?': type('boolean').describe('Copy shared links'),
  'sidecar?': type('boolean').describe('Copy sidecar file'),
  sourceId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Source asset ID'),
  'stack?': type('boolean').describe('Copy stack association'),
  targetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Target asset ID'),
})

export type AssetCopyDto = typeof AssetCopyDtoSchema.infer

export const AssetEditActionSchema = type("'crop' | 'rotate' | 'mirror'").describe(
  'Type of edit action to perform',
)

export type AssetEditAction = typeof AssetEditActionSchema.infer

export const CropParametersSchema = type({
  height: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Height of the crop',
  ),
  width: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Width of the crop',
  ),
  x: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Top-Left X coordinate of crop',
  ),
  y: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Top-Left Y coordinate of crop',
  ),
})

export type CropParameters = typeof CropParametersSchema.infer

export const RotateParametersSchema = type({
  angle: type('number.integer >= 0 & number.integer <= 270').describe('Rotation angle in degrees'),
})

export type RotateParameters = typeof RotateParametersSchema.infer

export const MirrorAxisSchema = type("'horizontal' | 'vertical'").describe('Axis to mirror along')

export type MirrorAxis = typeof MirrorAxisSchema.infer

export const MirrorParametersSchema = type({ axis: MirrorAxisSchema })

export type MirrorParameters = typeof MirrorParametersSchema.infer

export const AssetEditActionItemDtoSchema = type({
  action: AssetEditActionSchema,
  parameters: type(type(CropParametersSchema).or(RotateParametersSchema))
    .or(MirrorParametersSchema)
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditActionItemDto = typeof AssetEditActionItemDtoSchema.infer

export const AssetEditActionItemResponseDtoSchema = type({
  action: AssetEditActionSchema,
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset edit ID'),
  parameters: type(type(CropParametersSchema).or(RotateParametersSchema))
    .or(MirrorParametersSchema)
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditActionItemResponseDto = typeof AssetEditActionItemResponseDtoSchema.infer

export const AssetEditsCreateDtoSchema = type({
  edits: type(type(AssetEditActionItemDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditsCreateDto = typeof AssetEditsCreateDtoSchema.infer

export const AssetEditsResponseDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID these edits belong to'),
  edits: type(AssetEditActionItemResponseDtoSchema)
    .array()
    .describe('List of edit actions applied to the asset'),
})

export type AssetEditsResponseDto = typeof AssetEditsResponseDtoSchema.infer

export const AssetFaceCreateDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  height: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Face bounding box height',
  ),
  imageHeight: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image height in pixels'),
  imageWidth: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image width in pixels'),
  personId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
  'userId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  width: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Face bounding box width',
  ),
  x: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Face bounding box X coordinate',
  ),
  y: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Face bounding box Y coordinate',
  ),
})

export type AssetFaceCreateDto = typeof AssetFaceCreateDtoSchema.infer

export const AssetFaceDeleteDtoSchema = type({
  force: type('boolean').describe('Force delete even if person has other faces'),
})

export type AssetFaceDeleteDto = typeof AssetFaceDeleteDtoSchema.infer

export const PersonUserRoleSchema = type("'read' | 'write' | 'admin'").describe(
  'Levels of access for managing people resources on behalf of another user.',
)

export type PersonUserRole = typeof PersonUserRoleSchema.infer

export const PersonOtherResponseDtoSchema = type({
  birthDate: 'string | null',
  name: 'string | null',
  role: PersonUserRoleSchema,
  sharedById: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
})

export type PersonOtherResponseDto = typeof PersonOtherResponseDtoSchema.infer

export const PeopleUserResponseDtoSchema = type({
  avatarColor: UserAvatarColorSchema,
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  name: type('string | null').describe('User name'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Profile change date'),
  profileImagePath: type('string | null').describe('Profile image path'),
  role: PersonUserRoleSchema.describe('Access role'),
})

export type PeopleUserResponseDto = typeof PeopleUserResponseDtoSchema.infer

export const PersonResponseDtoSchema = type({
  birthDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Person date of birth'),
  'color?': type('string').describe('Person color (hex)'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
  'isFavorite?': type('boolean').describe('Is favorite'),
  isHidden: type('boolean').describe('Is hidden'),
  name: type('string | null').describe('Person name'),
  otherPeople: type(PersonOtherResponseDtoSchema).array(),
  sharedBy: type(PeopleUserResponseDtoSchema)
    .array()
    .describe('Users that gave the current user access to this person'),
  sharedWith: type(PeopleUserResponseDtoSchema)
    .array()
    .describe('Users the current user gave access to this person'),
  thumbnailPath: type('string | null').describe('Thumbnail path'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update date'),
})

export type PersonResponseDto = typeof PersonResponseDtoSchema.infer

export const SourceTypeSchema = type("'machine-learning' | 'exif' | 'manual'").describe(
  'Face detection source type',
)

export type SourceType = typeof SourceTypeSchema.infer

export const AssetFaceResponseDtoSchema = type({
  boundingBoxX1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X1 coordinate'),
  boundingBoxX2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X2 coordinate'),
  boundingBoxY1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y1 coordinate'),
  boundingBoxY2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y2 coordinate'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Face ID'),
  imageHeight: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Image height in pixels',
  ),
  imageWidth: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Image width in pixels',
  ),
  person: type(PersonResponseDtoSchema).or('null'),
  'sourceType?': SourceTypeSchema,
}).describe('Asset face with person')

export type AssetFaceResponseDto = typeof AssetFaceResponseDtoSchema.infer

export const AssetFaceUpdateItemSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  personId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
  'userId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type AssetFaceUpdateItem = typeof AssetFaceUpdateItemSchema.infer

export const AssetFaceUpdateDtoSchema = type({
  data: type(AssetFaceUpdateItemSchema).array().describe('Face update items'),
})

export type AssetFaceUpdateDto = typeof AssetFaceUpdateDtoSchema.infer

export const AssetFileTypeSchema = type(
  "'fullsize' | 'preview' | 'thumbnail' | 'sidecar' | 'encoded_video'",
).describe('Type of file')

export type AssetFileType = typeof AssetFileTypeSchema.infer

export const AssetFileResponseDtoSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset file ID'),
  isEdited: type('boolean').describe('The file was generated from an edit'),
  isProgressive: type('boolean').describe('The file is a progressively encoded JPEG'),
  isTransparent: type('boolean').describe('The file is transparent'),
  path: type('string').describe('File path'),
  type: AssetFileTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Update date'),
})

export type AssetFileResponseDto = typeof AssetFileResponseDtoSchema.infer

export const AssetIdErrorReasonSchema = type(
  "'duplicate' | 'no_permission' | 'not_found'",
).describe('Error reason if failed')

export type AssetIdErrorReason = typeof AssetIdErrorReasonSchema.infer

export const AssetIdsDtoSchema = type({
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
})

export type AssetIdsDto = typeof AssetIdsDtoSchema.infer

export const AssetIdsResponseDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  'error?': AssetIdErrorReasonSchema,
  success: type('boolean').describe('Whether operation succeeded'),
})

export type AssetIdsResponseDto = typeof AssetIdsResponseDtoSchema.infer

export const AssetJobNameSchema = type(
  "'refresh-faces' | 'refresh-metadata' | 'regenerate-thumbnail' | 'transcode-video'",
).describe('Job name')

export type AssetJobName = typeof AssetJobNameSchema.infer

export const AssetJobsDtoSchema = type({
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
  name: AssetJobNameSchema,
})

export type AssetJobsDto = typeof AssetJobsDtoSchema.infer

export const AssetMetadataUpsertItemDtoSchema = type({
  key: type('string').describe('Metadata key'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataUpsertItemDto = typeof AssetMetadataUpsertItemDtoSchema.infer

export const AssetMediaCreateDtoSchema = type({
  assetData: type('File').describe('Asset file data'),
  'duration?': type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Duration in milliseconds (for videos)',
  ),
  fileCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('File creation date'),
  fileModifiedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('File modification date'),
  'filename?': type('string').describe('Filename'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'livePhotoVideoId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Live photo video ID'),
  'metadata?': type(AssetMetadataUpsertItemDtoSchema).array().describe('Asset metadata items'),
  'sidecarData?': type('File').describe('Sidecar file data'),
  'visibility?': AssetVisibilitySchema,
})

export type AssetMediaCreateDto = typeof AssetMediaCreateDtoSchema.infer

export const AssetMediaStatusSchema = type("'created' | 'duplicate'").describe('Upload status')

export type AssetMediaStatus = typeof AssetMediaStatusSchema.infer

export const AssetMediaResponseDtoSchema = type({
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset media ID'),
  status: AssetMediaStatusSchema,
})

export type AssetMediaResponseDto = typeof AssetMediaResponseDtoSchema.infer

export const AssetMediaSizeSchema = type("'fullsize' | 'preview' | 'thumbnail'").describe(
  'Asset media size',
)

export type AssetMediaSize = typeof AssetMediaSizeSchema.infer

export const AssetMetadataBulkDeleteItemDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Metadata key'),
})

export type AssetMetadataBulkDeleteItemDto = typeof AssetMetadataBulkDeleteItemDtoSchema.infer

export const AssetMetadataBulkDeleteDtoSchema = type({
  items: type(AssetMetadataBulkDeleteItemDtoSchema).array().describe('Metadata items to delete'),
})

export type AssetMetadataBulkDeleteDto = typeof AssetMetadataBulkDeleteDtoSchema.infer

export const AssetMetadataBulkResponseDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Metadata key'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataBulkResponseDto = typeof AssetMetadataBulkResponseDtoSchema.infer

export const AssetMetadataBulkUpsertItemDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Metadata key'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataBulkUpsertItemDto = typeof AssetMetadataBulkUpsertItemDtoSchema.infer

export const AssetMetadataBulkUpsertDtoSchema = type({
  items: type(AssetMetadataBulkUpsertItemDtoSchema).array().describe('Metadata items to upsert'),
})

export type AssetMetadataBulkUpsertDto = typeof AssetMetadataBulkUpsertDtoSchema.infer

export const AssetMetadataResponseDtoSchema = type({
  key: type('string').describe('Metadata key'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataResponseDto = typeof AssetMetadataResponseDtoSchema.infer

export const AssetMetadataUpsertDtoSchema = type({
  items: type(AssetMetadataUpsertItemDtoSchema).array().describe('Metadata items to upsert'),
})

export type AssetMetadataUpsertDto = typeof AssetMetadataUpsertDtoSchema.infer

export const AssetOcrResponseDtoSchema = type({
  assetId: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
  boxScore: type('number').describe('Confidence score for text detection box'),
  id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
  text: type('string').describe('Recognized text'),
  textScore: type('number').describe('Confidence score for text recognition'),
  x1: type('number').describe('Normalized x coordinate of box corner 1 (0-1)'),
  x2: type('number').describe('Normalized x coordinate of box corner 2 (0-1)'),
  x3: type('number').describe('Normalized x coordinate of box corner 3 (0-1)'),
  x4: type('number').describe('Normalized x coordinate of box corner 4 (0-1)'),
  y1: type('number').describe('Normalized y coordinate of box corner 1 (0-1)'),
  y2: type('number').describe('Normalized y coordinate of box corner 2 (0-1)'),
  y3: type('number').describe('Normalized y coordinate of box corner 3 (0-1)'),
  y4: type('number').describe('Normalized y coordinate of box corner 4 (0-1)'),
})

export type AssetOcrResponseDto = typeof AssetOcrResponseDtoSchema.infer

export const AssetOrderBySchema = type("'takenAt' | 'createdAt'").describe('Asset sorting property')

export type AssetOrderBy = typeof AssetOrderBySchema.infer

export const ExifResponseDtoSchema = type({
  'city?': type('string | null').describe('City name'),
  'country?': type('string | null').describe('Country name'),
  'dateTimeOriginal?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Original date/time'),
  'description?': type('string | null').describe('Image description'),
  'exifImageHeight?': type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Image height in pixels'),
  'exifImageWidth?': type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Image width in pixels'),
  'exposureTime?': type('string | null').describe('Exposure time'),
  'fNumber?': type('number | null').describe('F-number (aperture)'),
  'fileSizeInByte?': type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('File size in bytes'),
  'focalLength?': type('number | null').describe('Focal length in mm'),
  'iso?': type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('ISO sensitivity'),
  'latitude?': type('number | null').describe('GPS latitude'),
  'lensModel?': type('string | null').describe('Lens model'),
  'longitude?': type('number | null').describe('GPS longitude'),
  'make?': type('string | null').describe('Camera make'),
  'model?': type('string | null').describe('Camera model'),
  'modifyDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Modification date/time'),
  'orientation?': type('string | null').describe('Image orientation'),
  'projectionType?': type('string | null').describe('Projection type'),
  'rating?': type('number.integer >= 1 & number.integer <= 5 | null').describe('Rating'),
  'state?': type('string | null').describe('State/province name'),
  'timeZone?': type('string | null').describe('Time zone'),
}).describe('EXIF response')

export type ExifResponseDto = typeof ExifResponseDtoSchema.infer

export const AssetStackResponseDtoSchema = type({
  assetCount: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets in stack',
  ),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
  primaryAssetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
})

export type AssetStackResponseDto = typeof AssetStackResponseDtoSchema.infer

export const TagResponseDtoSchema = type({
  'color?': type('string').describe('Tag color (hex)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Tag ID'),
  name: type('string').describe('Tag name'),
  'parentId?': type('string').describe('Parent tag ID'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update date'),
  value: type('string').describe('Tag value (full path)'),
})

export type TagResponseDto = typeof TagResponseDtoSchema.infer

export const AssetTypeEnumSchema = type("'IMAGE' | 'VIDEO' | 'AUDIO' | 'OTHER'").describe(
  'Asset type',
)

export type AssetTypeEnum = typeof AssetTypeEnumSchema.infer

export const AssetResponseDtoSchema = type({
  checksum: type('string').describe('Base64 encoded SHA1 hash'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp when the asset was originally uploaded to Immich.'),
  'duplicateId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Duplicate group ID'),
  duration: type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Video/gif duration in milliseconds (null for static images)',
  ),
  'exifInfo?': ExifResponseDtoSchema,
  fileCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
  ),
  fileModifiedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
  ),
  hasMetadata: type('boolean').describe('Whether asset has metadata'),
  height: type('number.integer >= 0 & number.integer <= 9007199254740991 | null').describe(
    'Asset height',
  ),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  isArchived: type('boolean').describe('Is archived'),
  isEdited: type('boolean').describe('Is edited'),
  isFavorite: type('boolean').describe('Is favorite'),
  isOffline: type('boolean').describe('Is offline'),
  isTrashed: type('boolean').describe('Is trashed'),
  'libraryId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Library ID'),
  'livePhotoVideoId?': type('string | null').describe('Live photo video ID'),
  localDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
  ),
  originalFileName: type('string').describe('Original file name'),
  'originalMimeType?': type('string').describe('Original MIME type'),
  originalPath: type('string').describe('Original file path'),
  'owner?': UserResponseDtoSchema,
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner user ID'),
  'people?': type(PersonResponseDtoSchema).array(),
  'stack?': type(AssetStackResponseDtoSchema).or('null'),
  'tags?': type(TagResponseDtoSchema).array(),
  thumbhash: type('string | null').describe(
    'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
  ),
  type: AssetTypeEnumSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
  ),
  visibility: AssetVisibilitySchema,
  width: type('number.integer >= 0 & number.integer <= 9007199254740991 | null').describe(
    'Asset width',
  ),
})

export type AssetResponseDto = typeof AssetResponseDtoSchema.infer

export const AssetStatsResponseDtoSchema = type({
  images: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of images',
  ),
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of assets',
  ),
  videos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of videos',
  ),
})

export type AssetStatsResponseDto = typeof AssetStatsResponseDtoSchema.infer

export const AuthCodeCreateDtoSchema = type({
  codeChallenge: type('string')
    .and(/^[A-Za-z0-9_-]{43}$/)
    .describe('PKCE code challenge (S256, base64url)'),
})

export type AuthCodeCreateDto = typeof AuthCodeCreateDtoSchema.infer

export const AuthCodeExchangeDtoSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('One-time code'),
  codeVerifier: type('string.base64.url')
    .and(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
    .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('PKCE code verifier (base64url)'),
})

export type AuthCodeExchangeDto = typeof AuthCodeExchangeDtoSchema.infer

export const AuthCodeResponseDtoSchema = type({ code: type('string').describe('One-time code') })

export type AuthCodeResponseDto = typeof AuthCodeResponseDtoSchema.infer

export const AuthStatusResponseDtoSchema = type({
  'expiresAt?': type('string').describe('Session expiration date'),
  isElevated: type('boolean').describe('Is elevated session'),
  password: type('boolean').describe('Has password set'),
  pinCode: type('boolean').describe('Has PIN code set'),
  'pinExpiresAt?': type('string').describe('PIN expiration date'),
})

export type AuthStatusResponseDto = typeof AuthStatusResponseDtoSchema.infer

export const AvatarUpdateSchema = type({ 'color?': UserAvatarColorSchema })

export type AvatarUpdate = typeof AvatarUpdateSchema.infer

export const BoolFilterSchema = type({ eq: 'boolean' })

export type BoolFilter = typeof BoolFilterSchema.infer

export const BulkIdResponseDtoSchema = type({
  'error?': BulkIdErrorReasonSchema,
  'errorMessage?': 'string',
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('ID'),
  success: type('boolean').describe('Whether operation succeeded'),
})

export type BulkIdResponseDto = typeof BulkIdResponseDtoSchema.infer

export const BulkIdsDtoSchema = type({
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('IDs to process'),
})

export type BulkIdsDto = typeof BulkIdsDtoSchema.infer

export const CalendarHeatmapResponseDtoSchema = type({
  from: type('string').describe('Start date in UTC'),
  series: type(
    type({
      count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
        'Activity count',
      ),
      date: type('string').describe('Date in UTC'),
    }),
  ).array(),
  to: type('string').describe('End date in UTC'),
  totalCount: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Total activity count over the period',
  ),
})

export type CalendarHeatmapResponseDto = typeof CalendarHeatmapResponseDtoSchema.infer

export const CalendarHeatmapTypeSchema = type("'Upload' | 'Taken'").describe(
  'Type of calendar heatmap',
)

export type CalendarHeatmapType = typeof CalendarHeatmapTypeSchema.infer

export const CastResponseSchema = type({
  gCastEnabled: type('boolean').describe('Whether Google Cast is enabled'),
})

export type CastResponse = typeof CastResponseSchema.infer

export const CastUpdateSchema = type({
  'gCastEnabled?': type('boolean').describe('Whether Google Cast is enabled'),
})

export type CastUpdate = typeof CastUpdateSchema.infer

export const ChangePasswordDtoSchema = type({
  'invalidateSessions?': type('boolean').describe('Invalidate all other sessions'),
  newPassword: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .describe('New password (min 8 characters)'),
  password: type('string').describe('Current password'),
})

export type ChangePasswordDto = typeof ChangePasswordDtoSchema.infer

export const ClusterGroupRequestCreateDtoSchema = type({
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User to invite into the cluster group'),
})

export type ClusterGroupRequestCreateDto = typeof ClusterGroupRequestCreateDtoSchema.infer

export const ClusterGroupRequestResponseDtoSchema = type({
  clusterGroupId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Cluster group the user is invited to join'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Request ID'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User the request was created for'),
})

export type ClusterGroupRequestResponseDto = typeof ClusterGroupRequestResponseDtoSchema.infer

export const CreateAlbumDtoSchema = type({
  albumName: type('string').describe('Album name'),
  'albumUsers?': type(AlbumUserCreateDtoSchema).array().describe('Album users'),
  'assetIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Initial asset IDs'),
  'description?': type('string | null').describe('Album description'),
})

export type CreateAlbumDto = typeof CreateAlbumDtoSchema.infer

export const CreateLibraryDtoSchema = type({
  'exclusionPatterns?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Exclusion patterns (max 128)'),
  'importPaths?': type('string[]').and(type('unknown[] <= 128')).describe('Import paths (max 128)'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Library name'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner user ID'),
})

export type CreateLibraryDto = typeof CreateLibraryDtoSchema.infer

export const CreateProfileImageDtoSchema = type({
  file: type('File').describe('Profile image file'),
})

export type CreateProfileImageDto = typeof CreateProfileImageDtoSchema.infer

export const CreateProfileImageResponseDtoSchema = type({
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Profile image change date'),
  profileImagePath: type('string').describe('Profile image file path'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type CreateProfileImageResponseDto = typeof CreateProfileImageResponseDtoSchema.infer

export const DatabaseBackupDeleteDtoSchema = type({
  backups: type('string[]').describe('Backup filenames to delete'),
})

export type DatabaseBackupDeleteDto = typeof DatabaseBackupDeleteDtoSchema.infer

export const DatabaseBackupDtoSchema = type({
  filename: type('string').describe('Backup filename'),
  filesize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Backup file size'),
  timezone: type('string').describe('Backup timezone'),
})

export type DatabaseBackupDto = typeof DatabaseBackupDtoSchema.infer

export const DatabaseBackupListResponseDtoSchema = type({
  backups: type(DatabaseBackupDtoSchema).array().describe('List of backups'),
})

export type DatabaseBackupListResponseDto = typeof DatabaseBackupListResponseDtoSchema.infer

export const DatabaseBackupUploadDtoSchema = type({
  'file?': type('File').describe('Database backup file'),
})

export type DatabaseBackupUploadDto = typeof DatabaseBackupUploadDtoSchema.infer

export const DateFilterSchema = type({
  'eq?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'gt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ne?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DateFilter = typeof DateFilterSchema.infer

export const DateFilterNullableSchema = type({
  'eq?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'gt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ne?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type DateFilterNullable = typeof DateFilterNullableSchema.infer

export const DownloadArchiveDtoSchema = type({
  'archiveName?': type('string').describe('The name of the archive to download, without extension'),
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
  'edited?': type('boolean').describe('Download edited asset if available'),
})

export type DownloadArchiveDto = typeof DownloadArchiveDtoSchema.infer

export const DownloadArchiveInfoSchema = type({
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs in this archive'),
  size: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Archive size in bytes',
  ),
})

export type DownloadArchiveInfo = typeof DownloadArchiveInfoSchema.infer

export const DownloadInfoDtoSchema = type({
  'albumId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID to download'),
  'archiveSize?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Archive size limit in bytes',
  ),
  'assetIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs to download'),
  'userId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID to download assets from'),
})

export type DownloadInfoDto = typeof DownloadInfoDtoSchema.infer

export const DownloadResponseSchema = type({
  archiveSize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Maximum archive size in bytes'),
  includeEmbeddedVideos: type('boolean').describe(
    'Whether to include embedded videos in downloads',
  ),
})

export type DownloadResponse = typeof DownloadResponseSchema.infer

export const DownloadResponseDtoSchema = type({
  archives: type(DownloadArchiveInfoSchema).array().describe('Archive information'),
  totalSize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Total size in bytes'),
})

export type DownloadResponseDto = typeof DownloadResponseDtoSchema.infer

export const DownloadUpdateSchema = type({
  'archiveSize?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Maximum archive size in bytes',
  ),
  'includeEmbeddedVideos?': type('boolean').describe(
    'Whether to include embedded videos in downloads',
  ),
})

export type DownloadUpdate = typeof DownloadUpdateSchema.infer

export const DuplicateResolveGroupDtoSchema = type({
  duplicateId: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
  keepAssetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs to keep'),
  trashAssetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs to trash or delete'),
})

export type DuplicateResolveGroupDto = typeof DuplicateResolveGroupDtoSchema.infer

export const DuplicateResolveDtoSchema = type({
  groups: type(type(DuplicateResolveGroupDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of duplicate groups to resolve'),
})

export type DuplicateResolveDto = typeof DuplicateResolveDtoSchema.infer

export const DuplicateResponseDtoSchema = type({
  assets: type(AssetResponseDtoSchema).array().describe('Duplicate assets'),
  duplicateId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Duplicate group ID'),
  suggestedKeepAssetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Suggested asset IDs to keep based on file size and EXIF data'),
})

export type DuplicateResponseDto = typeof DuplicateResponseDtoSchema.infer

export const EmailNotificationsResponseSchema = type({
  albumInvite: type('boolean').describe('Whether to receive email notifications for album invites'),
  albumUpdate: type('boolean').describe('Whether to receive email notifications for album updates'),
  enabled: type('boolean').describe('Whether email notifications are enabled'),
})

export type EmailNotificationsResponse = typeof EmailNotificationsResponseSchema.infer

export const EmailNotificationsUpdateSchema = type({
  'albumInvite?': type('boolean').describe(
    'Whether to receive email notifications for album invites',
  ),
  'albumUpdate?': type('boolean').describe(
    'Whether to receive email notifications for album updates',
  ),
  'enabled?': type('boolean').describe('Whether email notifications are enabled'),
})

export type EmailNotificationsUpdate = typeof EmailNotificationsUpdateSchema.infer

export const EmailTemplateSchema = type(
  "'test' | 'welcome' | 'reset-password' | 'album-invite' | 'album-update'",
).describe('Email template name')

export type EmailTemplate = typeof EmailTemplateSchema.infer

export const EnumFilterAssetTypeSchema = type({
  'eq?': AssetTypeEnumSchema,
  'in?': type(type(AssetTypeEnumSchema).array()).and(type('unknown[] >= 1')),
  'ne?': AssetTypeEnumSchema,
  'notIn?': type(type(AssetTypeEnumSchema).array()).and(type('unknown[] >= 1')),
})

export type EnumFilterAssetType = typeof EnumFilterAssetTypeSchema.infer

export const EnumFilterAssetVisibilitySchema = type({
  'eq?': AssetVisibilitySchema,
  'in?': type(type(AssetVisibilitySchema).array()).and(type('unknown[] >= 1')),
  'ne?': AssetVisibilitySchema,
  'notIn?': type(type(AssetVisibilitySchema).array()).and(type('unknown[] >= 1')),
})

export type EnumFilterAssetVisibility = typeof EnumFilterAssetVisibilitySchema.infer

export const FaceDtoSchema = type({
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Face ID'),
})

export type FaceDto = typeof FaceDtoSchema.infer

export const FoldersResponseSchema = type({
  enabled: type('boolean').describe('Whether folders are enabled'),
  sidebarWeb: type('boolean').describe('Whether folders appear in web sidebar'),
})

export type FoldersResponse = typeof FoldersResponseSchema.infer

export const FoldersUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether folders are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether folders appear in web sidebar'),
})

export type FoldersUpdate = typeof FoldersUpdateSchema.infer

export const IdFilterSchema = type({
  'eq?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
  'ne?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
})

export type IdFilter = typeof IdFilterSchema.infer

export const IdFilterNullableSchema = type({
  'eq?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).or('null'),
  'ne?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).or('null'),
})

export type IdFilterNullable = typeof IdFilterNullableSchema.infer

export const IdsFilterSchema = type({
  'all?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'any?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'none?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
})

export type IdsFilter = typeof IdsFilterSchema.infer

export const IntegrityReportSchema = type(
  "'untracked_file' | 'missing_file' | 'checksum_mismatch'",
).describe('Integrity report type')

export type IntegrityReport = typeof IntegrityReportSchema.infer

export const IntegrityReportResponseDtoSchema = type({
  items: type(
    type({
      id: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .describe('Integrity report item id'),
      path: type('string').describe('Integrity report item path'),
      type: IntegrityReportSchema,
    }),
  ).array(),
  'nextCursor?': 'string',
})

export type IntegrityReportResponseDto = typeof IntegrityReportResponseDtoSchema.infer

export const IntegrityReportSummaryResponseDtoSchema = type({
  checksum_mismatch: 'number.integer >= 0 & number.integer <= 9007199254740991',
  missing_file: 'number.integer >= 0 & number.integer <= 9007199254740991',
  untracked_file: 'number.integer >= 0 & number.integer <= 9007199254740991',
})

export type IntegrityReportSummaryResponseDto = typeof IntegrityReportSummaryResponseDtoSchema.infer

export const ManualJobNameSchema = type(
  "'person-cleanup' | 'tag-cleanup' | 'user-cleanup' | 'memory-cleanup' | 'memory-create' | 'backup-database' | 'integrity-missing-files' | 'integrity-untracked-files' | 'integrity-checksum-mismatch' | 'integrity-missing-files-refresh' | 'integrity-untracked-files-refresh' | 'integrity-checksum-mismatch-refresh' | 'integrity-missing-files-delete-all' | 'integrity-untracked-files-delete-all' | 'integrity-checksum-mismatch-delete-all'",
).describe('Manual job name')

export type ManualJobName = typeof ManualJobNameSchema.infer

export const JobCreateDtoSchema = type({ name: ManualJobNameSchema })

export type JobCreateDto = typeof JobCreateDtoSchema.infer

export const JobNameSchema = type
  .enumerated(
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
  )
  .describe('Job name')

export type JobName = typeof JobNameSchema.infer

export const LibraryResponseDtoSchema = type({
  assetCount: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Number of assets'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  exclusionPatterns: type('string[]').describe('Exclusion patterns'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Library ID'),
  importPaths: type('string[]').describe('Import paths'),
  name: type('string').describe('Library name'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner user ID'),
  refreshedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last refresh date'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
})

export type LibraryResponseDto = typeof LibraryResponseDtoSchema.infer

export const LibraryStatsResponseDtoSchema = type({
  photos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of photos',
  ),
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of assets',
  ),
  usage: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Storage usage in bytes',
  ),
  videos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of videos',
  ),
})

export type LibraryStatsResponseDto = typeof LibraryStatsResponseDtoSchema.infer

export const LicenseKeyDtoSchema = type({
  activationKey: type('string').describe('Activation key'),
  licenseKey: type('string')
    .and(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)
    .describe('License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)'),
})

export type LicenseKeyDto = typeof LicenseKeyDtoSchema.infer

export const UserLicenseSchema = type({
  activatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Activation date'),
  activationKey: type('string').describe('Activation key'),
  licenseKey: type('string')
    .and(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)
    .describe('License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)'),
})

export type UserLicense = typeof UserLicenseSchema.infer

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDto = typeof LicenseResponseDtoSchema.infer

export const LoginCredentialDtoSchema = type({
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  password: type('string').describe('User password'),
})

export type LoginCredentialDto = typeof LoginCredentialDtoSchema.infer

export const LoginResponseDtoSchema = type({
  accessToken: type('string').describe('Access token'),
  isAdmin: type('boolean').describe('Is admin user'),
  isOnboarded: type('boolean').describe('Is onboarded'),
  name: type('string | null').describe('User name'),
  profileImagePath: type('string | null').describe('Profile image path'),
  shouldChangePassword: type('boolean').describe('Should change password'),
  userEmail: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type LoginResponseDto = typeof LoginResponseDtoSchema.infer

export const LogoutResponseDtoSchema = type({
  redirectUri: type('string').describe('Redirect URI'),
  successful: type('boolean').describe('Logout successful'),
})

export type LogoutResponseDto = typeof LogoutResponseDtoSchema.infer

export const MaintenanceActionSchema = type(
  "'start' | 'end' | 'select_database_restore' | 'restore_database' | 'rollback'",
).describe('Maintenance action')

export type MaintenanceAction = typeof MaintenanceActionSchema.infer

export const MaintenanceAuthDtoSchema = type({
  username: type('string').describe('Maintenance username'),
})

export type MaintenanceAuthDto = typeof MaintenanceAuthDtoSchema.infer

export const StorageFolderSchema = type(
  "'encoded-video' | 'library' | 'upload' | 'profile' | 'thumbs' | 'backups'",
).describe('Storage folder')

export type StorageFolder = typeof StorageFolderSchema.infer

export const MaintenanceDetectInstallStorageFolderDtoSchema = type({
  files: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of files in the folder',
  ),
  folder: StorageFolderSchema,
  readable: type('boolean').describe('Whether the folder is readable'),
  writable: type('boolean').describe('Whether the folder is writable'),
})

export type MaintenanceDetectInstallStorageFolderDto =
  typeof MaintenanceDetectInstallStorageFolderDtoSchema.infer

export const MaintenanceDetectInstallResponseDtoSchema = type({
  storage: type(MaintenanceDetectInstallStorageFolderDtoSchema).array(),
})

export type MaintenanceDetectInstallResponseDto =
  typeof MaintenanceDetectInstallResponseDtoSchema.infer

export const MaintenanceLoginDtoSchema = type({
  'token?': type('string').describe('Maintenance token'),
})

export type MaintenanceLoginDto = typeof MaintenanceLoginDtoSchema.infer

export const MaintenanceStatusResponseDtoSchema = type({
  action: MaintenanceActionSchema,
  active: 'boolean',
  'error?': 'string',
  'futoBackupsJobId?': type('string').describe('FUTO Backups job ID'),
  'progress?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'task?': 'string',
})

export type MaintenanceStatusResponseDto = typeof MaintenanceStatusResponseDtoSchema.infer

export const MapMarkerResponseDtoSchema = type({
  city: type('string | null').describe('City name'),
  country: type('string | null').describe('Country name'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  lat: type('number').describe('Latitude'),
  lon: type('number').describe('Longitude'),
  state: type('string | null').describe('State/Province name'),
})

export type MapMarkerResponseDto = typeof MapMarkerResponseDtoSchema.infer

export const MapReverseGeocodeResponseDtoSchema = type({
  city: type('string | null').describe('City name'),
  country: type('string | null').describe('Country name'),
  state: type('string | null').describe('State/Province name'),
})

export type MapReverseGeocodeResponseDto = typeof MapReverseGeocodeResponseDtoSchema.infer

export const MemoriesResponseSchema = type({
  duration: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Memory duration in seconds'),
  enabled: type('boolean').describe('Whether memories are enabled'),
  sidebarWeb: type('boolean').describe('Whether memories appear in web sidebar'),
})

export type MemoriesResponse = typeof MemoriesResponseSchema.infer

export const MemoriesUpdateSchema = type({
  'duration?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Memory duration in seconds',
  ),
  'enabled?': type('boolean').describe('Whether memories are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether memories appear in web sidebar'),
})

export type MemoriesUpdate = typeof MemoriesUpdateSchema.infer

export const MemoryDataDtoSchema = type({
  'personId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID (birthday memories)'),
  'personName?': type('string').describe(
    'Name of the person when the memory was created (birthday memories)',
  ),
  year: type('number.integer >= 1000 & number.integer <= 9999').describe('Year of the memory'),
})

export type MemoryDataDto = typeof MemoryDataDtoSchema.infer

export const MemoryTypeSchema = type("'on_this_day' | 'birthday'").describe('Memory type')

export type MemoryType = typeof MemoryTypeSchema.infer

export const MemoryCreateDtoSchema = type({
  'assetIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs to associate with memory'),
  data: MemoryDataDtoSchema,
  'hideAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory should be hidden'),
  'isSaved?': type('boolean').describe('Is memory saved'),
  memoryAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Memory date'),
  'seenAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory was seen'),
  'showAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory should be shown'),
  type: MemoryTypeSchema,
})

export type MemoryCreateDto = typeof MemoryCreateDtoSchema.infer

export const MemoryResponseDtoSchema = type({
  assets: type(AssetResponseDtoSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  data: MemoryDataDtoSchema,
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Deletion date'),
  'hideAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory should be hidden'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
  isSaved: type('boolean').describe('Is memory saved'),
  memoryAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Memory date'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner user ID'),
  'seenAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory was seen'),
  'showAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory should be shown'),
  type: MemoryTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
})

export type MemoryResponseDto = typeof MemoryResponseDtoSchema.infer

export const MemorySearchOrderSchema = type("'asc' | 'desc' | 'random'").describe('Sort order')

export type MemorySearchOrder = typeof MemorySearchOrderSchema.infer

export const MemoryStatisticsResponseDtoSchema = type({
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of memories',
  ),
})

export type MemoryStatisticsResponseDto = typeof MemoryStatisticsResponseDtoSchema.infer

export const MemoryTypeV1Schema = type("'on_this_day'")

export type MemoryTypeV1 = typeof MemoryTypeV1Schema.infer

export const MemoryUpdateDtoSchema = type({
  'isSaved?': type('boolean').describe('Is memory saved'),
  'memoryAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Memory date'),
  'seenAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when memory was seen'),
})

export type MemoryUpdateDto = typeof MemoryUpdateDtoSchema.infer

export const MergePersonDtoSchema = type({
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Person IDs to merge'),
})

export type MergePersonDto = typeof MergePersonDtoSchema.infer

export const StringFilterSchema = type({
  'eq?': 'string',
  'in?': type('string[]').and(type('unknown[] >= 1')),
  'ne?': 'string',
  'notIn?': type('string[]').and(type('unknown[] >= 1')),
})

export type StringFilter = typeof StringFilterSchema.infer

export const StringFilterNullableSchema = type({
  'eq?': 'string | null',
  'in?': type('string[]').and(type('unknown[] >= 1')),
  'ne?': 'string | null',
  'notIn?': type('string[]').and(type('unknown[] >= 1')),
})

export type StringFilterNullable = typeof StringFilterNullableSchema.infer

export const StringPatternFilterSchema = type({
  'endsWith?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'eq?': 'string | null',
  'in?': type('string[]').and(type('unknown[] >= 1')),
  'like?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'ne?': 'string | null',
  'notIn?': type('string[]').and(type('unknown[] >= 1')),
  'notLike?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'startsWith?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StringPatternFilter = typeof StringPatternFilterSchema.infer

export const NumberFilterSchema = type({
  'eq?': 'number',
  'gt?': 'number',
  'gte?': 'number',
  'in?': type('number[]').and(type('unknown[] >= 1')),
  'lt?': 'number',
  'lte?': 'number',
  'ne?': 'number',
  'notIn?': type('number[]').and(type('unknown[] >= 1')),
})

export type NumberFilter = typeof NumberFilterSchema.infer

export const StringSimilarityFilterSchema = type({
  matches: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StringSimilarityFilter = typeof StringSimilarityFilterSchema.infer

export const NumberFilterNullableSchema = type({
  'eq?': 'number | null',
  'gt?': 'number',
  'gte?': 'number',
  'in?': type('number[]').and(type('unknown[] >= 1')),
  'lt?': 'number',
  'lte?': 'number',
  'ne?': 'number | null',
  'notIn?': type('number[]').and(type('unknown[] >= 1')),
})

export type NumberFilterNullable = typeof NumberFilterNullableSchema.infer

export const SearchFilterBranchSchema = type({
  'albumIds?': IdsFilterSchema,
  'checksum?': StringFilterSchema,
  'city?': StringFilterNullableSchema,
  'country?': StringFilterNullableSchema,
  'createdAt?': DateFilterSchema,
  'description?': StringPatternFilterSchema,
  'encodedVideoPath?': StringFilterSchema,
  'fileSizeInBytes?': NumberFilterSchema,
  'hasAlbums?': BoolFilterSchema,
  'hasPeople?': BoolFilterSchema,
  'hasTags?': BoolFilterSchema,
  'id?': IdFilterSchema,
  'isEncoded?': BoolFilterSchema,
  'isFavorite?': BoolFilterSchema,
  'isMotion?': BoolFilterSchema,
  'isOffline?': BoolFilterSchema,
  'lensModel?': StringFilterNullableSchema,
  'libraryId?': IdFilterNullableSchema,
  'make?': StringFilterNullableSchema,
  'model?': StringFilterNullableSchema,
  'ocr?': StringSimilarityFilterSchema,
  'originalFileName?': StringPatternFilterSchema,
  'originalPath?': StringPatternFilterSchema,
  'personIds?': IdsFilterSchema,
  'rating?': NumberFilterNullableSchema,
  'state?': StringFilterNullableSchema,
  'tagIds?': IdsFilterSchema,
  'takenAt?': DateFilterSchema,
  'trashedAt?': DateFilterNullableSchema,
  'type?': EnumFilterAssetTypeSchema,
  'updatedAt?': DateFilterSchema,
  'visibility?': EnumFilterAssetVisibilitySchema,
  '+': 'reject',
})

export type SearchFilterBranch = typeof SearchFilterBranchSchema.infer

export const SearchFilterSchema = type({
  'albumIds?': IdsFilterSchema,
  'checksum?': StringFilterSchema,
  'city?': StringFilterNullableSchema,
  'country?': StringFilterNullableSchema,
  'createdAt?': DateFilterSchema,
  'description?': StringPatternFilterSchema,
  'encodedVideoPath?': StringFilterSchema,
  'fileSizeInBytes?': NumberFilterSchema,
  'hasAlbums?': BoolFilterSchema,
  'hasPeople?': BoolFilterSchema,
  'hasTags?': BoolFilterSchema,
  'id?': IdFilterSchema,
  'isEncoded?': BoolFilterSchema,
  'isFavorite?': BoolFilterSchema,
  'isMotion?': BoolFilterSchema,
  'isOffline?': BoolFilterSchema,
  'lensModel?': StringFilterNullableSchema,
  'libraryId?': IdFilterNullableSchema,
  'make?': StringFilterNullableSchema,
  'model?': StringFilterNullableSchema,
  'ocr?': StringSimilarityFilterSchema,
  'or?': type(type(SearchFilterBranchSchema).array()).and(type('unknown[] >= 1')),
  'originalFileName?': StringPatternFilterSchema,
  'originalPath?': StringPatternFilterSchema,
  'personIds?': IdsFilterSchema,
  'rating?': NumberFilterNullableSchema,
  'state?': StringFilterNullableSchema,
  'tagIds?': IdsFilterSchema,
  'takenAt?': DateFilterSchema,
  'trashedAt?': DateFilterNullableSchema,
  'type?': EnumFilterAssetTypeSchema,
  'updatedAt?': DateFilterSchema,
  'visibility?': EnumFilterAssetVisibilitySchema,
  '+': 'reject',
})

export type SearchFilter = typeof SearchFilterSchema.infer

export const SearchOrderFieldSchema = type(
  "'fileCreatedAt' | 'localDateTime' | 'fileSizeInBytes' | 'rating'",
)

export type SearchOrderField = typeof SearchOrderFieldSchema.infer

export const SearchOrderSchema = type({
  'direction?': AssetOrderSchema,
  'field?': SearchOrderFieldSchema,
})

export type SearchOrder = typeof SearchOrderSchema.infer

export const MetadataSearchDtoSchema = type({
  'albumIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by album IDs'),
  'checksum?': type('string').describe('Filter by file checksum'),
  'city?': type('string | null').describe('Filter by city name'),
  'country?': type('string | null').describe('Filter by country name'),
  'createdAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (after)'),
  'createdBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (before)'),
  'cursor?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Cursor for the next page of results'),
  'description?': type('string').describe('Filter by description text'),
  'encodedVideoPath?': type('string').describe('Filter by encoded video file path'),
  'filter?': SearchFilterSchema,
  'id?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Filter by asset ID'),
  'isEncoded?': type('boolean').describe('Filter by encoded status'),
  'isFavorite?': type('boolean').describe('Filter by favorite status'),
  'isMotion?': type('boolean').describe('Filter by motion photo status'),
  'isNotInAlbum?': type('boolean').describe('Filter assets not in any album'),
  'isOffline?': type('boolean').describe('Filter by offline status'),
  'lensModel?': type('string | null').describe('Filter by lens model'),
  'libraryId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Library ID to filter by'),
  'make?': type('string | null').describe('Filter by camera make'),
  'model?': type('string | null').describe('Filter by camera model'),
  'ocr?': type('string').describe('Filter by OCR text content'),
  'order?': AssetOrderSchema.describe('Sort order'),
  'orderBy?': SearchOrderSchema,
  'originalFileName?': type('string').describe('Filter by original file name'),
  'originalPath?': type('string').describe('Filter by original file path'),
  'page?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Page number'),
  'personIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by person IDs'),
  'previewPath?': type('string').describe('Filter by preview file path'),
  'rating?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
    'Filter by rating [1-5], or null for unrated',
  ),
  'size?': type('number.integer >= 1 & number.integer <= 1000').describe(
    'Number of results to return',
  ),
  'state?': type('string | null').describe('Filter by state/province name'),
  'tagIds?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .or('null')
    .describe('Filter by tag IDs'),
  'takenAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (after)'),
  'takenBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (before)'),
  'thumbnailPath?': type('string').describe('Filter by thumbnail file path'),
  'trashedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (after)'),
  'trashedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (before)'),
  'type?': AssetTypeEnumSchema,
  'updatedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (after)'),
  'updatedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (before)'),
  'visibility?': AssetVisibilitySchema,
  'withDeleted?': type('boolean').describe('Include deleted assets'),
  'withExif?': type('boolean').describe('Include EXIF data in response'),
  'withPeople?': type('boolean').describe('Include people data in response'),
  'withStacked?': type('boolean').describe('Include stacked assets'),
})

export type MetadataSearchDto = typeof MetadataSearchDtoSchema.infer

export const NotificationLevelSchema = type("'success' | 'error' | 'warning' | 'info'").describe(
  'Notification level',
)

export type NotificationLevel = typeof NotificationLevelSchema.infer

export const NotificationTypeSchema = type(
  "'JobFailed' | 'BackupFailed' | 'SystemMessage' | 'AlbumInvite' | 'AlbumUpdate' | 'ClusterGroupRequest' | 'Custom'",
).describe('Notification type')

export type NotificationType = typeof NotificationTypeSchema.infer

export const NotificationCreateDtoSchema = type({
  'data?': type({ '[string]': 'unknown' }).describe('Additional notification data'),
  'description?': type('string | null').describe('Notification description'),
  'level?': NotificationLevelSchema,
  'readAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date when notification was read'),
  title: type('string').describe('Notification title'),
  'type?': NotificationTypeSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID to send notification to'),
})

export type NotificationCreateDto = typeof NotificationCreateDtoSchema.infer

export const NotificationDeleteAllDtoSchema = type({
  ids: type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('Notification IDs to delete'),
})

export type NotificationDeleteAllDto = typeof NotificationDeleteAllDtoSchema.infer

export const NotificationDtoSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  'data?': type({ '[string]': 'unknown' }).describe('Additional notification data'),
  'description?': type('string').describe('Notification description'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Notification ID'),
  level: NotificationLevelSchema,
  'readAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Date when notification was read'),
  title: type('string').describe('Notification title'),
  type: NotificationTypeSchema,
})

export type NotificationDto = typeof NotificationDtoSchema.infer

export const NotificationUpdateAllDtoSchema = type({
  ids: type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('Notification IDs to update'),
  'readAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date when notifications were read'),
})

export type NotificationUpdateAllDto = typeof NotificationUpdateAllDtoSchema.infer

export const NotificationUpdateDtoSchema = type({
  'readAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date when notification was read'),
})

export type NotificationUpdateDto = typeof NotificationUpdateDtoSchema.infer

export const OAuthAuthorizeResponseDtoSchema = type({
  url: type('string').describe('OAuth authorization URL'),
})

export type OAuthAuthorizeResponseDto = typeof OAuthAuthorizeResponseDtoSchema.infer

export const OAuthBackchannelLogoutDtoSchema = type({
  logout_token: type('string').describe('OAuth logout token'),
})

export type OAuthBackchannelLogoutDto = typeof OAuthBackchannelLogoutDtoSchema.infer

export const OAuthCallbackDtoSchema = type({
  'codeVerifier?': type('string').describe('OAuth code verifier (PKCE)'),
  'state?': type('string').describe('OAuth state parameter'),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OAuth callback URL'),
})

export type OAuthCallbackDto = typeof OAuthCallbackDtoSchema.infer

export const OAuthConfigDtoSchema = type({
  'codeChallenge?': type('string').describe('OAuth code challenge (PKCE)'),
  redirectUri: type('string').describe('OAuth redirect URI'),
  'state?': type('string').describe('OAuth state parameter'),
})

export type OAuthConfigDto = typeof OAuthConfigDtoSchema.infer

export const OnboardingDtoSchema = type({
  isOnboarded: type('boolean').describe('Is user onboarded'),
})

export type OnboardingDto = typeof OnboardingDtoSchema.infer

export const OnboardingResponseDtoSchema = type({
  isOnboarded: type('boolean').describe('Is user onboarded'),
})

export type OnboardingResponseDto = typeof OnboardingResponseDtoSchema.infer

export const PartnerCreateDtoSchema = type({
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID to share with'),
})

export type PartnerCreateDto = typeof PartnerCreateDtoSchema.infer

export const PartnerDirectionSchema = type("'shared-by' | 'shared-with'").describe(
  'Partner direction',
)

export type PartnerDirection = typeof PartnerDirectionSchema.infer

export const PartnerResponseDtoSchema = type({
  avatarColor: UserAvatarColorSchema,
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  'inTimeline?': type('boolean').describe('Show in timeline'),
  name: type('string | null').describe('User name'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Profile change date'),
  profileImagePath: type('string | null').describe('Profile image path'),
}).describe('Partner response')

export type PartnerResponseDto = typeof PartnerResponseDtoSchema.infer

export const PartnerUpdateDtoSchema = type({
  inTimeline: type('boolean').describe('Show partner assets in timeline'),
})

export type PartnerUpdateDto = typeof PartnerUpdateDtoSchema.infer

export const PasskeyAuthenticationFinishDtoSchema = type({
  response: type({
    id: type('string.base64.url')
      .and(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
      .describe('Credential ID'),
    response: type({
      'userHandle?': type('string.base64.url')
        .and(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/)
        .describe('User handle'),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['userHandle'].includes(key) || type('unknown').allows(value),
      ),
    ),
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['id', 'response'].includes(key) || type('unknown').allows(value),
      ),
    )
    .describe("Response returned by @simplewebauthn/browser's `startAuthentication()`"),
})

export type PasskeyAuthenticationFinishDto = typeof PasskeyAuthenticationFinishDtoSchema.infer

export const PasskeyAuthenticationOptionsDtoSchema = type({ '[string]': 'unknown' }).describe(
  "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
)

export type PasskeyAuthenticationOptionsDto = typeof PasskeyAuthenticationOptionsDtoSchema.infer

export const PasskeyRegistrationFinishDtoSchema = type({
  'name?': type('string').describe('Passkey name'),
  response: type('unknown').describe(
    "Response returned by @simplewebauthn/browser's `startAuthentication()`",
  ),
})

export type PasskeyRegistrationFinishDto = typeof PasskeyRegistrationFinishDtoSchema.infer

export const PasskeyRegistrationOptionsDtoSchema = type({ '[string]': 'unknown' }).describe(
  "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
)

export type PasskeyRegistrationOptionsDto = typeof PasskeyRegistrationOptionsDtoSchema.infer

export const PasskeyResponseDtoSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Passkey ID'),
  name: type('string | null').describe('Passkey name'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
  usedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last used date'),
})

export type PasskeyResponseDto = typeof PasskeyResponseDtoSchema.infer

export const PasskeyUpdateDtoSchema = type({
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('Passkey name'),
})

export type PasskeyUpdateDto = typeof PasskeyUpdateDtoSchema.infer

export const PeopleDeleteDtoSchema = type({
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('IDs to process'),
  'userId?': 'string',
})

export type PeopleDeleteDto = typeof PeopleDeleteDtoSchema.infer

export const PersonUpdateStrategySchema = type("'self' | 'everyone'").describe(
  'Which person records to update when editing a person',
)

export type PersonUpdateStrategy = typeof PersonUpdateStrategySchema.infer

export const PeopleResponseSchema = type({
  enabled: type('boolean').describe('Whether people are enabled'),
  'minimumFaces?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'People face threshold',
  ),
  sidebarWeb: type('boolean').describe('Whether people appear in web sidebar'),
  updateStrategy: PersonUpdateStrategySchema,
})

export type PeopleResponse = typeof PeopleResponseSchema.infer

export const PeopleResponseDtoSchema = type({
  'hasNextPage?': type('boolean').describe('Whether there are more pages'),
  hidden: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of hidden people',
  ),
  people: type(PersonResponseDtoSchema).array(),
  total: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Total number of people',
  ),
}).describe('People response')

export type PeopleResponseDto = typeof PeopleResponseDtoSchema.infer

export const PeopleUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether people are enabled'),
  'minimumFaces?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'People face threshold',
  ),
  'sidebarWeb?': type('boolean').describe('Whether people appear in web sidebar'),
  'updateStrategy?': PersonUpdateStrategySchema,
})

export type PeopleUpdate = typeof PeopleUpdateSchema.infer

export const PeopleUpdateItemSchema = type({
  'birthDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Person date of birth'),
  'color?': type(
    type('string').and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
  )
    .or('null')
    .describe('Person color (hex)'),
  'featureFaceAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID used for feature face thumbnail'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'isHidden?': type('boolean').describe('Person visibility (hidden)'),
  'name?': type('string | null').describe('Person name'),
  'userId?': type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .describe('Restrict the update to the person record of this User ID'),
})

export type PeopleUpdateItem = typeof PeopleUpdateItemSchema.infer

export const PeopleUpdateDtoSchema = type({
  people: type(PeopleUpdateItemSchema).array().describe('People to update'),
})

export type PeopleUpdateDto = typeof PeopleUpdateDtoSchema.infer

export const PeopleUsersUpsertTypeSchema = type("'everyone'").describe(
  'Which people to update when personIds is omitted',
)

export type PeopleUsersUpsertType = typeof PeopleUsersUpsertTypeSchema.infer

export const PeopleUsersUpsertDtoSchema = type({
  'personIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  )
    .array()
    .describe('Person IDs, required when type is omitted'),
  role: PersonUserRoleSchema.describe('Role that should be applied'),
  sharedWithIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  )
    .array()
    .describe('User IDs that should be given access to the person'),
  'type?': PeopleUsersUpsertTypeSchema,
})

export type PeopleUsersUpsertDto = typeof PeopleUsersUpsertDtoSchema.infer

export const PersonCreateDtoSchema = type({
  'birthDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Person date of birth'),
  'color?': type(
    type('string').and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
  )
    .or('null')
    .describe('Person color (hex)'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'isHidden?': type('boolean').describe('Person visibility (hidden)'),
  'name?': type('string | null').describe('Person name'),
})

export type PersonCreateDto = typeof PersonCreateDtoSchema.infer

export const PersonDeleteDtoSchema = type({ 'userId?': 'string' })

export type PersonDeleteDto = typeof PersonDeleteDtoSchema.infer

export const PersonStatisticsResponseDtoSchema = type({
  assets: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets',
  ),
})

export type PersonStatisticsResponseDto = typeof PersonStatisticsResponseDtoSchema.infer

export const PersonUpdateDtoSchema = type({
  'birthDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Person date of birth'),
  'color?': type(
    type('string').and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
  )
    .or('null')
    .describe('Person color (hex)'),
  'featureFaceAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID used for feature face thumbnail'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'isHidden?': type('boolean').describe('Person visibility (hidden)'),
  'name?': type('string | null').describe('Person name'),
  'userId?': type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .describe('Restrict the update to the person record of this User ID'),
})

export type PersonUpdateDto = typeof PersonUpdateDtoSchema.infer

export const PersonUsersDeleteDtoSchema = type(
  type({
    personId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('Person ID'),
    'sharedById?': type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('User ID of the user that gave access to the person'),
    sharedWithId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('User ID of the user that was given access to the person'),
  }),
).array()

export type PersonUsersDeleteDto = typeof PersonUsersDeleteDtoSchema.infer

export const PersonUsersResponseDtoSchema = type(
  type({
    personId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('Person ID'),
    role: PersonUserRoleSchema.describe('Access role'),
    sharedBy: UserResponseDtoSchema.describe('The user that gave access to this person'),
    sharedById: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('User ID of the user that gave access to this person'),
    sharedWith: UserResponseDtoSchema.describe('The user that was given access to this person'),
    sharedWithId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .describe('User ID of the user that was given access to this person'),
  }),
).array()

export type PersonUsersResponseDto = typeof PersonUsersResponseDtoSchema.infer

export const PinCodeChangeDtoSchema = type({
  newPinCode: type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type PinCodeChangeDto = typeof PinCodeChangeDtoSchema.infer

export const PinCodeResetDtoSchema = type({
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type PinCodeResetDto = typeof PinCodeResetDtoSchema.infer

export const PinCodeSetupDtoSchema = type({
  pinCode: type('string')
    .and(/^\d{6}$/)
    .describe('PIN code (4-6 digits)'),
})

export type PinCodeSetupDto = typeof PinCodeSetupDtoSchema.infer

export const PlacesResponseDtoSchema = type({
  'admin1name?': type('string').describe('Administrative level 1 name (state/province)'),
  'admin2name?': type('string').describe('Administrative level 2 name (county/district)'),
  latitude: type('number').describe('Latitude coordinate'),
  longitude: type('number').describe('Longitude coordinate'),
  name: type('string').describe('Place name'),
})

export type PlacesResponseDto = typeof PlacesResponseDtoSchema.infer

export const WorkflowTypeSchema = type("'AssetV1'").describe('Workflow type')

export type WorkflowType = typeof WorkflowTypeSchema.infer

export const PluginMethodResponseDtoSchema = type({
  description: type('string').describe('Description'),
  hostFunctions: 'boolean',
  key: type('string').describe('Key'),
  name: type('string').describe('Name'),
  'schema?': type({}),
  title: type('string').describe('Title'),
  types: type(WorkflowTypeSchema).array().describe('Workflow types'),
  uiHints: type('string[]').describe('Ui hints'),
})

export type PluginMethodResponseDto = typeof PluginMethodResponseDtoSchema.infer

export const PluginResponseDtoSchema = type({
  author: type('string').describe('Plugin author'),
  createdAt: type('string').describe('Creation date'),
  description: type('string').describe('Plugin description'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Plugin ID'),
  methods: type(PluginMethodResponseDtoSchema).array().describe('Plugin methods'),
  name: type('string').describe('Plugin name'),
  title: type('string').describe('Plugin title'),
  updatedAt: type('string').describe('Last update date'),
  version: type('string').describe('Plugin version'),
})

export type PluginResponseDto = typeof PluginResponseDtoSchema.infer

export const PluginTemplateStepResponseDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Whether the step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type PluginTemplateStepResponseDto = typeof PluginTemplateStepResponseDtoSchema.infer

export const WorkflowTriggerSchema = type(
  "'AssetCreate' | 'AssetMetadataExtraction' | 'AssetOcrExtraction' | 'AssetTagged'",
).describe('Plugin trigger type')

export type WorkflowTrigger = typeof WorkflowTriggerSchema.infer

export const PluginTemplateResponseDtoSchema = type({
  description: type('string').describe('Template description'),
  key: type('string').describe('Template key (unique across all templates)'),
  steps: type(PluginTemplateStepResponseDtoSchema).array().describe('Workflow steps'),
  title: type('string').describe('Template title'),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger'),
  uiHints: type('string[]').describe('Ui hints, for example "smart-album"'),
})

export type PluginTemplateResponseDto = typeof PluginTemplateResponseDtoSchema.infer

export const PublicConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
})

export type PublicConfigFFmpegRealtimeDto = typeof PublicConfigFFmpegRealtimeDtoSchema.infer

export const PublicConfigFFmpegDtoSchema = type({ realtime: PublicConfigFFmpegRealtimeDtoSchema })

export type PublicConfigFFmpegDto = typeof PublicConfigFFmpegDtoSchema.infer

export const PublicConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type PublicConfigMapDto = typeof PublicConfigMapDtoSchema.infer

export const PublicConfigOAuthDtoSchema = type({
  autoLaunch: type('boolean').describe('Auto launch'),
  buttonText: type('string').describe('Button text'),
  enabled: type('boolean').describe('Enabled'),
})

export type PublicConfigOAuthDto = typeof PublicConfigOAuthDtoSchema.infer

export const PublicConfigPasskeyDtoSchema = type({ enabled: type('boolean').describe('Enabled') })

export type PublicConfigPasskeyDto = typeof PublicConfigPasskeyDtoSchema.infer

export const PublicConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type PublicConfigPasswordLoginDto = typeof PublicConfigPasswordLoginDtoSchema.infer

export const PublicConfigServerDtoSchema = type({
  loginPageMessage: type('string').describe('Login page message'),
})

export type PublicConfigServerDto = typeof PublicConfigServerDtoSchema.infer

export const PublicConfigDtoSchema = type({
  ffmpeg: PublicConfigFFmpegDtoSchema,
  map: PublicConfigMapDtoSchema,
  oauth: PublicConfigOAuthDtoSchema,
  passkey: PublicConfigPasskeyDtoSchema,
  passwordLogin: PublicConfigPasswordLoginDtoSchema,
  server: PublicConfigServerDtoSchema,
}).describe('Configuration properties that are visible to everyone')

export type PublicConfigDto = typeof PublicConfigDtoSchema.infer

export const PurchaseResponseSchema = type({
  hideBuyButtonUntil: type('string').describe('Date until which to hide buy button'),
  showSupportBadge: type('boolean').describe('Whether to show support badge'),
})

export type PurchaseResponse = typeof PurchaseResponseSchema.infer

export const PurchaseUpdateSchema = type({
  'hideBuyButtonUntil?': type('string').describe('Date until which to hide buy button'),
  'showSupportBadge?': type('boolean').describe('Whether to show support badge'),
})

export type PurchaseUpdate = typeof PurchaseUpdateSchema.infer

export const QueueCommandSchema = type(
  "'start' | 'pause' | 'resume' | 'empty' | 'clear-failed'",
).describe('Queue command to execute')

export type QueueCommand = typeof QueueCommandSchema.infer

export const QueueCommandDtoSchema = type({
  command: QueueCommandSchema,
  'force?': type('boolean').describe('Force the command execution (if applicable)'),
})

export type QueueCommandDto = typeof QueueCommandDtoSchema.infer

export const QueueDeleteDtoSchema = type({
  'failed?': type('boolean').describe('If true, will also remove failed jobs from the queue.'),
})

export type QueueDeleteDto = typeof QueueDeleteDtoSchema.infer

export const QueueJobResponseDtoSchema = type({
  data: type({ '[string]': 'unknown' }).describe('Job data payload'),
  'id?': type('string').describe('Job ID'),
  name: JobNameSchema,
  timestamp: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Job creation timestamp'),
})

export type QueueJobResponseDto = typeof QueueJobResponseDtoSchema.infer

export const QueueJobStatusSchema = type(
  "'active' | 'failed' | 'completed' | 'delayed' | 'waiting'",
).describe('Queue job status')

export type QueueJobStatus = typeof QueueJobStatusSchema.infer

export const QueueNameSchema = type
  .enumerated(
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
  )
  .describe('Queue name')

export type QueueName = typeof QueueNameSchema.infer

export const QueueStatisticsDtoSchema = type({
  active: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of active jobs',
  ),
  completed: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Number of completed jobs'),
  delayed: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Number of delayed jobs'),
  failed: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of failed jobs',
  ),
  paused: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of paused jobs',
  ),
  waiting: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Number of waiting jobs'),
})

export type QueueStatisticsDto = typeof QueueStatisticsDtoSchema.infer

export const QueueResponseDtoSchema = type({
  isPaused: type('boolean').describe('Whether the queue is paused'),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export type QueueResponseDto = typeof QueueResponseDtoSchema.infer

export const QueueStatusLegacyDtoSchema = type({
  isActive: type('boolean').describe('Whether the queue is currently active (has running jobs)'),
  isPaused: type('boolean').describe('Whether the queue is paused'),
})

export type QueueStatusLegacyDto = typeof QueueStatusLegacyDtoSchema.infer

export const QueueResponseLegacyDtoSchema = type({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export type QueueResponseLegacyDto = typeof QueueResponseLegacyDtoSchema.infer

export const QueueUpdateDtoSchema = type({
  'isPaused?': type('boolean').describe('Whether to pause the queue'),
})

export type QueueUpdateDto = typeof QueueUpdateDtoSchema.infer

export const QueuesResponseLegacyDtoSchema = type({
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

export type QueuesResponseLegacyDto = typeof QueuesResponseLegacyDtoSchema.infer

export const RandomSearchDtoSchema = type({
  'albumIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by album IDs'),
  'city?': type('string | null').describe('Filter by city name'),
  'country?': type('string | null').describe('Filter by country name'),
  'createdAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (after)'),
  'createdBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (before)'),
  'filter?': SearchFilterSchema,
  'isEncoded?': type('boolean').describe('Filter by encoded status'),
  'isFavorite?': type('boolean').describe('Filter by favorite status'),
  'isMotion?': type('boolean').describe('Filter by motion photo status'),
  'isNotInAlbum?': type('boolean').describe('Filter assets not in any album'),
  'isOffline?': type('boolean').describe('Filter by offline status'),
  'lensModel?': type('string | null').describe('Filter by lens model'),
  'libraryId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Library ID to filter by'),
  'make?': type('string | null').describe('Filter by camera make'),
  'model?': type('string | null').describe('Filter by camera model'),
  'ocr?': type('string').describe('Filter by OCR text content'),
  'personIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by person IDs'),
  'rating?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
    'Filter by rating [1-5], or null for unrated',
  ),
  'size?': type('number.integer >= 1 & number.integer <= 1000').describe(
    'Number of results to return',
  ),
  'state?': type('string | null').describe('Filter by state/province name'),
  'tagIds?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .or('null')
    .describe('Filter by tag IDs'),
  'takenAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (after)'),
  'takenBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (before)'),
  'trashedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (after)'),
  'trashedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (before)'),
  'type?': AssetTypeEnumSchema,
  'updatedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (after)'),
  'updatedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (before)'),
  'visibility?': AssetVisibilitySchema,
  'withDeleted?': type('boolean').describe('Include deleted assets'),
  'withExif?': type('boolean').describe('Include EXIF data in response'),
  'withPeople?': type('boolean').describe('Include people data in response'),
  'withStacked?': type('boolean').describe('Include stacked assets'),
})

export type RandomSearchDto = typeof RandomSearchDtoSchema.infer

export const RatingsResponseSchema = type({
  enabled: type('boolean').describe('Whether ratings are enabled'),
})

export type RatingsResponse = typeof RatingsResponseSchema.infer

export const RatingsUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether ratings are enabled'),
})

export type RatingsUpdate = typeof RatingsUpdateSchema.infer

export const ReactionLevelSchema = type("'album' | 'asset'").describe('Reaction level')

export type ReactionLevel = typeof ReactionLevelSchema.infer

export const RecentlyAddedResponseSchema = type({
  sidebarWeb: type('boolean').describe(
    'Whether the recently added page appears in the web sidebar',
  ),
})

export type RecentlyAddedResponse = typeof RecentlyAddedResponseSchema.infer

export const RecentlyAddedUpdateSchema = type({
  'sidebarWeb?': type('boolean').describe(
    'Whether the recently added page appears in the web sidebar',
  ),
})

export type RecentlyAddedUpdate = typeof RecentlyAddedUpdateSchema.infer

export const ServerVersionResponseDtoSchema = type({
  featureLevel: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Highest feature level supported by the server, which increments independently of the release version',
  ),
  major: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Major version number',
  ),
  minor: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Minor version number',
  ),
  patch: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Patch version number',
  ),
  prerelease: type('number.integer >= 0 & number.integer <= 9007199254740991 | null').describe(
    'Pre-release version number',
  ),
})

export type ServerVersionResponseDto = typeof ServerVersionResponseDtoSchema.infer

export const ReleaseTypeSchema = type(
  "'major' | 'premajor' | 'minor' | 'preminor' | 'patch' | 'prepatch' | 'prerelease'",
)

export type ReleaseType = typeof ReleaseTypeSchema.infer

export const ReleaseEventV1Schema = type({
  checkedAt: type('string').describe(
    'When the server last checked for a latest version. As an ISO timestamp',
  ),
  isAvailable: type('boolean').describe('Whether a new version is available'),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: type(ReleaseTypeSchema).or('null').describe('Release type'),
})

export type ReleaseEventV1 = typeof ReleaseEventV1Schema.infer

export const ReverseGeocodingStateResponseDtoSchema = type({
  lastImportFileName: type('string | null').describe('Last import file name'),
  lastUpdate: type('string | null').describe('Last update timestamp'),
})

export type ReverseGeocodingStateResponseDto = typeof ReverseGeocodingStateResponseDtoSchema.infer

export const SearchFacetCountResponseDtoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets with this facet value',
  ),
  value: type('string').describe('Facet value'),
})

export type SearchFacetCountResponseDto = typeof SearchFacetCountResponseDtoSchema.infer

export const SearchFacetResponseDtoSchema = type({
  counts: type(SearchFacetCountResponseDtoSchema).array(),
  fieldName: type('string').describe('Facet field name'),
})

export type SearchFacetResponseDto = typeof SearchFacetResponseDtoSchema.infer

export const SearchAlbumResponseDtoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of albums in this page',
  ),
  facets: type(SearchFacetResponseDtoSchema).array(),
  items: type(AlbumResponseDtoSchema).array(),
  total: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Total number of matching albums',
  ),
})

export type SearchAlbumResponseDto = typeof SearchAlbumResponseDtoSchema.infer

export const SearchAssetResponseDtoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets in this page',
  ),
  facets: type(SearchFacetResponseDtoSchema).array(),
  items: type(AssetResponseDtoSchema).array(),
  nextCursor: type('string | null').describe('Cursor for the next page of results'),
  nextPage: type('string | null').describe('Next page token'),
})

export type SearchAssetResponseDto = typeof SearchAssetResponseDtoSchema.infer

export const SearchExploreItemSchema = type({
  data: AssetResponseDtoSchema,
  value: type('string').describe('Explore value'),
})

export type SearchExploreItem = typeof SearchExploreItemSchema.infer

export const SearchExploreResponseDtoSchema = type({
  fieldName: type('string').describe('Explore field name'),
  items: type(SearchExploreItemSchema).array(),
})

export type SearchExploreResponseDto = typeof SearchExploreResponseDtoSchema.infer

export const SearchResponseDtoSchema = type({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export type SearchResponseDto = typeof SearchResponseDtoSchema.infer

export const SearchStatisticsResponseDtoSchema = type({
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of matching assets',
  ),
})

export type SearchStatisticsResponseDto = typeof SearchStatisticsResponseDtoSchema.infer

export const SearchSuggestionTypeSchema = type(
  "'country' | 'state' | 'city' | 'camera-make' | 'camera-model' | 'camera-lens-model'",
).describe('Suggestion type')

export type SearchSuggestionType = typeof SearchSuggestionTypeSchema.infer

export const ServerAboutResponseDtoSchema = type({
  'build?': type('string').describe('Build identifier'),
  'buildImage?': type('string').describe('Build image name'),
  'buildImageUrl?': type('string').describe('Build image URL'),
  'buildUrl?': type('string').describe('Build URL'),
  'exiftool?': type('string').describe('ExifTool version'),
  'ffmpeg?': type('string').describe('FFmpeg version'),
  'imagemagick?': type('string').describe('ImageMagick version'),
  'libvips?': type('string').describe('libvips version'),
  licensed: type('boolean').describe('Whether the server is licensed'),
  'nodejs?': type('string').describe('Node.js version'),
  'repository?': type('string').describe('Repository name'),
  'repositoryUrl?': type('string').describe('Repository URL'),
  'sourceCommit?': type('string').describe('Source commit hash'),
  'sourceRef?': type('string').describe('Source reference (branch/tag)'),
  'sourceUrl?': type('string').describe('Source URL'),
  'thirdPartyBugFeatureUrl?': type('string').describe('Third-party bug/feature URL'),
  'thirdPartyDocumentationUrl?': type('string').describe('Third-party documentation URL'),
  'thirdPartySourceUrl?': type('string').describe('Third-party source URL'),
  'thirdPartySupportUrl?': type('string').describe('Third-party support URL'),
  version: type('string').describe('Server version'),
  versionUrl: type('string').describe('URL to version information'),
})

export type ServerAboutResponseDto = typeof ServerAboutResponseDtoSchema.infer

export const ServerApkLinksDtoSchema = type({
  arm64v8a: type('string').describe('APK download link for ARM64 v8a architecture'),
  armeabiv7a: type('string').describe('APK download link for ARM EABI v7a architecture'),
  universal: type('string').describe('APK download link for universal architecture'),
  x86_64: type('string').describe('APK download link for x86_64 architecture'),
})

export type ServerApkLinksDto = typeof ServerApkLinksDtoSchema.infer

export const ServerConfigDtoSchema = type({
  externalDomain: type('string').describe('External domain URL'),
  isInitialized: type('boolean').describe('Whether the server has been initialized'),
  isOnboarded: type('boolean').describe('Whether the admin has completed onboarding'),
  loginPageMessage: type('string').describe('Login page message'),
  maintenanceMode: type('boolean').describe('Whether maintenance mode is active'),
  mapDarkStyleUrl: type('string').describe('Map dark style URL'),
  mapLightStyleUrl: type('string').describe('Map light style URL'),
  minFaces: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('People min faces server default'),
  'oauthAccountManagementUrl?': type('string').describe('OAuth account management URL'),
  oauthButtonText: type('string').describe('OAuth button text'),
  publicUsers: type('boolean').describe('Whether public user registration is enabled'),
  trashDays: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Number of days before trashed assets are permanently deleted'),
  userDeleteDelay: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Delay in days before deleted users are permanently removed'),
})

export type ServerConfigDto = typeof ServerConfigDtoSchema.infer

export const ServerFeatureLevelSchema = type('1 | 2 | 3').describe('Server feature level')

export type ServerFeatureLevel = typeof ServerFeatureLevelSchema.infer

export const ServerFeaturesDtoSchema = type({
  backups: type('boolean').describe('Whether the backups feature is enabled'),
  configFile: type('boolean').describe('Whether config file is available'),
  duplicateDetection: type('boolean').describe('Whether duplicate detection is enabled'),
  email: type('boolean').describe('Whether email notifications are enabled'),
  facialRecognition: type('boolean').describe('Whether facial recognition is enabled'),
  importFaces: type('boolean').describe('Whether face import is enabled'),
  map: type('boolean').describe('Whether map feature is enabled'),
  oauth: type('boolean').describe('Whether OAuth is enabled'),
  oauthAutoLaunch: type('boolean').describe('Whether OAuth auto-launch is enabled'),
  ocr: type('boolean').describe('Whether OCR is enabled'),
  passwordLogin: type('boolean').describe('Whether password login is enabled'),
  realtimeTranscoding: type('boolean').describe('Whether real-time transcoding is enabled'),
  reverseGeocoding: type('boolean').describe('Whether reverse geocoding is enabled'),
  search: type('boolean').describe('Whether search is enabled'),
  sidecar: type('boolean').describe('Whether sidecar files are supported'),
  smartSearch: type('boolean').describe('Whether smart search is enabled'),
  trash: type('boolean').describe('Whether trash feature is enabled'),
})

export type ServerFeaturesDto = typeof ServerFeaturesDtoSchema.infer

export const ServerMediaTypesResponseDtoSchema = type({
  image: type('string[]').describe('Supported image MIME types'),
  sidecar: type('string[]').describe('Supported sidecar MIME types'),
  video: type('string[]').describe('Supported video MIME types'),
})

export type ServerMediaTypesResponseDto = typeof ServerMediaTypesResponseDtoSchema.infer

export const ServerPingResponseSchema = type({ res: 'string' })

export type ServerPingResponse = typeof ServerPingResponseSchema.infer

export const UsageByUserDtoSchema = type({
  photos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of photos',
  ),
  quotaSizeInBytes: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('User quota size in bytes (null if unlimited)'),
  usage: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total storage usage in bytes',
  ),
  usagePhotos: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Storage usage for photos in bytes'),
  usageVideos: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Storage usage for videos in bytes'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  userName: type('string').describe('User name'),
  videos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of videos',
  ),
})

export type UsageByUserDto = typeof UsageByUserDtoSchema.infer

export const ServerStatsResponseDtoSchema = type({
  photos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of photos',
  ),
  usage: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total storage usage in bytes',
  ),
  usageByUser: type(UsageByUserDtoSchema).array().describe('Array of usage for each user'),
  usagePhotos: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Storage usage for photos in bytes'),
  usageVideos: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Storage usage for videos in bytes'),
  videos: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of videos',
  ),
})

export type ServerStatsResponseDto = typeof ServerStatsResponseDtoSchema.infer

export const ServerStorageResponseDtoSchema = type({
  diskAvailable: type('string').describe('Available disk space (human-readable format)'),
  diskAvailableRaw: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Available disk space in bytes'),
  diskSize: type('string').describe('Total disk size (human-readable format)'),
  diskSizeRaw: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Total disk size in bytes'),
  diskUsagePercentage: type('number').describe('Disk usage percentage (0-100)'),
  diskUse: type('string').describe('Used disk space (human-readable format)'),
  diskUseRaw: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Used disk space in bytes'),
})

export type ServerStorageResponseDto = typeof ServerStorageResponseDtoSchema.infer

export const ServerVersionHistoryResponseDtoSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('When this version was first seen'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Version history entry ID'),
  version: type('string').describe('Version string'),
})

export type ServerVersionHistoryResponseDto = typeof ServerVersionHistoryResponseDtoSchema.infer

export const SessionCreateDtoSchema = type({
  'deviceOS?': type('string | null').describe('Device OS'),
  'deviceType?': type('string | null').describe('Device type'),
  'duration?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Session duration in seconds',
  ),
})

export type SessionCreateDto = typeof SessionCreateDtoSchema.infer

export const SessionCreateResponseDtoSchema = type({
  appVersion: type('string | null').describe('App version'),
  createdAt: type('string').describe('Creation date'),
  current: type('boolean').describe('Is current session'),
  deviceOS: type('string | null').describe('Device OS'),
  deviceType: type('string | null').describe('Device type'),
  'expiresAt?': type('string').describe('Expiration date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Session ID'),
  isPendingSyncReset: type('boolean').describe('Is pending sync reset'),
  token: type('string').describe('Session token'),
  updatedAt: type('string').describe('Last update date'),
})

export type SessionCreateResponseDto = typeof SessionCreateResponseDtoSchema.infer

export const SessionResponseDtoSchema = type({
  appVersion: type('string | null').describe('App version'),
  createdAt: type('string').describe('Creation date'),
  current: type('boolean').describe('Is current session'),
  deviceOS: type('string | null').describe('Device OS'),
  deviceType: type('string | null').describe('Device type'),
  'expiresAt?': type('string').describe('Expiration date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Session ID'),
  isPendingSyncReset: type('boolean').describe('Is pending sync reset'),
  updatedAt: type('string').describe('Last update date'),
})

export type SessionResponseDto = typeof SessionResponseDtoSchema.infer

export const SessionUnlockDtoSchema = type({
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type SessionUnlockDto = typeof SessionUnlockDtoSchema.infer

export const SessionUpdateDtoSchema = type({
  'isPendingSyncReset?': type('boolean').describe('Reset pending sync state'),
})

export type SessionUpdateDto = typeof SessionUpdateDtoSchema.infer

export const SetMaintenanceModeDtoSchema = type({
  action: MaintenanceActionSchema,
  'restoreBackupFilename?': type('string').describe('Restore backup filename'),
  'rollbackRepositoryId?': type('string').describe('Rollback repository ID'),
  'rollbackSnapshotId?': type('string').describe('Rollback snapshot ID'),
})

export type SetMaintenanceModeDto = typeof SetMaintenanceModeDtoSchema.infer

export const SharedLinkTypeSchema = type("'ALBUM' | 'INDIVIDUAL'").describe('Shared link type')

export type SharedLinkType = typeof SharedLinkTypeSchema.infer

export const SharedLinkCreateDtoSchema = type({
  'albumId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID (for album sharing)'),
  'allowDownload?': type('boolean').describe('Allow downloads'),
  'allowUpload?': type('boolean').describe('Allow uploads'),
  'assetIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs (for individual assets)'),
  'description?': type('string | null').describe('Link description'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration date'),
  'password?': type('string | null').describe('Link password'),
  'showMetadata?': type('boolean').describe('Show metadata'),
  'slug?': type('string | null').describe('Custom URL slug'),
  type: SharedLinkTypeSchema,
})

export type SharedLinkCreateDto = typeof SharedLinkCreateDtoSchema.infer

export const SharedLinkEditDtoSchema = type({
  'allowDownload?': type('boolean').describe('Allow downloads'),
  'allowUpload?': type('boolean').describe('Allow uploads'),
  'description?': type('string | null').describe('Link description'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration date'),
  'password?': type('string | null').describe('Link password'),
  'showMetadata?': type('boolean').describe('Show metadata'),
  'slug?': type('string | null').describe('Custom URL slug'),
})

export type SharedLinkEditDto = typeof SharedLinkEditDtoSchema.infer

export const SharedLinkLoginDtoSchema = type({
  password: type('string').describe('Shared link password'),
})

export type SharedLinkLoginDto = typeof SharedLinkLoginDtoSchema.infer

export const SharedLinkResponseDtoSchema = type({
  'album?': AlbumResponseDtoSchema,
  allowDownload: type('boolean').describe('Allow downloads'),
  allowUpload: type('boolean').describe('Allow uploads'),
  assets: type(AssetResponseDtoSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  description: type('string | null').describe('Link description'),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration date'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared link ID'),
  key: type('string').describe('Encryption key (base64url)'),
  password: type('string | null').describe('Has password'),
  showMetadata: type('boolean').describe('Show metadata'),
  slug: type('string | null').describe('Custom URL slug'),
  type: SharedLinkTypeSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner user ID'),
}).describe('Shared link response')

export type SharedLinkResponseDto = typeof SharedLinkResponseDtoSchema.infer

export const SharedLinksResponseSchema = type({
  enabled: type('boolean').describe('Whether shared links are enabled'),
  sidebarWeb: type('boolean').describe('Whether shared links appear in web sidebar'),
})

export type SharedLinksResponse = typeof SharedLinksResponseSchema.infer

export const SharedLinksUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether shared links are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether shared links appear in web sidebar'),
})

export type SharedLinksUpdate = typeof SharedLinksUpdateSchema.infer

export const SharingDirectionSchema = type("'shared-by' | 'shared-with'").describe(
  'Sharing direction',
)

export type SharingDirection = typeof SharingDirectionSchema.infer

export const SignUpDtoSchema = type({
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  name: type('string | null').describe('User name'),
  password: type('string').describe('User password'),
})

export type SignUpDto = typeof SignUpDtoSchema.infer

export const SmartSearchDtoSchema = type({
  'albumIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by album IDs'),
  'city?': type('string | null').describe('Filter by city name'),
  'country?': type('string | null').describe('Filter by country name'),
  'createdAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (after)'),
  'createdBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (before)'),
  'filter?': SearchFilterSchema,
  'isEncoded?': type('boolean').describe('Filter by encoded status'),
  'isFavorite?': type('boolean').describe('Filter by favorite status'),
  'isMotion?': type('boolean').describe('Filter by motion photo status'),
  'isNotInAlbum?': type('boolean').describe('Filter assets not in any album'),
  'isOffline?': type('boolean').describe('Filter by offline status'),
  'language?': type('string').describe('Search language code'),
  'lensModel?': type('string | null').describe('Filter by lens model'),
  'libraryId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Library ID to filter by'),
  'make?': type('string | null').describe('Filter by camera make'),
  'model?': type('string | null').describe('Filter by camera model'),
  'ocr?': type('string').describe('Filter by OCR text content'),
  'page?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Page number'),
  'personIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by person IDs'),
  'query?': type('string').describe('Natural language search query'),
  'queryAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID to use as search reference'),
  'rating?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
    'Filter by rating [1-5], or null for unrated',
  ),
  'size?': type('number.integer >= 1 & number.integer <= 1000').describe(
    'Number of results to return',
  ),
  'state?': type('string | null').describe('Filter by state/province name'),
  'tagIds?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .or('null')
    .describe('Filter by tag IDs'),
  'takenAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (after)'),
  'takenBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (before)'),
  'trashedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (after)'),
  'trashedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (before)'),
  'type?': AssetTypeEnumSchema,
  'updatedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (after)'),
  'updatedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (before)'),
  'visibility?': AssetVisibilitySchema,
  'withDeleted?': type('boolean').describe('Include deleted assets'),
  'withExif?': type('boolean').describe('Include EXIF data in response'),
})

export type SmartSearchDto = typeof SmartSearchDtoSchema.infer

export const StackCreateDtoSchema = type({
  assetIds: type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 2'))
    .describe('Asset IDs (first becomes primary, min 2)'),
})

export type StackCreateDto = typeof StackCreateDtoSchema.infer

export const StackResponseDtoSchema = type({
  assets: type(AssetResponseDtoSchema).array(),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
  primaryAssetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
}).describe('Stack response')

export type StackResponseDto = typeof StackResponseDtoSchema.infer

export const StackUpdateDtoSchema = type({
  'primaryAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
})

export type StackUpdateDto = typeof StackUpdateDtoSchema.infer

export const StatisticsSearchDtoSchema = type({
  'albumIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by album IDs'),
  'city?': type('string | null').describe('Filter by city name'),
  'country?': type('string | null').describe('Filter by country name'),
  'createdAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (after)'),
  'createdBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by creation date (before)'),
  'description?': type('string').describe('Filter by description text'),
  'filter?': SearchFilterSchema,
  'isEncoded?': type('boolean').describe('Filter by encoded status'),
  'isFavorite?': type('boolean').describe('Filter by favorite status'),
  'isMotion?': type('boolean').describe('Filter by motion photo status'),
  'isNotInAlbum?': type('boolean').describe('Filter assets not in any album'),
  'isOffline?': type('boolean').describe('Filter by offline status'),
  'lensModel?': type('string | null').describe('Filter by lens model'),
  'libraryId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Library ID to filter by'),
  'make?': type('string | null').describe('Filter by camera make'),
  'model?': type('string | null').describe('Filter by camera model'),
  'ocr?': type('string').describe('Filter by OCR text content'),
  'personIds?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Filter by person IDs'),
  'rating?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
    'Filter by rating [1-5], or null for unrated',
  ),
  'state?': type('string | null').describe('Filter by state/province name'),
  'tagIds?': type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).array(),
  )
    .or('null')
    .describe('Filter by tag IDs'),
  'takenAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (after)'),
  'takenBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by taken date (before)'),
  'trashedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (after)'),
  'trashedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by trash date (before)'),
  'type?': AssetTypeEnumSchema,
  'updatedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (after)'),
  'updatedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Filter by update date (before)'),
  'visibility?': AssetVisibilitySchema,
})

export type StatisticsSearchDto = typeof StatisticsSearchDtoSchema.infer

export const StorageTemplatePresetDtoSchema = type({
  preview: type('string').describe('Example path rendered from the preset'),
  template: type('string').describe('Preset storage template'),
})

export type StorageTemplatePresetDto = typeof StorageTemplatePresetDtoSchema.infer

export const StorageTemplateOptionsResponseDtoSchema = type({
  dayOptions: type('string[]').describe('Available day format options for storage template'),
  hourOptions: type('string[]').describe('Available hour format options for storage template'),
  minuteOptions: type('string[]').describe('Available minute format options for storage template'),
  monthOptions: type('string[]').describe('Available month format options for storage template'),
  presets: type(StorageTemplatePresetDtoSchema)
    .array()
    .describe('Preset storage templates with an example path'),
  secondOptions: type('string[]').describe('Available second format options for storage template'),
  weekOptions: type('string[]').describe('Available week format options for storage template'),
  yearOptions: type('string[]').describe('Available year format options for storage template'),
})

export type StorageTemplateOptionsResponseDto = typeof StorageTemplateOptionsResponseDtoSchema.infer

export const StorageTemplatePreviewDtoSchema = type({
  template: type('string').describe('Storage template'),
})

export type StorageTemplatePreviewDto = typeof StorageTemplatePreviewDtoSchema.infer

export const StorageTemplatePreviewResponseDtoSchema = type({
  preview: type('string').describe('Example path rendered from the template'),
})

export type StorageTemplatePreviewResponseDto = typeof StorageTemplatePreviewResponseDtoSchema.infer

export const SyncEntityTypeSchema = type
  .enumerated(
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
  )
  .describe('Sync entity type')

export type SyncEntityType = typeof SyncEntityTypeSchema.infer

export const SyncAckDeleteDtoSchema = type({
  'types?': type(SyncEntityTypeSchema).array().describe('Sync entity types to delete acks for'),
})

export type SyncAckDeleteDto = typeof SyncAckDeleteDtoSchema.infer

export const SyncAckDtoSchema = type({
  ack: type('string').describe('Acknowledgment ID'),
  type: SyncEntityTypeSchema,
})

export type SyncAckDto = typeof SyncAckDtoSchema.infer

export const SyncAckSetDtoSchema = type({
  acks: type('string[]').and(type('unknown[] <= 1000')).describe('Acknowledgment IDs (max 1000)'),
})

export type SyncAckSetDto = typeof SyncAckSetDtoSchema.infer

export const SyncAckV1Schema = type({})

export type SyncAckV1 = typeof SyncAckV1Schema.infer

export const SyncAlbumDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
})

export type SyncAlbumDeleteV1 = typeof SyncAlbumDeleteV1Schema.infer

export const SyncAlbumToAssetDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAlbumToAssetDeleteV1 = typeof SyncAlbumToAssetDeleteV1Schema.infer

export const SyncAlbumToAssetV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAlbumToAssetV1 = typeof SyncAlbumToAssetV1Schema.infer

export const SyncAlbumUserDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncAlbumUserDeleteV1 = typeof SyncAlbumUserDeleteV1Schema.infer

export const SyncAlbumUserV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  role: AlbumUserRoleSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncAlbumUserV1 = typeof SyncAlbumUserV1Schema.infer

export const SyncAlbumV1Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  description: type('string').describe('Album description'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  isActivityEnabled: type('boolean').describe('Is activity enabled'),
  name: type('string').describe('Album name'),
  order: AssetOrderSchema,
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  thumbnailAssetId: type('string | null').describe('Thumbnail asset ID'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncAlbumV1 = typeof SyncAlbumV1Schema.infer

export const SyncAlbumV2Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  description: type('string').describe('Album description'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  isActivityEnabled: type('boolean').describe('Is activity enabled'),
  name: type('string').describe('Album name'),
  order: AssetOrderSchema,
  thumbnailAssetId: type('string | null').describe('Thumbnail asset ID'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncAlbumV2 = typeof SyncAlbumV2Schema.infer

export const SyncAssetDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAssetDeleteV1 = typeof SyncAssetDeleteV1Schema.infer

export const SyncAssetEditDeleteV1Schema = type({
  editId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Edit ID'),
})

export type SyncAssetEditDeleteV1 = typeof SyncAssetEditDeleteV1Schema.infer

export const SyncAssetEditV1Schema = type({
  action: AssetEditActionSchema,
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Edit ID'),
  parameters: type({ '[string]': 'unknown' }).describe('Edit parameters'),
  sequence: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Edit sequence'),
})

export type SyncAssetEditV1 = typeof SyncAssetEditV1Schema.infer

export const SyncAssetExifV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  city: type('string | null').describe('City'),
  country: type('string | null').describe('Country'),
  dateTimeOriginal: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date time original'),
  description: type('string | null').describe('Description'),
  exifImageHeight: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Exif image height'),
  exifImageWidth: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Exif image width'),
  exposureTime: type('string | null').describe('Exposure time'),
  fNumber: type('number | null').describe('F number'),
  fileSizeInByte: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('File size in byte'),
  focalLength: type('number | null').describe('Focal length'),
  fps: type('number | null').describe('FPS'),
  iso: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('ISO'),
  latitude: type('number | null').describe('Latitude'),
  lensModel: type('string | null').describe('Lens model'),
  longitude: type('number | null').describe('Longitude'),
  make: type('string | null').describe('Make'),
  model: type('string | null').describe('Model'),
  modifyDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Modify date'),
  orientation: type('string | null').describe('Orientation'),
  profileDescription: type('string | null').describe('Profile description'),
  projectionType: type('string | null').describe('Projection type'),
  rating: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Rating'),
  state: type('string | null').describe('State'),
  timeZone: type('string | null').describe('Time zone'),
})

export type SyncAssetExifV1 = typeof SyncAssetExifV1Schema.infer

export const SyncAssetFaceDeleteV1Schema = type({
  assetFaceId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset face ID'),
})

export type SyncAssetFaceDeleteV1 = typeof SyncAssetFaceDeleteV1Schema.infer

export const SyncAssetFaceV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  boundingBoxX1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X1'),
  boundingBoxX2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X2'),
  boundingBoxY1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y1'),
  boundingBoxY2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y2'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset face ID'),
  imageHeight: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image height'),
  imageWidth: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image width'),
  personId: type('string | null').describe('Person ID'),
  sourceType: type('string').describe('Source type'),
})

export type SyncAssetFaceV1 = typeof SyncAssetFaceV1Schema.infer

export const SyncAssetFaceV3Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  boundingBoxX1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X1'),
  boundingBoxX2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box X2'),
  boundingBoxY1: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y1'),
  boundingBoxY2: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Bounding box Y2'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Face deleted at'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset face ID'),
  imageHeight: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image height'),
  imageWidth: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Image width'),
  isVisible: type('boolean').describe('Is the face visible in the asset'),
  personId: type('string | null').describe('Person ID'),
  sourceType: type('string').describe('Source type'),
})

export type SyncAssetFaceV3 = typeof SyncAssetFaceV3Schema.infer

export const SyncAssetMetadataDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Key'),
})

export type SyncAssetMetadataDeleteV1 = typeof SyncAssetMetadataDeleteV1Schema.infer

export const SyncAssetMetadataV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Key'),
  value: type({ '[string]': 'unknown' }).describe('Value'),
})

export type SyncAssetMetadataV1 = typeof SyncAssetMetadataV1Schema.infer

export const SyncAssetOcrDeleteV1Schema = type({
  assetId: type('string').describe('Original asset ID of the deleted OCR entry'),
  deletedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Timestamp when the OCR entry was deleted'),
  id: type('string').describe('Audit row ID of the deleted OCR entry'),
})

export type SyncAssetOcrDeleteV1 = typeof SyncAssetOcrDeleteV1Schema.infer

export const SyncAssetOcrV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  boxScore: type('number').describe('Confidence score of the bounding box'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('OCR entry ID'),
  isVisible: type('boolean').describe('Whether the OCR entry is visible'),
  text: type('string').describe('Recognized text content'),
  textScore: type('number').describe('Confidence score of the recognized text'),
  x1: type('number').describe('Top-left X coordinate (normalized 0–1)'),
  x2: type('number').describe('Top-right X coordinate (normalized 0–1)'),
  x3: type('number').describe('Bottom-right X coordinate (normalized 0–1)'),
  x4: type('number').describe('Bottom-left X coordinate (normalized 0–1)'),
  y1: type('number').describe('Top-left Y coordinate (normalized 0–1)'),
  y2: type('number').describe('Top-right Y coordinate (normalized 0–1)'),
  y3: type('number').describe('Bottom-right Y coordinate (normalized 0–1)'),
  y4: type('number').describe('Bottom-left Y coordinate (normalized 0–1)'),
})

export type SyncAssetOcrV1 = typeof SyncAssetOcrV1Schema.infer

export const SyncAssetV1Schema = type({
  checksum: type('string').describe('Checksum'),
  createdAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Uploaded to Immich at'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Deleted at'),
  duration: type('string | null').describe('Duration'),
  fileCreatedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('File created at'),
  fileModifiedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('File modified at'),
  height: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Asset height'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  isEdited: type('boolean').describe('Is edited'),
  isFavorite: type('boolean').describe('Is favorite'),
  libraryId: type('string | null').describe('Library ID'),
  livePhotoVideoId: type('string | null').describe('Live photo video ID'),
  localDateTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Local date time'),
  originalFileName: type('string').describe('Original file name'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  stackId: type('string | null').describe('Stack ID'),
  thumbhash: type('string | null').describe('Thumbhash'),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Asset width'),
})

export type SyncAssetV1 = typeof SyncAssetV1Schema.infer

export const SyncAssetV2Schema = type({
  checksum: type('string').describe('Checksum'),
  createdAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Uploaded to Immich at'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Deleted at'),
  duration: type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('Duration'),
  fileCreatedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('File created at'),
  fileModifiedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('File modified at'),
  height: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Asset height'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  isEdited: type('boolean').describe('Is edited'),
  isFavorite: type('boolean').describe('Is favorite'),
  libraryId: type('string | null').describe('Library ID'),
  livePhotoVideoId: type('string | null').describe('Live photo video ID'),
  localDateTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Local date time'),
  originalFileName: type('string').describe('Original file name'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  stackId: type('string | null').describe('Stack ID'),
  thumbhash: type('string | null').describe('Thumbhash'),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Asset width'),
})

export type SyncAssetV2 = typeof SyncAssetV2Schema.infer

export const SyncAuthUserV1Schema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('User deleted at'),
  email: type('string').describe('User email'),
  hasProfileImage: type('boolean').describe('User has profile image'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  isAdmin: type('boolean').describe('User is admin'),
  name: type('string').describe('User name'),
  oauthId: type('string').describe('User OAuth ID'),
  pinCode: type('string | null').describe('User pin code'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('User profile changed at'),
  quotaSizeInBytes: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Quota size in bytes'),
  quotaUsageInBytes: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Quota usage in bytes'),
  storageLabel: type('string | null').describe('User storage label'),
})

export type SyncAuthUserV1 = typeof SyncAuthUserV1Schema.infer

export const SyncAuthUserV2Schema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('User deleted at'),
  email: type('string').describe('User email'),
  hasProfileImage: type('boolean').describe('User has profile image'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  isAdmin: type('boolean').describe('User is admin'),
  name: type('string').describe('User name'),
  oauthId: type('string | null').describe('User OAuth ID'),
  pinCode: type('string | null').describe('User pin code'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('User profile changed at'),
  quotaSizeInBytes: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('Quota size in bytes'),
  quotaUsageInBytes: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Quota usage in bytes'),
  storageLabel: type('string | null').describe('User storage label'),
})

export type SyncAuthUserV2 = typeof SyncAuthUserV2Schema.infer

export const SyncCompleteV1Schema = type({})

export type SyncCompleteV1 = typeof SyncCompleteV1Schema.infer

export const SyncMemoryAssetDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryAssetDeleteV1 = typeof SyncMemoryAssetDeleteV1Schema.infer

export const SyncMemoryAssetV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryAssetV1 = typeof SyncMemoryAssetV1Schema.infer

export const SyncMemoryDeleteV1Schema = type({
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryDeleteV1 = typeof SyncMemoryDeleteV1Schema.infer

export const SyncMemoryV1Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  data: type({ '[string]': 'unknown' }).describe('Data'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Deleted at'),
  hideAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Hide at'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
  isSaved: type('boolean').describe('Is saved'),
  memoryAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Memory at'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  seenAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Seen at'),
  showAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Show at'),
  type: MemoryTypeV1Schema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncMemoryV1 = typeof SyncMemoryV1Schema.infer

export const SyncMemoryV2Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  data: type({ '[string]': 'unknown' }).describe('Data'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Deleted at'),
  hideAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Hide at'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
  isSaved: type('boolean').describe('Is saved'),
  memoryAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Memory at'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  seenAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Seen at'),
  showAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Show at'),
  type: MemoryTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncMemoryV2 = typeof SyncMemoryV2Schema.infer

export const SyncPartnerDeleteV1Schema = type({
  sharedById: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared by ID'),
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared with ID'),
})

export type SyncPartnerDeleteV1 = typeof SyncPartnerDeleteV1Schema.infer

export const SyncPartnerV1Schema = type({
  inTimeline: type('boolean').describe('In timeline'),
  sharedById: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared by ID'),
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared with ID'),
})

export type SyncPartnerV1 = typeof SyncPartnerV1Schema.infer

export const SyncRequestTypeSchema = type
  .enumerated(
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
  )
  .describe('Sync request type')

export type SyncRequestType = typeof SyncRequestTypeSchema.infer

export const SyncPendingResetV1Schema = type({
  type: SyncRequestTypeSchema.describe('Sync request type to reset'),
})

export type SyncPendingResetV1 = typeof SyncPendingResetV1Schema.infer

export const SyncPersonDeleteV1Schema = type({
  personId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
})

export type SyncPersonDeleteV1 = typeof SyncPersonDeleteV1Schema.infer

export const SyncPersonV1Schema = type({
  birthDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Birth date'),
  color: type('string | null').describe('Color'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  faceAssetId: type('string | null').describe('Face asset ID'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
  isFavorite: type('boolean').describe('Is favorite'),
  isHidden: type('boolean').describe('Is hidden'),
  name: type('string').describe('Person name'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncPersonV1 = typeof SyncPersonV1Schema.infer

export const SyncResetV1Schema = type({})

export type SyncResetV1 = typeof SyncResetV1Schema.infer

export const SyncStackDeleteV1Schema = type({
  stackId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
})

export type SyncStackDeleteV1 = typeof SyncStackDeleteV1Schema.infer

export const SyncStackV1Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Created at'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
  ownerId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Owner ID'),
  primaryAssetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Updated at'),
})

export type SyncStackV1 = typeof SyncStackV1Schema.infer

export const SyncStreamDtoSchema = type({
  'reset?': type('boolean').describe('Reset sync state'),
  types: type(SyncRequestTypeSchema).array().describe('Sync request types'),
})

export type SyncStreamDto = typeof SyncStreamDtoSchema.infer

export const SyncUserDeleteV1Schema = type({
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncUserDeleteV1 = typeof SyncUserDeleteV1Schema.infer

export const UserMetadataKeySchema = type("'preferences' | 'license' | 'onboarding'").describe(
  'User metadata key',
)

export type UserMetadataKey = typeof UserMetadataKeySchema.infer

export const SyncUserMetadataDeleteV1Schema = type({
  key: UserMetadataKeySchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncUserMetadataDeleteV1 = typeof SyncUserMetadataDeleteV1Schema.infer

export const SyncUserMetadataV1Schema = type({
  key: UserMetadataKeySchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  value: type({ '[string]': 'unknown' }).describe('User metadata value'),
})

export type SyncUserMetadataV1 = typeof SyncUserMetadataV1Schema.infer

export const SyncUserV1Schema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('User deleted at'),
  email: type('string').describe('User email'),
  hasProfileImage: type('boolean').describe('User has profile image'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  name: type('string').describe('User name'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('User profile changed at'),
})

export type SyncUserV1 = typeof SyncUserV1Schema.infer

export const SystemConfigTemplateStorageOptionDtoSchema = type({
  dayOptions: type('string[]').describe('Available day format options for storage template'),
  hourOptions: type('string[]').describe('Available hour format options for storage template'),
  minuteOptions: type('string[]').describe('Available minute format options for storage template'),
  monthOptions: type('string[]').describe('Available month format options for storage template'),
  presetOptions: type('string[]').describe('Available preset template options'),
  secondOptions: type('string[]').describe('Available second format options for storage template'),
  weekOptions: type('string[]').describe('Available week format options for storage template'),
  yearOptions: type('string[]').describe('Available year format options for storage template'),
})

export type SystemConfigTemplateStorageOptionDto =
  typeof SystemConfigTemplateStorageOptionDtoSchema.infer

export const TagBulkAssetsDtoSchema = type({
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
  tagIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Tag IDs'),
})

export type TagBulkAssetsDto = typeof TagBulkAssetsDtoSchema.infer

export const TagBulkAssetsResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets tagged',
  ),
})

export type TagBulkAssetsResponseDto = typeof TagBulkAssetsResponseDtoSchema.infer

export const TagCreateDtoSchema = type({
  'color?': type(
    type('string').and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
  )
    .or('null')
    .describe('Tag color (hex)'),
  name: type('string')
    .and(/^[^\/]*$/)
    .describe('Tag name'),
  'parentId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Parent tag ID'),
})

export type TagCreateDto = typeof TagCreateDtoSchema.infer

export const TagUpdateDtoSchema = type({
  'color?': type(
    type('string').and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
  )
    .or('null')
    .describe('Tag color (hex)'),
  'name?': type('string')
    .and(/^[^\/]*$/)
    .describe('Tag name'),
})

export type TagUpdateDto = typeof TagUpdateDtoSchema.infer

export const TagUpsertDtoSchema = type({ tags: type('string[]').describe('Tag names to upsert') })

export type TagUpsertDto = typeof TagUpsertDtoSchema.infer

export const TagsResponseSchema = type({
  enabled: type('boolean').describe('Whether tags are enabled'),
  sidebarWeb: type('boolean').describe('Whether tags appear in web sidebar'),
})

export type TagsResponse = typeof TagsResponseSchema.infer

export const TagsUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether tags are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether tags appear in web sidebar'),
})

export type TagsUpdate = typeof TagsUpdateSchema.infer

export const TemplateDtoSchema = type({ template: type('string').describe('Template name') })

export type TemplateDto = typeof TemplateDtoSchema.infer

export const TemplateResponseDtoSchema = type({
  html: type('string').describe('Template HTML content'),
  name: type('string').describe('Template name'),
})

export type TemplateResponseDto = typeof TemplateResponseDtoSchema.infer

export const TestEmailResponseDtoSchema = type({
  messageId: type('string').describe('Email message ID'),
})

export type TestEmailResponseDto = typeof TestEmailResponseDtoSchema.infer

export const TimeBucketAssetResponseDtoSchema = type({
  'city?': type('string | null')
    .array()
    .describe('Array of city names extracted from EXIF GPS data'),
  'country?': type('string | null')
    .array()
    .describe('Array of country names extracted from EXIF GPS data'),
  createdAt: type('string[]').describe(
    'Array of UTC timestamps when each asset was originally uploaded to Immich',
  ),
  duration: type('number.integer >= 0 & number.integer <= 2147483647 | null')
    .array()
    .describe('Array of video/gif durations in milliseconds (null for static images)'),
  fileCreatedAt: type('string[]').describe('Array of file creation timestamps in UTC'),
  id: type('string[]').describe('Array of asset IDs in the time bucket'),
  isFavorite: type('boolean[]').describe('Array indicating whether each asset is favorited'),
  isImage: type('boolean[]').describe(
    'Array indicating whether each asset is an image (false for videos)',
  ),
  isTrashed: type('boolean[]').describe('Array indicating whether each asset is in the trash'),
  'latitude?': type('number | null')
    .array()
    .describe('Array of latitude coordinates extracted from EXIF GPS data'),
  livePhotoVideoId: type('string | null')
    .array()
    .describe('Array of live photo video asset IDs (null for non-live photos)'),
  localOffsetHours: type('number[]').describe(
    "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
  ),
  'longitude?': type('number | null')
    .array()
    .describe('Array of longitude coordinates extracted from EXIF GPS data'),
  ownerId: type('string[]').describe('Array of owner IDs for each asset'),
  projectionType: type('string | null')
    .array()
    .describe(
      'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
    ),
  ratio: type('number[]').describe('Array of aspect ratios (width/height) for each asset'),
  'stack?': type(type(type('string[]').and(type('unknown[] == 2'))).or('null'))
    .array()
    .describe(
      'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
    ),
  thumbhash: type('string | null')
    .array()
    .describe('Array of BlurHash strings for generating asset previews (base64 encoded)'),
  visibility: type(AssetVisibilitySchema)
    .array()
    .describe(
      'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
    ),
})

export type TimeBucketAssetResponseDto = typeof TimeBucketAssetResponseDtoSchema.infer

export const TimeBucketsResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets in this time bucket',
  ),
  timeBucket: type('string').describe(
    'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
  ),
})

export type TimeBucketsResponseDto = typeof TimeBucketsResponseDtoSchema.infer

export const TrashResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of items in trash',
  ),
})

export type TrashResponseDto = typeof TrashResponseDtoSchema.infer

export const UpdateAlbumDtoSchema = type({
  'albumName?': type('string').describe('Album name'),
  'albumThumbnailAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album thumbnail asset ID'),
  'description?': type('string | null').describe('Album description'),
  'isActivityEnabled?': type('boolean').describe('Enable activity feed'),
  'order?': AssetOrderSchema,
})

export type UpdateAlbumDto = typeof UpdateAlbumDtoSchema.infer

export const UpdateAlbumUserDtoSchema = type({ role: AlbumUserRoleSchema })

export type UpdateAlbumUserDto = typeof UpdateAlbumUserDtoSchema.infer

export const UpdateAssetDtoSchema = type({
  'dateTimeOriginal?': type('string').describe('Original date and time'),
  'description?': type('string | null').describe('Asset description'),
  'isFavorite?': type('boolean').describe('Mark as favorite'),
  'latitude?': type('number >= -90 & number <= 90').describe('Latitude coordinate'),
  'livePhotoVideoId?': type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .or('null')
    .describe('Live photo video ID'),
  'longitude?': type('number >= -180 & number <= 180').describe('Longitude coordinate'),
  'rating?': type('number.integer >= -1 & number.integer <= 5 | null').describe(
    'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
  ),
  'visibility?': AssetVisibilitySchema,
})

export type UpdateAssetDto = typeof UpdateAssetDtoSchema.infer

export const UpdateLibraryDtoSchema = type({
  'exclusionPatterns?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Exclusion patterns (max 128)'),
  'importPaths?': type('string[]').and(type('unknown[] <= 128')).describe('Import paths (max 128)'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Library name'),
})

export type UpdateLibraryDto = typeof UpdateLibraryDtoSchema.infer

export const UserAdminCreateDtoSchema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  'isAdmin?': type('boolean').describe('Grant admin privileges'),
  name: type('string | null').describe('User name'),
  'notify?': type('boolean').describe('Send notification email'),
  password: type('string').describe('User password'),
  'pinCode?': type(type('string').and(/^\d{6}$/))
    .or('null')
    .describe('PIN code'),
  'quotaSizeInBytes?': type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Storage quota in bytes'),
  'shouldChangePassword?': type('boolean').describe('Require password change on next login'),
  'storageLabel?': type('string | null').describe('Storage label'),
})

export type UserAdminCreateDto = typeof UserAdminCreateDtoSchema.infer

export const UserAdminDeleteDtoSchema = type({
  'force?': type('boolean').describe('Force delete even if user has assets'),
})

export type UserAdminDeleteDto = typeof UserAdminDeleteDtoSchema.infer

export const UserStatusSchema = type("'active' | 'removing' | 'deleted'").describe('User status')

export type UserStatus = typeof UserStatusSchema.infer

export const UserAdminResponseDtoSchema = type({
  avatarColor: UserAvatarColorSchema,
  clusterGroupId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Cluster group the user is a member of'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Creation date'),
  deletedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Deletion date'),
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  isAdmin: type('boolean').describe('Is admin user'),
  license: type(UserLicenseSchema).or('null'),
  name: type('string | null').describe('User name'),
  oauthId: type('string | null').describe('OAuth ID'),
  profileChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Profile change date'),
  profileImagePath: type('string | null').describe('Profile image path'),
  quotaSizeInBytes: type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Storage quota in bytes'),
  quotaUsageInBytes: type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Storage usage in bytes'),
  shouldChangePassword: type('boolean').describe('Require password change on next login'),
  status: UserStatusSchema,
  storageLabel: type('string | null').describe('Storage label'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Last update date'),
})

export type UserAdminResponseDto = typeof UserAdminResponseDtoSchema.infer

export const UserAdminUpdateDtoSchema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  'email?': type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  'isAdmin?': type('boolean').describe('Grant admin privileges'),
  'name?': type('string | null').describe('User name'),
  'password?': type('string').describe('User password'),
  'pinCode?': type(type('string').and(/^\d{6}$/))
    .or('null')
    .describe('PIN code'),
  'quotaSizeInBytes?': type(
    'number.integer >= 0 & number.integer <= 9007199254740991 | null',
  ).describe('Storage quota in bytes'),
  'shouldChangePassword?': type('boolean').describe('Require password change on next login'),
  'storageLabel?': type('string | null').describe('Storage label'),
})

export type UserAdminUpdateDto = typeof UserAdminUpdateDtoSchema.infer

export const UserConfigClipDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigClipDto = typeof UserConfigClipDtoSchema.infer

export const UserConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
  resolutions: type(HlsVideoResolutionSchema)
    .array()
    .describe('Resolutions to use for real-time HLS transcoding'),
  videoCodecs: type(VideoCodecSchema)
    .array()
    .describe('Video codecs to use for real-time HLS transcoding'),
})

export type UserConfigFFmpegRealtimeDto = typeof UserConfigFFmpegRealtimeDtoSchema.infer

export const UserConfigFFmpegDtoSchema = type({ realtime: UserConfigFFmpegRealtimeDtoSchema })

export type UserConfigFFmpegDto = typeof UserConfigFFmpegDtoSchema.infer

export const UserConfigGeneratedFullsizeImageDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigGeneratedFullsizeImageDto =
  typeof UserConfigGeneratedFullsizeImageDtoSchema.infer

export const UserConfigGeneratedImageDtoSchema = type({
  size: type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Size'),
})

export type UserConfigGeneratedImageDto = typeof UserConfigGeneratedImageDtoSchema.infer

export const UserConfigImageDtoSchema = type({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export type UserConfigImageDto = typeof UserConfigImageDtoSchema.infer

export const UserConfigDuplicateDetectionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigDuplicateDetectionDto = typeof UserConfigDuplicateDetectionDtoSchema.infer

export const UserConfigFacialRecognitionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  minFaces: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Minimum number of faces required for recognition',
  ),
})

export type UserConfigFacialRecognitionDto = typeof UserConfigFacialRecognitionDtoSchema.infer

export const UserConfigOcrDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigOcrDto = typeof UserConfigOcrDtoSchema.infer

export const UserConfigMachineLearningDtoSchema = type({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: type('boolean').describe('Enabled'),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export type UserConfigMachineLearningDto = typeof UserConfigMachineLearningDtoSchema.infer

export const UserConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type UserConfigMapDto = typeof UserConfigMapDtoSchema.infer

export const UserConfigSmtpDtoSchema = type({
  enabled: type('boolean').describe('Whether SMTP email notifications are enabled'),
})

export type UserConfigSmtpDto = typeof UserConfigSmtpDtoSchema.infer

export const UserConfigNotificationsDtoSchema = type({ smtp: UserConfigSmtpDtoSchema })

export type UserConfigNotificationsDto = typeof UserConfigNotificationsDtoSchema.infer

export const UserConfigOAuthDtoSchema = type({
  'accountManagementUrl?': type('string').describe('Account management URL'),
  autoLaunch: type('boolean').describe('Auto launch'),
  buttonText: type('string').describe('Button text'),
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigOAuthDto = typeof UserConfigOAuthDtoSchema.infer

export const UserConfigPasskeyDtoSchema = type({ enabled: type('boolean').describe('Enabled') })

export type UserConfigPasskeyDto = typeof UserConfigPasskeyDtoSchema.infer

export const UserConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigPasswordLoginDto = typeof UserConfigPasswordLoginDtoSchema.infer

export const UserConfigReverseGeocodingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigReverseGeocodingDto = typeof UserConfigReverseGeocodingDtoSchema.infer

export const UserConfigServerDtoSchema = type({
  externalDomain: type('string').describe('External domain'),
  loginPageMessage: type('string').describe('Login page message'),
  publicUsers: type('boolean').describe('Public users'),
})

export type UserConfigServerDto = typeof UserConfigServerDtoSchema.infer

export const UserConfigTrashDtoSchema = type({
  days: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('Days'),
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigTrashDto = typeof UserConfigTrashDtoSchema.infer

export const UserConfigUserDtoSchema = type({
  deleteDelay: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Delete delay',
  ),
})

export type UserConfigUserDto = typeof UserConfigUserDtoSchema.infer

export const UserConfigDtoSchema = type({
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
}).describe('Configuration properties that are visible to a logged user')

export type UserConfigDto = typeof UserConfigDtoSchema.infer

export const UserPreferencesResponseDtoSchema = type({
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

export type UserPreferencesResponseDto = typeof UserPreferencesResponseDtoSchema.infer

export const UserPreferencesUpdateDtoSchema = type({
  'albums?': AlbumsUpdateSchema,
  'avatar?': AvatarUpdateSchema,
  'cast?': CastUpdateSchema,
  'download?': DownloadUpdateSchema,
  'emailNotifications?': EmailNotificationsUpdateSchema,
  'folders?': FoldersUpdateSchema,
  'memories?': MemoriesUpdateSchema,
  'people?': PeopleUpdateSchema,
  'purchase?': PurchaseUpdateSchema,
  'ratings?': RatingsUpdateSchema,
  'recentlyAdded?': RecentlyAddedUpdateSchema,
  'sharedLinks?': SharedLinksUpdateSchema,
  'tags?': TagsUpdateSchema,
})

export type UserPreferencesUpdateDto = typeof UserPreferencesUpdateDtoSchema.infer

export const UserUpdateMeDtoSchema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  'email?': type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  'name?': type('string | null').describe('User name'),
})

export type UserUpdateMeDto = typeof UserUpdateMeDtoSchema.infer

export const ValidateAccessTokenResponseDtoSchema = type({
  authStatus: type('boolean').describe('Authentication status'),
})

export type ValidateAccessTokenResponseDto = typeof ValidateAccessTokenResponseDtoSchema.infer

export const ValidateLibraryDtoSchema = type({
  'exclusionPatterns?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Exclusion patterns (max 128)'),
  'importPaths?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Import paths to validate (max 128)'),
})

export type ValidateLibraryDto = typeof ValidateLibraryDtoSchema.infer

export const ValidateLibraryImportPathResponseDtoSchema = type({
  importPath: type('string').describe('Import path'),
  isValid: type('boolean').describe('Is valid'),
  'message?': type('string').describe('Validation message'),
})

export type ValidateLibraryImportPathResponseDto =
  typeof ValidateLibraryImportPathResponseDtoSchema.infer

export const ValidateLibraryResponseDtoSchema = type({
  'importPaths?': type(ValidateLibraryImportPathResponseDtoSchema)
    .array()
    .describe('Validation results for import paths'),
})

export type ValidateLibraryResponseDto = typeof ValidateLibraryResponseDtoSchema.infer

export const VersionCheckStateResponseDtoSchema = type({
  checkedAt: type('string | null').describe('Last check timestamp'),
  releaseVersion: type('string | null').describe('Release version'),
})

export type VersionCheckStateResponseDto = typeof VersionCheckStateResponseDtoSchema.infer

export const WorkflowStepDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type WorkflowStepDto = typeof WorkflowStepDtoSchema.infer

export const WorkflowCreateDtoSchema = type({
  'description?': type('string | null').describe('Workflow description'),
  'enabled?': type('boolean').describe('Workflow enabled'),
  'logging?': type('boolean').describe('Workflow logs run results'),
  'name?': type('string | null').describe('Workflow name'),
  'steps?': type(WorkflowStepDtoSchema).array(),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowCreateDto = typeof WorkflowCreateDtoSchema.infer

export const WorkflowResultSchema = type("'completed' | 'halted' | 'error'").describe(
  'Workflow run result',
)

export type WorkflowResult = typeof WorkflowResultSchema.infer

export const WorkflowLogEntryDtoSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Workflow run date/time'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Workflow log entry ID'),
  'lastStep?': type({
    index: type('number.integer > 0 & number.integer <= 9007199254740991').describe(
      'Index of the step in the workflow',
    ),
    method: type('string').describe('Method of the step'),
  }).describe('Last step ran, if the workflow ended early'),
  result: WorkflowResultSchema,
  'triggerDataId?': type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    )
    .describe('Workflow trigger data ID'),
})

export type WorkflowLogEntryDto = typeof WorkflowLogEntryDtoSchema.infer

export const WorkflowResponseDtoSchema = type({
  createdAt: type('string').describe('Creation date'),
  description: type('string | null').describe('Workflow description'),
  enabled: type('boolean').describe('Workflow enabled'),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Workflow ID'),
  logging: type('boolean').describe('Workflow logs run results'),
  name: type('string | null').describe('Workflow name'),
  steps: type(WorkflowStepDtoSchema).array().describe('Workflow steps'),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
  updatedAt: type('string').describe('Update date'),
})

export type WorkflowResponseDto = typeof WorkflowResponseDtoSchema.infer

export const WorkflowShareStepDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type WorkflowShareStepDto = typeof WorkflowShareStepDtoSchema.infer

export const WorkflowShareResponseDtoSchema = type({
  description: type('string | null').describe('Workflow description'),
  name: type('string | null').describe('Workflow name'),
  steps: type(WorkflowShareStepDtoSchema).array().describe('Workflow steps'),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowShareResponseDto = typeof WorkflowShareResponseDtoSchema.infer

export const WorkflowTriggerResponseDtoSchema = type({
  trigger: WorkflowTriggerSchema.describe('Trigger type'),
  types: type(WorkflowTypeSchema).array().describe('Workflow types'),
})

export type WorkflowTriggerResponseDto = typeof WorkflowTriggerResponseDtoSchema.infer

export const WorkflowUpdateDtoSchema = type({
  'description?': type('string | null').describe('Workflow description'),
  'enabled?': type('boolean').describe('Workflow enabled'),
  'logging?': type('boolean').describe('Workflow logs run results'),
  'name?': type('string | null').describe('Workflow name'),
  'steps?': type(WorkflowStepDtoSchema).array(),
  'trigger?': WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowUpdateDto = typeof WorkflowUpdateDtoSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  in: 'header',
  scheme: 'Bearer',
  type: 'http',
}
export const CookieSecurityScheme = { in: 'cookie', name: 'immich_access_token', type: 'apiKey' }

export const getActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      albumId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'assetId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'level?': ReactionLevelSchema,
      'type?': ReactionTypeSchema,
      'userId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ActivityResponseDtoSchema).array()['~standard'] },
})

export const postActivitiesHandler = defineHandler({
  json: { '~standard': ActivityCreateDtoSchema['~standard'] },
  response: { '~standard': ActivityResponseDtoSchema['~standard'] },
})

export const getActivitiesStatisticsHandler = defineHandler({
  query: {
    '~standard': type({
      albumId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'assetId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ActivityStatisticsResponseDtoSchema['~standard'] },
})

export const deleteActivitiesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postAdminAuthUnlinkAllHandler = defineHandler({})

export const getAdminConfigHandler = defineHandler({
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const putAdminConfigHandler = defineHandler({
  json: { '~standard': AdminConfigDtoSchema['~standard'] },
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const getAdminConfigDefaultsHandler = defineHandler({
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const getAdminConfigStorageTemplateHandler = defineHandler({
  response: { '~standard': StorageTemplateOptionsResponseDtoSchema['~standard'] },
})

export const postAdminConfigStorageTemplatePreviewHandler = defineHandler({
  json: { '~standard': StorageTemplatePreviewDtoSchema['~standard'] },
  response: { '~standard': StorageTemplatePreviewResponseDtoSchema['~standard'] },
})

export const getAdminDatabaseBackupsHandler = defineHandler({
  response: { '~standard': DatabaseBackupListResponseDtoSchema['~standard'] },
})

export const deleteAdminDatabaseBackupsHandler = defineHandler({
  json: { '~standard': DatabaseBackupDeleteDtoSchema['~standard'] },
})

export const postAdminDatabaseBackupsStartRestoreHandler = defineHandler({})

export const postAdminDatabaseBackupsUploadHandler = defineHandler({
  form: { '~standard': DatabaseBackupUploadDtoSchema['~standard'] },
})

export const getAdminDatabaseBackupsFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: type('string').and(/^[a-zA-Z0-9_\-.]+$/) })['~standard'] },
})

export const getAdminIntegrityReportHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 9007199254740991'),
      type: IntegrityReportSchema,
    })['~standard'],
  },
  response: { '~standard': IntegrityReportResponseDtoSchema['~standard'] },
})

export const deleteAdminIntegrityReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getAdminIntegrityReportIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getAdminIntegrityReportTypeCsvHandler = defineHandler({
  param: { '~standard': type({ type: IntegrityReportSchema })['~standard'] },
})

export const getAdminIntegritySummaryHandler = defineHandler({
  response: { '~standard': IntegrityReportSummaryResponseDtoSchema['~standard'] },
})

export const postAdminMaintenanceHandler = defineHandler({
  json: { '~standard': SetMaintenanceModeDtoSchema['~standard'] },
})

export const getAdminMaintenanceDetectInstallHandler = defineHandler({
  response: { '~standard': MaintenanceDetectInstallResponseDtoSchema['~standard'] },
})

export const postAdminMaintenanceLoginHandler = defineHandler({
  json: { '~standard': MaintenanceLoginDtoSchema['~standard'] },
  response: { '~standard': MaintenanceAuthDtoSchema['~standard'] },
})

export const getAdminMaintenanceStatusHandler = defineHandler({
  response: { '~standard': MaintenanceStatusResponseDtoSchema['~standard'] },
})

export const postAdminNotificationsHandler = defineHandler({
  json: { '~standard': NotificationCreateDtoSchema['~standard'] },
  response: { '~standard': NotificationDtoSchema['~standard'] },
})

export const postAdminNotificationsTemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': TemplateDtoSchema['~standard'] },
  response: { '~standard': TemplateResponseDtoSchema['~standard'] },
})

export const postAdminNotificationsTemplatesNamePreviewHandler = defineHandler({
  param: { '~standard': type({ name: EmailTemplateSchema })['~standard'] },
  json: { '~standard': TemplateDtoSchema['~standard'] },
})

export const postAdminNotificationsTestEmailHandler = defineHandler({
  json: { '~standard': AdminConfigSmtpDtoSchema['~standard'] },
  response: { '~standard': TestEmailResponseDtoSchema['~standard'] },
})

export const getAdminUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'withDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(UserAdminResponseDtoSchema).array()['~standard'] },
})

export const postAdminUsersHandler = defineHandler({
  json: { '~standard': UserAdminCreateDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getAdminUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const putAdminUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UserAdminUpdateDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const deleteAdminUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UserAdminDeleteDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getAdminUsersIdCalendarHeatmapHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': CalendarHeatmapTypeSchema,
    })['~standard'],
  },
  response: { '~standard': CalendarHeatmapResponseDtoSchema['~standard'] },
})

export const getAdminUsersIdPreferencesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UserPreferencesResponseDtoSchema['~standard'] },
})

export const putAdminUsersIdPreferencesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UserPreferencesUpdateDtoSchema['~standard'] },
  response: { '~standard': UserPreferencesResponseDtoSchema['~standard'] },
})

export const postAdminUsersIdRestoreHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getAdminUsersIdSessionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(SessionResponseDtoSchema).array()['~standard'] },
})

export const getAdminUsersIdStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'visibility?': AssetVisibilitySchema,
    })['~standard'],
  },
  response: { '~standard': AssetStatsResponseDtoSchema['~standard'] },
})

export const getAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      'assetId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isOwned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isShared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AlbumResponseDtoSchema).array()['~standard'] },
})

export const postAlbumsHandler = defineHandler({
  json: { '~standard': CreateAlbumDtoSchema['~standard'] },
  response: { '~standard': AlbumResponseDtoSchema['~standard'] },
})

export const putAlbumsAssetsHandler = defineHandler({
  json: { '~standard': AlbumsAddAssetsDtoSchema['~standard'] },
  response: { '~standard': AlbumsAddAssetsResponseDtoSchema['~standard'] },
})

export const getAlbumsStatisticsHandler = defineHandler({
  response: { '~standard': AlbumStatisticsResponseDtoSchema['~standard'] },
})

export const getAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  response: { '~standard': AlbumResponseDtoSchema['~standard'] },
})

export const deleteAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const patchAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateAlbumDtoSchema['~standard'] },
  response: { '~standard': AlbumResponseDtoSchema['~standard'] },
})

export const putAlbumsIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const deleteAlbumsIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const getAlbumsIdMapMarkersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  response: { '~standard': type(MapMarkerResponseDtoSchema).array()['~standard'] },
})

export const putAlbumsIdUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      userId: 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateAlbumUserDtoSchema['~standard'] },
})

export const deleteAlbumsIdUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      userId: 'string',
    })['~standard'],
  },
})

export const putAlbumsIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AddUsersDtoSchema['~standard'] },
  response: { '~standard': AlbumResponseDtoSchema['~standard'] },
})

export const getApiKeysHandler = defineHandler({
  response: { '~standard': type(ApiKeyResponseDtoSchema).array()['~standard'] },
})

export const postApiKeysHandler = defineHandler({
  json: { '~standard': ApiKeyCreateDtoSchema['~standard'] },
  response: { '~standard': ApiKeyCreateResponseDtoSchema['~standard'] },
})

export const getApiKeysMeHandler = defineHandler({
  response: { '~standard': ApiKeyResponseDtoSchema['~standard'] },
})

export const getApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyResponseDtoSchema['~standard'] },
})

export const putApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': ApiKeyUpdateDtoSchema['~standard'] },
  response: { '~standard': ApiKeyResponseDtoSchema['~standard'] },
})

export const deleteApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postApiKeysIdRotateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyCreateResponseDtoSchema['~standard'] },
})

export const getAssetFilesHandler = defineHandler({
  query: {
    '~standard': type({
      assetId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isEdited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isProgressive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTransparent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': AssetFileTypeSchema,
    })['~standard'],
  },
  response: { '~standard': type(AssetFileResponseDtoSchema).array()['~standard'] },
})

export const getAssetFilesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': AssetFileResponseDtoSchema['~standard'] },
})

export const deleteAssetFilesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getAssetFilesIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const putAssetsHandler = defineHandler({
  json: { '~standard': AssetBulkUpdateDtoSchema['~standard'] },
})

export const postAssetsHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-immich-checksum?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      assetData: type('File').describe('Asset file data'),
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991')
        .describe('Duration in milliseconds (for videos)'),
      fileCreatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .describe('File creation date'),
      fileModifiedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .describe('File modification date'),
      'filename?': type('string').describe('Filename'),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Mark as favorite'),
      'livePhotoVideoId?': type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .describe('Live photo video ID'),
      'metadata?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AssetMetadataUpsertItemDtoSchema).array(),
        )
        .describe('Asset metadata items'),
      'sidecarData?': type('File').describe('Sidecar file data'),
      'visibility?': AssetVisibilitySchema,
    })['~standard'],
  },
  response: { '~standard': AssetMediaResponseDtoSchema['~standard'] },
})

export const deleteAssetsHandler = defineHandler({
  json: { '~standard': AssetBulkDeleteDtoSchema['~standard'] },
})

export const postAssetsBulkUploadCheckHandler = defineHandler({
  json: { '~standard': AssetBulkUploadCheckDtoSchema['~standard'] },
  response: { '~standard': AssetBulkUploadCheckResponseDtoSchema['~standard'] },
})

export const putAssetsCopyHandler = defineHandler({
  json: { '~standard': AssetCopyDtoSchema['~standard'] },
})

export const postAssetsJobsHandler = defineHandler({
  json: { '~standard': AssetJobsDtoSchema['~standard'] },
})

export const putAssetsMetadataHandler = defineHandler({
  json: { '~standard': AssetMetadataBulkUpsertDtoSchema['~standard'] },
  response: { '~standard': type(AssetMetadataBulkResponseDtoSchema).array()['~standard'] },
})

export const deleteAssetsMetadataHandler = defineHandler({
  json: { '~standard': AssetMetadataBulkDeleteDtoSchema['~standard'] },
})

export const getAssetsStatisticsHandler = defineHandler({
  query: {
    '~standard': type({
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'visibility?': AssetVisibilitySchema,
    })['~standard'],
  },
  response: { '~standard': AssetStatsResponseDtoSchema['~standard'] },
})

export const getAssetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  response: { '~standard': AssetResponseDtoSchema['~standard'] },
})

export const putAssetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateAssetDtoSchema['~standard'] },
  response: { '~standard': AssetResponseDtoSchema['~standard'] },
})

export const getAssetsIdEditsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': AssetEditsResponseDtoSchema['~standard'] },
})

export const putAssetsIdEditsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetEditsCreateDtoSchema['~standard'] },
  response: { '~standard': AssetEditsResponseDtoSchema['~standard'] },
})

export const deleteAssetsIdEditsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getAssetsIdMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(AssetMetadataResponseDtoSchema).array()['~standard'] },
})

export const putAssetsIdMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetMetadataUpsertDtoSchema['~standard'] },
  response: { '~standard': type(AssetMetadataResponseDtoSchema).array()['~standard'] },
})

export const getAssetsIdMetadataKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      key: 'string',
    })['~standard'],
  },
  response: { '~standard': AssetMetadataResponseDtoSchema['~standard'] },
})

export const deleteAssetsIdMetadataKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      key: 'string',
    })['~standard'],
  },
})

export const getAssetsIdOcrHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(AssetOcrResponseDtoSchema).array()['~standard'] },
})

export const getAssetsIdOriginalHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      'slug?': 'string',
    })['~standard'],
  },
})

export const getAssetsIdThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      'size?': AssetMediaSizeSchema,
      'slug?': 'string',
    })['~standard'],
  },
})

export const getAssetsIdVideoPlaybackHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
})

export const getAssetsIdVideoStreamMainM3u8Handler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
})

export const deleteAssetsIdVideoStreamSessionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
})

export const getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8Handler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      variantIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-immich-hls-pos?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0'),
    })['~standard'],
  },
})

export const getAssetsIdVideoStreamSessionIdVariantIndexFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      filename: type('string').and(/^(init\.mp4|seg_\d+\.m4s)$/),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      sessionId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      variantIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-immich-hls-msn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
    })['~standard'],
  },
})

export const postAuthAdminSignUpHandler = defineHandler({
  json: { '~standard': SignUpDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const postAuthChangePasswordHandler = defineHandler({
  json: { '~standard': ChangePasswordDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const postAuthCodeHandler = defineHandler({
  json: { '~standard': AuthCodeCreateDtoSchema['~standard'] },
  response: { '~standard': AuthCodeResponseDtoSchema['~standard'] },
})

export const postAuthExchangeHandler = defineHandler({
  json: { '~standard': AuthCodeExchangeDtoSchema['~standard'] },
  response: { '~standard': LoginResponseDtoSchema['~standard'] },
})

export const postAuthLoginHandler = defineHandler({
  json: { '~standard': LoginCredentialDtoSchema['~standard'] },
  response: { '~standard': LoginResponseDtoSchema['~standard'] },
})

export const postAuthLogoutHandler = defineHandler({
  response: { '~standard': LogoutResponseDtoSchema['~standard'] },
})

export const putAuthPinCodeHandler = defineHandler({
  json: { '~standard': PinCodeChangeDtoSchema['~standard'] },
})

export const postAuthPinCodeHandler = defineHandler({
  json: { '~standard': PinCodeSetupDtoSchema['~standard'] },
})

export const deleteAuthPinCodeHandler = defineHandler({
  json: { '~standard': PinCodeResetDtoSchema['~standard'] },
})

export const postAuthSessionLockHandler = defineHandler({})

export const postAuthSessionUnlockHandler = defineHandler({
  json: { '~standard': SessionUnlockDtoSchema['~standard'] },
})

export const getAuthStatusHandler = defineHandler({
  response: { '~standard': AuthStatusResponseDtoSchema['~standard'] },
})

export const postAuthValidateTokenHandler = defineHandler({
  response: { '~standard': ValidateAccessTokenResponseDtoSchema['~standard'] },
})

export const getClusterGroupsRequestsHandler = defineHandler({
  response: { '~standard': type(ClusterGroupRequestResponseDtoSchema).array()['~standard'] },
})

export const deleteClusterGroupsRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postClusterGroupsRequestsIdAcceptHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postClusterGroupsIdLeaveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postClusterGroupsIdRegeneratePeopleHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getClusterGroupsIdRequestsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ClusterGroupRequestResponseDtoSchema).array()['~standard'] },
})

export const putClusterGroupsIdRequestsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': ClusterGroupRequestCreateDtoSchema['~standard'] },
  response: { '~standard': ClusterGroupRequestResponseDtoSchema['~standard'] },
})

export const getClusterGroupsIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(UserResponseDtoSchema).array()['~standard'] },
})

export const getConfigHandler = defineHandler({
  response: { '~standard': UserConfigDtoSchema['~standard'] },
})

export const getConfigDefaultsHandler = defineHandler({
  response: { '~standard': UserConfigDtoSchema['~standard'] },
})

export const postDownloadArchiveHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  json: { '~standard': DownloadArchiveDtoSchema['~standard'] },
})

export const postDownloadInfoHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  json: { '~standard': DownloadInfoDtoSchema['~standard'] },
  response: { '~standard': DownloadResponseDtoSchema['~standard'] },
})

export const getDuplicatesHandler = defineHandler({
  response: { '~standard': type(DuplicateResponseDtoSchema).array()['~standard'] },
})

export const deleteDuplicatesHandler = defineHandler({
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
})

export const postDuplicatesResolveHandler = defineHandler({
  json: { '~standard': DuplicateResolveDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const deleteDuplicatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getFacesHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(AssetFaceResponseDtoSchema).array()['~standard'] },
})

export const postFacesHandler = defineHandler({
  json: { '~standard': AssetFaceCreateDtoSchema['~standard'] },
})

export const putFacesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': FaceDtoSchema['~standard'] },
  response: { '~standard': PersonResponseDtoSchema['~standard'] },
})

export const deleteFacesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetFaceDeleteDtoSchema['~standard'] },
})

export const getJobsHandler = defineHandler({
  response: { '~standard': QueuesResponseLegacyDtoSchema['~standard'] },
})

export const postJobsHandler = defineHandler({
  json: { '~standard': JobCreateDtoSchema['~standard'] },
})

export const putJobsNameHandler = defineHandler({
  param: { '~standard': type({ name: QueueNameSchema })['~standard'] },
  json: { '~standard': QueueCommandDtoSchema['~standard'] },
  response: { '~standard': QueueResponseLegacyDtoSchema['~standard'] },
})

export const getLibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryResponseDtoSchema).array()['~standard'] },
})

export const postLibrariesHandler = defineHandler({
  json: { '~standard': CreateLibraryDtoSchema['~standard'] },
  response: { '~standard': LibraryResponseDtoSchema['~standard'] },
})

export const getLibrariesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': LibraryResponseDtoSchema['~standard'] },
})

export const putLibrariesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateLibraryDtoSchema['~standard'] },
  response: { '~standard': LibraryResponseDtoSchema['~standard'] },
})

export const deleteLibrariesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postLibrariesIdScanHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getLibrariesIdStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': LibraryStatsResponseDtoSchema['~standard'] },
})

export const postLibrariesIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': ValidateLibraryDtoSchema['~standard'] },
  response: { '~standard': ValidateLibraryResponseDtoSchema['~standard'] },
})

export const getMapMarkersHandler = defineHandler({
  query: {
    '~standard': type({
      'fileCreatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'fileCreatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'isArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withPartners?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withSharedAlbums?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MapMarkerResponseDtoSchema).array()['~standard'] },
})

export const getMapReverseGeocodeHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      lon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type(MapReverseGeocodeResponseDtoSchema).array()['~standard'] },
})

export const getMemoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'for?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isSaved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isUpcoming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': MemorySearchOrderSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9007199254740991'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9007199254740991'),
      'type?': MemoryTypeSchema,
    })['~standard'],
  },
  response: { '~standard': type(MemoryResponseDtoSchema).array()['~standard'] },
})

export const postMemoriesHandler = defineHandler({
  json: { '~standard': MemoryCreateDtoSchema['~standard'] },
  response: { '~standard': MemoryResponseDtoSchema['~standard'] },
})

export const getMemoriesStatisticsHandler = defineHandler({
  query: {
    '~standard': type({
      'for?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isSaved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isUpcoming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': MemorySearchOrderSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9007199254740991'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9007199254740991'),
      'type?': MemoryTypeSchema,
    })['~standard'],
  },
  response: { '~standard': MemoryStatisticsResponseDtoSchema['~standard'] },
})

export const getMemoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MemoryResponseDtoSchema['~standard'] },
})

export const putMemoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': MemoryUpdateDtoSchema['~standard'] },
  response: { '~standard': MemoryResponseDtoSchema['~standard'] },
})

export const deleteMemoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const putMemoriesIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const deleteMemoriesIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'level?': NotificationLevelSchema,
      'type?': NotificationTypeSchema,
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(NotificationDtoSchema).array()['~standard'] },
})

export const putNotificationsHandler = defineHandler({
  json: { '~standard': NotificationUpdateAllDtoSchema['~standard'] },
})

export const deleteNotificationsHandler = defineHandler({
  json: { '~standard': NotificationDeleteAllDtoSchema['~standard'] },
})

export const getNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationDtoSchema['~standard'] },
})

export const putNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationUpdateDtoSchema['~standard'] },
  response: { '~standard': NotificationDtoSchema['~standard'] },
})

export const deleteNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postOauthAuthorizeHandler = defineHandler({
  json: { '~standard': OAuthConfigDtoSchema['~standard'] },
  response: { '~standard': OAuthAuthorizeResponseDtoSchema['~standard'] },
})

export const postOauthBackchannelLogoutHandler = defineHandler({
  form: { '~standard': OAuthBackchannelLogoutDtoSchema['~standard'] },
})

export const postOauthCallbackHandler = defineHandler({
  json: { '~standard': OAuthCallbackDtoSchema['~standard'] },
  response: { '~standard': LoginResponseDtoSchema['~standard'] },
})

export const postOauthLinkHandler = defineHandler({
  json: { '~standard': OAuthCallbackDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getOauthMobileRedirectHandler = defineHandler({})

export const postOauthUnlinkHandler = defineHandler({
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getPartnersHandler = defineHandler({
  query: { '~standard': type({ direction: PartnerDirectionSchema })['~standard'] },
  response: { '~standard': type(PartnerResponseDtoSchema).array()['~standard'] },
})

export const postPartnersHandler = defineHandler({
  json: { '~standard': PartnerCreateDtoSchema['~standard'] },
  response: { '~standard': PartnerResponseDtoSchema['~standard'] },
})

export const putPartnersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': PartnerUpdateDtoSchema['~standard'] },
  response: { '~standard': PartnerResponseDtoSchema['~standard'] },
})

export const deletePartnersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getPasskeysHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(PasskeyResponseDtoSchema).array()['~standard'] },
})

export const postPasskeysAuthenticationFinishHandler = defineHandler({
  json: { '~standard': PasskeyAuthenticationFinishDtoSchema['~standard'] },
  response: { '~standard': LoginResponseDtoSchema['~standard'] },
})

export const postPasskeysAuthenticationStartHandler = defineHandler({
  response: { '~standard': PasskeyAuthenticationOptionsDtoSchema['~standard'] },
})

export const postPasskeysRegistrationFinishHandler = defineHandler({
  json: { '~standard': PasskeyRegistrationFinishDtoSchema['~standard'] },
  response: { '~standard': PasskeyResponseDtoSchema['~standard'] },
})

export const postPasskeysRegistrationStartHandler = defineHandler({
  response: { '~standard': PasskeyRegistrationOptionsDtoSchema['~standard'] },
})

export const getPasskeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PasskeyResponseDtoSchema['~standard'] },
})

export const deletePasskeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const patchPasskeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': PasskeyUpdateDtoSchema['~standard'] },
  response: { '~standard': PasskeyResponseDtoSchema['~standard'] },
})

export const getPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'closestAssetId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'closestPersonId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9007199254740991'),
      'sharedById?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'sharedWithId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'withHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PeopleResponseDtoSchema['~standard'] },
})

export const putPeopleHandler = defineHandler({
  json: { '~standard': PeopleUpdateDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const postPeopleHandler = defineHandler({
  json: { '~standard': PersonCreateDtoSchema['~standard'] },
  response: { '~standard': PersonResponseDtoSchema['~standard'] },
})

export const deletePeopleHandler = defineHandler({
  json: { '~standard': PeopleDeleteDtoSchema['~standard'] },
})

export const postPeopleMergeHandler = defineHandler({
  json: { '~standard': MergePersonDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const getPeopleUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'direction?': SharingDirectionSchema,
      'personId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'role?': PersonUserRoleSchema,
      'sharedById?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'sharedWithId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PersonUsersResponseDtoSchema['~standard'] },
})

export const putPeopleUsersHandler = defineHandler({
  json: { '~standard': PeopleUsersUpsertDtoSchema['~standard'] },
})

export const deletePeopleUsersHandler = defineHandler({
  json: { '~standard': PersonUsersDeleteDtoSchema['~standard'] },
})

export const getPeopleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PersonResponseDtoSchema['~standard'] },
})

export const putPeopleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': PersonUpdateDtoSchema['~standard'] },
  response: { '~standard': PersonResponseDtoSchema['~standard'] },
})

export const deletePeopleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': PersonDeleteDtoSchema['~standard'] },
})

export const postPeopleIdMergeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': MergePersonDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const putPeopleIdReassignHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetFaceUpdateDtoSchema['~standard'] },
  response: { '~standard': type(PersonResponseDtoSchema).array()['~standard'] },
})

export const getPeopleIdStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PersonStatisticsResponseDtoSchema['~standard'] },
})

export const getPeopleIdThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getPluginsHandler = defineHandler({
  query: {
    '~standard': type({
      'description?': 'string',
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'name?': 'string',
      'title?': 'string',
      'version?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PluginResponseDtoSchema).array()['~standard'] },
})

export const getPluginsMethodsHandler = defineHandler({
  query: {
    '~standard': type({
      'description?': 'string',
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'name?': 'string',
      'pluginName?': 'string',
      'pluginVersion?': 'string',
      'title?': 'string',
      'trigger?': WorkflowTriggerSchema,
      'type?': WorkflowTypeSchema,
    })['~standard'],
  },
  response: { '~standard': type(PluginMethodResponseDtoSchema).array()['~standard'] },
})

export const getPluginsTemplatesHandler = defineHandler({
  response: { '~standard': type(PluginTemplateResponseDtoSchema).array()['~standard'] },
})

export const getPluginsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PluginResponseDtoSchema['~standard'] },
})

export const getPublicConfigHandler = defineHandler({
  response: { '~standard': PublicConfigDtoSchema['~standard'] },
})

export const getPublicConfigDefaultsHandler = defineHandler({
  response: { '~standard': PublicConfigDtoSchema['~standard'] },
})

export const getQueuesHandler = defineHandler({
  response: { '~standard': type(QueueResponseDtoSchema).array()['~standard'] },
})

export const getQueuesNameHandler = defineHandler({
  param: { '~standard': type({ name: QueueNameSchema })['~standard'] },
  response: { '~standard': QueueResponseDtoSchema['~standard'] },
})

export const putQueuesNameHandler = defineHandler({
  param: { '~standard': type({ name: QueueNameSchema })['~standard'] },
  json: { '~standard': QueueUpdateDtoSchema['~standard'] },
  response: { '~standard': QueueResponseDtoSchema['~standard'] },
})

export const getQueuesNameJobsHandler = defineHandler({
  param: { '~standard': type({ name: QueueNameSchema })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueueJobStatusSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(QueueJobResponseDtoSchema).array()['~standard'] },
})

export const deleteQueuesNameJobsHandler = defineHandler({
  param: { '~standard': type({ name: QueueNameSchema })['~standard'] },
  json: { '~standard': QueueDeleteDtoSchema['~standard'] },
})

export const getSearchCitiesHandler = defineHandler({
  response: { '~standard': type(AssetResponseDtoSchema).array()['~standard'] },
})

export const getSearchExploreHandler = defineHandler({
  response: { '~standard': type(SearchExploreResponseDtoSchema).array()['~standard'] },
})

export const postSearchLargeAssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'albumIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ).array(),
      ),
      'city?': 'string | null',
      'country?': 'string | null',
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'isEncoded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isMotion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isNotInAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isOffline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lensModel?': 'string | null',
      'libraryId?': type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ).or('null'),
      'make?': 'string | null',
      'minFileSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      'model?': 'string | null',
      'ocr?': 'string',
      'personIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ).array(),
      ),
      'rating?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 5'),
        ).or('null'),
      ),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'state?': 'string | null',
      'tagIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string.uuid').and(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      'takenAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'takenBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'trashedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'trashedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'type?': AssetTypeEnumSchema,
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'visibility?': AssetVisibilitySchema,
      'withDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withExif?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AssetResponseDtoSchema).array()['~standard'] },
})

export const postSearchMetadataHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  json: { '~standard': MetadataSearchDtoSchema['~standard'] },
  response: { '~standard': SearchResponseDtoSchema['~standard'] },
})

export const getSearchPersonHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'withHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PersonResponseDtoSchema).array()['~standard'] },
})

export const getSearchPlacesHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type(PlacesResponseDtoSchema).array()['~standard'] },
})

export const postSearchRandomHandler = defineHandler({
  json: { '~standard': RandomSearchDtoSchema['~standard'] },
  response: { '~standard': type(AssetResponseDtoSchema).array()['~standard'] },
})

export const postSearchSmartHandler = defineHandler({
  json: { '~standard': SmartSearchDtoSchema['~standard'] },
  response: { '~standard': SearchResponseDtoSchema['~standard'] },
})

export const postSearchStatisticsHandler = defineHandler({
  json: { '~standard': StatisticsSearchDtoSchema['~standard'] },
  response: { '~standard': SearchStatisticsResponseDtoSchema['~standard'] },
})

export const getSearchSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': 'string',
      'includeNull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lensModel?': 'string',
      'make?': 'string',
      'model?': 'string',
      'state?': 'string',
      type: SearchSuggestionTypeSchema,
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getServerAboutHandler = defineHandler({
  response: { '~standard': ServerAboutResponseDtoSchema['~standard'] },
})

export const getServerApkLinksHandler = defineHandler({
  response: { '~standard': ServerApkLinksDtoSchema['~standard'] },
})

export const getServerConfigHandler = defineHandler({
  response: { '~standard': ServerConfigDtoSchema['~standard'] },
})

export const getServerFeaturesHandler = defineHandler({
  response: { '~standard': ServerFeaturesDtoSchema['~standard'] },
})

export const getServerLicenseHandler = defineHandler({
  response: { '~standard': UserLicenseSchema['~standard'] },
})

export const putServerLicenseHandler = defineHandler({
  json: { '~standard': LicenseKeyDtoSchema['~standard'] },
  response: { '~standard': UserLicenseSchema['~standard'] },
})

export const deleteServerLicenseHandler = defineHandler({})

export const getServerMediaTypesHandler = defineHandler({
  response: { '~standard': ServerMediaTypesResponseDtoSchema['~standard'] },
})

export const getServerPingHandler = defineHandler({
  response: { '~standard': ServerPingResponseSchema['~standard'] },
})

export const getServerStatisticsHandler = defineHandler({
  response: { '~standard': ServerStatsResponseDtoSchema['~standard'] },
})

export const getServerStorageHandler = defineHandler({
  response: { '~standard': ServerStorageResponseDtoSchema['~standard'] },
})

export const getServerVersionHandler = defineHandler({
  response: { '~standard': ServerVersionResponseDtoSchema['~standard'] },
})

export const getServerVersionCheckHandler = defineHandler({
  response: { '~standard': VersionCheckStateResponseDtoSchema['~standard'] },
})

export const getServerVersionHistoryHandler = defineHandler({
  response: { '~standard': type(ServerVersionHistoryResponseDtoSchema).array()['~standard'] },
})

export const getSessionsHandler = defineHandler({
  response: { '~standard': type(SessionResponseDtoSchema).array()['~standard'] },
})

export const postSessionsHandler = defineHandler({
  json: { '~standard': SessionCreateDtoSchema['~standard'] },
  response: { '~standard': SessionCreateResponseDtoSchema['~standard'] },
})

export const deleteSessionsHandler = defineHandler({})

export const putSessionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': SessionUpdateDtoSchema['~standard'] },
  response: { '~standard': SessionResponseDtoSchema['~standard'] },
})

export const deleteSessionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const postSessionsIdLockHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getSharedLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'albumId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(SharedLinkResponseDtoSchema).array()['~standard'] },
})

export const postSharedLinksHandler = defineHandler({
  json: { '~standard': SharedLinkCreateDtoSchema['~standard'] },
  response: { '~standard': SharedLinkResponseDtoSchema['~standard'] },
})

export const postSharedLinksLoginHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  json: { '~standard': SharedLinkLoginDtoSchema['~standard'] },
  response: { '~standard': SharedLinkResponseDtoSchema['~standard'] },
})

export const getSharedLinksMeHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string', 'slug?': 'string' })['~standard'] },
  response: { '~standard': SharedLinkResponseDtoSchema['~standard'] },
})

export const getSharedLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SharedLinkResponseDtoSchema['~standard'] },
})

export const deleteSharedLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const patchSharedLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': SharedLinkEditDtoSchema['~standard'] },
  response: { '~standard': SharedLinkResponseDtoSchema['~standard'] },
})

export const putSharedLinksIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetIdsDtoSchema['~standard'] },
  response: { '~standard': type(AssetIdsResponseDtoSchema).array()['~standard'] },
})

export const deleteSharedLinksIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': AssetIdsDtoSchema['~standard'] },
  response: { '~standard': type(AssetIdsResponseDtoSchema).array()['~standard'] },
})

export const getStacksHandler = defineHandler({
  query: {
    '~standard': type({
      'primaryAssetId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(StackResponseDtoSchema).array()['~standard'] },
})

export const postStacksHandler = defineHandler({
  json: { '~standard': StackCreateDtoSchema['~standard'] },
  response: { '~standard': StackResponseDtoSchema['~standard'] },
})

export const deleteStacksHandler = defineHandler({
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
})

export const getStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StackResponseDtoSchema['~standard'] },
})

export const putStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': StackUpdateDtoSchema['~standard'] },
  response: { '~standard': StackResponseDtoSchema['~standard'] },
})

export const deleteStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const deleteStacksIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getSyncAckHandler = defineHandler({
  response: { '~standard': type(SyncAckDtoSchema).array()['~standard'] },
})

export const postSyncAckHandler = defineHandler({
  json: { '~standard': SyncAckSetDtoSchema['~standard'] },
})

export const deleteSyncAckHandler = defineHandler({
  json: { '~standard': SyncAckDeleteDtoSchema['~standard'] },
})

export const postSyncStreamHandler = defineHandler({
  json: { '~standard': SyncStreamDtoSchema['~standard'] },
})

export const getSystemConfigHandler = defineHandler({
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const putSystemConfigHandler = defineHandler({
  json: { '~standard': AdminConfigDtoSchema['~standard'] },
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const getSystemConfigDefaultsHandler = defineHandler({
  response: { '~standard': AdminConfigDtoSchema['~standard'] },
})

export const getSystemConfigStorageTemplateOptionsHandler = defineHandler({
  response: { '~standard': SystemConfigTemplateStorageOptionDtoSchema['~standard'] },
})

export const getSystemMetadataAdminOnboardingHandler = defineHandler({
  response: { '~standard': AdminOnboardingUpdateDtoSchema['~standard'] },
})

export const postSystemMetadataAdminOnboardingHandler = defineHandler({
  json: { '~standard': AdminOnboardingUpdateDtoSchema['~standard'] },
})

export const getSystemMetadataReverseGeocodingStateHandler = defineHandler({
  response: { '~standard': ReverseGeocodingStateResponseDtoSchema['~standard'] },
})

export const getSystemMetadataVersionCheckStateHandler = defineHandler({
  response: { '~standard': VersionCheckStateResponseDtoSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  response: { '~standard': type(TagResponseDtoSchema).array()['~standard'] },
})

export const putTagsHandler = defineHandler({
  json: { '~standard': TagUpsertDtoSchema['~standard'] },
  response: { '~standard': type(TagResponseDtoSchema).array()['~standard'] },
})

export const postTagsHandler = defineHandler({
  json: { '~standard': TagCreateDtoSchema['~standard'] },
  response: { '~standard': TagResponseDtoSchema['~standard'] },
})

export const putTagsAssetsHandler = defineHandler({
  json: { '~standard': TagBulkAssetsDtoSchema['~standard'] },
  response: { '~standard': TagBulkAssetsResponseDtoSchema['~standard'] },
})

export const getTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': TagResponseDtoSchema['~standard'] },
})

export const putTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': TagUpdateDtoSchema['~standard'] },
  response: { '~standard': TagResponseDtoSchema['~standard'] },
})

export const deleteTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const putTagsIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const deleteTagsIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': type(BulkIdResponseDtoSchema).array()['~standard'] },
})

export const getTimelineBucketHandler = defineHandler({
  query: {
    '~standard': type({
      'albumId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'bbox?': 'string',
      'hasCoordinates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      'order?': AssetOrderSchema,
      'orderBy?': AssetOrderBySchema,
      'personId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'slug?': 'string',
      'tagId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      timeBucket: 'string',
      'userId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'visibility?': AssetVisibilitySchema,
      'withCoordinates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withPartners?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withStacked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TimeBucketAssetResponseDtoSchema['~standard'] },
})

export const getTimelineBucketsHandler = defineHandler({
  query: {
    '~standard': type({
      'albumId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'bbox?': 'string',
      'hasCoordinates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      'order?': AssetOrderSchema,
      'orderBy?': AssetOrderBySchema,
      'personId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'slug?': 'string',
      'tagId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'userId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'visibility?': AssetVisibilitySchema,
      'withCoordinates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withPartners?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withStacked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TimeBucketsResponseDtoSchema).array()['~standard'] },
})

export const postTrashEmptyHandler = defineHandler({
  response: { '~standard': TrashResponseDtoSchema['~standard'] },
})

export const postTrashRestoreHandler = defineHandler({
  response: { '~standard': TrashResponseDtoSchema['~standard'] },
})

export const postTrashRestoreAssetsHandler = defineHandler({
  json: { '~standard': BulkIdsDtoSchema['~standard'] },
  response: { '~standard': TrashResponseDtoSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  response: { '~standard': type(UserResponseDtoSchema).array()['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const putUsersMeHandler = defineHandler({
  json: { '~standard': UserUpdateMeDtoSchema['~standard'] },
  response: { '~standard': UserAdminResponseDtoSchema['~standard'] },
})

export const getUsersMeCalendarHeatmapHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': CalendarHeatmapTypeSchema,
    })['~standard'],
  },
  response: { '~standard': CalendarHeatmapResponseDtoSchema['~standard'] },
})

export const getUsersMeLicenseHandler = defineHandler({
  response: { '~standard': UserLicenseSchema['~standard'] },
})

export const putUsersMeLicenseHandler = defineHandler({
  json: { '~standard': LicenseKeyDtoSchema['~standard'] },
  response: { '~standard': UserLicenseSchema['~standard'] },
})

export const deleteUsersMeLicenseHandler = defineHandler({})

export const getUsersMeOnboardingHandler = defineHandler({
  response: { '~standard': OnboardingResponseDtoSchema['~standard'] },
})

export const putUsersMeOnboardingHandler = defineHandler({
  json: { '~standard': OnboardingDtoSchema['~standard'] },
  response: { '~standard': OnboardingResponseDtoSchema['~standard'] },
})

export const deleteUsersMeOnboardingHandler = defineHandler({})

export const getUsersMePreferencesHandler = defineHandler({
  response: { '~standard': UserPreferencesResponseDtoSchema['~standard'] },
})

export const putUsersMePreferencesHandler = defineHandler({
  json: { '~standard': UserPreferencesUpdateDtoSchema['~standard'] },
  response: { '~standard': UserPreferencesResponseDtoSchema['~standard'] },
})

export const postUsersProfileImageHandler = defineHandler({
  form: { '~standard': CreateProfileImageDtoSchema['~standard'] },
  response: { '~standard': CreateProfileImageResponseDtoSchema['~standard'] },
})

export const deleteUsersProfileImageHandler = defineHandler({})

export const getUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UserResponseDtoSchema['~standard'] },
})

export const getUsersIdProfileImageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getViewFolderHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': type(AssetResponseDtoSchema).array()['~standard'] },
})

export const getViewFolderUniquePathsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'description?': 'string',
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'trigger?': WorkflowTriggerSchema,
    })['~standard'],
  },
  response: { '~standard': type(WorkflowResponseDtoSchema).array()['~standard'] },
})

export const postWorkflowsHandler = defineHandler({
  json: { '~standard': WorkflowCreateDtoSchema['~standard'] },
  response: { '~standard': WorkflowResponseDtoSchema['~standard'] },
})

export const getWorkflowsTriggersHandler = defineHandler({
  response: { '~standard': type(WorkflowTriggerResponseDtoSchema).array()['~standard'] },
})

export const getWorkflowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowResponseDtoSchema['~standard'] },
})

export const putWorkflowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  json: { '~standard': WorkflowUpdateDtoSchema['~standard'] },
  response: { '~standard': WorkflowResponseDtoSchema['~standard'] },
})

export const deleteWorkflowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getWorkflowsIdLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 9007199254740991'),
      'result?': WorkflowResultSchema,
    })['~standard'],
  },
  response: { '~standard': type(WorkflowLogEntryDtoSchema).array()['~standard'] },
})

export const getWorkflowsIdShareHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowShareResponseDtoSchema['~standard'] },
})
