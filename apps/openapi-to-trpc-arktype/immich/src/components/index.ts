import { type } from 'arktype'

export const ReactionTypeSchema = type("'comment' | 'like'").describe('Reaction type')

export type ReactionTypeSchema = typeof ReactionTypeSchema.infer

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

export type ActivityCreateDtoSchema = typeof ActivityCreateDtoSchema.infer

export const UserAvatarColorSchema = type(
  "'primary' | 'pink' | 'red' | 'yellow' | 'blue' | 'green' | 'purple' | 'orange' | 'gray' | 'amber'",
).describe('User avatar color')

export type UserAvatarColorSchema = typeof UserAvatarColorSchema.infer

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

export type UserResponseDtoSchema = typeof UserResponseDtoSchema.infer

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

export type ActivityResponseDtoSchema = typeof ActivityResponseDtoSchema.infer

export const ActivityStatisticsResponseDtoSchema = type({
  comments: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of comments',
  ),
  likes: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of likes',
  ),
})

export type ActivityStatisticsResponseDtoSchema = typeof ActivityStatisticsResponseDtoSchema.infer

export const AlbumUserRoleSchema = type("'editor' | 'owner' | 'viewer'").describe('Album user role')

export type AlbumUserRoleSchema = typeof AlbumUserRoleSchema.infer

export const AlbumUserAddDtoSchema = type({
  'role?': AlbumUserRoleSchema.describe('Album user role'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type AlbumUserAddDtoSchema = typeof AlbumUserAddDtoSchema.infer

export const AddUsersDtoSchema = type({
  albumUsers: type(type(AlbumUserAddDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Album users to add'),
})

export type AddUsersDtoSchema = typeof AddUsersDtoSchema.infer

export const AdminConfigDatabaseBackupDtoSchema = type({
  cronExpression: type('string').describe('Cron expression'),
  enabled: type('boolean').describe('Enabled'),
  keepLastAmount: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Keep last amount',
  ),
})

export type AdminConfigDatabaseBackupDtoSchema = typeof AdminConfigDatabaseBackupDtoSchema.infer

export const AdminConfigBackupsDtoSchema = type({
  'beta?': type('boolean').describe('Whether the backups feature is enabled'),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export type AdminConfigBackupsDtoSchema = typeof AdminConfigBackupsDtoSchema.infer

export const AdminConfigClipDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  modelName: type('string').describe('Name of the model to use'),
})

export type AdminConfigClipDtoSchema = typeof AdminConfigClipDtoSchema.infer

export const TranscodeHWAccelSchema = type(
  "'nvenc' | 'qsv' | 'vaapi' | 'rkmpp' | 'disabled'",
).describe('Transcode hardware acceleration')

export type TranscodeHWAccelSchema = typeof TranscodeHWAccelSchema.infer

export const AudioCodecSchema = type("'mp3' | 'aac' | 'opus' | 'pcm_s16le'").describe(
  'Target audio codec',
)

export type AudioCodecSchema = typeof AudioCodecSchema.infer

export const VideoContainerSchema = type("'mov' | 'mp4' | 'ogg' | 'webm'").describe(
  'Accepted video containers',
)

export type VideoContainerSchema = typeof VideoContainerSchema.infer

export const VideoCodecSchema = type("'h264' | 'hevc' | 'vp9' | 'av1'").describe(
  'Target video codec',
)

export type VideoCodecSchema = typeof VideoCodecSchema.infer

export const CQModeSchema = type("'auto' | 'cqp' | 'icq'").describe('CQ mode')

export type CQModeSchema = typeof CQModeSchema.infer

export const HlsVideoResolutionSchema = type('480 | 720 | 1080 | 1440 | 2160').describe(
  'HLS video resolution',
)

export type HlsVideoResolutionSchema = typeof HlsVideoResolutionSchema.infer

export const AdminConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
  resolutions: type(HlsVideoResolutionSchema)
    .array()
    .describe('Resolutions to use for real-time HLS transcoding'),
  videoCodecs: type(VideoCodecSchema)
    .array()
    .describe('Video codecs to use for real-time HLS transcoding'),
})

export type AdminConfigFFmpegRealtimeDtoSchema = typeof AdminConfigFFmpegRealtimeDtoSchema.infer

export const ToneMappingSchema = type("'hable' | 'mobius' | 'reinhard' | 'disabled'").describe(
  'Tone mapping',
)

export type ToneMappingSchema = typeof ToneMappingSchema.infer

export const TranscodePolicySchema = type(
  "'all' | 'optimal' | 'bitrate' | 'required' | 'disabled'",
).describe('Transcode policy')

export type TranscodePolicySchema = typeof TranscodePolicySchema.infer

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

export type AdminConfigFFmpegDtoSchema = typeof AdminConfigFFmpegDtoSchema.infer

export const ColorspaceSchema = type("'srgb' | 'p3'").describe('Colorspace')

export type ColorspaceSchema = typeof ColorspaceSchema.infer

export const ImageEffortSchema = type("'low' | 'medium' | 'high' | 'max'").describe('Image effort')

export type ImageEffortSchema = typeof ImageEffortSchema.infer

export const ImageFormatSchema = type("'jpeg' | 'jxl' | 'webp'").describe('Image format')

export type ImageFormatSchema = typeof ImageFormatSchema.infer

export const AdminConfigGeneratedFullsizeImageDtoSchema = type({
  effort: ImageEffortSchema,
  enabled: type('boolean').describe('Enabled'),
  format: ImageFormatSchema,
  'progressive?': type('boolean').describe('Progressive'),
  quality: type('number.integer >= 1 & number.integer <= 100').describe('Quality'),
})

export type AdminConfigGeneratedFullsizeImageDtoSchema =
  typeof AdminConfigGeneratedFullsizeImageDtoSchema.infer

export const AdminConfigGeneratedImageDtoSchema = type({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  'progressive?': type('boolean').describe('Progressive'),
  quality: type('number.integer >= 1 & number.integer <= 100').describe('Quality'),
  size: type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Size'),
})

export type AdminConfigGeneratedImageDtoSchema = typeof AdminConfigGeneratedImageDtoSchema.infer

export const AdminConfigImageDtoSchema = type({
  colorspace: ColorspaceSchema,
  extractEmbedded: type('boolean').describe('Extract embedded'),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export type AdminConfigImageDtoSchema = typeof AdminConfigImageDtoSchema.infer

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

export type AdminConfigIntegrityChecksumJobDtoSchema =
  typeof AdminConfigIntegrityChecksumJobDtoSchema.infer

export const AdminConfigIntegrityJobDtoSchema = type({
  cronExpression: type('string').describe(
    'Cron expression for when the integrity check should run',
  ),
  enabled: type('boolean').describe('Enabled'),
}).describe('Integrity job config')

export type AdminConfigIntegrityJobDtoSchema = typeof AdminConfigIntegrityJobDtoSchema.infer

export const AdminConfigIntegrityChecksDtoSchema = type({
  checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
  missingFiles: AdminConfigIntegrityJobDtoSchema,
  untrackedFiles: AdminConfigIntegrityJobDtoSchema,
}).describe('Integrity checks config')

export type AdminConfigIntegrityChecksDtoSchema = typeof AdminConfigIntegrityChecksDtoSchema.infer

export const AdminConfigJobSettingsDtoSchema = type({
  concurrency: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Concurrency',
  ),
})

export type AdminConfigJobSettingsDtoSchema = typeof AdminConfigJobSettingsDtoSchema.infer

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

export type AdminConfigJobDtoSchema = typeof AdminConfigJobDtoSchema.infer

export const AdminConfigLibraryScanDtoSchema = type({
  cronExpression: type('string').describe('Cron expression'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigLibraryScanDtoSchema = typeof AdminConfigLibraryScanDtoSchema.infer

export const AdminConfigLibraryWatchDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigLibraryWatchDtoSchema = typeof AdminConfigLibraryWatchDtoSchema.infer

export const AdminConfigLibraryDtoSchema = type({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export type AdminConfigLibraryDtoSchema = typeof AdminConfigLibraryDtoSchema.infer

export const LogLevelSchema = type(
  "'verbose' | 'debug' | 'log' | 'warn' | 'error' | 'fatal'",
).describe('Log level')

export type LogLevelSchema = typeof LogLevelSchema.infer

export const AdminConfigLoggingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  level: LogLevelSchema,
})

export type AdminConfigLoggingDtoSchema = typeof AdminConfigLoggingDtoSchema.infer

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  interval: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  timeout: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
})

export type AdminConfigMachineLearningAvailabilityChecksDtoSchema =
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema.infer

export const AdminConfigDuplicateDetectionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  maxDistance: type('number >= 0.001 & number <= 0.1').describe(
    'Maximum distance threshold for duplicate detection',
  ),
})

export type AdminConfigDuplicateDetectionDtoSchema =
  typeof AdminConfigDuplicateDetectionDtoSchema.infer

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

export type AdminConfigFacialRecognitionDtoSchema =
  typeof AdminConfigFacialRecognitionDtoSchema.infer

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

export type AdminConfigOcrDtoSchema = typeof AdminConfigOcrDtoSchema.infer

export const AdminConfigMachineLearningDtoSchema = type({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: type('boolean').describe('Enabled'),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: type('string[]').and(type('unknown[] >= 1')).describe('ML service URLs'),
})

export type AdminConfigMachineLearningDtoSchema = typeof AdminConfigMachineLearningDtoSchema.infer

export const AdminConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type AdminConfigMapDtoSchema = typeof AdminConfigMapDtoSchema.infer

export const AdminConfigFacesDtoSchema = type({ import: type('boolean').describe('Import') })

export type AdminConfigFacesDtoSchema = typeof AdminConfigFacesDtoSchema.infer

export const AdminConfigMetadataDtoSchema = type({ faces: AdminConfigFacesDtoSchema })

export type AdminConfigMetadataDtoSchema = typeof AdminConfigMetadataDtoSchema.infer

export const ReleaseChannelSchema = type("'stable' | 'releaseCandidate'").describe(
  'Release channel',
)

export type ReleaseChannelSchema = typeof ReleaseChannelSchema.infer

export const AdminConfigNewVersionCheckDtoSchema = type({
  channel: ReleaseChannelSchema,
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigNewVersionCheckDtoSchema = typeof AdminConfigNewVersionCheckDtoSchema.infer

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

export type AdminConfigNightlyTasksDtoSchema = typeof AdminConfigNightlyTasksDtoSchema.infer

export const AdminConfigSmtpTransportDtoSchema = type({
  host: type('string').describe('SMTP server hostname'),
  ignoreCert: type('boolean').describe('Whether to ignore SSL certificate errors'),
  password: type('string').describe('SMTP password'),
  port: type('number.integer >= 0 & number.integer <= 65535').describe('SMTP server port'),
  secure: type('boolean').describe('Whether to use secure connection (TLS/SSL)'),
  username: type('string').describe('SMTP username'),
})

export type AdminConfigSmtpTransportDtoSchema = typeof AdminConfigSmtpTransportDtoSchema.infer

export const AdminConfigSmtpDtoSchema = type({
  enabled: type('boolean').describe('Whether SMTP email notifications are enabled'),
  from: type('string').describe('Email address to send from'),
  replyTo: type('string').describe('Email address for replies'),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export type AdminConfigSmtpDtoSchema = typeof AdminConfigSmtpDtoSchema.infer

export const AdminConfigNotificationsDtoSchema = type({ smtp: AdminConfigSmtpDtoSchema })

export type AdminConfigNotificationsDtoSchema = typeof AdminConfigNotificationsDtoSchema.infer

export const OAuthTokenEndpointAuthMethodSchema = type(
  "'client_secret_post' | 'client_secret_basic'",
).describe('OAuth token endpoint auth method')

export type OAuthTokenEndpointAuthMethodSchema = typeof OAuthTokenEndpointAuthMethodSchema.infer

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

export type AdminConfigOAuthDtoSchema = typeof AdminConfigOAuthDtoSchema.infer

export const AdminConfigPasskeyDtoSchema = type({
  additionalDomains: type('string.url[]').describe('Additional domains'),
  domain: type('string.url | null').describe('Passkey domain'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigPasskeyDtoSchema = typeof AdminConfigPasskeyDtoSchema.infer

export const AdminConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigPasswordLoginDtoSchema = typeof AdminConfigPasswordLoginDtoSchema.infer

export const AdminConfigReverseGeocodingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigReverseGeocodingDtoSchema = typeof AdminConfigReverseGeocodingDtoSchema.infer

export const AdminConfigServerDtoSchema = type({
  externalDomain: type('string').describe('External domain'),
  loginPageMessage: type('string').describe('Login page message'),
  publicUsers: type('boolean').describe('Public users'),
})

export type AdminConfigServerDtoSchema = typeof AdminConfigServerDtoSchema.infer

export const AdminConfigStorageTemplateDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
  hashVerificationEnabled: type('boolean').describe('Hash verification enabled'),
  template: type('string').describe('Template'),
})

export type AdminConfigStorageTemplateDtoSchema = typeof AdminConfigStorageTemplateDtoSchema.infer

export const AdminConfigTemplateEmailsDtoSchema = type({
  albumInviteTemplate: type('string').describe('Album invite template'),
  albumUpdateTemplate: type('string').describe('Album update template'),
  welcomeTemplate: type('string').describe('Welcome template'),
})

export type AdminConfigTemplateEmailsDtoSchema = typeof AdminConfigTemplateEmailsDtoSchema.infer

export const AdminConfigTemplatesDtoSchema = type({ email: AdminConfigTemplateEmailsDtoSchema })

export type AdminConfigTemplatesDtoSchema = typeof AdminConfigTemplatesDtoSchema.infer

export const AdminConfigThemeDtoSchema = type({
  customCss: type('string').describe('Custom CSS for theming'),
})

export type AdminConfigThemeDtoSchema = typeof AdminConfigThemeDtoSchema.infer

export const AdminConfigTrashDtoSchema = type({
  days: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('Days'),
  enabled: type('boolean').describe('Enabled'),
})

export type AdminConfigTrashDtoSchema = typeof AdminConfigTrashDtoSchema.infer

export const AdminConfigUserDtoSchema = type({
  deleteDelay: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Delete delay',
  ),
})

export type AdminConfigUserDtoSchema = typeof AdminConfigUserDtoSchema.infer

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

export type AdminConfigDtoSchema = typeof AdminConfigDtoSchema.infer

export const AdminOnboardingUpdateDtoSchema = type({
  isOnboarded: type('boolean').describe('Is admin onboarded'),
})

export type AdminOnboardingUpdateDtoSchema = typeof AdminOnboardingUpdateDtoSchema.infer

export const AlbumUserResponseDtoSchema = type({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export type AlbumUserResponseDtoSchema = typeof AlbumUserResponseDtoSchema.infer

export const ContributorCountResponseDtoSchema = type({
  assetCount: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets contributed',
  ),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type ContributorCountResponseDtoSchema = typeof ContributorCountResponseDtoSchema.infer

export const AssetOrderSchema = type("'asc' | 'desc'").describe('Asset sort order')

export type AssetOrderSchema = typeof AssetOrderSchema.infer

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

export type AlbumResponseDtoSchema = typeof AlbumResponseDtoSchema.infer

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

export type AlbumStatisticsResponseDtoSchema = typeof AlbumStatisticsResponseDtoSchema.infer

export const AlbumUserCreateDtoSchema = type({
  role: AlbumUserRoleSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type AlbumUserCreateDtoSchema = typeof AlbumUserCreateDtoSchema.infer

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

export type AlbumsAddAssetsDtoSchema = typeof AlbumsAddAssetsDtoSchema.infer

export const BulkIdErrorReasonSchema = type(
  "'duplicate' | 'no_permission' | 'not_found' | 'unknown' | 'validation'",
).describe('Error reason')

export type BulkIdErrorReasonSchema = typeof BulkIdErrorReasonSchema.infer

export const AlbumsAddAssetsResponseDtoSchema = type({
  'error?': BulkIdErrorReasonSchema,
  success: type('boolean').describe('Operation success'),
})

export type AlbumsAddAssetsResponseDtoSchema = typeof AlbumsAddAssetsResponseDtoSchema.infer

export const AlbumsResponseSchema = type({ defaultAssetOrder: AssetOrderSchema })

export type AlbumsResponseSchema = typeof AlbumsResponseSchema.infer

export const AlbumsUpdateSchema = type({ 'defaultAssetOrder?': AssetOrderSchema }).describe(
  'Album preferences',
)

export type AlbumsUpdateSchema = typeof AlbumsUpdateSchema.infer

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

export type PermissionSchema = typeof PermissionSchema.infer

export const ApiKeyCreateDtoSchema = type({
  'name?': type('string').describe('API key name'),
  permissions: type(type(PermissionSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of permissions'),
})

export type ApiKeyCreateDtoSchema = typeof ApiKeyCreateDtoSchema.infer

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

export type ApiKeyResponseDtoSchema = typeof ApiKeyResponseDtoSchema.infer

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

export type ApiKeyCreateResponseDtoSchema = typeof ApiKeyCreateResponseDtoSchema.infer

export const ApiKeyUpdateDtoSchema = type({
  'name?': type('string').describe('API key name'),
  'permissions?': type(type(PermissionSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of permissions'),
})

export type ApiKeyUpdateDtoSchema = typeof ApiKeyUpdateDtoSchema.infer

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

export type AssetBulkDeleteDtoSchema = typeof AssetBulkDeleteDtoSchema.infer

export const AssetVisibilitySchema = type("'archive' | 'timeline' | 'hidden' | 'locked'").describe(
  'Asset visibility',
)

export type AssetVisibilitySchema = typeof AssetVisibilitySchema.infer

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

export type AssetBulkUpdateDtoSchema = typeof AssetBulkUpdateDtoSchema.infer

export const AssetBulkUploadCheckItemSchema = type({
  checksum: type('string').describe('Base64 or hex encoded SHA1 hash'),
  id: type('string').describe(
    'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
  ),
})

export type AssetBulkUploadCheckItemSchema = typeof AssetBulkUploadCheckItemSchema.infer

export const AssetBulkUploadCheckDtoSchema = type({
  assets: type(AssetBulkUploadCheckItemSchema).array().describe('Assets to check'),
})

export type AssetBulkUploadCheckDtoSchema = typeof AssetBulkUploadCheckDtoSchema.infer

export const AssetUploadActionSchema = type("'accept' | 'reject'").describe('Upload action')

export type AssetUploadActionSchema = typeof AssetUploadActionSchema.infer

export const AssetRejectReasonSchema = type("'duplicate' | 'unsupported-format'").describe(
  'Rejection reason if rejected',
)

export type AssetRejectReasonSchema = typeof AssetRejectReasonSchema.infer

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

export type AssetBulkUploadCheckResultSchema = typeof AssetBulkUploadCheckResultSchema.infer

export const AssetBulkUploadCheckResponseDtoSchema = type({
  results: type(AssetBulkUploadCheckResultSchema).array().describe('Upload check results'),
})

export type AssetBulkUploadCheckResponseDtoSchema =
  typeof AssetBulkUploadCheckResponseDtoSchema.infer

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

export type AssetCopyDtoSchema = typeof AssetCopyDtoSchema.infer

export const AssetEditActionSchema = type("'crop' | 'rotate' | 'mirror'").describe(
  'Type of edit action to perform',
)

export type AssetEditActionSchema = typeof AssetEditActionSchema.infer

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

export type CropParametersSchema = typeof CropParametersSchema.infer

export const RotateParametersSchema = type({
  angle: type('number.integer >= 0 & number.integer <= 270').describe('Rotation angle in degrees'),
})

export type RotateParametersSchema = typeof RotateParametersSchema.infer

export const MirrorAxisSchema = type("'horizontal' | 'vertical'").describe('Axis to mirror along')

export type MirrorAxisSchema = typeof MirrorAxisSchema.infer

export const MirrorParametersSchema = type({ axis: MirrorAxisSchema })

export type MirrorParametersSchema = typeof MirrorParametersSchema.infer

export const AssetEditActionItemDtoSchema = type({
  action: AssetEditActionSchema,
  parameters: type(type(CropParametersSchema).or(RotateParametersSchema))
    .or(MirrorParametersSchema)
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditActionItemDtoSchema = typeof AssetEditActionItemDtoSchema.infer

export const AssetEditActionItemResponseDtoSchema = type({
  action: AssetEditActionSchema,
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset edit ID'),
  parameters: type(type(CropParametersSchema).or(RotateParametersSchema))
    .or(MirrorParametersSchema)
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditActionItemResponseDtoSchema = typeof AssetEditActionItemResponseDtoSchema.infer

export const AssetEditsCreateDtoSchema = type({
  edits: type(type(AssetEditActionItemDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of edit actions to apply (crop, rotate, or mirror)'),
})

export type AssetEditsCreateDtoSchema = typeof AssetEditsCreateDtoSchema.infer

export const AssetEditsResponseDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID these edits belong to'),
  edits: type(AssetEditActionItemResponseDtoSchema)
    .array()
    .describe('List of edit actions applied to the asset'),
})

export type AssetEditsResponseDtoSchema = typeof AssetEditsResponseDtoSchema.infer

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

export type AssetFaceCreateDtoSchema = typeof AssetFaceCreateDtoSchema.infer

export const AssetFaceDeleteDtoSchema = type({
  force: type('boolean').describe('Force delete even if person has other faces'),
})

export type AssetFaceDeleteDtoSchema = typeof AssetFaceDeleteDtoSchema.infer

export const PersonUserRoleSchema = type("'read' | 'write' | 'admin'").describe(
  'Levels of access for managing people resources on behalf of another user.',
)

export type PersonUserRoleSchema = typeof PersonUserRoleSchema.infer

export const PersonOtherResponseDtoSchema = type({
  birthDate: 'string | null',
  name: 'string | null',
  role: PersonUserRoleSchema,
  sharedById: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
})

export type PersonOtherResponseDtoSchema = typeof PersonOtherResponseDtoSchema.infer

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

export type PeopleUserResponseDtoSchema = typeof PeopleUserResponseDtoSchema.infer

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

export type PersonResponseDtoSchema = typeof PersonResponseDtoSchema.infer

export const SourceTypeSchema = type("'machine-learning' | 'exif' | 'manual'").describe(
  'Face detection source type',
)

export type SourceTypeSchema = typeof SourceTypeSchema.infer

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

export type AssetFaceResponseDtoSchema = typeof AssetFaceResponseDtoSchema.infer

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

export type AssetFaceUpdateItemSchema = typeof AssetFaceUpdateItemSchema.infer

export const AssetFaceUpdateDtoSchema = type({
  data: type(AssetFaceUpdateItemSchema).array().describe('Face update items'),
})

export type AssetFaceUpdateDtoSchema = typeof AssetFaceUpdateDtoSchema.infer

export const AssetFileTypeSchema = type(
  "'fullsize' | 'preview' | 'thumbnail' | 'sidecar' | 'encoded_video'",
).describe('Type of file')

export type AssetFileTypeSchema = typeof AssetFileTypeSchema.infer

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

export type AssetFileResponseDtoSchema = typeof AssetFileResponseDtoSchema.infer

export const AssetIdErrorReasonSchema = type(
  "'duplicate' | 'no_permission' | 'not_found'",
).describe('Error reason if failed')

export type AssetIdErrorReasonSchema = typeof AssetIdErrorReasonSchema.infer

export const AssetIdsDtoSchema = type({
  assetIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Asset IDs'),
})

export type AssetIdsDtoSchema = typeof AssetIdsDtoSchema.infer

export const AssetIdsResponseDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  'error?': AssetIdErrorReasonSchema,
  success: type('boolean').describe('Whether operation succeeded'),
})

export type AssetIdsResponseDtoSchema = typeof AssetIdsResponseDtoSchema.infer

export const AssetJobNameSchema = type(
  "'refresh-faces' | 'refresh-metadata' | 'regenerate-thumbnail' | 'transcode-video'",
).describe('Job name')

export type AssetJobNameSchema = typeof AssetJobNameSchema.infer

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

export type AssetJobsDtoSchema = typeof AssetJobsDtoSchema.infer

export const AssetMetadataUpsertItemDtoSchema = type({
  key: type('string').describe('Metadata key'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataUpsertItemDtoSchema = typeof AssetMetadataUpsertItemDtoSchema.infer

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

export type AssetMediaCreateDtoSchema = typeof AssetMediaCreateDtoSchema.infer

export const AssetMediaStatusSchema = type("'created' | 'duplicate'").describe('Upload status')

export type AssetMediaStatusSchema = typeof AssetMediaStatusSchema.infer

export const AssetMediaResponseDtoSchema = type({
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset media ID'),
  status: AssetMediaStatusSchema,
})

export type AssetMediaResponseDtoSchema = typeof AssetMediaResponseDtoSchema.infer

export const AssetMediaSizeSchema = type("'fullsize' | 'preview' | 'thumbnail'").describe(
  'Asset media size',
)

export type AssetMediaSizeSchema = typeof AssetMediaSizeSchema.infer

export const AssetMetadataBulkDeleteItemDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Metadata key'),
})

export type AssetMetadataBulkDeleteItemDtoSchema = typeof AssetMetadataBulkDeleteItemDtoSchema.infer

export const AssetMetadataBulkDeleteDtoSchema = type({
  items: type(AssetMetadataBulkDeleteItemDtoSchema).array().describe('Metadata items to delete'),
})

export type AssetMetadataBulkDeleteDtoSchema = typeof AssetMetadataBulkDeleteDtoSchema.infer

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

export type AssetMetadataBulkResponseDtoSchema = typeof AssetMetadataBulkResponseDtoSchema.infer

export const AssetMetadataBulkUpsertItemDtoSchema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Metadata key'),
  value: type({ '[string]': 'unknown' }).describe('Metadata value (object)'),
})

export type AssetMetadataBulkUpsertItemDtoSchema = typeof AssetMetadataBulkUpsertItemDtoSchema.infer

export const AssetMetadataBulkUpsertDtoSchema = type({
  items: type(AssetMetadataBulkUpsertItemDtoSchema).array().describe('Metadata items to upsert'),
})

export type AssetMetadataBulkUpsertDtoSchema = typeof AssetMetadataBulkUpsertDtoSchema.infer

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

export type AssetMetadataResponseDtoSchema = typeof AssetMetadataResponseDtoSchema.infer

export const AssetMetadataUpsertDtoSchema = type({
  items: type(AssetMetadataUpsertItemDtoSchema).array().describe('Metadata items to upsert'),
})

export type AssetMetadataUpsertDtoSchema = typeof AssetMetadataUpsertDtoSchema.infer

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

export type AssetOcrResponseDtoSchema = typeof AssetOcrResponseDtoSchema.infer

export const AssetOrderBySchema = type("'takenAt' | 'createdAt'").describe('Asset sorting property')

export type AssetOrderBySchema = typeof AssetOrderBySchema.infer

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

export type ExifResponseDtoSchema = typeof ExifResponseDtoSchema.infer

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

export type AssetStackResponseDtoSchema = typeof AssetStackResponseDtoSchema.infer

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

export type TagResponseDtoSchema = typeof TagResponseDtoSchema.infer

export const AssetTypeEnumSchema = type("'IMAGE' | 'VIDEO' | 'AUDIO' | 'OTHER'").describe(
  'Asset type',
)

export type AssetTypeEnumSchema = typeof AssetTypeEnumSchema.infer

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

export type AssetResponseDtoSchema = typeof AssetResponseDtoSchema.infer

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

export type AssetStatsResponseDtoSchema = typeof AssetStatsResponseDtoSchema.infer

export const AuthCodeCreateDtoSchema = type({
  codeChallenge: type('string')
    .and(/^[A-Za-z0-9_-]{43}$/)
    .describe('PKCE code challenge (S256, base64url)'),
})

export type AuthCodeCreateDtoSchema = typeof AuthCodeCreateDtoSchema.infer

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

export type AuthCodeExchangeDtoSchema = typeof AuthCodeExchangeDtoSchema.infer

export const AuthCodeResponseDtoSchema = type({ code: type('string').describe('One-time code') })

export type AuthCodeResponseDtoSchema = typeof AuthCodeResponseDtoSchema.infer

export const AuthStatusResponseDtoSchema = type({
  'expiresAt?': type('string').describe('Session expiration date'),
  isElevated: type('boolean').describe('Is elevated session'),
  password: type('boolean').describe('Has password set'),
  pinCode: type('boolean').describe('Has PIN code set'),
  'pinExpiresAt?': type('string').describe('PIN expiration date'),
})

export type AuthStatusResponseDtoSchema = typeof AuthStatusResponseDtoSchema.infer

export const AvatarUpdateSchema = type({ 'color?': UserAvatarColorSchema })

export type AvatarUpdateSchema = typeof AvatarUpdateSchema.infer

export const BoolFilterSchema = type({ eq: 'boolean' })

export type BoolFilterSchema = typeof BoolFilterSchema.infer

export const BulkIdResponseDtoSchema = type({
  'error?': BulkIdErrorReasonSchema,
  'errorMessage?': 'string',
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('ID'),
  success: type('boolean').describe('Whether operation succeeded'),
})

export type BulkIdResponseDtoSchema = typeof BulkIdResponseDtoSchema.infer

export const BulkIdsDtoSchema = type({
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('IDs to process'),
})

export type BulkIdsDtoSchema = typeof BulkIdsDtoSchema.infer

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

export type CalendarHeatmapResponseDtoSchema = typeof CalendarHeatmapResponseDtoSchema.infer

export const CalendarHeatmapTypeSchema = type("'Upload' | 'Taken'").describe(
  'Type of calendar heatmap',
)

export type CalendarHeatmapTypeSchema = typeof CalendarHeatmapTypeSchema.infer

export const CastResponseSchema = type({
  gCastEnabled: type('boolean').describe('Whether Google Cast is enabled'),
})

export type CastResponseSchema = typeof CastResponseSchema.infer

export const CastUpdateSchema = type({
  'gCastEnabled?': type('boolean').describe('Whether Google Cast is enabled'),
})

export type CastUpdateSchema = typeof CastUpdateSchema.infer

export const ChangePasswordDtoSchema = type({
  'invalidateSessions?': type('boolean').describe('Invalidate all other sessions'),
  newPassword: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .describe('New password (min 8 characters)'),
  password: type('string').describe('Current password'),
})

export type ChangePasswordDtoSchema = typeof ChangePasswordDtoSchema.infer

export const ClusterGroupRequestCreateDtoSchema = type({
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User to invite into the cluster group'),
})

export type ClusterGroupRequestCreateDtoSchema = typeof ClusterGroupRequestCreateDtoSchema.infer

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

export type ClusterGroupRequestResponseDtoSchema = typeof ClusterGroupRequestResponseDtoSchema.infer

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

export type CreateAlbumDtoSchema = typeof CreateAlbumDtoSchema.infer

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

export type CreateLibraryDtoSchema = typeof CreateLibraryDtoSchema.infer

export const CreateProfileImageDtoSchema = type({
  file: type('File').describe('Profile image file'),
})

export type CreateProfileImageDtoSchema = typeof CreateProfileImageDtoSchema.infer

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

export type CreateProfileImageResponseDtoSchema = typeof CreateProfileImageResponseDtoSchema.infer

export const DatabaseBackupDeleteDtoSchema = type({
  backups: type('string[]').describe('Backup filenames to delete'),
})

export type DatabaseBackupDeleteDtoSchema = typeof DatabaseBackupDeleteDtoSchema.infer

export const DatabaseBackupDtoSchema = type({
  filename: type('string').describe('Backup filename'),
  filesize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Backup file size'),
  timezone: type('string').describe('Backup timezone'),
})

export type DatabaseBackupDtoSchema = typeof DatabaseBackupDtoSchema.infer

export const DatabaseBackupListResponseDtoSchema = type({
  backups: type(DatabaseBackupDtoSchema).array().describe('List of backups'),
})

export type DatabaseBackupListResponseDtoSchema = typeof DatabaseBackupListResponseDtoSchema.infer

export const DatabaseBackupUploadDtoSchema = type({
  'file?': type('File').describe('Database backup file'),
})

export type DatabaseBackupUploadDtoSchema = typeof DatabaseBackupUploadDtoSchema.infer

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

export type DateFilterSchema = typeof DateFilterSchema.infer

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

export type DateFilterNullableSchema = typeof DateFilterNullableSchema.infer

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

export type DownloadArchiveDtoSchema = typeof DownloadArchiveDtoSchema.infer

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

export type DownloadArchiveInfoSchema = typeof DownloadArchiveInfoSchema.infer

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

export type DownloadInfoDtoSchema = typeof DownloadInfoDtoSchema.infer

export const DownloadResponseSchema = type({
  archiveSize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Maximum archive size in bytes'),
  includeEmbeddedVideos: type('boolean').describe(
    'Whether to include embedded videos in downloads',
  ),
})

export type DownloadResponseSchema = typeof DownloadResponseSchema.infer

export const DownloadResponseDtoSchema = type({
  archives: type(DownloadArchiveInfoSchema).array().describe('Archive information'),
  totalSize: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Total size in bytes'),
})

export type DownloadResponseDtoSchema = typeof DownloadResponseDtoSchema.infer

export const DownloadUpdateSchema = type({
  'archiveSize?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Maximum archive size in bytes',
  ),
  'includeEmbeddedVideos?': type('boolean').describe(
    'Whether to include embedded videos in downloads',
  ),
})

export type DownloadUpdateSchema = typeof DownloadUpdateSchema.infer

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

export type DuplicateResolveGroupDtoSchema = typeof DuplicateResolveGroupDtoSchema.infer

export const DuplicateResolveDtoSchema = type({
  groups: type(type(DuplicateResolveGroupDtoSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of duplicate groups to resolve'),
})

export type DuplicateResolveDtoSchema = typeof DuplicateResolveDtoSchema.infer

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

export type DuplicateResponseDtoSchema = typeof DuplicateResponseDtoSchema.infer

export const EmailNotificationsResponseSchema = type({
  albumInvite: type('boolean').describe('Whether to receive email notifications for album invites'),
  albumUpdate: type('boolean').describe('Whether to receive email notifications for album updates'),
  enabled: type('boolean').describe('Whether email notifications are enabled'),
})

export type EmailNotificationsResponseSchema = typeof EmailNotificationsResponseSchema.infer

export const EmailNotificationsUpdateSchema = type({
  'albumInvite?': type('boolean').describe(
    'Whether to receive email notifications for album invites',
  ),
  'albumUpdate?': type('boolean').describe(
    'Whether to receive email notifications for album updates',
  ),
  'enabled?': type('boolean').describe('Whether email notifications are enabled'),
})

export type EmailNotificationsUpdateSchema = typeof EmailNotificationsUpdateSchema.infer

export const EmailTemplateSchema = type(
  "'test' | 'welcome' | 'reset-password' | 'album-invite' | 'album-update'",
).describe('Email template name')

export type EmailTemplateSchema = typeof EmailTemplateSchema.infer

export const EnumFilterAssetTypeSchema = type({
  'eq?': AssetTypeEnumSchema,
  'in?': type(type(AssetTypeEnumSchema).array()).and(type('unknown[] >= 1')),
  'ne?': AssetTypeEnumSchema,
  'notIn?': type(type(AssetTypeEnumSchema).array()).and(type('unknown[] >= 1')),
})

export type EnumFilterAssetTypeSchema = typeof EnumFilterAssetTypeSchema.infer

export const EnumFilterAssetVisibilitySchema = type({
  'eq?': AssetVisibilitySchema,
  'in?': type(type(AssetVisibilitySchema).array()).and(type('unknown[] >= 1')),
  'ne?': AssetVisibilitySchema,
  'notIn?': type(type(AssetVisibilitySchema).array()).and(type('unknown[] >= 1')),
})

export type EnumFilterAssetVisibilitySchema = typeof EnumFilterAssetVisibilitySchema.infer

export const FaceDtoSchema = type({
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Face ID'),
})

export type FaceDtoSchema = typeof FaceDtoSchema.infer

export const FoldersResponseSchema = type({
  enabled: type('boolean').describe('Whether folders are enabled'),
  sidebarWeb: type('boolean').describe('Whether folders appear in web sidebar'),
})

export type FoldersResponseSchema = typeof FoldersResponseSchema.infer

export const FoldersUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether folders are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether folders appear in web sidebar'),
})

export type FoldersUpdateSchema = typeof FoldersUpdateSchema.infer

export const IdFilterSchema = type({
  'eq?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
  'ne?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
  ),
})

export type IdFilterSchema = typeof IdFilterSchema.infer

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

export type IdFilterNullableSchema = typeof IdFilterNullableSchema.infer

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

export type IdsFilterSchema = typeof IdsFilterSchema.infer

export const IntegrityReportSchema = type(
  "'untracked_file' | 'missing_file' | 'checksum_mismatch'",
).describe('Integrity report type')

export type IntegrityReportSchema = typeof IntegrityReportSchema.infer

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

export type IntegrityReportResponseDtoSchema = typeof IntegrityReportResponseDtoSchema.infer

export const IntegrityReportSummaryResponseDtoSchema = type({
  checksum_mismatch: 'number.integer >= 0 & number.integer <= 9007199254740991',
  missing_file: 'number.integer >= 0 & number.integer <= 9007199254740991',
  untracked_file: 'number.integer >= 0 & number.integer <= 9007199254740991',
})

export type IntegrityReportSummaryResponseDtoSchema =
  typeof IntegrityReportSummaryResponseDtoSchema.infer

export const ManualJobNameSchema = type(
  "'person-cleanup' | 'tag-cleanup' | 'user-cleanup' | 'memory-cleanup' | 'memory-create' | 'backup-database' | 'integrity-missing-files' | 'integrity-untracked-files' | 'integrity-checksum-mismatch' | 'integrity-missing-files-refresh' | 'integrity-untracked-files-refresh' | 'integrity-checksum-mismatch-refresh' | 'integrity-missing-files-delete-all' | 'integrity-untracked-files-delete-all' | 'integrity-checksum-mismatch-delete-all'",
).describe('Manual job name')

export type ManualJobNameSchema = typeof ManualJobNameSchema.infer

export const JobCreateDtoSchema = type({ name: ManualJobNameSchema })

export type JobCreateDtoSchema = typeof JobCreateDtoSchema.infer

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

export type JobNameSchema = typeof JobNameSchema.infer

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

export type LibraryResponseDtoSchema = typeof LibraryResponseDtoSchema.infer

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

export type LibraryStatsResponseDtoSchema = typeof LibraryStatsResponseDtoSchema.infer

export const LicenseKeyDtoSchema = type({
  activationKey: type('string').describe('Activation key'),
  licenseKey: type('string')
    .and(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)
    .describe('License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)'),
})

export type LicenseKeyDtoSchema = typeof LicenseKeyDtoSchema.infer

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

export type UserLicenseSchema = typeof UserLicenseSchema.infer

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDtoSchema = typeof LicenseResponseDtoSchema.infer

export const LoginCredentialDtoSchema = type({
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  password: type('string').describe('User password'),
})

export type LoginCredentialDtoSchema = typeof LoginCredentialDtoSchema.infer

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

export type LoginResponseDtoSchema = typeof LoginResponseDtoSchema.infer

export const LogoutResponseDtoSchema = type({
  redirectUri: type('string').describe('Redirect URI'),
  successful: type('boolean').describe('Logout successful'),
})

export type LogoutResponseDtoSchema = typeof LogoutResponseDtoSchema.infer

export const MaintenanceActionSchema = type(
  "'start' | 'end' | 'select_database_restore' | 'restore_database' | 'rollback'",
).describe('Maintenance action')

export type MaintenanceActionSchema = typeof MaintenanceActionSchema.infer

export const MaintenanceAuthDtoSchema = type({
  username: type('string').describe('Maintenance username'),
})

export type MaintenanceAuthDtoSchema = typeof MaintenanceAuthDtoSchema.infer

export const StorageFolderSchema = type(
  "'encoded-video' | 'library' | 'upload' | 'profile' | 'thumbs' | 'backups'",
).describe('Storage folder')

export type StorageFolderSchema = typeof StorageFolderSchema.infer

export const MaintenanceDetectInstallStorageFolderDtoSchema = type({
  files: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of files in the folder',
  ),
  folder: StorageFolderSchema,
  readable: type('boolean').describe('Whether the folder is readable'),
  writable: type('boolean').describe('Whether the folder is writable'),
})

export type MaintenanceDetectInstallStorageFolderDtoSchema =
  typeof MaintenanceDetectInstallStorageFolderDtoSchema.infer

export const MaintenanceDetectInstallResponseDtoSchema = type({
  storage: type(MaintenanceDetectInstallStorageFolderDtoSchema).array(),
})

export type MaintenanceDetectInstallResponseDtoSchema =
  typeof MaintenanceDetectInstallResponseDtoSchema.infer

export const MaintenanceLoginDtoSchema = type({
  'token?': type('string').describe('Maintenance token'),
})

export type MaintenanceLoginDtoSchema = typeof MaintenanceLoginDtoSchema.infer

export const MaintenanceStatusResponseDtoSchema = type({
  action: MaintenanceActionSchema,
  active: 'boolean',
  'error?': 'string',
  'futoBackupsJobId?': type('string').describe('FUTO Backups job ID'),
  'progress?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'task?': 'string',
})

export type MaintenanceStatusResponseDtoSchema = typeof MaintenanceStatusResponseDtoSchema.infer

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

export type MapMarkerResponseDtoSchema = typeof MapMarkerResponseDtoSchema.infer

export const MapReverseGeocodeResponseDtoSchema = type({
  city: type('string | null').describe('City name'),
  country: type('string | null').describe('Country name'),
  state: type('string | null').describe('State/Province name'),
})

export type MapReverseGeocodeResponseDtoSchema = typeof MapReverseGeocodeResponseDtoSchema.infer

export const MemoriesResponseSchema = type({
  duration: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Memory duration in seconds'),
  enabled: type('boolean').describe('Whether memories are enabled'),
  sidebarWeb: type('boolean').describe('Whether memories appear in web sidebar'),
})

export type MemoriesResponseSchema = typeof MemoriesResponseSchema.infer

export const MemoriesUpdateSchema = type({
  'duration?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Memory duration in seconds',
  ),
  'enabled?': type('boolean').describe('Whether memories are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether memories appear in web sidebar'),
})

export type MemoriesUpdateSchema = typeof MemoriesUpdateSchema.infer

export const MemoryDataDtoSchema = type({
  'personId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID (birthday memories)'),
  'personName?': type('string').describe(
    'Name of the person when the memory was created (birthday memories)',
  ),
  year: type('number.integer >= 1000 & number.integer <= 9999').describe('Year of the memory'),
})

export type MemoryDataDtoSchema = typeof MemoryDataDtoSchema.infer

export const MemoryTypeSchema = type("'on_this_day' | 'birthday'").describe('Memory type')

export type MemoryTypeSchema = typeof MemoryTypeSchema.infer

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

export type MemoryCreateDtoSchema = typeof MemoryCreateDtoSchema.infer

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

export type MemoryResponseDtoSchema = typeof MemoryResponseDtoSchema.infer

export const MemorySearchOrderSchema = type("'asc' | 'desc' | 'random'").describe('Sort order')

export type MemorySearchOrderSchema = typeof MemorySearchOrderSchema.infer

export const MemoryStatisticsResponseDtoSchema = type({
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of memories',
  ),
})

export type MemoryStatisticsResponseDtoSchema = typeof MemoryStatisticsResponseDtoSchema.infer

export const MemoryTypeV1Schema = type("'on_this_day'")

export type MemoryTypeV1Schema = typeof MemoryTypeV1Schema.infer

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

export type MemoryUpdateDtoSchema = typeof MemoryUpdateDtoSchema.infer

export const MergePersonDtoSchema = type({
  ids: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  )
    .array()
    .describe('Person IDs to merge'),
})

export type MergePersonDtoSchema = typeof MergePersonDtoSchema.infer

export const StringFilterSchema = type({
  'eq?': 'string',
  'in?': type('string[]').and(type('unknown[] >= 1')),
  'ne?': 'string',
  'notIn?': type('string[]').and(type('unknown[] >= 1')),
})

export type StringFilterSchema = typeof StringFilterSchema.infer

export const StringFilterNullableSchema = type({
  'eq?': 'string | null',
  'in?': type('string[]').and(type('unknown[] >= 1')),
  'ne?': 'string | null',
  'notIn?': type('string[]').and(type('unknown[] >= 1')),
})

export type StringFilterNullableSchema = typeof StringFilterNullableSchema.infer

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

export type StringPatternFilterSchema = typeof StringPatternFilterSchema.infer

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

export type NumberFilterSchema = typeof NumberFilterSchema.infer

export const StringSimilarityFilterSchema = type({
  matches: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StringSimilarityFilterSchema = typeof StringSimilarityFilterSchema.infer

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

export type NumberFilterNullableSchema = typeof NumberFilterNullableSchema.infer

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

export type SearchFilterBranchSchema = typeof SearchFilterBranchSchema.infer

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

export type SearchFilterSchema = typeof SearchFilterSchema.infer

export const SearchOrderFieldSchema = type(
  "'fileCreatedAt' | 'localDateTime' | 'fileSizeInBytes' | 'rating'",
)

export type SearchOrderFieldSchema = typeof SearchOrderFieldSchema.infer

export const SearchOrderSchema = type({
  'direction?': AssetOrderSchema,
  'field?': SearchOrderFieldSchema,
})

export type SearchOrderSchema = typeof SearchOrderSchema.infer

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

export type MetadataSearchDtoSchema = typeof MetadataSearchDtoSchema.infer

export const NotificationLevelSchema = type("'success' | 'error' | 'warning' | 'info'").describe(
  'Notification level',
)

export type NotificationLevelSchema = typeof NotificationLevelSchema.infer

export const NotificationTypeSchema = type(
  "'JobFailed' | 'BackupFailed' | 'SystemMessage' | 'AlbumInvite' | 'AlbumUpdate' | 'ClusterGroupRequest' | 'Custom'",
).describe('Notification type')

export type NotificationTypeSchema = typeof NotificationTypeSchema.infer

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

export type NotificationCreateDtoSchema = typeof NotificationCreateDtoSchema.infer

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

export type NotificationDeleteAllDtoSchema = typeof NotificationDeleteAllDtoSchema.infer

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

export type NotificationDtoSchema = typeof NotificationDtoSchema.infer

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

export type NotificationUpdateAllDtoSchema = typeof NotificationUpdateAllDtoSchema.infer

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

export type NotificationUpdateDtoSchema = typeof NotificationUpdateDtoSchema.infer

export const OAuthAuthorizeResponseDtoSchema = type({
  url: type('string').describe('OAuth authorization URL'),
})

export type OAuthAuthorizeResponseDtoSchema = typeof OAuthAuthorizeResponseDtoSchema.infer

export const OAuthBackchannelLogoutDtoSchema = type({
  logout_token: type('string').describe('OAuth logout token'),
})

export type OAuthBackchannelLogoutDtoSchema = typeof OAuthBackchannelLogoutDtoSchema.infer

export const OAuthCallbackDtoSchema = type({
  'codeVerifier?': type('string').describe('OAuth code verifier (PKCE)'),
  'state?': type('string').describe('OAuth state parameter'),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OAuth callback URL'),
})

export type OAuthCallbackDtoSchema = typeof OAuthCallbackDtoSchema.infer

export const OAuthConfigDtoSchema = type({
  'codeChallenge?': type('string').describe('OAuth code challenge (PKCE)'),
  redirectUri: type('string').describe('OAuth redirect URI'),
  'state?': type('string').describe('OAuth state parameter'),
})

export type OAuthConfigDtoSchema = typeof OAuthConfigDtoSchema.infer

export const OnboardingDtoSchema = type({
  isOnboarded: type('boolean').describe('Is user onboarded'),
})

export type OnboardingDtoSchema = typeof OnboardingDtoSchema.infer

export const OnboardingResponseDtoSchema = type({
  isOnboarded: type('boolean').describe('Is user onboarded'),
})

export type OnboardingResponseDtoSchema = typeof OnboardingResponseDtoSchema.infer

export const PartnerCreateDtoSchema = type({
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID to share with'),
})

export type PartnerCreateDtoSchema = typeof PartnerCreateDtoSchema.infer

export const PartnerDirectionSchema = type("'shared-by' | 'shared-with'").describe(
  'Partner direction',
)

export type PartnerDirectionSchema = typeof PartnerDirectionSchema.infer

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

export type PartnerResponseDtoSchema = typeof PartnerResponseDtoSchema.infer

export const PartnerUpdateDtoSchema = type({
  inTimeline: type('boolean').describe('Show partner assets in timeline'),
})

export type PartnerUpdateDtoSchema = typeof PartnerUpdateDtoSchema.infer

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

export type PasskeyAuthenticationFinishDtoSchema = typeof PasskeyAuthenticationFinishDtoSchema.infer

export const PasskeyAuthenticationOptionsDtoSchema = type({ '[string]': 'unknown' }).describe(
  "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
)

export type PasskeyAuthenticationOptionsDtoSchema =
  typeof PasskeyAuthenticationOptionsDtoSchema.infer

export const PasskeyRegistrationFinishDtoSchema = type({
  'name?': type('string').describe('Passkey name'),
  response: type('unknown').describe(
    "Response returned by @simplewebauthn/browser's `startAuthentication()`",
  ),
})

export type PasskeyRegistrationFinishDtoSchema = typeof PasskeyRegistrationFinishDtoSchema.infer

export const PasskeyRegistrationOptionsDtoSchema = type({ '[string]': 'unknown' }).describe(
  "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
)

export type PasskeyRegistrationOptionsDtoSchema = typeof PasskeyRegistrationOptionsDtoSchema.infer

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

export type PasskeyResponseDtoSchema = typeof PasskeyResponseDtoSchema.infer

export const PasskeyUpdateDtoSchema = type({
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('Passkey name'),
})

export type PasskeyUpdateDtoSchema = typeof PasskeyUpdateDtoSchema.infer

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

export type PeopleDeleteDtoSchema = typeof PeopleDeleteDtoSchema.infer

export const PersonUpdateStrategySchema = type("'self' | 'everyone'").describe(
  'Which person records to update when editing a person',
)

export type PersonUpdateStrategySchema = typeof PersonUpdateStrategySchema.infer

export const PeopleResponseSchema = type({
  enabled: type('boolean').describe('Whether people are enabled'),
  'minimumFaces?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'People face threshold',
  ),
  sidebarWeb: type('boolean').describe('Whether people appear in web sidebar'),
  updateStrategy: PersonUpdateStrategySchema,
})

export type PeopleResponseSchema = typeof PeopleResponseSchema.infer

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

export type PeopleResponseDtoSchema = typeof PeopleResponseDtoSchema.infer

export const PeopleUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether people are enabled'),
  'minimumFaces?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'People face threshold',
  ),
  'sidebarWeb?': type('boolean').describe('Whether people appear in web sidebar'),
  'updateStrategy?': PersonUpdateStrategySchema,
})

export type PeopleUpdateSchema = typeof PeopleUpdateSchema.infer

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

export type PeopleUpdateItemSchema = typeof PeopleUpdateItemSchema.infer

export const PeopleUpdateDtoSchema = type({
  people: type(PeopleUpdateItemSchema).array().describe('People to update'),
})

export type PeopleUpdateDtoSchema = typeof PeopleUpdateDtoSchema.infer

export const PeopleUsersUpsertTypeSchema = type("'everyone'").describe(
  'Which people to update when personIds is omitted',
)

export type PeopleUsersUpsertTypeSchema = typeof PeopleUsersUpsertTypeSchema.infer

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

export type PeopleUsersUpsertDtoSchema = typeof PeopleUsersUpsertDtoSchema.infer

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

export type PersonCreateDtoSchema = typeof PersonCreateDtoSchema.infer

export const PersonDeleteDtoSchema = type({ 'userId?': 'string' })

export type PersonDeleteDtoSchema = typeof PersonDeleteDtoSchema.infer

export const PersonStatisticsResponseDtoSchema = type({
  assets: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets',
  ),
})

export type PersonStatisticsResponseDtoSchema = typeof PersonStatisticsResponseDtoSchema.infer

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

export type PersonUpdateDtoSchema = typeof PersonUpdateDtoSchema.infer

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

export type PersonUsersDeleteDtoSchema = typeof PersonUsersDeleteDtoSchema.infer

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

export type PersonUsersResponseDtoSchema = typeof PersonUsersResponseDtoSchema.infer

export const PinCodeChangeDtoSchema = type({
  newPinCode: type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type PinCodeChangeDtoSchema = typeof PinCodeChangeDtoSchema.infer

export const PinCodeResetDtoSchema = type({
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type PinCodeResetDtoSchema = typeof PinCodeResetDtoSchema.infer

export const PinCodeSetupDtoSchema = type({
  pinCode: type('string')
    .and(/^\d{6}$/)
    .describe('PIN code (4-6 digits)'),
})

export type PinCodeSetupDtoSchema = typeof PinCodeSetupDtoSchema.infer

export const PlacesResponseDtoSchema = type({
  'admin1name?': type('string').describe('Administrative level 1 name (state/province)'),
  'admin2name?': type('string').describe('Administrative level 2 name (county/district)'),
  latitude: type('number').describe('Latitude coordinate'),
  longitude: type('number').describe('Longitude coordinate'),
  name: type('string').describe('Place name'),
})

export type PlacesResponseDtoSchema = typeof PlacesResponseDtoSchema.infer

export const WorkflowTypeSchema = type("'AssetV1'").describe('Workflow type')

export type WorkflowTypeSchema = typeof WorkflowTypeSchema.infer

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

export type PluginMethodResponseDtoSchema = typeof PluginMethodResponseDtoSchema.infer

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

export type PluginResponseDtoSchema = typeof PluginResponseDtoSchema.infer

export const PluginTemplateStepResponseDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Whether the step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type PluginTemplateStepResponseDtoSchema = typeof PluginTemplateStepResponseDtoSchema.infer

export const WorkflowTriggerSchema = type(
  "'AssetCreate' | 'AssetMetadataExtraction' | 'AssetOcrExtraction' | 'AssetTagged'",
).describe('Plugin trigger type')

export type WorkflowTriggerSchema = typeof WorkflowTriggerSchema.infer

export const PluginTemplateResponseDtoSchema = type({
  description: type('string').describe('Template description'),
  key: type('string').describe('Template key (unique across all templates)'),
  steps: type(PluginTemplateStepResponseDtoSchema).array().describe('Workflow steps'),
  title: type('string').describe('Template title'),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger'),
  uiHints: type('string[]').describe('Ui hints, for example "smart-album"'),
})

export type PluginTemplateResponseDtoSchema = typeof PluginTemplateResponseDtoSchema.infer

export const PublicConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
})

export type PublicConfigFFmpegRealtimeDtoSchema = typeof PublicConfigFFmpegRealtimeDtoSchema.infer

export const PublicConfigFFmpegDtoSchema = type({ realtime: PublicConfigFFmpegRealtimeDtoSchema })

export type PublicConfigFFmpegDtoSchema = typeof PublicConfigFFmpegDtoSchema.infer

export const PublicConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type PublicConfigMapDtoSchema = typeof PublicConfigMapDtoSchema.infer

export const PublicConfigOAuthDtoSchema = type({
  autoLaunch: type('boolean').describe('Auto launch'),
  buttonText: type('string').describe('Button text'),
  enabled: type('boolean').describe('Enabled'),
})

export type PublicConfigOAuthDtoSchema = typeof PublicConfigOAuthDtoSchema.infer

export const PublicConfigPasskeyDtoSchema = type({ enabled: type('boolean').describe('Enabled') })

export type PublicConfigPasskeyDtoSchema = typeof PublicConfigPasskeyDtoSchema.infer

export const PublicConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type PublicConfigPasswordLoginDtoSchema = typeof PublicConfigPasswordLoginDtoSchema.infer

export const PublicConfigServerDtoSchema = type({
  loginPageMessage: type('string').describe('Login page message'),
})

export type PublicConfigServerDtoSchema = typeof PublicConfigServerDtoSchema.infer

export const PublicConfigDtoSchema = type({
  ffmpeg: PublicConfigFFmpegDtoSchema,
  map: PublicConfigMapDtoSchema,
  oauth: PublicConfigOAuthDtoSchema,
  passkey: PublicConfigPasskeyDtoSchema,
  passwordLogin: PublicConfigPasswordLoginDtoSchema,
  server: PublicConfigServerDtoSchema,
}).describe('Configuration properties that are visible to everyone')

export type PublicConfigDtoSchema = typeof PublicConfigDtoSchema.infer

export const PurchaseResponseSchema = type({
  hideBuyButtonUntil: type('string').describe('Date until which to hide buy button'),
  showSupportBadge: type('boolean').describe('Whether to show support badge'),
})

export type PurchaseResponseSchema = typeof PurchaseResponseSchema.infer

export const PurchaseUpdateSchema = type({
  'hideBuyButtonUntil?': type('string').describe('Date until which to hide buy button'),
  'showSupportBadge?': type('boolean').describe('Whether to show support badge'),
})

export type PurchaseUpdateSchema = typeof PurchaseUpdateSchema.infer

export const QueueCommandSchema = type(
  "'start' | 'pause' | 'resume' | 'empty' | 'clear-failed'",
).describe('Queue command to execute')

export type QueueCommandSchema = typeof QueueCommandSchema.infer

export const QueueCommandDtoSchema = type({
  command: QueueCommandSchema,
  'force?': type('boolean').describe('Force the command execution (if applicable)'),
})

export type QueueCommandDtoSchema = typeof QueueCommandDtoSchema.infer

export const QueueDeleteDtoSchema = type({
  'failed?': type('boolean').describe('If true, will also remove failed jobs from the queue.'),
})

export type QueueDeleteDtoSchema = typeof QueueDeleteDtoSchema.infer

export const QueueJobResponseDtoSchema = type({
  data: type({ '[string]': 'unknown' }).describe('Job data payload'),
  'id?': type('string').describe('Job ID'),
  name: JobNameSchema,
  timestamp: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ).describe('Job creation timestamp'),
})

export type QueueJobResponseDtoSchema = typeof QueueJobResponseDtoSchema.infer

export const QueueJobStatusSchema = type(
  "'active' | 'failed' | 'completed' | 'delayed' | 'waiting'",
).describe('Queue job status')

export type QueueJobStatusSchema = typeof QueueJobStatusSchema.infer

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

export type QueueNameSchema = typeof QueueNameSchema.infer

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

export type QueueStatisticsDtoSchema = typeof QueueStatisticsDtoSchema.infer

export const QueueResponseDtoSchema = type({
  isPaused: type('boolean').describe('Whether the queue is paused'),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export type QueueResponseDtoSchema = typeof QueueResponseDtoSchema.infer

export const QueueStatusLegacyDtoSchema = type({
  isActive: type('boolean').describe('Whether the queue is currently active (has running jobs)'),
  isPaused: type('boolean').describe('Whether the queue is paused'),
})

export type QueueStatusLegacyDtoSchema = typeof QueueStatusLegacyDtoSchema.infer

export const QueueResponseLegacyDtoSchema = type({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export type QueueResponseLegacyDtoSchema = typeof QueueResponseLegacyDtoSchema.infer

export const QueueUpdateDtoSchema = type({
  'isPaused?': type('boolean').describe('Whether to pause the queue'),
})

export type QueueUpdateDtoSchema = typeof QueueUpdateDtoSchema.infer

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

export type QueuesResponseLegacyDtoSchema = typeof QueuesResponseLegacyDtoSchema.infer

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

export type RandomSearchDtoSchema = typeof RandomSearchDtoSchema.infer

export const RatingsResponseSchema = type({
  enabled: type('boolean').describe('Whether ratings are enabled'),
})

export type RatingsResponseSchema = typeof RatingsResponseSchema.infer

export const RatingsUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether ratings are enabled'),
})

export type RatingsUpdateSchema = typeof RatingsUpdateSchema.infer

export const ReactionLevelSchema = type("'album' | 'asset'").describe('Reaction level')

export type ReactionLevelSchema = typeof ReactionLevelSchema.infer

export const RecentlyAddedResponseSchema = type({
  sidebarWeb: type('boolean').describe(
    'Whether the recently added page appears in the web sidebar',
  ),
})

export type RecentlyAddedResponseSchema = typeof RecentlyAddedResponseSchema.infer

export const RecentlyAddedUpdateSchema = type({
  'sidebarWeb?': type('boolean').describe(
    'Whether the recently added page appears in the web sidebar',
  ),
})

export type RecentlyAddedUpdateSchema = typeof RecentlyAddedUpdateSchema.infer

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

export type ServerVersionResponseDtoSchema = typeof ServerVersionResponseDtoSchema.infer

export const ReleaseTypeSchema = type(
  "'major' | 'premajor' | 'minor' | 'preminor' | 'patch' | 'prepatch' | 'prerelease'",
)

export type ReleaseTypeSchema = typeof ReleaseTypeSchema.infer

export const ReleaseEventV1Schema = type({
  checkedAt: type('string').describe(
    'When the server last checked for a latest version. As an ISO timestamp',
  ),
  isAvailable: type('boolean').describe('Whether a new version is available'),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: type(ReleaseTypeSchema).or('null').describe('Release type'),
})

export type ReleaseEventV1Schema = typeof ReleaseEventV1Schema.infer

export const ReverseGeocodingStateResponseDtoSchema = type({
  lastImportFileName: type('string | null').describe('Last import file name'),
  lastUpdate: type('string | null').describe('Last update timestamp'),
})

export type ReverseGeocodingStateResponseDtoSchema =
  typeof ReverseGeocodingStateResponseDtoSchema.infer

export const SearchFacetCountResponseDtoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets with this facet value',
  ),
  value: type('string').describe('Facet value'),
})

export type SearchFacetCountResponseDtoSchema = typeof SearchFacetCountResponseDtoSchema.infer

export const SearchFacetResponseDtoSchema = type({
  counts: type(SearchFacetCountResponseDtoSchema).array(),
  fieldName: type('string').describe('Facet field name'),
})

export type SearchFacetResponseDtoSchema = typeof SearchFacetResponseDtoSchema.infer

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

export type SearchAlbumResponseDtoSchema = typeof SearchAlbumResponseDtoSchema.infer

export const SearchAssetResponseDtoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 9007199254740991').describe(
    'Number of assets in this page',
  ),
  facets: type(SearchFacetResponseDtoSchema).array(),
  items: type(AssetResponseDtoSchema).array(),
  nextCursor: type('string | null').describe('Cursor for the next page of results'),
  nextPage: type('string | null').describe('Next page token'),
})

export type SearchAssetResponseDtoSchema = typeof SearchAssetResponseDtoSchema.infer

export const SearchExploreItemSchema = type({
  data: AssetResponseDtoSchema,
  value: type('string').describe('Explore value'),
})

export type SearchExploreItemSchema = typeof SearchExploreItemSchema.infer

export const SearchExploreResponseDtoSchema = type({
  fieldName: type('string').describe('Explore field name'),
  items: type(SearchExploreItemSchema).array(),
})

export type SearchExploreResponseDtoSchema = typeof SearchExploreResponseDtoSchema.infer

export const SearchResponseDtoSchema = type({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export type SearchResponseDtoSchema = typeof SearchResponseDtoSchema.infer

export const SearchStatisticsResponseDtoSchema = type({
  total: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Total number of matching assets',
  ),
})

export type SearchStatisticsResponseDtoSchema = typeof SearchStatisticsResponseDtoSchema.infer

export const SearchSuggestionTypeSchema = type(
  "'country' | 'state' | 'city' | 'camera-make' | 'camera-model' | 'camera-lens-model'",
).describe('Suggestion type')

export type SearchSuggestionTypeSchema = typeof SearchSuggestionTypeSchema.infer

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

export type ServerAboutResponseDtoSchema = typeof ServerAboutResponseDtoSchema.infer

export const ServerApkLinksDtoSchema = type({
  arm64v8a: type('string').describe('APK download link for ARM64 v8a architecture'),
  armeabiv7a: type('string').describe('APK download link for ARM EABI v7a architecture'),
  universal: type('string').describe('APK download link for universal architecture'),
  x86_64: type('string').describe('APK download link for x86_64 architecture'),
})

export type ServerApkLinksDtoSchema = typeof ServerApkLinksDtoSchema.infer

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

export type ServerConfigDtoSchema = typeof ServerConfigDtoSchema.infer

export const ServerFeatureLevelSchema = type('1 | 2 | 3').describe('Server feature level')

export type ServerFeatureLevelSchema = typeof ServerFeatureLevelSchema.infer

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

export type ServerFeaturesDtoSchema = typeof ServerFeaturesDtoSchema.infer

export const ServerMediaTypesResponseDtoSchema = type({
  image: type('string[]').describe('Supported image MIME types'),
  sidecar: type('string[]').describe('Supported sidecar MIME types'),
  video: type('string[]').describe('Supported video MIME types'),
})

export type ServerMediaTypesResponseDtoSchema = typeof ServerMediaTypesResponseDtoSchema.infer

export const ServerPingResponseSchema = type({ res: 'string' })

export type ServerPingResponseSchema = typeof ServerPingResponseSchema.infer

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

export type UsageByUserDtoSchema = typeof UsageByUserDtoSchema.infer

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

export type ServerStatsResponseDtoSchema = typeof ServerStatsResponseDtoSchema.infer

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

export type ServerStorageResponseDtoSchema = typeof ServerStorageResponseDtoSchema.infer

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

export type ServerVersionHistoryResponseDtoSchema =
  typeof ServerVersionHistoryResponseDtoSchema.infer

export const SessionCreateDtoSchema = type({
  'deviceOS?': type('string | null').describe('Device OS'),
  'deviceType?': type('string | null').describe('Device type'),
  'duration?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Session duration in seconds',
  ),
})

export type SessionCreateDtoSchema = typeof SessionCreateDtoSchema.infer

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

export type SessionCreateResponseDtoSchema = typeof SessionCreateResponseDtoSchema.infer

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

export type SessionResponseDtoSchema = typeof SessionResponseDtoSchema.infer

export const SessionUnlockDtoSchema = type({
  'password?': type('string').describe('User password (required if PIN code is not provided)'),
  'pinCode?': type('string')
    .and(/^\d{6}$/)
    .describe('New PIN code (4-6 digits)'),
})

export type SessionUnlockDtoSchema = typeof SessionUnlockDtoSchema.infer

export const SessionUpdateDtoSchema = type({
  'isPendingSyncReset?': type('boolean').describe('Reset pending sync state'),
})

export type SessionUpdateDtoSchema = typeof SessionUpdateDtoSchema.infer

export const SetMaintenanceModeDtoSchema = type({
  action: MaintenanceActionSchema,
  'restoreBackupFilename?': type('string').describe('Restore backup filename'),
  'rollbackRepositoryId?': type('string').describe('Rollback repository ID'),
  'rollbackSnapshotId?': type('string').describe('Rollback snapshot ID'),
})

export type SetMaintenanceModeDtoSchema = typeof SetMaintenanceModeDtoSchema.infer

export const SharedLinkTypeSchema = type("'ALBUM' | 'INDIVIDUAL'").describe('Shared link type')

export type SharedLinkTypeSchema = typeof SharedLinkTypeSchema.infer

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

export type SharedLinkCreateDtoSchema = typeof SharedLinkCreateDtoSchema.infer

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

export type SharedLinkEditDtoSchema = typeof SharedLinkEditDtoSchema.infer

export const SharedLinkLoginDtoSchema = type({
  password: type('string').describe('Shared link password'),
})

export type SharedLinkLoginDtoSchema = typeof SharedLinkLoginDtoSchema.infer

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

export type SharedLinkResponseDtoSchema = typeof SharedLinkResponseDtoSchema.infer

export const SharedLinksResponseSchema = type({
  enabled: type('boolean').describe('Whether shared links are enabled'),
  sidebarWeb: type('boolean').describe('Whether shared links appear in web sidebar'),
})

export type SharedLinksResponseSchema = typeof SharedLinksResponseSchema.infer

export const SharedLinksUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether shared links are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether shared links appear in web sidebar'),
})

export type SharedLinksUpdateSchema = typeof SharedLinksUpdateSchema.infer

export const SharingDirectionSchema = type("'shared-by' | 'shared-with'").describe(
  'Sharing direction',
)

export type SharingDirectionSchema = typeof SharingDirectionSchema.infer

export const SignUpDtoSchema = type({
  email: type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  name: type('string | null').describe('User name'),
  password: type('string').describe('User password'),
})

export type SignUpDtoSchema = typeof SignUpDtoSchema.infer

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

export type SmartSearchDtoSchema = typeof SmartSearchDtoSchema.infer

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

export type StackCreateDtoSchema = typeof StackCreateDtoSchema.infer

export const StackResponseDtoSchema = type({
  assets: type(AssetResponseDtoSchema).array(),
  id: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
  primaryAssetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
}).describe('Stack response')

export type StackResponseDtoSchema = typeof StackResponseDtoSchema.infer

export const StackUpdateDtoSchema = type({
  'primaryAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Primary asset ID'),
})

export type StackUpdateDtoSchema = typeof StackUpdateDtoSchema.infer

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

export type StatisticsSearchDtoSchema = typeof StatisticsSearchDtoSchema.infer

export const StorageTemplatePresetDtoSchema = type({
  preview: type('string').describe('Example path rendered from the preset'),
  template: type('string').describe('Preset storage template'),
})

export type StorageTemplatePresetDtoSchema = typeof StorageTemplatePresetDtoSchema.infer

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

export type StorageTemplateOptionsResponseDtoSchema =
  typeof StorageTemplateOptionsResponseDtoSchema.infer

export const StorageTemplatePreviewDtoSchema = type({
  template: type('string').describe('Storage template'),
})

export type StorageTemplatePreviewDtoSchema = typeof StorageTemplatePreviewDtoSchema.infer

export const StorageTemplatePreviewResponseDtoSchema = type({
  preview: type('string').describe('Example path rendered from the template'),
})

export type StorageTemplatePreviewResponseDtoSchema =
  typeof StorageTemplatePreviewResponseDtoSchema.infer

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

export type SyncEntityTypeSchema = typeof SyncEntityTypeSchema.infer

export const SyncAckDeleteDtoSchema = type({
  'types?': type(SyncEntityTypeSchema).array().describe('Sync entity types to delete acks for'),
})

export type SyncAckDeleteDtoSchema = typeof SyncAckDeleteDtoSchema.infer

export const SyncAckDtoSchema = type({
  ack: type('string').describe('Acknowledgment ID'),
  type: SyncEntityTypeSchema,
})

export type SyncAckDtoSchema = typeof SyncAckDtoSchema.infer

export const SyncAckSetDtoSchema = type({
  acks: type('string[]').and(type('unknown[] <= 1000')).describe('Acknowledgment IDs (max 1000)'),
})

export type SyncAckSetDtoSchema = typeof SyncAckSetDtoSchema.infer

export const SyncAckV1Schema = type({})

export type SyncAckV1Schema = typeof SyncAckV1Schema.infer

export const SyncAlbumDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
})

export type SyncAlbumDeleteV1Schema = typeof SyncAlbumDeleteV1Schema.infer

export const SyncAlbumToAssetDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAlbumToAssetDeleteV1Schema = typeof SyncAlbumToAssetDeleteV1Schema.infer

export const SyncAlbumToAssetV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAlbumToAssetV1Schema = typeof SyncAlbumToAssetV1Schema.infer

export const SyncAlbumUserDeleteV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncAlbumUserDeleteV1Schema = typeof SyncAlbumUserDeleteV1Schema.infer

export const SyncAlbumUserV1Schema = type({
  albumId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album ID'),
  role: AlbumUserRoleSchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncAlbumUserV1Schema = typeof SyncAlbumUserV1Schema.infer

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

export type SyncAlbumV1Schema = typeof SyncAlbumV1Schema.infer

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

export type SyncAlbumV2Schema = typeof SyncAlbumV2Schema.infer

export const SyncAssetDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
})

export type SyncAssetDeleteV1Schema = typeof SyncAssetDeleteV1Schema.infer

export const SyncAssetEditDeleteV1Schema = type({
  editId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Edit ID'),
})

export type SyncAssetEditDeleteV1Schema = typeof SyncAssetEditDeleteV1Schema.infer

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

export type SyncAssetEditV1Schema = typeof SyncAssetEditV1Schema.infer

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

export type SyncAssetExifV1Schema = typeof SyncAssetExifV1Schema.infer

export const SyncAssetFaceDeleteV1Schema = type({
  assetFaceId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset face ID'),
})

export type SyncAssetFaceDeleteV1Schema = typeof SyncAssetFaceDeleteV1Schema.infer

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

export type SyncAssetFaceV1Schema = typeof SyncAssetFaceV1Schema.infer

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

export type SyncAssetFaceV3Schema = typeof SyncAssetFaceV3Schema.infer

export const SyncAssetMetadataDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Key'),
})

export type SyncAssetMetadataDeleteV1Schema = typeof SyncAssetMetadataDeleteV1Schema.infer

export const SyncAssetMetadataV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  key: type('string').describe('Key'),
  value: type({ '[string]': 'unknown' }).describe('Value'),
})

export type SyncAssetMetadataV1Schema = typeof SyncAssetMetadataV1Schema.infer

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

export type SyncAssetOcrDeleteV1Schema = typeof SyncAssetOcrDeleteV1Schema.infer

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

export type SyncAssetOcrV1Schema = typeof SyncAssetOcrV1Schema.infer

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

export type SyncAssetV1Schema = typeof SyncAssetV1Schema.infer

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

export type SyncAssetV2Schema = typeof SyncAssetV2Schema.infer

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

export type SyncAuthUserV1Schema = typeof SyncAuthUserV1Schema.infer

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

export type SyncAuthUserV2Schema = typeof SyncAuthUserV2Schema.infer

export const SyncCompleteV1Schema = type({})

export type SyncCompleteV1Schema = typeof SyncCompleteV1Schema.infer

export const SyncMemoryAssetDeleteV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryAssetDeleteV1Schema = typeof SyncMemoryAssetDeleteV1Schema.infer

export const SyncMemoryAssetV1Schema = type({
  assetId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Asset ID'),
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryAssetV1Schema = typeof SyncMemoryAssetV1Schema.infer

export const SyncMemoryDeleteV1Schema = type({
  memoryId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Memory ID'),
})

export type SyncMemoryDeleteV1Schema = typeof SyncMemoryDeleteV1Schema.infer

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

export type SyncMemoryV1Schema = typeof SyncMemoryV1Schema.infer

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

export type SyncMemoryV2Schema = typeof SyncMemoryV2Schema.infer

export const SyncPartnerDeleteV1Schema = type({
  sharedById: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared by ID'),
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared with ID'),
})

export type SyncPartnerDeleteV1Schema = typeof SyncPartnerDeleteV1Schema.infer

export const SyncPartnerV1Schema = type({
  inTimeline: type('boolean').describe('In timeline'),
  sharedById: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared by ID'),
  sharedWithId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Shared with ID'),
})

export type SyncPartnerV1Schema = typeof SyncPartnerV1Schema.infer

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

export type SyncRequestTypeSchema = typeof SyncRequestTypeSchema.infer

export const SyncPendingResetV1Schema = type({
  type: SyncRequestTypeSchema.describe('Sync request type to reset'),
})

export type SyncPendingResetV1Schema = typeof SyncPendingResetV1Schema.infer

export const SyncPersonDeleteV1Schema = type({
  personId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Person ID'),
})

export type SyncPersonDeleteV1Schema = typeof SyncPersonDeleteV1Schema.infer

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

export type SyncPersonV1Schema = typeof SyncPersonV1Schema.infer

export const SyncResetV1Schema = type({})

export type SyncResetV1Schema = typeof SyncResetV1Schema.infer

export const SyncStackDeleteV1Schema = type({
  stackId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Stack ID'),
})

export type SyncStackDeleteV1Schema = typeof SyncStackDeleteV1Schema.infer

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

export type SyncStackV1Schema = typeof SyncStackV1Schema.infer

export const SyncStreamDtoSchema = type({
  'reset?': type('boolean').describe('Reset sync state'),
  types: type(SyncRequestTypeSchema).array().describe('Sync request types'),
})

export type SyncStreamDtoSchema = typeof SyncStreamDtoSchema.infer

export const SyncUserDeleteV1Schema = type({
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncUserDeleteV1Schema = typeof SyncUserDeleteV1Schema.infer

export const UserMetadataKeySchema = type("'preferences' | 'license' | 'onboarding'").describe(
  'User metadata key',
)

export type UserMetadataKeySchema = typeof UserMetadataKeySchema.infer

export const SyncUserMetadataDeleteV1Schema = type({
  key: UserMetadataKeySchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
})

export type SyncUserMetadataDeleteV1Schema = typeof SyncUserMetadataDeleteV1Schema.infer

export const SyncUserMetadataV1Schema = type({
  key: UserMetadataKeySchema,
  userId: type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('User ID'),
  value: type({ '[string]': 'unknown' }).describe('User metadata value'),
})

export type SyncUserMetadataV1Schema = typeof SyncUserMetadataV1Schema.infer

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

export type SyncUserV1Schema = typeof SyncUserV1Schema.infer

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

export type SystemConfigTemplateStorageOptionDtoSchema =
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

export type TagBulkAssetsDtoSchema = typeof TagBulkAssetsDtoSchema.infer

export const TagBulkAssetsResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets tagged',
  ),
})

export type TagBulkAssetsResponseDtoSchema = typeof TagBulkAssetsResponseDtoSchema.infer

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

export type TagCreateDtoSchema = typeof TagCreateDtoSchema.infer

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

export type TagUpdateDtoSchema = typeof TagUpdateDtoSchema.infer

export const TagUpsertDtoSchema = type({ tags: type('string[]').describe('Tag names to upsert') })

export type TagUpsertDtoSchema = typeof TagUpsertDtoSchema.infer

export const TagsResponseSchema = type({
  enabled: type('boolean').describe('Whether tags are enabled'),
  sidebarWeb: type('boolean').describe('Whether tags appear in web sidebar'),
})

export type TagsResponseSchema = typeof TagsResponseSchema.infer

export const TagsUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether tags are enabled'),
  'sidebarWeb?': type('boolean').describe('Whether tags appear in web sidebar'),
})

export type TagsUpdateSchema = typeof TagsUpdateSchema.infer

export const TemplateDtoSchema = type({ template: type('string').describe('Template name') })

export type TemplateDtoSchema = typeof TemplateDtoSchema.infer

export const TemplateResponseDtoSchema = type({
  html: type('string').describe('Template HTML content'),
  name: type('string').describe('Template name'),
})

export type TemplateResponseDtoSchema = typeof TemplateResponseDtoSchema.infer

export const TestEmailResponseDtoSchema = type({
  messageId: type('string').describe('Email message ID'),
})

export type TestEmailResponseDtoSchema = typeof TestEmailResponseDtoSchema.infer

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

export type TimeBucketAssetResponseDtoSchema = typeof TimeBucketAssetResponseDtoSchema.infer

export const TimeBucketsResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of assets in this time bucket',
  ),
  timeBucket: type('string').describe(
    'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
  ),
})

export type TimeBucketsResponseDtoSchema = typeof TimeBucketsResponseDtoSchema.infer

export const TrashResponseDtoSchema = type({
  count: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991').describe(
    'Number of items in trash',
  ),
})

export type TrashResponseDtoSchema = typeof TrashResponseDtoSchema.infer

export const UpdateAlbumDtoSchema = type({
  'albumName?': type('string').describe('Album name'),
  'albumThumbnailAssetId?': type('string.uuid')
    .and(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/)
    .describe('Album thumbnail asset ID'),
  'description?': type('string | null').describe('Album description'),
  'isActivityEnabled?': type('boolean').describe('Enable activity feed'),
  'order?': AssetOrderSchema,
})

export type UpdateAlbumDtoSchema = typeof UpdateAlbumDtoSchema.infer

export const UpdateAlbumUserDtoSchema = type({ role: AlbumUserRoleSchema })

export type UpdateAlbumUserDtoSchema = typeof UpdateAlbumUserDtoSchema.infer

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

export type UpdateAssetDtoSchema = typeof UpdateAssetDtoSchema.infer

export const UpdateLibraryDtoSchema = type({
  'exclusionPatterns?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Exclusion patterns (max 128)'),
  'importPaths?': type('string[]').and(type('unknown[] <= 128')).describe('Import paths (max 128)'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Library name'),
})

export type UpdateLibraryDtoSchema = typeof UpdateLibraryDtoSchema.infer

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

export type UserAdminCreateDtoSchema = typeof UserAdminCreateDtoSchema.infer

export const UserAdminDeleteDtoSchema = type({
  'force?': type('boolean').describe('Force delete even if user has assets'),
})

export type UserAdminDeleteDtoSchema = typeof UserAdminDeleteDtoSchema.infer

export const UserStatusSchema = type("'active' | 'removing' | 'deleted'").describe('User status')

export type UserStatusSchema = typeof UserStatusSchema.infer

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

export type UserAdminResponseDtoSchema = typeof UserAdminResponseDtoSchema.infer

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

export type UserAdminUpdateDtoSchema = typeof UserAdminUpdateDtoSchema.infer

export const UserConfigClipDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigClipDtoSchema = typeof UserConfigClipDtoSchema.infer

export const UserConfigFFmpegRealtimeDtoSchema = type({
  enabled: type('boolean').describe('Enable real-time HLS transcoding (alpha)'),
  resolutions: type(HlsVideoResolutionSchema)
    .array()
    .describe('Resolutions to use for real-time HLS transcoding'),
  videoCodecs: type(VideoCodecSchema)
    .array()
    .describe('Video codecs to use for real-time HLS transcoding'),
})

export type UserConfigFFmpegRealtimeDtoSchema = typeof UserConfigFFmpegRealtimeDtoSchema.infer

export const UserConfigFFmpegDtoSchema = type({ realtime: UserConfigFFmpegRealtimeDtoSchema })

export type UserConfigFFmpegDtoSchema = typeof UserConfigFFmpegDtoSchema.infer

export const UserConfigGeneratedFullsizeImageDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigGeneratedFullsizeImageDtoSchema =
  typeof UserConfigGeneratedFullsizeImageDtoSchema.infer

export const UserConfigGeneratedImageDtoSchema = type({
  size: type('number.integer >= 1 & number.integer <= 9007199254740991').describe('Size'),
})

export type UserConfigGeneratedImageDtoSchema = typeof UserConfigGeneratedImageDtoSchema.infer

export const UserConfigImageDtoSchema = type({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export type UserConfigImageDtoSchema = typeof UserConfigImageDtoSchema.infer

export const UserConfigDuplicateDetectionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigDuplicateDetectionDtoSchema =
  typeof UserConfigDuplicateDetectionDtoSchema.infer

export const UserConfigFacialRecognitionDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
  minFaces: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Minimum number of faces required for recognition',
  ),
})

export type UserConfigFacialRecognitionDtoSchema = typeof UserConfigFacialRecognitionDtoSchema.infer

export const UserConfigOcrDtoSchema = type({
  enabled: type('boolean').describe('Whether the task is enabled'),
})

export type UserConfigOcrDtoSchema = typeof UserConfigOcrDtoSchema.infer

export const UserConfigMachineLearningDtoSchema = type({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: type('boolean').describe('Enabled'),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export type UserConfigMachineLearningDtoSchema = typeof UserConfigMachineLearningDtoSchema.infer

export const UserConfigMapDtoSchema = type({
  darkStyle: type('string.url').describe('Dark map style URL'),
  enabled: type('boolean').describe('Enabled'),
  lightStyle: type('string.url').describe('Light map style URL'),
})

export type UserConfigMapDtoSchema = typeof UserConfigMapDtoSchema.infer

export const UserConfigSmtpDtoSchema = type({
  enabled: type('boolean').describe('Whether SMTP email notifications are enabled'),
})

export type UserConfigSmtpDtoSchema = typeof UserConfigSmtpDtoSchema.infer

export const UserConfigNotificationsDtoSchema = type({ smtp: UserConfigSmtpDtoSchema })

export type UserConfigNotificationsDtoSchema = typeof UserConfigNotificationsDtoSchema.infer

export const UserConfigOAuthDtoSchema = type({
  'accountManagementUrl?': type('string').describe('Account management URL'),
  autoLaunch: type('boolean').describe('Auto launch'),
  buttonText: type('string').describe('Button text'),
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigOAuthDtoSchema = typeof UserConfigOAuthDtoSchema.infer

export const UserConfigPasskeyDtoSchema = type({ enabled: type('boolean').describe('Enabled') })

export type UserConfigPasskeyDtoSchema = typeof UserConfigPasskeyDtoSchema.infer

export const UserConfigPasswordLoginDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigPasswordLoginDtoSchema = typeof UserConfigPasswordLoginDtoSchema.infer

export const UserConfigReverseGeocodingDtoSchema = type({
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigReverseGeocodingDtoSchema = typeof UserConfigReverseGeocodingDtoSchema.infer

export const UserConfigServerDtoSchema = type({
  externalDomain: type('string').describe('External domain'),
  loginPageMessage: type('string').describe('Login page message'),
  publicUsers: type('boolean').describe('Public users'),
})

export type UserConfigServerDtoSchema = typeof UserConfigServerDtoSchema.infer

export const UserConfigTrashDtoSchema = type({
  days: type('number.integer >= 0 & number.integer <= 9007199254740991').describe('Days'),
  enabled: type('boolean').describe('Enabled'),
})

export type UserConfigTrashDtoSchema = typeof UserConfigTrashDtoSchema.infer

export const UserConfigUserDtoSchema = type({
  deleteDelay: type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
    'Delete delay',
  ),
})

export type UserConfigUserDtoSchema = typeof UserConfigUserDtoSchema.infer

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

export type UserConfigDtoSchema = typeof UserConfigDtoSchema.infer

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

export type UserPreferencesResponseDtoSchema = typeof UserPreferencesResponseDtoSchema.infer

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

export type UserPreferencesUpdateDtoSchema = typeof UserPreferencesUpdateDtoSchema.infer

export const UserUpdateMeDtoSchema = type({
  'avatarColor?': type(UserAvatarColorSchema).or('null'),
  'email?': type('string.email')
    .and(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    )
    .describe('User email'),
  'name?': type('string | null').describe('User name'),
})

export type UserUpdateMeDtoSchema = typeof UserUpdateMeDtoSchema.infer

export const ValidateAccessTokenResponseDtoSchema = type({
  authStatus: type('boolean').describe('Authentication status'),
})

export type ValidateAccessTokenResponseDtoSchema = typeof ValidateAccessTokenResponseDtoSchema.infer

export const ValidateLibraryDtoSchema = type({
  'exclusionPatterns?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Exclusion patterns (max 128)'),
  'importPaths?': type('string[]')
    .and(type('unknown[] <= 128'))
    .describe('Import paths to validate (max 128)'),
})

export type ValidateLibraryDtoSchema = typeof ValidateLibraryDtoSchema.infer

export const ValidateLibraryImportPathResponseDtoSchema = type({
  importPath: type('string').describe('Import path'),
  isValid: type('boolean').describe('Is valid'),
  'message?': type('string').describe('Validation message'),
})

export type ValidateLibraryImportPathResponseDtoSchema =
  typeof ValidateLibraryImportPathResponseDtoSchema.infer

export const ValidateLibraryResponseDtoSchema = type({
  'importPaths?': type(ValidateLibraryImportPathResponseDtoSchema)
    .array()
    .describe('Validation results for import paths'),
})

export type ValidateLibraryResponseDtoSchema = typeof ValidateLibraryResponseDtoSchema.infer

export const VersionCheckStateResponseDtoSchema = type({
  checkedAt: type('string | null').describe('Last check timestamp'),
  releaseVersion: type('string | null').describe('Release version'),
})

export type VersionCheckStateResponseDtoSchema = typeof VersionCheckStateResponseDtoSchema.infer

export const WorkflowStepDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type WorkflowStepDtoSchema = typeof WorkflowStepDtoSchema.infer

export const WorkflowCreateDtoSchema = type({
  'description?': type('string | null').describe('Workflow description'),
  'enabled?': type('boolean').describe('Workflow enabled'),
  'logging?': type('boolean').describe('Workflow logs run results'),
  'name?': type('string | null').describe('Workflow name'),
  'steps?': type(WorkflowStepDtoSchema).array(),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowCreateDtoSchema = typeof WorkflowCreateDtoSchema.infer

export const WorkflowResultSchema = type("'completed' | 'halted' | 'error'").describe(
  'Workflow run result',
)

export type WorkflowResultSchema = typeof WorkflowResultSchema.infer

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

export type WorkflowLogEntryDtoSchema = typeof WorkflowLogEntryDtoSchema.infer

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

export type WorkflowResponseDtoSchema = typeof WorkflowResponseDtoSchema.infer

export const WorkflowShareStepDtoSchema = type({
  config: type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Step configuration'),
  'enabled?': type('boolean').describe('Step is enabled'),
  method: type('string').describe('Step plugin method'),
})

export type WorkflowShareStepDtoSchema = typeof WorkflowShareStepDtoSchema.infer

export const WorkflowShareResponseDtoSchema = type({
  description: type('string | null').describe('Workflow description'),
  name: type('string | null').describe('Workflow name'),
  steps: type(WorkflowShareStepDtoSchema).array().describe('Workflow steps'),
  trigger: WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowShareResponseDtoSchema = typeof WorkflowShareResponseDtoSchema.infer

export const WorkflowTriggerResponseDtoSchema = type({
  trigger: WorkflowTriggerSchema.describe('Trigger type'),
  types: type(WorkflowTypeSchema).array().describe('Workflow types'),
})

export type WorkflowTriggerResponseDtoSchema = typeof WorkflowTriggerResponseDtoSchema.infer

export const WorkflowUpdateDtoSchema = type({
  'description?': type('string | null').describe('Workflow description'),
  'enabled?': type('boolean').describe('Workflow enabled'),
  'logging?': type('boolean').describe('Workflow logs run results'),
  'name?': type('string | null').describe('Workflow name'),
  'steps?': type(WorkflowStepDtoSchema).array(),
  'trigger?': WorkflowTriggerSchema.describe('Workflow trigger type'),
})

export type WorkflowUpdateDtoSchema = typeof WorkflowUpdateDtoSchema.infer
