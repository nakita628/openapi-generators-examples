import { t } from 'elysia'

export const ReactionTypeSchema = t.UnionEnum(['comment', 'like'], {
  description: 'Reaction type',
  default: undefined,
})

export const ActivityCreateDtoSchema = t.Object(
  {
    albumId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    assetId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID (if activity is for an asset)',
      }),
    ),
    comment: t.Optional(t.String({ description: 'Comment text (required if type is comment)' })),
    type: ReactionTypeSchema,
  },
  { description: 'Activity create' },
)

export const UserAvatarColorSchema = t.UnionEnum(
  ['primary', 'pink', 'red', 'yellow', 'blue', 'green', 'purple', 'orange', 'gray', 'amber'],
  { description: 'User avatar color', default: undefined },
)

export const UserResponseDtoSchema = t.Object({
  avatarColor: UserAvatarColorSchema,
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    description: 'User email',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  name: t.Union([t.String({ description: 'User name' }), t.Null()]),
  profileChangedAt: t.Date({ description: 'Profile change date' }),
  profileImagePath: t.Union([t.String({ description: 'Profile image path' }), t.Null()]),
})

export const ActivityResponseDtoSchema = t.Object({
  assetId: t.Union([
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID (if activity is for an asset)',
    }),
    t.Null(),
  ]),
  comment: t.Optional(
    t.Union([t.String({ description: 'Comment text (for comment activities)' }), t.Null()]),
  ),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Activity ID',
  }),
  type: ReactionTypeSchema,
  user: UserResponseDtoSchema,
})

export const ActivityStatisticsResponseDtoSchema = t.Object({
  comments: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Number of comments' }),
  likes: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Number of likes' }),
})

export const AlbumUserRoleSchema = t.UnionEnum(['editor', 'owner', 'viewer'], {
  description: 'Album user role',
  default: undefined,
})

export const AlbumUserAddDtoSchema = t.Object({
  role: t.Optional(AlbumUserRoleSchema),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const AddUsersDtoSchema = t.Object({
  albumUsers: t.Array(AlbumUserAddDtoSchema, { minItems: 1, description: 'Album users to add' }),
})

export const AdminConfigDatabaseBackupDtoSchema = t.Object({
  cronExpression: t.String({ description: 'Cron expression' }),
  enabled: t.Boolean({ description: 'Enabled' }),
  keepLastAmount: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Keep last amount',
  }),
})

export const AdminConfigBackupsDtoSchema = t.Object({
  beta: t.Optional(t.Boolean({ description: 'Whether the backups feature is enabled' })),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export const AdminConfigClipDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
  modelName: t.String({ description: 'Name of the model to use' }),
})

export const TranscodeHWAccelSchema = t.UnionEnum(['nvenc', 'qsv', 'vaapi', 'rkmpp', 'disabled'], {
  description: 'Transcode hardware acceleration',
  default: undefined,
})

export const AudioCodecSchema = t.UnionEnum(['mp3', 'aac', 'opus', 'pcm_s16le'], {
  description: 'Target audio codec',
  default: undefined,
})

export const VideoContainerSchema = t.UnionEnum(['mov', 'mp4', 'ogg', 'webm'], {
  description: 'Accepted video containers',
  default: undefined,
})

export const VideoCodecSchema = t.UnionEnum(['h264', 'hevc', 'vp9', 'av1'], {
  description: 'Target video codec',
  default: undefined,
})

export const CQModeSchema = t.UnionEnum(['auto', 'cqp', 'icq'], {
  description: 'CQ mode',
  default: undefined,
})

export const HlsVideoResolutionSchema = t.UnionEnum([480, 720, 1080, 1440, 2160], {
  description: 'HLS video resolution',
  default: undefined,
})

export const AdminConfigFFmpegRealtimeDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: t.Array(HlsVideoResolutionSchema, {
    description: 'Resolutions to use for real-time HLS transcoding',
  }),
  videoCodecs: t.Array(VideoCodecSchema, {
    description: 'Video codecs to use for real-time HLS transcoding',
  }),
})

export const ToneMappingSchema = t.UnionEnum(['hable', 'mobius', 'reinhard', 'disabled'], {
  description: 'Tone mapping',
  default: undefined,
})

export const TranscodePolicySchema = t.UnionEnum(
  ['all', 'optimal', 'bitrate', 'required', 'disabled'],
  { description: 'Transcode policy', default: undefined },
)

export const AdminConfigFFmpegDtoSchema = t.Object({
  accel: TranscodeHWAccelSchema,
  accelDecode: t.Boolean({ description: 'Accelerated decode' }),
  acceptedAudioCodecs: t.Array(AudioCodecSchema, { description: 'Accepted audio codecs' }),
  acceptedContainers: t.Array(VideoContainerSchema, { description: 'Accepted containers' }),
  acceptedVideoCodecs: t.Array(VideoCodecSchema, { description: 'Accepted video codecs' }),
  bframes: t.Integer({ minimum: -1, maximum: 16, description: 'B-frames' }),
  cqMode: CQModeSchema,
  crf: t.Integer({ minimum: 0, maximum: 51, description: 'CRF' }),
  gopSize: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'GOP size' }),
  maxBitrate: t.String({ description: 'Max bitrate' }),
  preferredHwDevice: t.String({ description: 'Preferred hardware device' }),
  preset: t.String({ description: 'Preset' }),
  realtime: AdminConfigFFmpegRealtimeDtoSchema,
  refs: t.Integer({ minimum: 0, maximum: 6, description: 'References' }),
  targetAudioCodec: AudioCodecSchema,
  targetResolution: t.String({ description: 'Target resolution' }),
  targetVideoCodec: VideoCodecSchema,
  temporalAQ: t.Boolean({ description: 'Temporal AQ' }),
  threads: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Threads' }),
  tonemap: ToneMappingSchema,
  transcode: TranscodePolicySchema,
  twoPass: t.Boolean({ description: 'Two pass' }),
})

export const ColorspaceSchema = t.UnionEnum(['srgb', 'p3'], {
  description: 'Colorspace',
  default: undefined,
})

export const ImageEffortSchema = t.UnionEnum(['low', 'medium', 'high', 'max'], {
  description: 'Image effort',
  default: undefined,
})

export const ImageFormatSchema = t.UnionEnum(['jpeg', 'jxl', 'webp'], {
  description: 'Image format',
  default: undefined,
})

export const AdminConfigGeneratedFullsizeImageDtoSchema = t.Object({
  effort: ImageEffortSchema,
  enabled: t.Boolean({ description: 'Enabled' }),
  format: ImageFormatSchema,
  progressive: t.Optional(t.Boolean({ description: 'Progressive' })),
  quality: t.Integer({ minimum: 1, maximum: 100, description: 'Quality' }),
})

export const AdminConfigGeneratedImageDtoSchema = t.Object({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  progressive: t.Optional(t.Boolean({ description: 'Progressive' })),
  quality: t.Integer({ minimum: 1, maximum: 100, description: 'Quality' }),
  size: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Size' }),
})

export const AdminConfigImageDtoSchema = t.Object({
  colorspace: ColorspaceSchema,
  extractEmbedded: t.Boolean({ description: 'Extract embedded' }),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export const AdminConfigIntegrityChecksumJobDtoSchema = t.Object(
  {
    cronExpression: t.String({
      description: 'Cron expression for when the integrity check should run',
    }),
    enabled: t.Boolean({ description: 'Enabled' }),
    percentageLimit: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description: 'Percentage limit of the integrity checksum job',
    }),
    timeLimit: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'How long the integrity checksum job may run for',
    }),
  },
  { description: 'Integrity checksum job config' },
)

export const AdminConfigIntegrityJobDtoSchema = t.Object(
  {
    cronExpression: t.String({
      description: 'Cron expression for when the integrity check should run',
    }),
    enabled: t.Boolean({ description: 'Enabled' }),
  },
  { description: 'Integrity job config' },
)

export const AdminConfigIntegrityChecksDtoSchema = t.Object(
  {
    checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
    missingFiles: AdminConfigIntegrityJobDtoSchema,
    untrackedFiles: AdminConfigIntegrityJobDtoSchema,
  },
  { description: 'Integrity checks config' },
)

export const AdminConfigJobSettingsDtoSchema = t.Object({
  concurrency: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Concurrency' }),
})

export const AdminConfigJobDtoSchema = t.Object({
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

export const AdminConfigLibraryScanDtoSchema = t.Object({
  cronExpression: t.String({ description: 'Cron expression' }),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigLibraryWatchDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigLibraryDtoSchema = t.Object({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export const LogLevelSchema = t.UnionEnum(['verbose', 'debug', 'log', 'warn', 'error', 'fatal'], {
  description: 'Log level',
  default: undefined,
})

export const AdminConfigLoggingDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
  level: LogLevelSchema,
})

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
  interval: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  timeout: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
})

export const AdminConfigDuplicateDetectionDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
  maxDistance: t.Number({
    format: 'double',
    minimum: 0.001,
    maximum: 0.1,
    description: 'Maximum distance threshold for duplicate detection',
  }),
})

export const AdminConfigFacialRecognitionDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
  maxDistance: t.Number({
    format: 'double',
    minimum: 0.1,
    maximum: 2,
    description: 'Maximum distance threshold for face recognition',
  }),
  minFaces: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Minimum number of faces required for recognition',
  }),
  minScore: t.Number({
    format: 'double',
    minimum: 0.1,
    maximum: 1,
    description: 'Minimum confidence score for face detection',
  }),
  modelName: t.String({ description: 'Name of the model to use' }),
})

export const AdminConfigOcrDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
  maxResolution: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Maximum resolution for OCR processing',
  }),
  minDetectionScore: t.Number({
    format: 'double',
    minimum: 0.1,
    maximum: 1,
    description: 'Minimum confidence score for text detection',
  }),
  minRecognitionScore: t.Number({
    format: 'double',
    minimum: 0.1,
    maximum: 1,
    description: 'Minimum confidence score for text recognition',
  }),
  modelName: t.String({ description: 'Name of the model to use' }),
})

export const AdminConfigMachineLearningDtoSchema = t.Object({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: t.Boolean({ description: 'Enabled' }),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: t.Array(t.String(), { minItems: 1, description: 'ML service URLs' }),
})

export const AdminConfigMapDtoSchema = t.Object({
  darkStyle: t.String({ format: 'uri', description: 'Dark map style URL' }),
  enabled: t.Boolean({ description: 'Enabled' }),
  lightStyle: t.String({ format: 'uri', description: 'Light map style URL' }),
})

export const AdminConfigFacesDtoSchema = t.Object({ import: t.Boolean({ description: 'Import' }) })

export const AdminConfigMetadataDtoSchema = t.Object({ faces: AdminConfigFacesDtoSchema })

export const ReleaseChannelSchema = t.UnionEnum(['stable', 'releaseCandidate'], {
  description: 'Release channel',
  default: undefined,
})

export const AdminConfigNewVersionCheckDtoSchema = t.Object({
  channel: ReleaseChannelSchema,
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigNightlyTasksDtoSchema = t.Object({
  clusterNewFaces: t.Boolean({ description: 'Cluster new faces' }),
  databaseCleanup: t.Boolean({ description: 'Database cleanup' }),
  generateMemories: t.Boolean({ description: 'Generate memories' }),
  missingThumbnails: t.Boolean({ description: 'Missing thumbnails' }),
  startTime: t.String({
    pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$',
    description: 'Start time (HH:MM)',
  }),
  syncQuotaUsage: t.Boolean({ description: 'Sync quota usage' }),
})

export const AdminConfigSmtpTransportDtoSchema = t.Object({
  host: t.String({ description: 'SMTP server hostname' }),
  ignoreCert: t.Boolean({ description: 'Whether to ignore SSL certificate errors' }),
  password: t.String({ description: 'SMTP password' }),
  port: t.Integer({ minimum: 0, maximum: 65535, description: 'SMTP server port' }),
  secure: t.Boolean({ description: 'Whether to use secure connection (TLS/SSL)' }),
  username: t.String({ description: 'SMTP username' }),
})

export const AdminConfigSmtpDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether SMTP email notifications are enabled' }),
  from: t.String({ description: 'Email address to send from' }),
  replyTo: t.String({ description: 'Email address for replies' }),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export const AdminConfigNotificationsDtoSchema = t.Object({ smtp: AdminConfigSmtpDtoSchema })

export const OAuthTokenEndpointAuthMethodSchema = t.UnionEnum(
  ['client_secret_post', 'client_secret_basic'],
  { description: 'OAuth token endpoint auth method', default: undefined },
)

export const AdminConfigOAuthDtoSchema = t.Object({
  accountManagementUrl: t.Optional(
    t.String({ description: 'Account management URL', default: '' }),
  ),
  allowInsecureRequests: t.Boolean({ description: 'Allow insecure requests' }),
  autoLaunch: t.Boolean({ description: 'Auto launch' }),
  autoRegister: t.Boolean({ description: 'Auto register' }),
  buttonText: t.String({ description: 'Button text' }),
  clientId: t.String({ description: 'Client ID' }),
  clientSecret: t.String({ description: 'Client secret' }),
  defaultStorageQuota: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Default storage quota' }),
    t.Null(),
  ]),
  enabled: t.Boolean({ description: 'Enabled' }),
  endSessionEndpoint: t.String({ description: 'End session endpoint' }),
  issuerUrl: t.String({ description: 'Issuer URL' }),
  mobileOverrideEnabled: t.Boolean({ description: 'Mobile override enabled' }),
  mobileRedirectUri: t.String({
    description: 'Mobile redirect URI (set to empty string to disable)',
  }),
  profileSigningAlgorithm: t.String({ description: 'Profile signing algorithm' }),
  prompt: t.String({ description: 'OAuth prompt parameter (e.g. select_account, login, consent)' }),
  roleClaim: t.String({ description: 'Role claim' }),
  scope: t.String({ description: 'Scope' }),
  signingAlgorithm: t.String({ description: 'Signing algorithm' }),
  storageLabelClaim: t.String({ description: 'Storage label claim' }),
  storageQuotaClaim: t.String({ description: 'Storage quota claim' }),
  timeout: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Timeout' }),
  tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
})

export const AdminConfigPasskeyDtoSchema = t.Object({
  additionalDomains: t.Array(t.String({ format: 'uri' }), { description: 'Additional domains' }),
  domain: t.Union([t.String({ format: 'uri', description: 'Passkey domain' }), t.Null()]),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigPasswordLoginDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigReverseGeocodingDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigServerDtoSchema = t.Object({
  externalDomain: t.String({ description: 'External domain' }),
  loginPageMessage: t.String({ description: 'Login page message' }),
  publicUsers: t.Boolean({ description: 'Public users' }),
})

export const AdminConfigStorageTemplateDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
  hashVerificationEnabled: t.Boolean({ description: 'Hash verification enabled' }),
  template: t.String({ description: 'Template' }),
})

export const AdminConfigTemplateEmailsDtoSchema = t.Object({
  albumInviteTemplate: t.String({ description: 'Album invite template' }),
  albumUpdateTemplate: t.String({ description: 'Album update template' }),
  welcomeTemplate: t.String({ description: 'Welcome template' }),
})

export const AdminConfigTemplatesDtoSchema = t.Object({ email: AdminConfigTemplateEmailsDtoSchema })

export const AdminConfigThemeDtoSchema = t.Object({
  customCss: t.String({ description: 'Custom CSS for theming' }),
})

export const AdminConfigTrashDtoSchema = t.Object({
  days: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Days' }),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const AdminConfigUserDtoSchema = t.Object({
  deleteDelay: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Delete delay' }),
})

export const AdminConfigDtoSchema = t.Object(
  {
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
  },
  { description: 'Configuration properties that are visible to the admin' },
)

export const AdminOnboardingUpdateDtoSchema = t.Object({
  isOnboarded: t.Boolean({ description: 'Is admin onboarded' }),
})

export const AlbumUserResponseDtoSchema = t.Object({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export const ContributorCountResponseDtoSchema = t.Object({
  assetCount: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of assets contributed',
  }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const AssetOrderSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'Asset sort order',
  default: undefined,
})

export const AlbumResponseDtoSchema = t.Object({
  albumName: t.String({ description: 'Album name' }),
  albumThumbnailAssetId: t.Union([
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Thumbnail asset ID',
    }),
    t.Null(),
  ]),
  albumUsers: t.Array(AlbumUserResponseDtoSchema, {
    minItems: 1,
    description:
      'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
  }),
  assetCount: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Number of assets' }),
  contributorCounts: t.Optional(t.Array(ContributorCountResponseDtoSchema)),
  createdAt: t.Date({ description: 'Creation date' }),
  description: t.Union([t.String({ description: 'Album description' }), t.Null()]),
  endDate: t.Optional(
    t.Date({ description: 'UTC representation of (local) end date (latest asset)' }),
  ),
  hasSharedLink: t.Boolean({ description: 'Has shared link' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  isActivityEnabled: t.Boolean({ description: 'Activity feed enabled' }),
  lastModifiedAssetTimestamp: t.Optional(t.Date({ description: 'Last modified asset timestamp' })),
  order: t.Optional(AssetOrderSchema),
  shared: t.Boolean({ description: 'Is shared album' }),
  startDate: t.Optional(
    t.Date({ description: 'UTC representation of (local) start date (earliest asset)' }),
  ),
  updatedAt: t.Date({ description: 'Last update date' }),
})

export const AlbumStatisticsResponseDtoSchema = t.Object({
  notShared: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of non-shared albums',
  }),
  owned: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of owned albums',
  }),
  shared: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of shared albums',
  }),
})

export const AlbumUserCreateDtoSchema = t.Object({
  role: AlbumUserRoleSchema,
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const AlbumsAddAssetsDtoSchema = t.Object({
  albumIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Album IDs' },
  ),
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs' },
  ),
})

export const BulkIdErrorReasonSchema = t.UnionEnum(
  ['duplicate', 'no_permission', 'not_found', 'unknown', 'validation'],
  { description: 'Error reason', default: undefined },
)

export const AlbumsAddAssetsResponseDtoSchema = t.Object({
  error: t.Optional(BulkIdErrorReasonSchema),
  success: t.Boolean({ description: 'Operation success' }),
})

export const AlbumsResponseSchema = t.Object({ defaultAssetOrder: AssetOrderSchema })

export const AlbumsUpdateSchema = t.Object(
  { defaultAssetOrder: t.Optional(AssetOrderSchema) },
  { description: 'Album preferences' },
)

export const PermissionSchema = t.UnionEnum(
  [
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
  ],
  { description: 'List of permissions', default: undefined },
)

export const ApiKeyCreateDtoSchema = t.Object({
  name: t.Optional(t.String({ description: 'API key name' })),
  permissions: t.Array(PermissionSchema, { minItems: 1, description: 'List of permissions' }),
})

export const ApiKeyResponseDtoSchema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'API key ID',
  }),
  name: t.String({ description: 'API key name' }),
  permissions: t.Array(PermissionSchema, { description: 'List of permissions' }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
})

export const ApiKeyCreateResponseDtoSchema = t.Object({
  apiKey: ApiKeyResponseDtoSchema,
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'API key ID',
  }),
  name: t.String({ description: 'API key name' }),
  permissions: t.Array(PermissionSchema, { description: 'List of permissions' }),
  secret: t.String({ description: 'API key secret (only shown once)' }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
})

export const ApiKeyUpdateDtoSchema = t.Object({
  name: t.Optional(t.String({ description: 'API key name' })),
  permissions: t.Optional(
    t.Array(PermissionSchema, { minItems: 1, description: 'List of permissions' }),
  ),
})

export const AssetBulkDeleteDtoSchema = t.Object({
  force: t.Optional(t.Boolean({ description: 'Force delete even if in use' })),
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'IDs to process' },
  ),
})

export const AssetVisibilitySchema = t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
  description: 'Asset visibility',
  default: undefined,
})

export const AssetBulkUpdateDtoSchema = t.Object({
  dateTimeOriginal: t.Optional(t.String({ description: 'Original date and time' })),
  dateTimeRelative: t.Optional(
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Relative time offset in minutes',
    }),
  ),
  description: t.Optional(t.Union([t.String({ description: 'Asset description' }), t.Null()])),
  duplicateId: t.Optional(t.Union([t.String({ description: 'Duplicate ID' }), t.Null()])),
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs to update' },
  ),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  latitude: t.Optional(
    t.Number({ format: 'double', minimum: -90, maximum: 90, description: 'Latitude coordinate' }),
  ),
  longitude: t.Optional(
    t.Number({
      format: 'double',
      minimum: -180,
      maximum: 180,
      description: 'Longitude coordinate',
    }),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 5,
        description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
      }),
      t.Null(),
    ]),
  ),
  timeZone: t.Optional(t.String({ description: 'Time zone (IANA timezone)' })),
  visibility: t.Optional(AssetVisibilitySchema),
})

export const AssetBulkUploadCheckItemSchema = t.Object({
  checksum: t.String({ description: 'Base64 or hex encoded SHA1 hash' }),
  id: t.String({
    description:
      'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
  }),
})

export const AssetBulkUploadCheckDtoSchema = t.Object({
  assets: t.Array(AssetBulkUploadCheckItemSchema, { description: 'Assets to check' }),
})

export const AssetUploadActionSchema = t.UnionEnum(['accept', 'reject'], {
  description: 'Upload action',
  default: undefined,
})

export const AssetRejectReasonSchema = t.UnionEnum(['duplicate', 'unsupported-format'], {
  description: 'Rejection reason if rejected',
  default: undefined,
})

export const AssetBulkUploadCheckResultSchema = t.Object({
  action: AssetUploadActionSchema,
  assetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Existing asset ID if duplicate',
    }),
  ),
  id: t.String({
    description: 'Client-side identifier echoed from the request to match results to inputs',
  }),
  isTrashed: t.Optional(t.Boolean({ description: 'Whether existing asset is trashed' })),
  reason: t.Optional(AssetRejectReasonSchema),
})

export const AssetBulkUploadCheckResponseDtoSchema = t.Object({
  results: t.Array(AssetBulkUploadCheckResultSchema, { description: 'Upload check results' }),
})

export const AssetCopyDtoSchema = t.Object({
  albums: t.Optional(t.Boolean({ description: 'Copy album associations', default: true })),
  favorite: t.Optional(t.Boolean({ description: 'Copy favorite status', default: true })),
  sharedLinks: t.Optional(t.Boolean({ description: 'Copy shared links', default: true })),
  sidecar: t.Optional(t.Boolean({ description: 'Copy sidecar file', default: true })),
  sourceId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Source asset ID',
  }),
  stack: t.Optional(t.Boolean({ description: 'Copy stack association', default: true })),
  targetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Target asset ID',
  }),
})

export const AssetEditActionSchema = t.UnionEnum(['crop', 'rotate', 'mirror'], {
  description: 'Type of edit action to perform',
  default: undefined,
})

export const CropParametersSchema = t.Object({
  height: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Height of the crop' }),
  width: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Width of the crop' }),
  x: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Top-Left X coordinate of crop',
  }),
  y: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Top-Left Y coordinate of crop',
  }),
})

export const RotateParametersSchema = t.Object({
  angle: t.Integer({ minimum: 0, maximum: 270, description: 'Rotation angle in degrees' }),
})

export const MirrorAxisSchema = t.UnionEnum(['horizontal', 'vertical'], {
  description: 'Axis to mirror along',
  default: undefined,
})

export const MirrorParametersSchema = t.Object({ axis: MirrorAxisSchema })

export const AssetEditActionItemDtoSchema = t.Object({
  action: AssetEditActionSchema,
  parameters: t.Union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema], {
    description: 'List of edit actions to apply (crop, rotate, or mirror)',
  }),
})

export const AssetEditActionItemResponseDtoSchema = t.Object({
  action: AssetEditActionSchema,
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset edit ID',
  }),
  parameters: t.Union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema], {
    description: 'List of edit actions to apply (crop, rotate, or mirror)',
  }),
})

export const AssetEditsCreateDtoSchema = t.Object({
  edits: t.Array(AssetEditActionItemDtoSchema, {
    minItems: 1,
    description: 'List of edit actions to apply (crop, rotate, or mirror)',
  }),
})

export const AssetEditsResponseDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID these edits belong to',
  }),
  edits: t.Array(AssetEditActionItemResponseDtoSchema, {
    description: 'List of edit actions applied to the asset',
  }),
})

export const AssetFaceCreateDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  height: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Face bounding box height',
  }),
  imageHeight: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image height in pixels',
  }),
  imageWidth: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image width in pixels',
  }),
  personId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  ),
  width: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Face bounding box width',
  }),
  x: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Face bounding box X coordinate',
  }),
  y: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Face bounding box Y coordinate',
  }),
})

export const AssetFaceDeleteDtoSchema = t.Object({
  force: t.Boolean({ description: 'Force delete even if person has other faces' }),
})

export const PersonUserRoleSchema = t.UnionEnum(['read', 'write', 'admin'], {
  description: 'Levels of access for managing people resources on behalf of another user.',
  default: undefined,
})

export const PersonOtherResponseDtoSchema = t.Object({
  birthDate: t.Union([t.String(), t.Null()]),
  name: t.Union([t.String(), t.Null()]),
  role: PersonUserRoleSchema,
  sharedById: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
})

export const PeopleUserResponseDtoSchema = t.Object({
  avatarColor: UserAvatarColorSchema,
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    description: 'User email',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  name: t.Union([t.String({ description: 'User name' }), t.Null()]),
  profileChangedAt: t.Date({ description: 'Profile change date' }),
  profileImagePath: t.Union([t.String({ description: 'Profile image path' }), t.Null()]),
  role: PersonUserRoleSchema,
})

export const PersonResponseDtoSchema = t.Object({
  birthDate: t.Union([t.Date({ description: 'Person date of birth' }), t.Null()]),
  color: t.Optional(t.String({ description: 'Person color (hex)' })),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
  isFavorite: t.Optional(t.Boolean({ description: 'Is favorite' })),
  isHidden: t.Boolean({ description: 'Is hidden' }),
  name: t.Union([t.String({ description: 'Person name' }), t.Null()]),
  otherPeople: t.Array(PersonOtherResponseDtoSchema),
  sharedBy: t.Array(PeopleUserResponseDtoSchema, {
    description: 'Users that gave the current user access to this person',
  }),
  sharedWith: t.Array(PeopleUserResponseDtoSchema, {
    description: 'Users the current user gave access to this person',
  }),
  thumbnailPath: t.Union([t.String({ description: 'Thumbnail path' }), t.Null()]),
  updatedAt: t.Optional(t.Date({ description: 'Last update date' })),
})

export const SourceTypeSchema = t.UnionEnum(['machine-learning', 'exif', 'manual'], {
  description: 'Face detection source type',
  default: undefined,
})

export const AssetFaceResponseDtoSchema = t.Object(
  {
    boundingBoxX1: t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X1 coordinate',
    }),
    boundingBoxX2: t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X2 coordinate',
    }),
    boundingBoxY1: t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y1 coordinate',
    }),
    boundingBoxY2: t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y2 coordinate',
    }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Face ID',
    }),
    imageHeight: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Image height in pixels',
    }),
    imageWidth: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Image width in pixels',
    }),
    person: t.Union([PersonResponseDtoSchema, t.Null()]),
    sourceType: t.Optional(SourceTypeSchema),
  },
  { description: 'Asset face with person' },
)

export const AssetFaceUpdateItemSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  personId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  ),
})

export const AssetFaceUpdateDtoSchema = t.Object({
  data: t.Array(AssetFaceUpdateItemSchema, { description: 'Face update items' }),
})

export const AssetFileTypeSchema = t.UnionEnum(
  ['fullsize', 'preview', 'thumbnail', 'sidecar', 'encoded_video'],
  { description: 'Type of file', default: undefined },
)

export const AssetFileResponseDtoSchema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset file ID',
  }),
  isEdited: t.Boolean({ description: 'The file was generated from an edit' }),
  isProgressive: t.Boolean({ description: 'The file is a progressively encoded JPEG' }),
  isTransparent: t.Boolean({ description: 'The file is transparent' }),
  path: t.String({ description: 'File path' }),
  type: AssetFileTypeSchema,
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Update date' }),
})

export const AssetIdErrorReasonSchema = t.UnionEnum(['duplicate', 'no_permission', 'not_found'], {
  description: 'Error reason if failed',
  default: undefined,
})

export const AssetIdsDtoSchema = t.Object({
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs' },
  ),
})

export const AssetIdsResponseDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  error: t.Optional(AssetIdErrorReasonSchema),
  success: t.Boolean({ description: 'Whether operation succeeded' }),
})

export const AssetJobNameSchema = t.UnionEnum(
  ['refresh-faces', 'refresh-metadata', 'regenerate-thumbnail', 'transcode-video'],
  { description: 'Job name', default: undefined },
)

export const AssetJobsDtoSchema = t.Object({
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs' },
  ),
  name: AssetJobNameSchema,
})

export const AssetMetadataUpsertItemDtoSchema = t.Object({
  key: t.String({ description: 'Metadata key' }),
  value: t.Record(t.String(), t.Unknown(), { description: 'Metadata value (object)' }),
})

export const AssetMediaCreateDtoSchema = t.Object({
  assetData: t.File({ description: 'Asset file data' }),
  duration: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Duration in milliseconds (for videos)',
    }),
  ),
  fileCreatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'File creation date' }),
  fileModifiedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'File modification date',
  }),
  filename: t.Optional(t.String({ description: 'Filename' })),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  livePhotoVideoId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Live photo video ID',
    }),
  ),
  metadata: t.Optional(
    t.Array(AssetMetadataUpsertItemDtoSchema, { description: 'Asset metadata items' }),
  ),
  sidecarData: t.Optional(t.File({ description: 'Sidecar file data' })),
  visibility: t.Optional(AssetVisibilitySchema),
})

export const AssetMediaStatusSchema = t.UnionEnum(['created', 'duplicate'], {
  description: 'Upload status',
  default: undefined,
})

export const AssetMediaResponseDtoSchema = t.Object({
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset media ID',
  }),
  status: AssetMediaStatusSchema,
})

export const AssetMediaSizeSchema = t.UnionEnum(['fullsize', 'preview', 'thumbnail'], {
  description: 'Asset media size',
  default: undefined,
})

export const AssetMetadataBulkDeleteItemDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  key: t.String({ description: 'Metadata key' }),
})

export const AssetMetadataBulkDeleteDtoSchema = t.Object({
  items: t.Array(AssetMetadataBulkDeleteItemDtoSchema, { description: 'Metadata items to delete' }),
})

export const AssetMetadataBulkResponseDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  key: t.String({ description: 'Metadata key' }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
  value: t.Record(t.String(), t.Unknown(), { description: 'Metadata value (object)' }),
})

export const AssetMetadataBulkUpsertItemDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  key: t.String({ description: 'Metadata key' }),
  value: t.Record(t.String(), t.Unknown(), { description: 'Metadata value (object)' }),
})

export const AssetMetadataBulkUpsertDtoSchema = t.Object({
  items: t.Array(AssetMetadataBulkUpsertItemDtoSchema, { description: 'Metadata items to upsert' }),
})

export const AssetMetadataResponseDtoSchema = t.Object({
  key: t.String({ description: 'Metadata key' }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
  value: t.Record(t.String(), t.Unknown(), { description: 'Metadata value (object)' }),
})

export const AssetMetadataUpsertDtoSchema = t.Object({
  items: t.Array(AssetMetadataUpsertItemDtoSchema, { description: 'Metadata items to upsert' }),
})

export const AssetOcrResponseDtoSchema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
  }),
  boxScore: t.Number({ format: 'double', description: 'Confidence score for text detection box' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
  }),
  text: t.String({ description: 'Recognized text' }),
  textScore: t.Number({ format: 'double', description: 'Confidence score for text recognition' }),
  x1: t.Number({ format: 'double', description: 'Normalized x coordinate of box corner 1 (0-1)' }),
  x2: t.Number({ format: 'double', description: 'Normalized x coordinate of box corner 2 (0-1)' }),
  x3: t.Number({ format: 'double', description: 'Normalized x coordinate of box corner 3 (0-1)' }),
  x4: t.Number({ format: 'double', description: 'Normalized x coordinate of box corner 4 (0-1)' }),
  y1: t.Number({ format: 'double', description: 'Normalized y coordinate of box corner 1 (0-1)' }),
  y2: t.Number({ format: 'double', description: 'Normalized y coordinate of box corner 2 (0-1)' }),
  y3: t.Number({ format: 'double', description: 'Normalized y coordinate of box corner 3 (0-1)' }),
  y4: t.Number({ format: 'double', description: 'Normalized y coordinate of box corner 4 (0-1)' }),
})

export const AssetOrderBySchema = t.UnionEnum(['takenAt', 'createdAt'], {
  description: 'Asset sorting property',
  default: undefined,
})

export const ExifResponseDtoSchema = t.Object(
  {
    city: t.Optional(t.Union([t.String({ description: 'City name', default: null }), t.Null()])),
    country: t.Optional(
      t.Union([t.String({ description: 'Country name', default: null }), t.Null()]),
    ),
    dateTimeOriginal: t.Optional(
      t.Union([t.Date({ description: 'Original date/time', default: null }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Image description', default: null }), t.Null()]),
    ),
    exifImageHeight: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Image height in pixels',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    exifImageWidth: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Image width in pixels',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    exposureTime: t.Optional(
      t.Union([t.String({ description: 'Exposure time', default: null }), t.Null()]),
    ),
    fNumber: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'F-number (aperture)', default: null }),
        t.Null(),
      ]),
    ),
    fileSizeInByte: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'File size in bytes',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    focalLength: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Focal length in mm', default: null }),
        t.Null(),
      ]),
    ),
    iso: t.Optional(
      t.Union([
        t.Integer({
          minimum: -9007199254740991,
          maximum: 9007199254740991,
          description: 'ISO sensitivity',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    latitude: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'GPS latitude', default: null }),
        t.Null(),
      ]),
    ),
    lensModel: t.Optional(
      t.Union([t.String({ description: 'Lens model', default: null }), t.Null()]),
    ),
    longitude: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'GPS longitude', default: null }),
        t.Null(),
      ]),
    ),
    make: t.Optional(t.Union([t.String({ description: 'Camera make', default: null }), t.Null()])),
    model: t.Optional(
      t.Union([t.String({ description: 'Camera model', default: null }), t.Null()]),
    ),
    modifyDate: t.Optional(
      t.Union([t.Date({ description: 'Modification date/time', default: null }), t.Null()]),
    ),
    orientation: t.Optional(
      t.Union([t.String({ description: 'Image orientation', default: null }), t.Null()]),
    ),
    projectionType: t.Optional(
      t.Union([t.String({ description: 'Projection type', default: null }), t.Null()]),
    ),
    rating: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 5, description: 'Rating', default: null }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([t.String({ description: 'State/province name', default: null }), t.Null()]),
    ),
    timeZone: t.Optional(
      t.Union([t.String({ description: 'Time zone', default: null }), t.Null()]),
    ),
  },
  { description: 'EXIF response' },
)

export const AssetStackResponseDtoSchema = t.Object({
  assetCount: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of assets in stack',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Stack ID',
  }),
  primaryAssetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Primary asset ID',
  }),
})

export const TagResponseDtoSchema = t.Object({
  color: t.Optional(t.String({ description: 'Tag color (hex)' })),
  createdAt: t.Date({ description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Tag ID',
  }),
  name: t.String({ description: 'Tag name' }),
  parentId: t.Optional(t.String({ description: 'Parent tag ID' })),
  updatedAt: t.Date({ description: 'Last update date' }),
  value: t.String({ description: 'Tag value (full path)' }),
})

export const AssetTypeEnumSchema = t.UnionEnum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'], {
  description: 'Asset type',
  default: undefined,
})

export const AssetResponseDtoSchema = t.Object({
  checksum: t.String({ description: 'Base64 encoded SHA1 hash' }),
  createdAt: t.Date({
    description: 'The UTC timestamp when the asset was originally uploaded to Immich.',
  }),
  duplicateId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Duplicate group ID',
      }),
      t.Null(),
    ]),
  ),
  duration: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'Video/gif duration in milliseconds (null for static images)',
    }),
    t.Null(),
  ]),
  exifInfo: t.Optional(ExifResponseDtoSchema),
  fileCreatedAt: t.Date({
    description:
      'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
  }),
  fileModifiedAt: t.Date({
    description:
      'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
  }),
  hasMetadata: t.Boolean({ description: 'Whether asset has metadata' }),
  height: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Asset height' }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  isArchived: t.Boolean({ description: 'Is archived' }),
  isEdited: t.Boolean({ description: 'Is edited' }),
  isFavorite: t.Boolean({ description: 'Is favorite' }),
  isOffline: t.Boolean({ description: 'Is offline' }),
  isTrashed: t.Boolean({ description: 'Is trashed' }),
  libraryId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Library ID',
      }),
      t.Null(),
    ]),
  ),
  livePhotoVideoId: t.Optional(
    t.Union([t.String({ description: 'Live photo video ID' }), t.Null()]),
  ),
  localDateTime: t.Date({
    description:
      'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
  }),
  originalFileName: t.String({ description: 'Original file name' }),
  originalMimeType: t.Optional(t.String({ description: 'Original MIME type' })),
  originalPath: t.String({ description: 'Original file path' }),
  owner: t.Optional(UserResponseDtoSchema),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner user ID',
  }),
  people: t.Optional(t.Array(PersonResponseDtoSchema)),
  stack: t.Optional(t.Union([AssetStackResponseDtoSchema, t.Null()])),
  tags: t.Optional(t.Array(TagResponseDtoSchema)),
  thumbhash: t.Union([
    t.String({
      description:
        'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
    }),
    t.Null(),
  ]),
  type: AssetTypeEnumSchema,
  updatedAt: t.Date({
    description:
      'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
  }),
  visibility: AssetVisibilitySchema,
  width: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Asset width' }),
    t.Null(),
  ]),
})

export const AssetStatsResponseDtoSchema = t.Object({
  images: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of images',
  }),
  total: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of assets',
  }),
  videos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of videos',
  }),
})

export const AuthCodeCreateDtoSchema = t.Object({
  codeChallenge: t.String({
    pattern: '^[A-Za-z0-9_-]{43}$',
    description: 'PKCE code challenge (S256, base64url)',
  }),
})

export const AuthCodeExchangeDtoSchema = t.Object({
  code: t.String({ minLength: 1, description: 'One-time code' }),
  codeVerifier: t.String({
    pattern:
      '^(?=(?:^[A-Za-z0-9_-]*$))[\\s\\S]*?(?:^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$)',
    minLength: 43,
    maxLength: 128,
    description: 'PKCE code verifier (base64url)',
  }),
})

export const AuthCodeResponseDtoSchema = t.Object({
  code: t.String({ description: 'One-time code' }),
})

export const AuthStatusResponseDtoSchema = t.Object({
  expiresAt: t.Optional(t.String({ description: 'Session expiration date' })),
  isElevated: t.Boolean({ description: 'Is elevated session' }),
  password: t.Boolean({ description: 'Has password set' }),
  pinCode: t.Boolean({ description: 'Has PIN code set' }),
  pinExpiresAt: t.Optional(t.String({ description: 'PIN expiration date' })),
})

export const AvatarUpdateSchema = t.Object({ color: t.Optional(UserAvatarColorSchema) })

export const BoolFilterSchema = t.Object({ eq: t.Boolean() })

export const BulkIdResponseDtoSchema = t.Object({
  error: t.Optional(BulkIdErrorReasonSchema),
  errorMessage: t.Optional(t.String()),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'ID',
  }),
  success: t.Boolean({ description: 'Whether operation succeeded' }),
})

export const BulkIdsDtoSchema = t.Object({
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'IDs to process' },
  ),
})

export const CalendarHeatmapResponseDtoSchema = t.Object({
  from: t.String({ example: '2024-01-01', description: 'Start date in UTC' }),
  series: t.Array(
    t.Object({
      count: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Activity count' }),
      date: t.String({ example: '2024-01-01', description: 'Date in UTC' }),
    }),
  ),
  to: t.String({ example: '2024-12-31', description: 'End date in UTC' }),
  totalCount: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total activity count over the period',
  }),
})

export const CalendarHeatmapTypeSchema = t.UnionEnum(['Upload', 'Taken'], {
  description: 'Type of calendar heatmap',
  default: undefined,
})

export const CastResponseSchema = t.Object({
  gCastEnabled: t.Boolean({ description: 'Whether Google Cast is enabled' }),
})

export const CastUpdateSchema = t.Object({
  gCastEnabled: t.Optional(t.Boolean({ description: 'Whether Google Cast is enabled' })),
})

export const ChangePasswordDtoSchema = t.Object({
  invalidateSessions: t.Optional(
    t.Boolean({ description: 'Invalidate all other sessions', default: false }),
  ),
  newPassword: t.String({
    minLength: 8,
    example: 'password',
    description: 'New password (min 8 characters)',
  }),
  password: t.String({ example: 'password', description: 'Current password' }),
})

export const ClusterGroupRequestCreateDtoSchema = t.Object({
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User to invite into the cluster group',
  }),
})

export const ClusterGroupRequestResponseDtoSchema = t.Object({
  clusterGroupId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Cluster group the user is invited to join',
  }),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Request ID',
  }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User the request was created for',
  }),
})

export const CreateAlbumDtoSchema = t.Object({
  albumName: t.String({ description: 'Album name' }),
  albumUsers: t.Optional(t.Array(AlbumUserCreateDtoSchema, { description: 'Album users' })),
  assetIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Initial asset IDs' },
    ),
  ),
  description: t.Optional(t.Union([t.String({ description: 'Album description' }), t.Null()])),
})

export const CreateLibraryDtoSchema = t.Object({
  exclusionPatterns: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Import paths (max 128)' }),
  ),
  name: t.Optional(t.String({ minLength: 1, description: 'Library name' })),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner user ID',
  }),
})

export const CreateProfileImageDtoSchema = t.Object({
  file: t.File({ description: 'Profile image file' }),
})

export const CreateProfileImageResponseDtoSchema = t.Object({
  profileChangedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'Profile image change date',
  }),
  profileImagePath: t.String({ description: 'Profile image file path' }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const DatabaseBackupDeleteDtoSchema = t.Object({
  backups: t.Array(t.String(), { description: 'Backup filenames to delete' }),
})

export const DatabaseBackupDtoSchema = t.Object({
  filename: t.String({ description: 'Backup filename' }),
  filesize: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Backup file size',
  }),
  timezone: t.String({ description: 'Backup timezone' }),
})

export const DatabaseBackupListResponseDtoSchema = t.Object({
  backups: t.Array(DatabaseBackupDtoSchema, { description: 'List of backups' }),
})

export const DatabaseBackupUploadDtoSchema = t.Object({
  file: t.Optional(t.File({ description: 'Database backup file' })),
})

export const DateFilterSchema = t.Object({
  eq: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  gt: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  gte: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  lt: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  lte: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  ne: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
})

export const DateFilterNullableSchema = t.Object({
  eq: t.Optional(t.Union([t.Date({ example: '2024-01-01T00:00:00.000Z' }), t.Null()])),
  gt: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  gte: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  lt: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  lte: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
  ne: t.Optional(t.Union([t.Date({ example: '2024-01-01T00:00:00.000Z' }), t.Null()])),
})

export const DownloadArchiveDtoSchema = t.Object({
  archiveName: t.Optional(
    t.String({ description: 'The name of the archive to download, without extension' }),
  ),
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs' },
  ),
  edited: t.Optional(t.Boolean({ description: 'Download edited asset if available' })),
})

export const DownloadArchiveInfoSchema = t.Object({
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs in this archive' },
  ),
  size: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Archive size in bytes',
  }),
})

export const DownloadInfoDtoSchema = t.Object({
  albumId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID to download',
    }),
  ),
  archiveSize: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Archive size limit in bytes',
    }),
  ),
  assetIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs to download' },
    ),
  ),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID to download assets from',
    }),
  ),
})

export const DownloadResponseSchema = t.Object({
  archiveSize: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Maximum archive size in bytes',
  }),
  includeEmbeddedVideos: t.Boolean({
    description: 'Whether to include embedded videos in downloads',
  }),
})

export const DownloadResponseDtoSchema = t.Object({
  archives: t.Array(DownloadArchiveInfoSchema, { description: 'Archive information' }),
  totalSize: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total size in bytes',
  }),
})

export const DownloadUpdateSchema = t.Object({
  archiveSize: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Maximum archive size in bytes',
    }),
  ),
  includeEmbeddedVideos: t.Optional(
    t.Boolean({ description: 'Whether to include embedded videos in downloads' }),
  ),
})

export const DuplicateResolveGroupDtoSchema = t.Object({
  duplicateId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
  }),
  keepAssetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs to keep' },
  ),
  trashAssetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs to trash or delete' },
  ),
})

export const DuplicateResolveDtoSchema = t.Object({
  groups: t.Array(DuplicateResolveGroupDtoSchema, {
    minItems: 1,
    description: 'List of duplicate groups to resolve',
  }),
})

export const DuplicateResponseDtoSchema = t.Object({
  assets: t.Array(AssetResponseDtoSchema, { description: 'Duplicate assets' }),
  duplicateId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Duplicate group ID',
  }),
  suggestedKeepAssetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Suggested asset IDs to keep based on file size and EXIF data' },
  ),
})

export const EmailNotificationsResponseSchema = t.Object({
  albumInvite: t.Boolean({
    description: 'Whether to receive email notifications for album invites',
  }),
  albumUpdate: t.Boolean({
    description: 'Whether to receive email notifications for album updates',
  }),
  enabled: t.Boolean({ description: 'Whether email notifications are enabled' }),
})

export const EmailNotificationsUpdateSchema = t.Object({
  albumInvite: t.Optional(
    t.Boolean({ description: 'Whether to receive email notifications for album invites' }),
  ),
  albumUpdate: t.Optional(
    t.Boolean({ description: 'Whether to receive email notifications for album updates' }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Whether email notifications are enabled' })),
})

export const EmailTemplateSchema = t.UnionEnum(
  ['test', 'welcome', 'reset-password', 'album-invite', 'album-update'],
  { description: 'Email template name', default: undefined },
)

export const EnumFilterAssetTypeSchema = t.Object({
  eq: t.Optional(AssetTypeEnumSchema),
  in: t.Optional(t.Array(AssetTypeEnumSchema, { minItems: 1 })),
  ne: t.Optional(AssetTypeEnumSchema),
  notIn: t.Optional(t.Array(AssetTypeEnumSchema, { minItems: 1 })),
})

export const EnumFilterAssetVisibilitySchema = t.Object({
  eq: t.Optional(AssetVisibilitySchema),
  in: t.Optional(t.Array(AssetVisibilitySchema, { minItems: 1 })),
  ne: t.Optional(AssetVisibilitySchema),
  notIn: t.Optional(t.Array(AssetVisibilitySchema, { minItems: 1 })),
})

export const FaceDtoSchema = t.Object({
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Face ID',
  }),
})

export const FoldersResponseSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether folders are enabled' }),
  sidebarWeb: t.Boolean({ description: 'Whether folders appear in web sidebar' }),
})

export const FoldersUpdateSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'Whether folders are enabled' })),
  sidebarWeb: t.Optional(t.Boolean({ description: 'Whether folders appear in web sidebar' })),
})

export const IdFilterSchema = t.Object({
  eq: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  ),
  ne: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  ),
})

export const IdFilterNullableSchema = t.Object({
  eq: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      t.Null(),
    ]),
  ),
  ne: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      t.Null(),
    ]),
  ),
})

export const IdsFilterSchema = t.Object({
  all: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 1 },
    ),
  ),
  any: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 1 },
    ),
  ),
  none: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 1 },
    ),
  ),
})

export const IntegrityReportSchema = t.UnionEnum(
  ['untracked_file', 'missing_file', 'checksum_mismatch'],
  { description: 'Integrity report type', default: undefined },
)

export const IntegrityReportResponseDtoSchema = t.Object({
  items: t.Array(
    t.Object({
      id: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Integrity report item id',
      }),
      path: t.String({ description: 'Integrity report item path' }),
      type: IntegrityReportSchema,
    }),
  ),
  nextCursor: t.Optional(t.String()),
})

export const IntegrityReportSummaryResponseDtoSchema = t.Object({
  checksum_mismatch: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  missing_file: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  untracked_file: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const ManualJobNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Manual job name', default: undefined },
)

export const JobCreateDtoSchema = t.Object({ name: ManualJobNameSchema })

export const JobNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Job name', default: undefined },
)

export const LibraryResponseDtoSchema = t.Object({
  assetCount: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of assets',
  }),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  exclusionPatterns: t.Array(t.String(), { description: 'Exclusion patterns' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Library ID',
  }),
  importPaths: t.Array(t.String(), { description: 'Import paths' }),
  name: t.String({ description: 'Library name' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner user ID',
  }),
  refreshedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last refresh date' }),
    t.Null(),
  ]),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
})

export const LibraryStatsResponseDtoSchema = t.Object({
  photos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of photos',
  }),
  total: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of assets',
  }),
  usage: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Storage usage in bytes',
  }),
  videos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of videos',
  }),
})

export const LicenseKeyDtoSchema = t.Object({
  activationKey: t.String({ description: 'Activation key' }),
  licenseKey: t.String({
    pattern: '^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$',
    description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
  }),
})

export const UserLicenseSchema = t.Object({
  activatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Activation date' }),
  activationKey: t.String({ description: 'Activation key' }),
  licenseKey: t.String({
    pattern: '^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$',
    description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
  }),
})

export const LicenseResponseDtoSchema = UserLicenseSchema

export const LoginCredentialDtoSchema = t.Object({
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    example: 'testuser@email.com',
    description: 'User email',
  }),
  password: t.String({ example: 'password', description: 'User password' }),
})

export const LoginResponseDtoSchema = t.Object({
  accessToken: t.String({ description: 'Access token' }),
  isAdmin: t.Boolean({ description: 'Is admin user' }),
  isOnboarded: t.Boolean({ description: 'Is onboarded' }),
  name: t.Union([t.String({ description: 'User name' }), t.Null()]),
  profileImagePath: t.Union([t.String({ description: 'Profile image path' }), t.Null()]),
  shouldChangePassword: t.Boolean({ description: 'Should change password' }),
  userEmail: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    description: 'User email',
  }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const LogoutResponseDtoSchema = t.Object({
  redirectUri: t.String({ description: 'Redirect URI' }),
  successful: t.Boolean({ description: 'Logout successful' }),
})

export const MaintenanceActionSchema = t.UnionEnum(
  ['start', 'end', 'select_database_restore', 'restore_database', 'rollback'],
  { description: 'Maintenance action', default: undefined },
)

export const MaintenanceAuthDtoSchema = t.Object({
  username: t.String({ description: 'Maintenance username' }),
})

export const StorageFolderSchema = t.UnionEnum(
  ['encoded-video', 'library', 'upload', 'profile', 'thumbs', 'backups'],
  { description: 'Storage folder', default: undefined },
)

export const MaintenanceDetectInstallStorageFolderDtoSchema = t.Object({
  files: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of files in the folder',
  }),
  folder: StorageFolderSchema,
  readable: t.Boolean({ description: 'Whether the folder is readable' }),
  writable: t.Boolean({ description: 'Whether the folder is writable' }),
})

export const MaintenanceDetectInstallResponseDtoSchema = t.Object({
  storage: t.Array(MaintenanceDetectInstallStorageFolderDtoSchema),
})

export const MaintenanceLoginDtoSchema = t.Object({
  token: t.Optional(t.String({ description: 'Maintenance token' })),
})

export const MaintenanceStatusResponseDtoSchema = t.Object({
  action: MaintenanceActionSchema,
  active: t.Boolean(),
  error: t.Optional(t.String()),
  futoBackupsJobId: t.Optional(t.String({ description: 'FUTO Backups job ID' })),
  progress: t.Optional(t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 })),
  task: t.Optional(t.String()),
})

export const MapMarkerResponseDtoSchema = t.Object({
  city: t.Union([t.String({ description: 'City name' }), t.Null()]),
  country: t.Union([t.String({ description: 'Country name' }), t.Null()]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  lat: t.Number({ format: 'double', description: 'Latitude' }),
  lon: t.Number({ format: 'double', description: 'Longitude' }),
  state: t.Union([t.String({ description: 'State/Province name' }), t.Null()]),
})

export const MapReverseGeocodeResponseDtoSchema = t.Object({
  city: t.Union([t.String({ description: 'City name' }), t.Null()]),
  country: t.Union([t.String({ description: 'Country name' }), t.Null()]),
  state: t.Union([t.String({ description: 'State/Province name' }), t.Null()]),
})

export const MemoriesResponseSchema = t.Object({
  duration: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Memory duration in seconds',
  }),
  enabled: t.Boolean({ description: 'Whether memories are enabled' }),
  sidebarWeb: t.Boolean({ description: 'Whether memories appear in web sidebar' }),
})

export const MemoriesUpdateSchema = t.Object({
  duration: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Memory duration in seconds' }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Whether memories are enabled' })),
  sidebarWeb: t.Optional(t.Boolean({ description: 'Whether memories appear in web sidebar' })),
})

export const MemoryDataDtoSchema = t.Object({
  personId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID (birthday memories)',
    }),
  ),
  personName: t.Optional(
    t.String({ description: 'Name of the person when the memory was created (birthday memories)' }),
  ),
  year: t.Integer({ minimum: 1000, maximum: 9999, description: 'Year of the memory' }),
})

export const MemoryTypeSchema = t.UnionEnum(['on_this_day', 'birthday'], {
  description: 'Memory type',
  default: undefined,
})

export const MemoryCreateDtoSchema = t.Object({
  assetIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs to associate with memory' },
    ),
  ),
  data: MemoryDataDtoSchema,
  hideAt: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Date when memory should be hidden',
    }),
  ),
  isSaved: t.Optional(t.Boolean({ description: 'Is memory saved' })),
  memoryAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Memory date' }),
  seenAt: t.Optional(
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Date when memory was seen' }),
  ),
  showAt: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Date when memory should be shown',
    }),
  ),
  type: MemoryTypeSchema,
})

export const MemoryResponseDtoSchema = t.Object({
  assets: t.Array(AssetResponseDtoSchema),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  data: MemoryDataDtoSchema,
  deletedAt: t.Optional(
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deletion date' }),
  ),
  hideAt: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Date when memory should be hidden',
    }),
  ),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
  isSaved: t.Boolean({ description: 'Is memory saved' }),
  memoryAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Memory date' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner user ID',
  }),
  seenAt: t.Optional(
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Date when memory was seen' }),
  ),
  showAt: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Date when memory should be shown',
    }),
  ),
  type: MemoryTypeSchema,
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
})

export const MemorySearchOrderSchema = t.UnionEnum(['asc', 'desc', 'random'], {
  description: 'Sort order',
  default: undefined,
})

export const MemoryStatisticsResponseDtoSchema = t.Object({
  total: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of memories',
  }),
})

export const MemoryTypeV1Schema = t.Literal('on_this_day')

export const MemoryUpdateDtoSchema = t.Object({
  isSaved: t.Optional(t.Boolean({ description: 'Is memory saved' })),
  memoryAt: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Memory date' })),
  seenAt: t.Optional(
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Date when memory was seen' }),
  ),
})

export const MergePersonDtoSchema = t.Object({
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Person IDs to merge' },
  ),
})

export const StringFilterSchema = t.Object({
  eq: t.Optional(t.String()),
  in: t.Optional(t.Array(t.String(), { minItems: 1 })),
  ne: t.Optional(t.String()),
  notIn: t.Optional(t.Array(t.String(), { minItems: 1 })),
})

export const StringFilterNullableSchema = t.Object({
  eq: t.Optional(t.Union([t.String(), t.Null()])),
  in: t.Optional(t.Array(t.String(), { minItems: 1 })),
  ne: t.Optional(t.Union([t.String(), t.Null()])),
  notIn: t.Optional(t.Array(t.String(), { minItems: 1 })),
})

export const StringPatternFilterSchema = t.Object({
  endsWith: t.Optional(t.String({ minLength: 1 })),
  eq: t.Optional(t.Union([t.String(), t.Null()])),
  in: t.Optional(t.Array(t.String(), { minItems: 1 })),
  like: t.Optional(t.String({ minLength: 1 })),
  ne: t.Optional(t.Union([t.String(), t.Null()])),
  notIn: t.Optional(t.Array(t.String(), { minItems: 1 })),
  notLike: t.Optional(t.String({ minLength: 1 })),
  startsWith: t.Optional(t.String({ minLength: 1 })),
})

export const NumberFilterSchema = t.Object({
  eq: t.Optional(t.Number({ format: 'double' })),
  gt: t.Optional(t.Number({ format: 'double' })),
  gte: t.Optional(t.Number({ format: 'double' })),
  in: t.Optional(t.Array(t.Number({ format: 'double' }), { minItems: 1 })),
  lt: t.Optional(t.Number({ format: 'double' })),
  lte: t.Optional(t.Number({ format: 'double' })),
  ne: t.Optional(t.Number({ format: 'double' })),
  notIn: t.Optional(t.Array(t.Number({ format: 'double' }), { minItems: 1 })),
})

export const StringSimilarityFilterSchema = t.Object({ matches: t.String({ minLength: 1 }) })

export const NumberFilterNullableSchema = t.Object({
  eq: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  gt: t.Optional(t.Number({ format: 'double' })),
  gte: t.Optional(t.Number({ format: 'double' })),
  in: t.Optional(t.Array(t.Number({ format: 'double' }), { minItems: 1 })),
  lt: t.Optional(t.Number({ format: 'double' })),
  lte: t.Optional(t.Number({ format: 'double' })),
  ne: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  notIn: t.Optional(t.Array(t.Number({ format: 'double' }), { minItems: 1 })),
})

export const SearchFilterBranchSchema = t.Object(
  {
    albumIds: t.Optional(IdsFilterSchema),
    checksum: t.Optional(StringFilterSchema),
    city: t.Optional(StringFilterNullableSchema),
    country: t.Optional(StringFilterNullableSchema),
    createdAt: t.Optional(DateFilterSchema),
    description: t.Optional(StringPatternFilterSchema),
    encodedVideoPath: t.Optional(StringFilterSchema),
    fileSizeInBytes: t.Optional(NumberFilterSchema),
    hasAlbums: t.Optional(BoolFilterSchema),
    hasPeople: t.Optional(BoolFilterSchema),
    hasTags: t.Optional(BoolFilterSchema),
    id: t.Optional(IdFilterSchema),
    isEncoded: t.Optional(BoolFilterSchema),
    isFavorite: t.Optional(BoolFilterSchema),
    isMotion: t.Optional(BoolFilterSchema),
    isOffline: t.Optional(BoolFilterSchema),
    lensModel: t.Optional(StringFilterNullableSchema),
    libraryId: t.Optional(IdFilterNullableSchema),
    make: t.Optional(StringFilterNullableSchema),
    model: t.Optional(StringFilterNullableSchema),
    ocr: t.Optional(StringSimilarityFilterSchema),
    originalFileName: t.Optional(StringPatternFilterSchema),
    originalPath: t.Optional(StringPatternFilterSchema),
    personIds: t.Optional(IdsFilterSchema),
    rating: t.Optional(NumberFilterNullableSchema),
    state: t.Optional(StringFilterNullableSchema),
    tagIds: t.Optional(IdsFilterSchema),
    takenAt: t.Optional(DateFilterSchema),
    trashedAt: t.Optional(DateFilterNullableSchema),
    type: t.Optional(EnumFilterAssetTypeSchema),
    updatedAt: t.Optional(DateFilterSchema),
    visibility: t.Optional(EnumFilterAssetVisibilitySchema),
  },
  { additionalProperties: false },
)

export const SearchFilterSchema = t.Object(
  {
    albumIds: t.Optional(IdsFilterSchema),
    checksum: t.Optional(StringFilterSchema),
    city: t.Optional(StringFilterNullableSchema),
    country: t.Optional(StringFilterNullableSchema),
    createdAt: t.Optional(DateFilterSchema),
    description: t.Optional(StringPatternFilterSchema),
    encodedVideoPath: t.Optional(StringFilterSchema),
    fileSizeInBytes: t.Optional(NumberFilterSchema),
    hasAlbums: t.Optional(BoolFilterSchema),
    hasPeople: t.Optional(BoolFilterSchema),
    hasTags: t.Optional(BoolFilterSchema),
    id: t.Optional(IdFilterSchema),
    isEncoded: t.Optional(BoolFilterSchema),
    isFavorite: t.Optional(BoolFilterSchema),
    isMotion: t.Optional(BoolFilterSchema),
    isOffline: t.Optional(BoolFilterSchema),
    lensModel: t.Optional(StringFilterNullableSchema),
    libraryId: t.Optional(IdFilterNullableSchema),
    make: t.Optional(StringFilterNullableSchema),
    model: t.Optional(StringFilterNullableSchema),
    ocr: t.Optional(StringSimilarityFilterSchema),
    or: t.Optional(t.Array(SearchFilterBranchSchema, { minItems: 1 })),
    originalFileName: t.Optional(StringPatternFilterSchema),
    originalPath: t.Optional(StringPatternFilterSchema),
    personIds: t.Optional(IdsFilterSchema),
    rating: t.Optional(NumberFilterNullableSchema),
    state: t.Optional(StringFilterNullableSchema),
    tagIds: t.Optional(IdsFilterSchema),
    takenAt: t.Optional(DateFilterSchema),
    trashedAt: t.Optional(DateFilterNullableSchema),
    type: t.Optional(EnumFilterAssetTypeSchema),
    updatedAt: t.Optional(DateFilterSchema),
    visibility: t.Optional(EnumFilterAssetVisibilitySchema),
  },
  { additionalProperties: false },
)

export const SearchOrderFieldSchema = t.UnionEnum(
  ['fileCreatedAt', 'localDateTime', 'fileSizeInBytes', 'rating'],
  { default: undefined },
)

export const SearchOrderSchema = t.Object({
  direction: t.Optional(AssetOrderSchema),
  field: t.Optional(SearchOrderFieldSchema),
})

export const MetadataSearchDtoSchema = t.Object({
  albumIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by album IDs', deprecated: true },
    ),
  ),
  checksum: t.Optional(t.String({ description: 'Filter by file checksum', deprecated: true })),
  city: t.Optional(
    t.Union([t.String({ description: 'Filter by city name', deprecated: true }), t.Null()]),
  ),
  country: t.Optional(
    t.Union([t.String({ description: 'Filter by country name', deprecated: true }), t.Null()]),
  ),
  createdAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (after)',
      deprecated: true,
    }),
  ),
  createdBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (before)',
      deprecated: true,
    }),
  ),
  cursor: t.Optional(
    t.String({ minLength: 1, description: 'Cursor for the next page of results' }),
  ),
  description: t.Optional(
    t.String({ description: 'Filter by description text', deprecated: true }),
  ),
  encodedVideoPath: t.Optional(
    t.String({ description: 'Filter by encoded video file path', deprecated: true }),
  ),
  filter: t.Optional(SearchFilterSchema),
  id: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Filter by asset ID',
      deprecated: true,
    }),
  ),
  isEncoded: t.Optional(t.Boolean({ description: 'Filter by encoded status', deprecated: true })),
  isFavorite: t.Optional(t.Boolean({ description: 'Filter by favorite status', deprecated: true })),
  isMotion: t.Optional(
    t.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
  ),
  isNotInAlbum: t.Optional(
    t.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
  ),
  isOffline: t.Optional(t.Boolean({ description: 'Filter by offline status', deprecated: true })),
  lensModel: t.Optional(
    t.Union([t.String({ description: 'Filter by lens model', deprecated: true }), t.Null()]),
  ),
  libraryId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Library ID to filter by',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  make: t.Optional(
    t.Union([t.String({ description: 'Filter by camera make', deprecated: true }), t.Null()]),
  ),
  model: t.Optional(
    t.Union([t.String({ description: 'Filter by camera model', deprecated: true }), t.Null()]),
  ),
  ocr: t.Optional(t.String({ description: 'Filter by OCR text content', deprecated: true })),
  order: t.Optional(AssetOrderSchema),
  orderBy: t.Optional(SearchOrderSchema),
  originalFileName: t.Optional(
    t.String({ description: 'Filter by original file name', deprecated: true }),
  ),
  originalPath: t.Optional(
    t.String({ description: 'Filter by original file path', deprecated: true }),
  ),
  page: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Page number',
      deprecated: true,
    }),
  ),
  personIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by person IDs', deprecated: true },
    ),
  ),
  previewPath: t.Optional(
    t.String({ description: 'Filter by preview file path', deprecated: true }),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: 'Filter by rating [1-5], or null for unrated',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'Number of results to return',
      default: 250,
    }),
  ),
  state: t.Optional(
    t.Union([
      t.String({ description: 'Filter by state/province name', deprecated: true }),
      t.Null(),
    ]),
  ),
  tagIds: t.Optional(
    t.Union([
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by tag IDs', deprecated: true },
      ),
      t.Null(),
    ]),
  ),
  takenAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (after)',
      deprecated: true,
    }),
  ),
  takenBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (before)',
      deprecated: true,
    }),
  ),
  thumbnailPath: t.Optional(
    t.String({ description: 'Filter by thumbnail file path', deprecated: true }),
  ),
  trashedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (after)',
      deprecated: true,
    }),
  ),
  trashedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (before)',
      deprecated: true,
    }),
  ),
  type: t.Optional(AssetTypeEnumSchema),
  updatedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (after)',
      deprecated: true,
    }),
  ),
  updatedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (before)',
      deprecated: true,
    }),
  ),
  visibility: t.Optional(AssetVisibilitySchema),
  withDeleted: t.Optional(t.Boolean({ description: 'Include deleted assets', deprecated: true })),
  withExif: t.Optional(t.Boolean({ description: 'Include EXIF data in response' })),
  withPeople: t.Optional(t.Boolean({ description: 'Include people data in response' })),
  withStacked: t.Optional(t.Boolean({ description: 'Include stacked assets' })),
})

export const NotificationLevelSchema = t.UnionEnum(['success', 'error', 'warning', 'info'], {
  description: 'Notification level',
  default: undefined,
})

export const NotificationTypeSchema = t.UnionEnum(
  [
    'JobFailed',
    'BackupFailed',
    'SystemMessage',
    'AlbumInvite',
    'AlbumUpdate',
    'ClusterGroupRequest',
    'Custom',
  ],
  { description: 'Notification type', default: undefined },
)

export const NotificationCreateDtoSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'Additional notification data' }),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'Notification description' }), t.Null()]),
  ),
  level: t.Optional(NotificationLevelSchema),
  readAt: t.Optional(
    t.Union([
      t.Date({
        example: '2024-01-01T00:00:00.000Z',
        description: 'Date when notification was read',
      }),
      t.Null(),
    ]),
  ),
  title: t.String({ description: 'Notification title' }),
  type: t.Optional(NotificationTypeSchema),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID to send notification to',
  }),
})

export const NotificationDeleteAllDtoSchema = t.Object({
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { minItems: 1, description: 'Notification IDs to delete' },
  ),
})

export const NotificationDtoSchema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  data: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'Additional notification data' }),
  ),
  description: t.Optional(t.String({ description: 'Notification description' })),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Notification ID',
  }),
  level: NotificationLevelSchema,
  readAt: t.Optional(
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Date when notification was read' }),
  ),
  title: t.String({ description: 'Notification title' }),
  type: NotificationTypeSchema,
})

export const NotificationUpdateAllDtoSchema = t.Object({
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { minItems: 1, description: 'Notification IDs to update' },
  ),
  readAt: t.Optional(
    t.Union([
      t.Date({
        example: '2024-01-01T00:00:00.000Z',
        description: 'Date when notifications were read',
      }),
      t.Null(),
    ]),
  ),
})

export const NotificationUpdateDtoSchema = t.Object({
  readAt: t.Optional(
    t.Union([
      t.Date({
        example: '2024-01-01T00:00:00.000Z',
        description: 'Date when notification was read',
      }),
      t.Null(),
    ]),
  ),
})

export const OAuthAuthorizeResponseDtoSchema = t.Object({
  url: t.String({ description: 'OAuth authorization URL' }),
})

export const OAuthBackchannelLogoutDtoSchema = t.Object({
  logout_token: t.String({ description: 'OAuth logout token' }),
})

export const OAuthCallbackDtoSchema = t.Object({
  codeVerifier: t.Optional(t.String({ description: 'OAuth code verifier (PKCE)' })),
  state: t.Optional(t.String({ description: 'OAuth state parameter' })),
  url: t.String({ minLength: 1, description: 'OAuth callback URL' }),
})

export const OAuthConfigDtoSchema = t.Object({
  codeChallenge: t.Optional(t.String({ description: 'OAuth code challenge (PKCE)' })),
  redirectUri: t.String({ description: 'OAuth redirect URI' }),
  state: t.Optional(t.String({ description: 'OAuth state parameter' })),
})

export const OnboardingDtoSchema = t.Object({
  isOnboarded: t.Boolean({ description: 'Is user onboarded' }),
})

export const OnboardingResponseDtoSchema = t.Object({
  isOnboarded: t.Boolean({ description: 'Is user onboarded' }),
})

export const PartnerCreateDtoSchema = t.Object({
  sharedWithId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID to share with',
  }),
})

export const PartnerDirectionSchema = t.UnionEnum(['shared-by', 'shared-with'], {
  description: 'Partner direction',
  default: undefined,
})

export const PartnerResponseDtoSchema = t.Object(
  {
    avatarColor: UserAvatarColorSchema,
    email: t.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    inTimeline: t.Optional(t.Boolean({ description: 'Show in timeline' })),
    name: t.Union([t.String({ description: 'User name' }), t.Null()]),
    profileChangedAt: t.Date({ description: 'Profile change date' }),
    profileImagePath: t.Union([t.String({ description: 'Profile image path' }), t.Null()]),
  },
  { description: 'Partner response' },
)

export const PartnerUpdateDtoSchema = t.Object({
  inTimeline: t.Boolean({ description: 'Show partner assets in timeline' }),
})

export const PasskeyAuthenticationFinishDtoSchema = t.Object({
  response: t.Object(
    {
      id: t.String({
        pattern:
          '^(?=(?:^[A-Za-z0-9_-]*$))[\\s\\S]*?(?:^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$)',
        description: 'Credential ID',
      }),
      response: t.Object(
        {
          userHandle: t.Optional(
            t.String({
              pattern:
                '^(?=(?:^[A-Za-z0-9_-]*$))[\\s\\S]*?(?:^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$)',
              description: 'User handle',
            }),
          ),
        },
        { additionalProperties: t.Unknown() },
      ),
    },
    {
      additionalProperties: t.Unknown(),
      description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
    },
  ),
})

export const PasskeyAuthenticationOptionsDtoSchema = t.Record(t.String(), t.Unknown(), {
  description: "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
})

export const PasskeyRegistrationFinishDtoSchema = t.Object({
  name: t.Optional(t.String({ description: 'Passkey name' })),
  response: t.Unknown(),
})

export const PasskeyRegistrationOptionsDtoSchema = t.Record(t.String(), t.Unknown(), {
  description: "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
})

export const PasskeyResponseDtoSchema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Passkey ID',
  }),
  name: t.Union([t.String({ description: 'Passkey name' }), t.Null()]),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
  usedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last used date' }),
    t.Null(),
  ]),
})

export const PasskeyUpdateDtoSchema = t.Object({
  name: t.Union([t.String({ minLength: 1, description: 'Passkey name' }), t.Null()]),
})

export const PeopleDeleteDtoSchema = t.Object({
  ids: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'IDs to process' },
  ),
  userId: t.Optional(t.String()),
})

export const PersonUpdateStrategySchema = t.UnionEnum(['self', 'everyone'], {
  description: 'Which person records to update when editing a person',
  default: undefined,
})

export const PeopleResponseSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether people are enabled' }),
  minimumFaces: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'People face threshold' }),
  ),
  sidebarWeb: t.Boolean({ description: 'Whether people appear in web sidebar' }),
  updateStrategy: PersonUpdateStrategySchema,
})

export const PeopleResponseDtoSchema = t.Object(
  {
    hasNextPage: t.Optional(t.Boolean({ description: 'Whether there are more pages' })),
    hidden: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of hidden people',
    }),
    people: t.Array(PersonResponseDtoSchema),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of people',
    }),
  },
  { description: 'People response' },
)

export const PeopleUpdateSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'Whether people are enabled' })),
  minimumFaces: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'People face threshold' }),
  ),
  sidebarWeb: t.Optional(t.Boolean({ description: 'Whether people appear in web sidebar' })),
  updateStrategy: t.Optional(PersonUpdateStrategySchema),
})

export const PeopleUpdateItemSchema = t.Object({
  birthDate: t.Optional(t.Union([t.Date({ description: 'Person date of birth' }), t.Null()])),
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
        description: 'Person color (hex)',
      }),
      t.Null(),
    ]),
  ),
  featureFaceAssetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID used for feature face thumbnail',
    }),
  ),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  isHidden: t.Optional(t.Boolean({ description: 'Person visibility (hidden)' })),
  name: t.Optional(t.Union([t.String({ description: 'Person name' }), t.Null()])),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Restrict the update to the person record of this User ID',
    }),
  ),
})

export const PeopleUpdateDtoSchema = t.Object({
  people: t.Array(PeopleUpdateItemSchema, { description: 'People to update' }),
})

export const PeopleUsersUpsertTypeSchema = t.Literal('everyone', {
  description: 'Which people to update when personIds is omitted',
})

export const PeopleUsersUpsertDtoSchema = t.Object({
  personIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
      { description: 'Person IDs, required when type is omitted' },
    ),
  ),
  role: PersonUserRoleSchema,
  sharedWithIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    { description: 'User IDs that should be given access to the person' },
  ),
  type: t.Optional(PeopleUsersUpsertTypeSchema),
})

export const PersonCreateDtoSchema = t.Object({
  birthDate: t.Optional(t.Union([t.Date({ description: 'Person date of birth' }), t.Null()])),
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
        description: 'Person color (hex)',
      }),
      t.Null(),
    ]),
  ),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  isHidden: t.Optional(t.Boolean({ description: 'Person visibility (hidden)' })),
  name: t.Optional(t.Union([t.String({ description: 'Person name' }), t.Null()])),
})

export const PersonDeleteDtoSchema = t.Object({ userId: t.Optional(t.String()) }, { default: {} })

export const PersonStatisticsResponseDtoSchema = t.Object({
  assets: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of assets',
  }),
})

export const PersonUpdateDtoSchema = t.Object({
  birthDate: t.Optional(t.Union([t.Date({ description: 'Person date of birth' }), t.Null()])),
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
        description: 'Person color (hex)',
      }),
      t.Null(),
    ]),
  ),
  featureFaceAssetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID used for feature face thumbnail',
    }),
  ),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  isHidden: t.Optional(t.Boolean({ description: 'Person visibility (hidden)' })),
  name: t.Optional(t.Union([t.String({ description: 'Person name' }), t.Null()])),
  userId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Restrict the update to the person record of this User ID',
    }),
  ),
})

export const PersonUsersDeleteDtoSchema = t.Array(
  t.Object({
    personId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Person ID',
    }),
    sharedById: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        description: 'User ID of the user that gave access to the person',
      }),
    ),
    sharedWithId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that was given access to the person',
    }),
  }),
)

export const PersonUsersResponseDtoSchema = t.Array(
  t.Object({
    personId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Person ID',
    }),
    role: PersonUserRoleSchema,
    sharedBy: UserResponseDtoSchema,
    sharedById: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that gave access to this person',
    }),
    sharedWith: UserResponseDtoSchema,
    sharedWithId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that was given access to this person',
    }),
  }),
)

export const PinCodeChangeDtoSchema = t.Object({
  newPinCode: t.String({ pattern: '^\\d{6}$', description: 'New PIN code (4-6 digits)' }),
  password: t.Optional(
    t.String({
      example: 'password',
      description: 'User password (required if PIN code is not provided)',
    }),
  ),
  pinCode: t.Optional(
    t.String({ pattern: '^\\d{6}$', example: '123456', description: 'New PIN code (4-6 digits)' }),
  ),
})

export const PinCodeResetDtoSchema = t.Object({
  password: t.Optional(
    t.String({
      example: 'password',
      description: 'User password (required if PIN code is not provided)',
    }),
  ),
  pinCode: t.Optional(
    t.String({ pattern: '^\\d{6}$', example: '123456', description: 'New PIN code (4-6 digits)' }),
  ),
})

export const PinCodeSetupDtoSchema = t.Object({
  pinCode: t.String({
    pattern: '^\\d{6}$',
    example: '123456',
    description: 'PIN code (4-6 digits)',
  }),
})

export const PlacesResponseDtoSchema = t.Object({
  admin1name: t.Optional(t.String({ description: 'Administrative level 1 name (state/province)' })),
  admin2name: t.Optional(
    t.String({ description: 'Administrative level 2 name (county/district)' }),
  ),
  latitude: t.Number({ format: 'double', description: 'Latitude coordinate' }),
  longitude: t.Number({ format: 'double', description: 'Longitude coordinate' }),
  name: t.String({ description: 'Place name' }),
})

export const WorkflowTypeSchema = t.Literal('AssetV1', { description: 'Workflow type' })

export const PluginMethodResponseDtoSchema = t.Object({
  description: t.String({ description: 'Description' }),
  hostFunctions: t.Boolean(),
  key: t.String({ description: 'Key' }),
  name: t.String({ description: 'Name' }),
  schema: t.Optional(t.Object({})),
  title: t.String({ description: 'Title' }),
  types: t.Array(WorkflowTypeSchema, { description: 'Workflow types' }),
  uiHints: t.Array(t.String(), { description: 'Ui hints' }),
})

export const PluginResponseDtoSchema = t.Object({
  author: t.String({ description: 'Plugin author' }),
  createdAt: t.String({ description: 'Creation date' }),
  description: t.String({ description: 'Plugin description' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Plugin ID',
  }),
  methods: t.Array(PluginMethodResponseDtoSchema, { description: 'Plugin methods' }),
  name: t.String({ description: 'Plugin name' }),
  title: t.String({ description: 'Plugin title' }),
  updatedAt: t.String({ description: 'Last update date' }),
  version: t.String({ description: 'Plugin version' }),
})

export const PluginTemplateStepResponseDtoSchema = t.Object({
  config: t.Union([t.Record(t.String(), t.Unknown()), t.Null()], {
    description: 'Step configuration',
  }),
  enabled: t.Optional(t.Boolean({ description: 'Whether the step is enabled' })),
  method: t.String({ description: 'Step plugin method' }),
})

export const WorkflowTriggerSchema = t.UnionEnum(
  ['AssetCreate', 'AssetMetadataExtraction', 'AssetOcrExtraction', 'AssetTagged'],
  { description: 'Plugin trigger type', default: undefined },
)

export const PluginTemplateResponseDtoSchema = t.Object({
  description: t.String({ description: 'Template description' }),
  key: t.String({ description: 'Template key (unique across all templates)' }),
  steps: t.Array(PluginTemplateStepResponseDtoSchema, { description: 'Workflow steps' }),
  title: t.String({ description: 'Template title' }),
  trigger: WorkflowTriggerSchema,
  uiHints: t.Array(t.String(), { description: 'Ui hints, for example "smart-album"' }),
})

export const PublicConfigFFmpegRealtimeDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }),
})

export const PublicConfigFFmpegDtoSchema = t.Object({
  realtime: PublicConfigFFmpegRealtimeDtoSchema,
})

export const PublicConfigMapDtoSchema = t.Object({
  darkStyle: t.String({ format: 'uri', description: 'Dark map style URL' }),
  enabled: t.Boolean({ description: 'Enabled' }),
  lightStyle: t.String({ format: 'uri', description: 'Light map style URL' }),
})

export const PublicConfigOAuthDtoSchema = t.Object({
  autoLaunch: t.Boolean({ description: 'Auto launch' }),
  buttonText: t.String({ description: 'Button text' }),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const PublicConfigPasskeyDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const PublicConfigPasswordLoginDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const PublicConfigServerDtoSchema = t.Object({
  loginPageMessage: t.String({ description: 'Login page message' }),
})

export const PublicConfigDtoSchema = t.Object(
  {
    ffmpeg: PublicConfigFFmpegDtoSchema,
    map: PublicConfigMapDtoSchema,
    oauth: PublicConfigOAuthDtoSchema,
    passkey: PublicConfigPasskeyDtoSchema,
    passwordLogin: PublicConfigPasswordLoginDtoSchema,
    server: PublicConfigServerDtoSchema,
  },
  { description: 'Configuration properties that are visible to everyone' },
)

export const PurchaseResponseSchema = t.Object({
  hideBuyButtonUntil: t.String({ description: 'Date until which to hide buy button' }),
  showSupportBadge: t.Boolean({ description: 'Whether to show support badge' }),
})

export const PurchaseUpdateSchema = t.Object({
  hideBuyButtonUntil: t.Optional(t.String({ description: 'Date until which to hide buy button' })),
  showSupportBadge: t.Optional(t.Boolean({ description: 'Whether to show support badge' })),
})

export const QueueCommandSchema = t.UnionEnum(
  ['start', 'pause', 'resume', 'empty', 'clear-failed'],
  { description: 'Queue command to execute', default: undefined },
)

export const QueueCommandDtoSchema = t.Object({
  command: QueueCommandSchema,
  force: t.Optional(t.Boolean({ description: 'Force the command execution (if applicable)' })),
})

export const QueueDeleteDtoSchema = t.Object({
  failed: t.Optional(
    t.Boolean({ description: 'If true, will also remove failed jobs from the queue.' }),
  ),
})

export const QueueJobResponseDtoSchema = t.Object({
  data: t.Record(t.String(), t.Unknown(), { description: 'Job data payload' }),
  id: t.Optional(t.String({ description: 'Job ID' })),
  name: JobNameSchema,
  timestamp: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Job creation timestamp',
  }),
})

export const QueueJobStatusSchema = t.UnionEnum(
  ['active', 'failed', 'completed', 'delayed', 'waiting'],
  { description: 'Queue job status', default: undefined },
)

export const QueueNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Queue name', default: undefined },
)

export const QueueStatisticsDtoSchema = t.Object({
  active: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of active jobs',
  }),
  completed: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of completed jobs',
  }),
  delayed: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of delayed jobs',
  }),
  failed: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of failed jobs',
  }),
  paused: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of paused jobs',
  }),
  waiting: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of waiting jobs',
  }),
})

export const QueueResponseDtoSchema = t.Object({
  isPaused: t.Boolean({ description: 'Whether the queue is paused' }),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export const QueueStatusLegacyDtoSchema = t.Object({
  isActive: t.Boolean({ description: 'Whether the queue is currently active (has running jobs)' }),
  isPaused: t.Boolean({ description: 'Whether the queue is paused' }),
})

export const QueueResponseLegacyDtoSchema = t.Object({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export const QueueUpdateDtoSchema = t.Object({
  isPaused: t.Optional(t.Boolean({ description: 'Whether to pause the queue' })),
})

export const QueuesResponseLegacyDtoSchema = t.Object({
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

export const RandomSearchDtoSchema = t.Object({
  albumIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by album IDs', deprecated: true },
    ),
  ),
  city: t.Optional(
    t.Union([t.String({ description: 'Filter by city name', deprecated: true }), t.Null()]),
  ),
  country: t.Optional(
    t.Union([t.String({ description: 'Filter by country name', deprecated: true }), t.Null()]),
  ),
  createdAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (after)',
      deprecated: true,
    }),
  ),
  createdBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (before)',
      deprecated: true,
    }),
  ),
  filter: t.Optional(SearchFilterSchema),
  isEncoded: t.Optional(t.Boolean({ description: 'Filter by encoded status', deprecated: true })),
  isFavorite: t.Optional(t.Boolean({ description: 'Filter by favorite status', deprecated: true })),
  isMotion: t.Optional(
    t.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
  ),
  isNotInAlbum: t.Optional(
    t.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
  ),
  isOffline: t.Optional(t.Boolean({ description: 'Filter by offline status', deprecated: true })),
  lensModel: t.Optional(
    t.Union([t.String({ description: 'Filter by lens model', deprecated: true }), t.Null()]),
  ),
  libraryId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Library ID to filter by',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  make: t.Optional(
    t.Union([t.String({ description: 'Filter by camera make', deprecated: true }), t.Null()]),
  ),
  model: t.Optional(
    t.Union([t.String({ description: 'Filter by camera model', deprecated: true }), t.Null()]),
  ),
  ocr: t.Optional(t.String({ description: 'Filter by OCR text content', deprecated: true })),
  personIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by person IDs', deprecated: true },
    ),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: 'Filter by rating [1-5], or null for unrated',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'Number of results to return',
      default: 250,
    }),
  ),
  state: t.Optional(
    t.Union([
      t.String({ description: 'Filter by state/province name', deprecated: true }),
      t.Null(),
    ]),
  ),
  tagIds: t.Optional(
    t.Union([
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by tag IDs', deprecated: true },
      ),
      t.Null(),
    ]),
  ),
  takenAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (after)',
      deprecated: true,
    }),
  ),
  takenBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (before)',
      deprecated: true,
    }),
  ),
  trashedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (after)',
      deprecated: true,
    }),
  ),
  trashedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (before)',
      deprecated: true,
    }),
  ),
  type: t.Optional(AssetTypeEnumSchema),
  updatedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (after)',
      deprecated: true,
    }),
  ),
  updatedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (before)',
      deprecated: true,
    }),
  ),
  visibility: t.Optional(AssetVisibilitySchema),
  withDeleted: t.Optional(t.Boolean({ description: 'Include deleted assets', deprecated: true })),
  withExif: t.Optional(t.Boolean({ description: 'Include EXIF data in response' })),
  withPeople: t.Optional(t.Boolean({ description: 'Include people data in response' })),
  withStacked: t.Optional(t.Boolean({ description: 'Include stacked assets' })),
})

export const RatingsResponseSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether ratings are enabled' }),
})

export const RatingsUpdateSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'Whether ratings are enabled' })),
})

export const ReactionLevelSchema = t.UnionEnum(['album', 'asset'], {
  description: 'Reaction level',
  default: undefined,
})

export const RecentlyAddedResponseSchema = t.Object({
  sidebarWeb: t.Boolean({
    description: 'Whether the recently added page appears in the web sidebar',
  }),
})

export const RecentlyAddedUpdateSchema = t.Object({
  sidebarWeb: t.Optional(
    t.Boolean({ description: 'Whether the recently added page appears in the web sidebar' }),
  ),
})

export const ServerVersionResponseDtoSchema = t.Object({
  featureLevel: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Highest feature level supported by the server, which increments independently of the release version',
  }),
  major: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Major version number' }),
  minor: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Minor version number' }),
  patch: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Patch version number' }),
  prerelease: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Pre-release version number' }),
    t.Null(),
  ]),
})

export const ReleaseTypeSchema = t.UnionEnum(
  ['major', 'premajor', 'minor', 'preminor', 'patch', 'prepatch', 'prerelease'],
  { default: undefined },
)

export const ReleaseEventV1Schema = t.Object({
  checkedAt: t.String({
    description: 'When the server last checked for a latest version. As an ISO timestamp',
  }),
  isAvailable: t.Boolean({ description: 'Whether a new version is available' }),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: t.Union([ReleaseTypeSchema, t.Null()], { description: 'Release type' }),
})

export const ReverseGeocodingStateResponseDtoSchema = t.Object({
  lastImportFileName: t.Union([t.String({ description: 'Last import file name' }), t.Null()]),
  lastUpdate: t.Union([t.String({ description: 'Last update timestamp' }), t.Null()]),
})

export const SearchFacetCountResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of assets with this facet value',
  }),
  value: t.String({ description: 'Facet value' }),
})

export const SearchFacetResponseDtoSchema = t.Object({
  counts: t.Array(SearchFacetCountResponseDtoSchema),
  fieldName: t.String({ description: 'Facet field name' }),
})

export const SearchAlbumResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of albums in this page',
  }),
  facets: t.Array(SearchFacetResponseDtoSchema),
  items: t.Array(AlbumResponseDtoSchema),
  total: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of matching albums',
  }),
})

export const SearchAssetResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of assets in this page',
  }),
  facets: t.Array(SearchFacetResponseDtoSchema),
  items: t.Array(AssetResponseDtoSchema),
  nextCursor: t.Union([t.String({ description: 'Cursor for the next page of results' }), t.Null()]),
  nextPage: t.Union([t.String({ description: 'Next page token', deprecated: true }), t.Null()]),
})

export const SearchExploreItemSchema = t.Object({
  data: AssetResponseDtoSchema,
  value: t.String({ description: 'Explore value' }),
})

export const SearchExploreResponseDtoSchema = t.Object({
  fieldName: t.String({ description: 'Explore field name' }),
  items: t.Array(SearchExploreItemSchema),
})

export const SearchResponseDtoSchema = t.Object({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export const SearchStatisticsResponseDtoSchema = t.Object({
  total: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of matching assets',
  }),
})

export const SearchSuggestionTypeSchema = t.UnionEnum(
  ['country', 'state', 'city', 'camera-make', 'camera-model', 'camera-lens-model'],
  { description: 'Suggestion type', default: undefined },
)

export const ServerAboutResponseDtoSchema = t.Object({
  build: t.Optional(t.String({ description: 'Build identifier' })),
  buildImage: t.Optional(t.String({ description: 'Build image name' })),
  buildImageUrl: t.Optional(t.String({ description: 'Build image URL' })),
  buildUrl: t.Optional(t.String({ description: 'Build URL' })),
  exiftool: t.Optional(t.String({ description: 'ExifTool version' })),
  ffmpeg: t.Optional(t.String({ description: 'FFmpeg version' })),
  imagemagick: t.Optional(t.String({ description: 'ImageMagick version' })),
  libvips: t.Optional(t.String({ description: 'libvips version' })),
  licensed: t.Boolean({ description: 'Whether the server is licensed' }),
  nodejs: t.Optional(t.String({ description: 'Node.js version' })),
  repository: t.Optional(t.String({ description: 'Repository name' })),
  repositoryUrl: t.Optional(t.String({ description: 'Repository URL' })),
  sourceCommit: t.Optional(t.String({ description: 'Source commit hash' })),
  sourceRef: t.Optional(t.String({ description: 'Source reference (branch/tag)' })),
  sourceUrl: t.Optional(t.String({ description: 'Source URL' })),
  thirdPartyBugFeatureUrl: t.Optional(t.String({ description: 'Third-party bug/feature URL' })),
  thirdPartyDocumentationUrl: t.Optional(
    t.String({ description: 'Third-party documentation URL' }),
  ),
  thirdPartySourceUrl: t.Optional(t.String({ description: 'Third-party source URL' })),
  thirdPartySupportUrl: t.Optional(t.String({ description: 'Third-party support URL' })),
  version: t.String({ description: 'Server version' }),
  versionUrl: t.String({ description: 'URL to version information' }),
})

export const ServerApkLinksDtoSchema = t.Object({
  arm64v8a: t.String({ description: 'APK download link for ARM64 v8a architecture' }),
  armeabiv7a: t.String({ description: 'APK download link for ARM EABI v7a architecture' }),
  universal: t.String({ description: 'APK download link for universal architecture' }),
  x86_64: t.String({ description: 'APK download link for x86_64 architecture' }),
})

export const ServerConfigDtoSchema = t.Object({
  externalDomain: t.String({ description: 'External domain URL' }),
  isInitialized: t.Boolean({ description: 'Whether the server has been initialized' }),
  isOnboarded: t.Boolean({ description: 'Whether the admin has completed onboarding' }),
  loginPageMessage: t.String({ description: 'Login page message' }),
  maintenanceMode: t.Boolean({ description: 'Whether maintenance mode is active' }),
  mapDarkStyleUrl: t.String({ description: 'Map dark style URL' }),
  mapLightStyleUrl: t.String({ description: 'Map light style URL' }),
  minFaces: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'People min faces server default',
  }),
  oauthAccountManagementUrl: t.Optional(
    t.String({ description: 'OAuth account management URL', default: '' }),
  ),
  oauthButtonText: t.String({ description: 'OAuth button text' }),
  publicUsers: t.Boolean({ description: 'Whether public user registration is enabled' }),
  trashDays: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of days before trashed assets are permanently deleted',
  }),
  userDeleteDelay: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Delay in days before deleted users are permanently removed',
  }),
})

export const ServerFeatureLevelSchema = t.UnionEnum([1, 2, 3], {
  description: 'Server feature level',
  default: undefined,
})

export const ServerFeaturesDtoSchema = t.Object({
  backups: t.Boolean({ description: 'Whether the backups feature is enabled' }),
  configFile: t.Boolean({ description: 'Whether config file is available' }),
  duplicateDetection: t.Boolean({ description: 'Whether duplicate detection is enabled' }),
  email: t.Boolean({ description: 'Whether email notifications are enabled' }),
  facialRecognition: t.Boolean({ description: 'Whether facial recognition is enabled' }),
  importFaces: t.Boolean({ description: 'Whether face import is enabled' }),
  map: t.Boolean({ description: 'Whether map feature is enabled' }),
  oauth: t.Boolean({ description: 'Whether OAuth is enabled' }),
  oauthAutoLaunch: t.Boolean({ description: 'Whether OAuth auto-launch is enabled' }),
  ocr: t.Boolean({ description: 'Whether OCR is enabled' }),
  passwordLogin: t.Boolean({ description: 'Whether password login is enabled' }),
  realtimeTranscoding: t.Boolean({ description: 'Whether real-time transcoding is enabled' }),
  reverseGeocoding: t.Boolean({ description: 'Whether reverse geocoding is enabled' }),
  search: t.Boolean({ description: 'Whether search is enabled' }),
  sidecar: t.Boolean({ description: 'Whether sidecar files are supported' }),
  smartSearch: t.Boolean({ description: 'Whether smart search is enabled' }),
  trash: t.Boolean({ description: 'Whether trash feature is enabled' }),
})

export const ServerMediaTypesResponseDtoSchema = t.Object({
  image: t.Array(t.String(), { description: 'Supported image MIME types' }),
  sidecar: t.Array(t.String(), { description: 'Supported sidecar MIME types' }),
  video: t.Array(t.String(), { description: 'Supported video MIME types' }),
})

export const ServerPingResponseSchema = t.Object({ res: t.String({ example: 'pong' }) })

export const UsageByUserDtoSchema = t.Object({
  photos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of photos',
  }),
  quotaSizeInBytes: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'User quota size in bytes (null if unlimited)',
    }),
    t.Null(),
  ]),
  usage: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total storage usage in bytes',
  }),
  usagePhotos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Storage usage for photos in bytes',
  }),
  usageVideos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Storage usage for videos in bytes',
  }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  userName: t.String({ description: 'User name' }),
  videos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of videos',
  }),
})

export const ServerStatsResponseDtoSchema = t.Object({
  photos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of photos',
  }),
  usage: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total storage usage in bytes',
  }),
  usageByUser: t.Array(UsageByUserDtoSchema, { description: 'Array of usage for each user' }),
  usagePhotos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Storage usage for photos in bytes',
  }),
  usageVideos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Storage usage for videos in bytes',
  }),
  videos: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total number of videos',
  }),
})

export const ServerStorageResponseDtoSchema = t.Object({
  diskAvailable: t.String({ description: 'Available disk space (human-readable format)' }),
  diskAvailableRaw: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Available disk space in bytes',
  }),
  diskSize: t.String({ description: 'Total disk size (human-readable format)' }),
  diskSizeRaw: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Total disk size in bytes',
  }),
  diskUsagePercentage: t.Number({ format: 'double', description: 'Disk usage percentage (0-100)' }),
  diskUse: t.String({ description: 'Used disk space (human-readable format)' }),
  diskUseRaw: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Used disk space in bytes',
  }),
})

export const ServerVersionHistoryResponseDtoSchema = t.Object({
  createdAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'When this version was first seen',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Version history entry ID',
  }),
  version: t.String({ description: 'Version string' }),
})

export const SessionCreateDtoSchema = t.Object({
  deviceOS: t.Optional(t.Union([t.String({ description: 'Device OS' }), t.Null()])),
  deviceType: t.Optional(t.Union([t.String({ description: 'Device type' }), t.Null()])),
  duration: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Session duration in seconds',
    }),
  ),
})

export const SessionCreateResponseDtoSchema = t.Object({
  appVersion: t.Union([t.String({ description: 'App version' }), t.Null()]),
  createdAt: t.String({ description: 'Creation date' }),
  current: t.Boolean({ description: 'Is current session' }),
  deviceOS: t.Union([t.String({ description: 'Device OS' }), t.Null()]),
  deviceType: t.Union([t.String({ description: 'Device type' }), t.Null()]),
  expiresAt: t.Optional(t.String({ description: 'Expiration date' })),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Session ID',
  }),
  isPendingSyncReset: t.Boolean({ description: 'Is pending sync reset' }),
  token: t.String({ description: 'Session token' }),
  updatedAt: t.String({ description: 'Last update date' }),
})

export const SessionResponseDtoSchema = t.Object({
  appVersion: t.Union([t.String({ description: 'App version' }), t.Null()]),
  createdAt: t.String({ description: 'Creation date' }),
  current: t.Boolean({ description: 'Is current session' }),
  deviceOS: t.Union([t.String({ description: 'Device OS' }), t.Null()]),
  deviceType: t.Union([t.String({ description: 'Device type' }), t.Null()]),
  expiresAt: t.Optional(t.String({ description: 'Expiration date' })),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Session ID',
  }),
  isPendingSyncReset: t.Boolean({ description: 'Is pending sync reset' }),
  updatedAt: t.String({ description: 'Last update date' }),
})

export const SessionUnlockDtoSchema = t.Object({
  password: t.Optional(
    t.String({
      example: 'password',
      description: 'User password (required if PIN code is not provided)',
    }),
  ),
  pinCode: t.Optional(
    t.String({ pattern: '^\\d{6}$', example: '123456', description: 'New PIN code (4-6 digits)' }),
  ),
})

export const SessionUpdateDtoSchema = t.Object({
  isPendingSyncReset: t.Optional(t.Boolean({ description: 'Reset pending sync state' })),
})

export const SetMaintenanceModeDtoSchema = t.Object({
  action: MaintenanceActionSchema,
  restoreBackupFilename: t.Optional(t.String({ description: 'Restore backup filename' })),
  rollbackRepositoryId: t.Optional(t.String({ description: 'Rollback repository ID' })),
  rollbackSnapshotId: t.Optional(t.String({ description: 'Rollback snapshot ID' })),
})

export const SharedLinkTypeSchema = t.UnionEnum(['ALBUM', 'INDIVIDUAL'], {
  description: 'Shared link type',
  default: undefined,
})

export const SharedLinkCreateDtoSchema = t.Object({
  albumId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID (for album sharing)',
    }),
  ),
  allowDownload: t.Optional(t.Boolean({ description: 'Allow downloads', default: true })),
  allowUpload: t.Optional(t.Boolean({ description: 'Allow uploads', default: false })),
  assetIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs (for individual assets)' },
    ),
  ),
  description: t.Optional(t.Union([t.String({ description: 'Link description' }), t.Null()])),
  expiresAt: t.Optional(
    t.Union([
      t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Expiration date' }),
      t.Null(),
    ]),
  ),
  password: t.Optional(t.Union([t.String({ description: 'Link password' }), t.Null()])),
  showMetadata: t.Optional(t.Boolean({ description: 'Show metadata', default: true })),
  slug: t.Optional(t.Union([t.String({ description: 'Custom URL slug' }), t.Null()])),
  type: SharedLinkTypeSchema,
})

export const SharedLinkEditDtoSchema = t.Object({
  allowDownload: t.Optional(t.Boolean({ description: 'Allow downloads' })),
  allowUpload: t.Optional(t.Boolean({ description: 'Allow uploads' })),
  description: t.Optional(t.Union([t.String({ description: 'Link description' }), t.Null()])),
  expiresAt: t.Optional(
    t.Union([
      t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Expiration date' }),
      t.Null(),
    ]),
  ),
  password: t.Optional(t.Union([t.String({ description: 'Link password' }), t.Null()])),
  showMetadata: t.Optional(t.Boolean({ description: 'Show metadata' })),
  slug: t.Optional(t.Union([t.String({ description: 'Custom URL slug' }), t.Null()])),
})

export const SharedLinkLoginDtoSchema = t.Object({
  password: t.String({ example: 'password', description: 'Shared link password' }),
})

export const SharedLinkResponseDtoSchema = t.Object(
  {
    album: t.Optional(AlbumResponseDtoSchema),
    allowDownload: t.Boolean({ description: 'Allow downloads' }),
    allowUpload: t.Boolean({ description: 'Allow uploads' }),
    assets: t.Array(AssetResponseDtoSchema),
    createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
    description: t.Union([t.String({ description: 'Link description' }), t.Null()]),
    expiresAt: t.Union([
      t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Expiration date' }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared link ID',
    }),
    key: t.String({ description: 'Encryption key (base64url)' }),
    password: t.Union([t.String({ description: 'Has password' }), t.Null()]),
    showMetadata: t.Boolean({ description: 'Show metadata' }),
    slug: t.Union([t.String({ description: 'Custom URL slug' }), t.Null()]),
    type: SharedLinkTypeSchema,
    userId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
  },
  { description: 'Shared link response' },
)

export const SharedLinksResponseSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether shared links are enabled' }),
  sidebarWeb: t.Boolean({ description: 'Whether shared links appear in web sidebar' }),
})

export const SharedLinksUpdateSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'Whether shared links are enabled' })),
  sidebarWeb: t.Optional(t.Boolean({ description: 'Whether shared links appear in web sidebar' })),
})

export const SharingDirectionSchema = t.UnionEnum(['shared-by', 'shared-with'], {
  description: 'Sharing direction',
  default: undefined,
})

export const SignUpDtoSchema = t.Object({
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    example: 'testuser@email.com',
    description: 'User email',
  }),
  name: t.Union([t.String({ example: 'Admin', description: 'User name' }), t.Null()]),
  password: t.String({ example: 'password', description: 'User password' }),
})

export const SmartSearchDtoSchema = t.Object({
  albumIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by album IDs', deprecated: true },
    ),
  ),
  city: t.Optional(
    t.Union([t.String({ description: 'Filter by city name', deprecated: true }), t.Null()]),
  ),
  country: t.Optional(
    t.Union([t.String({ description: 'Filter by country name', deprecated: true }), t.Null()]),
  ),
  createdAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (after)',
      deprecated: true,
    }),
  ),
  createdBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (before)',
      deprecated: true,
    }),
  ),
  filter: t.Optional(SearchFilterSchema),
  isEncoded: t.Optional(t.Boolean({ description: 'Filter by encoded status', deprecated: true })),
  isFavorite: t.Optional(t.Boolean({ description: 'Filter by favorite status', deprecated: true })),
  isMotion: t.Optional(
    t.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
  ),
  isNotInAlbum: t.Optional(
    t.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
  ),
  isOffline: t.Optional(t.Boolean({ description: 'Filter by offline status', deprecated: true })),
  language: t.Optional(t.String({ description: 'Search language code' })),
  lensModel: t.Optional(
    t.Union([t.String({ description: 'Filter by lens model', deprecated: true }), t.Null()]),
  ),
  libraryId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Library ID to filter by',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  make: t.Optional(
    t.Union([t.String({ description: 'Filter by camera make', deprecated: true }), t.Null()]),
  ),
  model: t.Optional(
    t.Union([t.String({ description: 'Filter by camera model', deprecated: true }), t.Null()]),
  ),
  ocr: t.Optional(t.String({ description: 'Filter by OCR text content', deprecated: true })),
  page: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Page number',
      deprecated: true,
    }),
  ),
  personIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by person IDs', deprecated: true },
    ),
  ),
  query: t.Optional(t.String({ description: 'Natural language search query' })),
  queryAssetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID to use as search reference',
    }),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: 'Filter by rating [1-5], or null for unrated',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'Number of results to return',
      default: 100,
    }),
  ),
  state: t.Optional(
    t.Union([
      t.String({ description: 'Filter by state/province name', deprecated: true }),
      t.Null(),
    ]),
  ),
  tagIds: t.Optional(
    t.Union([
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by tag IDs', deprecated: true },
      ),
      t.Null(),
    ]),
  ),
  takenAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (after)',
      deprecated: true,
    }),
  ),
  takenBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (before)',
      deprecated: true,
    }),
  ),
  trashedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (after)',
      deprecated: true,
    }),
  ),
  trashedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (before)',
      deprecated: true,
    }),
  ),
  type: t.Optional(AssetTypeEnumSchema),
  updatedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (after)',
      deprecated: true,
    }),
  ),
  updatedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (before)',
      deprecated: true,
    }),
  ),
  visibility: t.Optional(AssetVisibilitySchema),
  withDeleted: t.Optional(t.Boolean({ description: 'Include deleted assets', deprecated: true })),
  withExif: t.Optional(t.Boolean({ description: 'Include EXIF data in response' })),
})

export const StackCreateDtoSchema = t.Object({
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { minItems: 2, description: 'Asset IDs (first becomes primary, min 2)' },
  ),
})

export const StackResponseDtoSchema = t.Object(
  {
    assets: t.Array(AssetResponseDtoSchema),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Stack ID',
    }),
    primaryAssetId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Primary asset ID',
    }),
  },
  { description: 'Stack response' },
)

export const StackUpdateDtoSchema = t.Object({
  primaryAssetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Primary asset ID',
    }),
  ),
})

export const StatisticsSearchDtoSchema = t.Object({
  albumIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by album IDs', deprecated: true },
    ),
  ),
  city: t.Optional(
    t.Union([t.String({ description: 'Filter by city name', deprecated: true }), t.Null()]),
  ),
  country: t.Optional(
    t.Union([t.String({ description: 'Filter by country name', deprecated: true }), t.Null()]),
  ),
  createdAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (after)',
      deprecated: true,
    }),
  ),
  createdBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by creation date (before)',
      deprecated: true,
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Filter by description text', deprecated: true }),
  ),
  filter: t.Optional(SearchFilterSchema),
  isEncoded: t.Optional(t.Boolean({ description: 'Filter by encoded status', deprecated: true })),
  isFavorite: t.Optional(t.Boolean({ description: 'Filter by favorite status', deprecated: true })),
  isMotion: t.Optional(
    t.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
  ),
  isNotInAlbum: t.Optional(
    t.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
  ),
  isOffline: t.Optional(t.Boolean({ description: 'Filter by offline status', deprecated: true })),
  lensModel: t.Optional(
    t.Union([t.String({ description: 'Filter by lens model', deprecated: true }), t.Null()]),
  ),
  libraryId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Library ID to filter by',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  make: t.Optional(
    t.Union([t.String({ description: 'Filter by camera make', deprecated: true }), t.Null()]),
  ),
  model: t.Optional(
    t.Union([t.String({ description: 'Filter by camera model', deprecated: true }), t.Null()]),
  ),
  ocr: t.Optional(t.String({ description: 'Filter by OCR text content', deprecated: true })),
  personIds: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Filter by person IDs', deprecated: true },
    ),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: 'Filter by rating [1-5], or null for unrated',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({ description: 'Filter by state/province name', deprecated: true }),
      t.Null(),
    ]),
  ),
  tagIds: t.Optional(
    t.Union([
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by tag IDs', deprecated: true },
      ),
      t.Null(),
    ]),
  ),
  takenAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (after)',
      deprecated: true,
    }),
  ),
  takenBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by taken date (before)',
      deprecated: true,
    }),
  ),
  trashedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (after)',
      deprecated: true,
    }),
  ),
  trashedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by trash date (before)',
      deprecated: true,
    }),
  ),
  type: t.Optional(AssetTypeEnumSchema),
  updatedAfter: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (after)',
      deprecated: true,
    }),
  ),
  updatedBefore: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'Filter by update date (before)',
      deprecated: true,
    }),
  ),
  visibility: t.Optional(AssetVisibilitySchema),
})

export const StorageTemplatePresetDtoSchema = t.Object({
  preview: t.String({ description: 'Example path rendered from the preset' }),
  template: t.String({ description: 'Preset storage template' }),
})

export const StorageTemplateOptionsResponseDtoSchema = t.Object({
  dayOptions: t.Array(t.String(), {
    description: 'Available day format options for storage template',
  }),
  hourOptions: t.Array(t.String(), {
    description: 'Available hour format options for storage template',
  }),
  minuteOptions: t.Array(t.String(), {
    description: 'Available minute format options for storage template',
  }),
  monthOptions: t.Array(t.String(), {
    description: 'Available month format options for storage template',
  }),
  presets: t.Array(StorageTemplatePresetDtoSchema, {
    description: 'Preset storage templates with an example path',
  }),
  secondOptions: t.Array(t.String(), {
    description: 'Available second format options for storage template',
  }),
  weekOptions: t.Array(t.String(), {
    description: 'Available week format options for storage template',
  }),
  yearOptions: t.Array(t.String(), {
    description: 'Available year format options for storage template',
  }),
})

export const StorageTemplatePreviewDtoSchema = t.Object({
  template: t.String({ description: 'Storage template' }),
})

export const StorageTemplatePreviewResponseDtoSchema = t.Object({
  preview: t.String({ description: 'Example path rendered from the template' }),
})

export const SyncEntityTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Sync entity type', default: undefined },
)

export const SyncAckDeleteDtoSchema = t.Object({
  types: t.Optional(
    t.Array(SyncEntityTypeSchema, { description: 'Sync entity types to delete acks for' }),
  ),
})

export const SyncAckDtoSchema = t.Object({
  ack: t.String({ description: 'Acknowledgment ID' }),
  type: SyncEntityTypeSchema,
})

export const SyncAckSetDtoSchema = t.Object({
  acks: t.Array(t.String(), { maxItems: 1000, description: 'Acknowledgment IDs (max 1000)' }),
})

export const SyncAckV1Schema = t.Object({})

export const SyncAlbumDeleteV1Schema = t.Object({
  albumId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
})

export const SyncAlbumToAssetDeleteV1Schema = t.Object({
  albumId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
})

export const SyncAlbumToAssetV1Schema = t.Object({
  albumId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
})

export const SyncAlbumUserDeleteV1Schema = t.Object({
  albumId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const SyncAlbumUserV1Schema = t.Object({
  albumId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  role: AlbumUserRoleSchema,
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const SyncAlbumV1Schema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  description: t.String({ description: 'Album description' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  isActivityEnabled: t.Boolean({ description: 'Is activity enabled' }),
  name: t.String({ description: 'Album name' }),
  order: AssetOrderSchema,
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  thumbnailAssetId: t.Union([t.String({ description: 'Thumbnail asset ID' }), t.Null()]),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncAlbumV2Schema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  description: t.String({ description: 'Album description' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Album ID',
  }),
  isActivityEnabled: t.Boolean({ description: 'Is activity enabled' }),
  name: t.String({ description: 'Album name' }),
  order: AssetOrderSchema,
  thumbnailAssetId: t.Union([t.String({ description: 'Thumbnail asset ID' }), t.Null()]),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncAssetDeleteV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
})

export const SyncAssetEditDeleteV1Schema = t.Object({
  editId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Edit ID',
  }),
})

export const SyncAssetEditV1Schema = t.Object({
  action: AssetEditActionSchema,
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Edit ID',
  }),
  parameters: t.Record(t.String(), t.Unknown(), { description: 'Edit parameters' }),
  sequence: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Edit sequence',
  }),
})

export const SyncAssetExifV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  city: t.Union([t.String({ description: 'City' }), t.Null()]),
  country: t.Union([t.String({ description: 'Country' }), t.Null()]),
  dateTimeOriginal: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Date time original' }),
    t.Null(),
  ]),
  description: t.Union([t.String({ description: 'Description' }), t.Null()]),
  exifImageHeight: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Exif image height',
    }),
    t.Null(),
  ]),
  exifImageWidth: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Exif image width',
    }),
    t.Null(),
  ]),
  exposureTime: t.Union([t.String({ description: 'Exposure time' }), t.Null()]),
  fNumber: t.Union([t.Number({ format: 'double', description: 'F number' }), t.Null()]),
  fileSizeInByte: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'File size in byte',
    }),
    t.Null(),
  ]),
  focalLength: t.Union([t.Number({ format: 'double', description: 'Focal length' }), t.Null()]),
  fps: t.Union([t.Number({ format: 'double', description: 'FPS' }), t.Null()]),
  iso: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991, description: 'ISO' }),
    t.Null(),
  ]),
  latitude: t.Union([t.Number({ format: 'double', description: 'Latitude' }), t.Null()]),
  lensModel: t.Union([t.String({ description: 'Lens model' }), t.Null()]),
  longitude: t.Union([t.Number({ format: 'double', description: 'Longitude' }), t.Null()]),
  make: t.Union([t.String({ description: 'Make' }), t.Null()]),
  model: t.Union([t.String({ description: 'Model' }), t.Null()]),
  modifyDate: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Modify date' }),
    t.Null(),
  ]),
  orientation: t.Union([t.String({ description: 'Orientation' }), t.Null()]),
  profileDescription: t.Union([t.String({ description: 'Profile description' }), t.Null()]),
  projectionType: t.Union([t.String({ description: 'Projection type' }), t.Null()]),
  rating: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991, description: 'Rating' }),
    t.Null(),
  ]),
  state: t.Union([t.String({ description: 'State' }), t.Null()]),
  timeZone: t.Union([t.String({ description: 'Time zone' }), t.Null()]),
})

export const SyncAssetFaceDeleteV1Schema = t.Object({
  assetFaceId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset face ID',
  }),
})

export const SyncAssetFaceV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  boundingBoxX1: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box X1',
  }),
  boundingBoxX2: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box X2',
  }),
  boundingBoxY1: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box Y1',
  }),
  boundingBoxY2: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box Y2',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset face ID',
  }),
  imageHeight: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image height',
  }),
  imageWidth: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image width',
  }),
  personId: t.Union([t.String({ description: 'Person ID' }), t.Null()]),
  sourceType: t.String({ description: 'Source type' }),
})

export const SyncAssetFaceV3Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  boundingBoxX1: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box X1',
  }),
  boundingBoxX2: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box X2',
  }),
  boundingBoxY1: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box Y1',
  }),
  boundingBoxY2: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Bounding box Y2',
  }),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Face deleted at' }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset face ID',
  }),
  imageHeight: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image height',
  }),
  imageWidth: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Image width',
  }),
  isVisible: t.Boolean({ description: 'Is the face visible in the asset' }),
  personId: t.Union([t.String({ description: 'Person ID' }), t.Null()]),
  sourceType: t.String({ description: 'Source type' }),
})

export const SyncAssetMetadataDeleteV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  key: t.String({ description: 'Key' }),
})

export const SyncAssetMetadataV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  key: t.String({ description: 'Key' }),
  value: t.Record(t.String(), t.Unknown(), { description: 'Value' }),
})

export const SyncAssetOcrDeleteV1Schema = t.Object({
  assetId: t.String({ description: 'Original asset ID of the deleted OCR entry' }),
  deletedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'Timestamp when the OCR entry was deleted',
  }),
  id: t.String({ description: 'Audit row ID of the deleted OCR entry' }),
})

export const SyncAssetOcrV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  boxScore: t.Number({ format: 'double', description: 'Confidence score of the bounding box' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'OCR entry ID',
  }),
  isVisible: t.Boolean({ description: 'Whether the OCR entry is visible' }),
  text: t.String({ description: 'Recognized text content' }),
  textScore: t.Number({ format: 'double', description: 'Confidence score of the recognized text' }),
  x1: t.Number({ format: 'double', description: 'Top-left X coordinate (normalized 0–1)' }),
  x2: t.Number({ format: 'double', description: 'Top-right X coordinate (normalized 0–1)' }),
  x3: t.Number({ format: 'double', description: 'Bottom-right X coordinate (normalized 0–1)' }),
  x4: t.Number({ format: 'double', description: 'Bottom-left X coordinate (normalized 0–1)' }),
  y1: t.Number({ format: 'double', description: 'Top-left Y coordinate (normalized 0–1)' }),
  y2: t.Number({ format: 'double', description: 'Top-right Y coordinate (normalized 0–1)' }),
  y3: t.Number({ format: 'double', description: 'Bottom-right Y coordinate (normalized 0–1)' }),
  y4: t.Number({ format: 'double', description: 'Bottom-left Y coordinate (normalized 0–1)' }),
})

export const SyncAssetV1Schema = t.Object({
  checksum: t.String({ description: 'Checksum' }),
  createdAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Uploaded to Immich at' }),
    t.Null(),
  ]),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deleted at' }),
    t.Null(),
  ]),
  duration: t.Union([t.String({ description: 'Duration' }), t.Null()]),
  fileCreatedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'File created at' }),
    t.Null(),
  ]),
  fileModifiedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'File modified at' }),
    t.Null(),
  ]),
  height: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Asset height',
    }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  isEdited: t.Boolean({ description: 'Is edited' }),
  isFavorite: t.Boolean({ description: 'Is favorite' }),
  libraryId: t.Union([t.String({ description: 'Library ID' }), t.Null()]),
  livePhotoVideoId: t.Union([t.String({ description: 'Live photo video ID' }), t.Null()]),
  localDateTime: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Local date time' }),
    t.Null(),
  ]),
  originalFileName: t.String({ description: 'Original file name' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  stackId: t.Union([t.String({ description: 'Stack ID' }), t.Null()]),
  thumbhash: t.Union([t.String({ description: 'Thumbhash' }), t.Null()]),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Asset width',
    }),
    t.Null(),
  ]),
})

export const SyncAssetV2Schema = t.Object({
  checksum: t.String({ description: 'Checksum' }),
  createdAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Uploaded to Immich at' }),
    t.Null(),
  ]),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deleted at' }),
    t.Null(),
  ]),
  duration: t.Union([
    t.Integer({ minimum: 0, maximum: 2147483647, description: 'Duration' }),
    t.Null(),
  ]),
  fileCreatedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'File created at' }),
    t.Null(),
  ]),
  fileModifiedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'File modified at' }),
    t.Null(),
  ]),
  height: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Asset height',
    }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  isEdited: t.Boolean({ description: 'Is edited' }),
  isFavorite: t.Boolean({ description: 'Is favorite' }),
  libraryId: t.Union([t.String({ description: 'Library ID' }), t.Null()]),
  livePhotoVideoId: t.Union([t.String({ description: 'Live photo video ID' }), t.Null()]),
  localDateTime: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Local date time' }),
    t.Null(),
  ]),
  originalFileName: t.String({ description: 'Original file name' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  stackId: t.Union([t.String({ description: 'Stack ID' }), t.Null()]),
  thumbhash: t.Union([t.String({ description: 'Thumbhash' }), t.Null()]),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Asset width',
    }),
    t.Null(),
  ]),
})

export const SyncAuthUserV1Schema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'User deleted at' }),
    t.Null(),
  ]),
  email: t.String({ description: 'User email' }),
  hasProfileImage: t.Boolean({ description: 'User has profile image' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  isAdmin: t.Boolean({ description: 'User is admin' }),
  name: t.String({ description: 'User name' }),
  oauthId: t.String({ description: 'User OAuth ID' }),
  pinCode: t.Union([t.String({ description: 'User pin code' }), t.Null()]),
  profileChangedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'User profile changed at',
  }),
  quotaSizeInBytes: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Quota size in bytes',
    }),
    t.Null(),
  ]),
  quotaUsageInBytes: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Quota usage in bytes',
  }),
  storageLabel: t.Union([t.String({ description: 'User storage label' }), t.Null()]),
})

export const SyncAuthUserV2Schema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'User deleted at' }),
    t.Null(),
  ]),
  email: t.String({ description: 'User email' }),
  hasProfileImage: t.Boolean({ description: 'User has profile image' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  isAdmin: t.Boolean({ description: 'User is admin' }),
  name: t.String({ description: 'User name' }),
  oauthId: t.Union([t.String({ description: 'User OAuth ID' }), t.Null()]),
  pinCode: t.Union([t.String({ description: 'User pin code' }), t.Null()]),
  profileChangedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'User profile changed at',
  }),
  quotaSizeInBytes: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Quota size in bytes',
    }),
    t.Null(),
  ]),
  quotaUsageInBytes: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Quota usage in bytes',
  }),
  storageLabel: t.Union([t.String({ description: 'User storage label' }), t.Null()]),
})

export const SyncCompleteV1Schema = t.Object({})

export const SyncMemoryAssetDeleteV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  memoryId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
})

export const SyncMemoryAssetV1Schema = t.Object({
  assetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Asset ID',
  }),
  memoryId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
})

export const SyncMemoryDeleteV1Schema = t.Object({
  memoryId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
})

export const SyncMemoryV1Schema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  data: t.Record(t.String(), t.Unknown(), { description: 'Data' }),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deleted at' }),
    t.Null(),
  ]),
  hideAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Hide at' }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
  isSaved: t.Boolean({ description: 'Is saved' }),
  memoryAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Memory at' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  seenAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Seen at' }),
    t.Null(),
  ]),
  showAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Show at' }),
    t.Null(),
  ]),
  type: MemoryTypeV1Schema,
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncMemoryV2Schema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  data: t.Record(t.String(), t.Unknown(), { description: 'Data' }),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deleted at' }),
    t.Null(),
  ]),
  hideAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Hide at' }),
    t.Null(),
  ]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Memory ID',
  }),
  isSaved: t.Boolean({ description: 'Is saved' }),
  memoryAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Memory at' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  seenAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Seen at' }),
    t.Null(),
  ]),
  showAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Show at' }),
    t.Null(),
  ]),
  type: MemoryTypeSchema,
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncPartnerDeleteV1Schema = t.Object({
  sharedById: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Shared by ID',
  }),
  sharedWithId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Shared with ID',
  }),
})

export const SyncPartnerV1Schema = t.Object({
  inTimeline: t.Boolean({ description: 'In timeline' }),
  sharedById: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Shared by ID',
  }),
  sharedWithId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Shared with ID',
  }),
})

export const SyncRequestTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Sync request type', default: undefined },
)

export const SyncPendingResetV1Schema = t.Object({ type: SyncRequestTypeSchema })

export const SyncPersonDeleteV1Schema = t.Object({
  personId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
})

export const SyncPersonV1Schema = t.Object({
  birthDate: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Birth date' }),
    t.Null(),
  ]),
  color: t.Union([t.String({ description: 'Color' }), t.Null()]),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  faceAssetId: t.Union([t.String({ description: 'Face asset ID' }), t.Null()]),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Person ID',
  }),
  isFavorite: t.Boolean({ description: 'Is favorite' }),
  isHidden: t.Boolean({ description: 'Is hidden' }),
  name: t.String({ description: 'Person name' }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncResetV1Schema = t.Object({})

export const SyncStackDeleteV1Schema = t.Object({
  stackId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Stack ID',
  }),
})

export const SyncStackV1Schema = t.Object({
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Created at' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Stack ID',
  }),
  ownerId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Owner ID',
  }),
  primaryAssetId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Primary asset ID',
  }),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Updated at' }),
})

export const SyncStreamDtoSchema = t.Object({
  reset: t.Optional(t.Boolean({ description: 'Reset sync state' })),
  types: t.Array(SyncRequestTypeSchema, { description: 'Sync request types' }),
})

export const SyncUserDeleteV1Schema = t.Object({
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const UserMetadataKeySchema = t.UnionEnum(['preferences', 'license', 'onboarding'], {
  description: 'User metadata key',
  default: undefined,
})

export const SyncUserMetadataDeleteV1Schema = t.Object({
  key: UserMetadataKeySchema,
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
})

export const SyncUserMetadataV1Schema = t.Object({
  key: UserMetadataKeySchema,
  userId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  value: t.Record(t.String(), t.Unknown(), { description: 'User metadata value' }),
})

export const SyncUserV1Schema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'User deleted at' }),
    t.Null(),
  ]),
  email: t.String({ description: 'User email' }),
  hasProfileImage: t.Boolean({ description: 'User has profile image' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  name: t.String({ description: 'User name' }),
  profileChangedAt: t.Date({
    example: '2024-01-01T00:00:00.000Z',
    description: 'User profile changed at',
  }),
})

export const SystemConfigTemplateStorageOptionDtoSchema = t.Object({
  dayOptions: t.Array(t.String(), {
    description: 'Available day format options for storage template',
  }),
  hourOptions: t.Array(t.String(), {
    description: 'Available hour format options for storage template',
  }),
  minuteOptions: t.Array(t.String(), {
    description: 'Available minute format options for storage template',
  }),
  monthOptions: t.Array(t.String(), {
    description: 'Available month format options for storage template',
  }),
  presetOptions: t.Array(t.String(), { description: 'Available preset template options' }),
  secondOptions: t.Array(t.String(), {
    description: 'Available second format options for storage template',
  }),
  weekOptions: t.Array(t.String(), {
    description: 'Available week format options for storage template',
  }),
  yearOptions: t.Array(t.String(), {
    description: 'Available year format options for storage template',
  }),
})

export const TagBulkAssetsDtoSchema = t.Object({
  assetIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Asset IDs' },
  ),
  tagIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    { description: 'Tag IDs' },
  ),
})

export const TagBulkAssetsResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of assets tagged',
  }),
})

export const TagCreateDtoSchema = t.Object({
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
        description: 'Tag color (hex)',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ pattern: '^[^/]*$', description: 'Tag name' }),
  parentId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Parent tag ID',
      }),
      t.Null(),
    ]),
  ),
})

export const TagUpdateDtoSchema = t.Object({
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
        description: 'Tag color (hex)',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ pattern: '^[^/]*$', description: 'Tag name' })),
})

export const TagUpsertDtoSchema = t.Object({
  tags: t.Array(t.String(), { description: 'Tag names to upsert' }),
})

export const TagsResponseSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether tags are enabled' }),
  sidebarWeb: t.Boolean({ description: 'Whether tags appear in web sidebar' }),
})

export const TagsUpdateSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'Whether tags are enabled' })),
  sidebarWeb: t.Optional(t.Boolean({ description: 'Whether tags appear in web sidebar' })),
})

export const TemplateDtoSchema = t.Object({ template: t.String({ description: 'Template name' }) })

export const TemplateResponseDtoSchema = t.Object({
  html: t.String({ description: 'Template HTML content' }),
  name: t.String({ description: 'Template name' }),
})

export const TestEmailResponseDtoSchema = t.Object({
  messageId: t.String({ description: 'Email message ID' }),
})

export const TimeBucketAssetResponseDtoSchema = t.Object({
  city: t.Optional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: 'Array of city names extracted from EXIF GPS data',
    }),
  ),
  country: t.Optional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description: 'Array of country names extracted from EXIF GPS data',
    }),
  ),
  createdAt: t.Array(t.String(), {
    description: 'Array of UTC timestamps when each asset was originally uploaded to Immich',
  }),
  duration: t.Array(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]), {
    description: 'Array of video/gif durations in milliseconds (null for static images)',
  }),
  fileCreatedAt: t.Array(t.String(), { description: 'Array of file creation timestamps in UTC' }),
  id: t.Array(t.String(), { description: 'Array of asset IDs in the time bucket' }),
  isFavorite: t.Array(t.Boolean(), {
    description: 'Array indicating whether each asset is favorited',
  }),
  isImage: t.Array(t.Boolean(), {
    description: 'Array indicating whether each asset is an image (false for videos)',
  }),
  isTrashed: t.Array(t.Boolean(), {
    description: 'Array indicating whether each asset is in the trash',
  }),
  latitude: t.Optional(
    t.Array(t.Union([t.Number({ format: 'double' }), t.Null()]), {
      description: 'Array of latitude coordinates extracted from EXIF GPS data',
    }),
  ),
  livePhotoVideoId: t.Array(t.Union([t.String(), t.Null()]), {
    description: 'Array of live photo video asset IDs (null for non-live photos)',
  }),
  localOffsetHours: t.Array(t.Number({ format: 'double' }), {
    description:
      "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
  }),
  longitude: t.Optional(
    t.Array(t.Union([t.Number({ format: 'double' }), t.Null()]), {
      description: 'Array of longitude coordinates extracted from EXIF GPS data',
    }),
  ),
  ownerId: t.Array(t.String(), { description: 'Array of owner IDs for each asset' }),
  projectionType: t.Array(t.Union([t.String(), t.Null()]), {
    description:
      'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
  }),
  ratio: t.Array(t.Number({ format: 'double' }), {
    description: 'Array of aspect ratios (width/height) for each asset',
  }),
  stack: t.Optional(
    t.Array(t.Union([t.Array(t.String(), { minItems: 2, maxItems: 2 }), t.Null()]), {
      description:
        'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
    }),
  ),
  thumbhash: t.Array(t.Union([t.String(), t.Null()]), {
    description: 'Array of BlurHash strings for generating asset previews (base64 encoded)',
  }),
  visibility: t.Array(AssetVisibilitySchema, {
    description:
      'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
  }),
})

export const TimeBucketsResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    example: 42,
    description: 'Number of assets in this time bucket',
  }),
  timeBucket: t.String({
    example: '2024-01-01',
    description:
      'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
  }),
})

export const TrashResponseDtoSchema = t.Object({
  count: t.Integer({
    minimum: -9007199254740991,
    maximum: 9007199254740991,
    description: 'Number of items in trash',
  }),
})

export const UpdateAlbumDtoSchema = t.Object({
  albumName: t.Optional(t.String({ description: 'Album name' })),
  albumThumbnailAssetId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album thumbnail asset ID',
    }),
  ),
  description: t.Optional(t.Union([t.String({ description: 'Album description' }), t.Null()])),
  isActivityEnabled: t.Optional(t.Boolean({ description: 'Enable activity feed' })),
  order: t.Optional(AssetOrderSchema),
})

export const UpdateAlbumUserDtoSchema = t.Object({ role: AlbumUserRoleSchema })

export const UpdateAssetDtoSchema = t.Object({
  dateTimeOriginal: t.Optional(t.String({ description: 'Original date and time' })),
  description: t.Optional(t.Union([t.String({ description: 'Asset description' }), t.Null()])),
  isFavorite: t.Optional(t.Boolean({ description: 'Mark as favorite' })),
  latitude: t.Optional(
    t.Number({ format: 'double', minimum: -90, maximum: 90, description: 'Latitude coordinate' }),
  ),
  livePhotoVideoId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Live photo video ID',
      }),
      t.Null(),
    ]),
  ),
  longitude: t.Optional(
    t.Number({
      format: 'double',
      minimum: -180,
      maximum: 180,
      description: 'Longitude coordinate',
    }),
  ),
  rating: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 5,
        description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
      }),
      t.Null(),
    ]),
  ),
  visibility: t.Optional(AssetVisibilitySchema),
})

export const UpdateLibraryDtoSchema = t.Object({
  exclusionPatterns: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Import paths (max 128)' }),
  ),
  name: t.Optional(t.String({ minLength: 1, description: 'Library name' })),
})

export const UserAdminCreateDtoSchema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    description: 'User email',
  }),
  isAdmin: t.Optional(t.Boolean({ description: 'Grant admin privileges' })),
  name: t.Union([t.String({ description: 'User name' }), t.Null()]),
  notify: t.Optional(t.Boolean({ description: 'Send notification email' })),
  password: t.String({ description: 'User password' }),
  pinCode: t.Optional(
    t.Union([
      t.String({ pattern: '^\\d{6}$', example: '123456', description: 'PIN code' }),
      t.Null(),
    ]),
  ),
  quotaSizeInBytes: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Storage quota in bytes' }),
      t.Null(),
    ]),
  ),
  shouldChangePassword: t.Optional(
    t.Boolean({ description: 'Require password change on next login' }),
  ),
  storageLabel: t.Optional(t.Union([t.String({ description: 'Storage label' }), t.Null()])),
})

export const UserAdminDeleteDtoSchema = t.Object({
  force: t.Optional(t.Boolean({ description: 'Force delete even if user has assets' })),
})

export const UserStatusSchema = t.UnionEnum(['active', 'removing', 'deleted'], {
  description: 'User status',
  default: undefined,
})

export const UserAdminResponseDtoSchema = t.Object({
  avatarColor: UserAvatarColorSchema,
  clusterGroupId: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Cluster group the user is a member of',
  }),
  createdAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Creation date' }),
  deletedAt: t.Union([
    t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Deletion date' }),
    t.Null(),
  ]),
  email: t.String({
    format: 'email',
    pattern:
      "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
    description: 'User email',
  }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'User ID',
  }),
  isAdmin: t.Boolean({ description: 'Is admin user' }),
  license: t.Union([UserLicenseSchema, t.Null()]),
  name: t.Union([t.String({ description: 'User name' }), t.Null()]),
  oauthId: t.Union([t.String({ description: 'OAuth ID' }), t.Null()]),
  profileChangedAt: t.Date({ description: 'Profile change date' }),
  profileImagePath: t.Union([t.String({ description: 'Profile image path' }), t.Null()]),
  quotaSizeInBytes: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Storage quota in bytes' }),
    t.Null(),
  ]),
  quotaUsageInBytes: t.Union([
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Storage usage in bytes' }),
    t.Null(),
  ]),
  shouldChangePassword: t.Boolean({ description: 'Require password change on next login' }),
  status: UserStatusSchema,
  storageLabel: t.Union([t.String({ description: 'Storage label' }), t.Null()]),
  updatedAt: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Last update date' }),
})

export const UserAdminUpdateDtoSchema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  email: t.Optional(
    t.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
  ),
  isAdmin: t.Optional(t.Boolean({ description: 'Grant admin privileges' })),
  name: t.Optional(t.Union([t.String({ description: 'User name' }), t.Null()])),
  password: t.Optional(t.String({ description: 'User password' })),
  pinCode: t.Optional(
    t.Union([
      t.String({ pattern: '^\\d{6}$', example: '123456', description: 'PIN code' }),
      t.Null(),
    ]),
  ),
  quotaSizeInBytes: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Storage quota in bytes' }),
      t.Null(),
    ]),
  ),
  shouldChangePassword: t.Optional(
    t.Boolean({ description: 'Require password change on next login' }),
  ),
  storageLabel: t.Optional(t.Union([t.String({ description: 'Storage label' }), t.Null()])),
})

export const UserConfigClipDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
})

export const UserConfigFFmpegRealtimeDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: t.Array(HlsVideoResolutionSchema, {
    description: 'Resolutions to use for real-time HLS transcoding',
  }),
  videoCodecs: t.Array(VideoCodecSchema, {
    description: 'Video codecs to use for real-time HLS transcoding',
  }),
})

export const UserConfigFFmpegDtoSchema = t.Object({ realtime: UserConfigFFmpegRealtimeDtoSchema })

export const UserConfigGeneratedFullsizeImageDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigGeneratedImageDtoSchema = t.Object({
  size: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Size' }),
})

export const UserConfigImageDtoSchema = t.Object({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export const UserConfigDuplicateDetectionDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
})

export const UserConfigFacialRecognitionDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
  minFaces: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Minimum number of faces required for recognition',
  }),
})

export const UserConfigOcrDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the task is enabled' }),
})

export const UserConfigMachineLearningDtoSchema = t.Object({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: t.Boolean({ description: 'Enabled' }),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export const UserConfigMapDtoSchema = t.Object({
  darkStyle: t.String({ format: 'uri', description: 'Dark map style URL' }),
  enabled: t.Boolean({ description: 'Enabled' }),
  lightStyle: t.String({ format: 'uri', description: 'Light map style URL' }),
})

export const UserConfigSmtpDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether SMTP email notifications are enabled' }),
})

export const UserConfigNotificationsDtoSchema = t.Object({ smtp: UserConfigSmtpDtoSchema })

export const UserConfigOAuthDtoSchema = t.Object({
  accountManagementUrl: t.Optional(
    t.String({ description: 'Account management URL', default: '' }),
  ),
  autoLaunch: t.Boolean({ description: 'Auto launch' }),
  buttonText: t.String({ description: 'Button text' }),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigPasskeyDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigPasswordLoginDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigReverseGeocodingDtoSchema = t.Object({
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigServerDtoSchema = t.Object({
  externalDomain: t.String({ description: 'External domain' }),
  loginPageMessage: t.String({ description: 'Login page message' }),
  publicUsers: t.Boolean({ description: 'Public users' }),
})

export const UserConfigTrashDtoSchema = t.Object({
  days: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Days' }),
  enabled: t.Boolean({ description: 'Enabled' }),
})

export const UserConfigUserDtoSchema = t.Object({
  deleteDelay: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Delete delay' }),
})

export const UserConfigDtoSchema = t.Object(
  {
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
  },
  { description: 'Configuration properties that are visible to a logged user' },
)

export const UserPreferencesResponseDtoSchema = t.Object({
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

export const UserPreferencesUpdateDtoSchema = t.Object({
  albums: t.Optional(AlbumsUpdateSchema),
  avatar: t.Optional(AvatarUpdateSchema),
  cast: t.Optional(CastUpdateSchema),
  download: t.Optional(DownloadUpdateSchema),
  emailNotifications: t.Optional(EmailNotificationsUpdateSchema),
  folders: t.Optional(FoldersUpdateSchema),
  memories: t.Optional(MemoriesUpdateSchema),
  people: t.Optional(PeopleUpdateSchema),
  purchase: t.Optional(PurchaseUpdateSchema),
  ratings: t.Optional(RatingsUpdateSchema),
  recentlyAdded: t.Optional(RecentlyAddedUpdateSchema),
  sharedLinks: t.Optional(SharedLinksUpdateSchema),
  tags: t.Optional(TagsUpdateSchema),
})

export const UserUpdateMeDtoSchema = t.Object({
  avatarColor: t.Optional(t.Union([UserAvatarColorSchema, t.Null()])),
  email: t.Optional(
    t.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
  ),
  name: t.Optional(t.Union([t.String({ description: 'User name' }), t.Null()])),
})

export const ValidateAccessTokenResponseDtoSchema = t.Object({
  authStatus: t.Boolean({ description: 'Authentication status' }),
})

export const ValidateLibraryDtoSchema = t.Object({
  exclusionPatterns: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: t.Optional(
    t.Array(t.String(), { maxItems: 128, description: 'Import paths to validate (max 128)' }),
  ),
})

export const ValidateLibraryImportPathResponseDtoSchema = t.Object({
  importPath: t.String({ description: 'Import path' }),
  isValid: t.Boolean({ description: 'Is valid' }),
  message: t.Optional(t.String({ description: 'Validation message' })),
})

export const ValidateLibraryResponseDtoSchema = t.Object({
  importPaths: t.Optional(
    t.Array(ValidateLibraryImportPathResponseDtoSchema, {
      description: 'Validation results for import paths',
    }),
  ),
})

export const VersionCheckStateResponseDtoSchema = t.Object({
  checkedAt: t.Union([t.String({ description: 'Last check timestamp' }), t.Null()]),
  releaseVersion: t.Union([t.String({ description: 'Release version' }), t.Null()]),
})

export const WorkflowStepDtoSchema = t.Object({
  config: t.Union([t.Record(t.String(), t.Unknown()), t.Null()], {
    description: 'Step configuration',
  }),
  enabled: t.Optional(t.Boolean({ description: 'Step is enabled' })),
  method: t.String({ description: 'Step plugin method' }),
})

export const WorkflowCreateDtoSchema = t.Object({
  description: t.Optional(t.Union([t.String({ description: 'Workflow description' }), t.Null()])),
  enabled: t.Optional(t.Boolean({ description: 'Workflow enabled' })),
  logging: t.Optional(t.Boolean({ description: 'Workflow logs run results' })),
  name: t.Optional(t.Union([t.String({ description: 'Workflow name' }), t.Null()])),
  steps: t.Optional(t.Array(WorkflowStepDtoSchema)),
  trigger: WorkflowTriggerSchema,
})

export const WorkflowResultSchema = t.UnionEnum(['completed', 'halted', 'error'], {
  description: 'Workflow run result',
  default: undefined,
})

export const WorkflowLogEntryDtoSchema = t.Object({
  at: t.Date({ example: '2024-01-01T00:00:00.000Z', description: 'Workflow run date/time' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Workflow log entry ID',
  }),
  lastStep: t.Optional(
    t.Object(
      {
        index: t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'Index of the step in the workflow',
        }),
        method: t.String({ description: 'Method of the step' }),
      },
      { description: 'Last step ran, if the workflow ended early' },
    ),
  ),
  result: WorkflowResultSchema,
  triggerDataId: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Workflow trigger data ID',
    }),
  ),
})

export const WorkflowResponseDtoSchema = t.Object({
  createdAt: t.String({ description: 'Creation date' }),
  description: t.Union([t.String({ description: 'Workflow description' }), t.Null()]),
  enabled: t.Boolean({ description: 'Workflow enabled' }),
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    description: 'Workflow ID',
  }),
  logging: t.Boolean({ description: 'Workflow logs run results' }),
  name: t.Union([t.String({ description: 'Workflow name' }), t.Null()]),
  steps: t.Array(WorkflowStepDtoSchema, { description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema,
  updatedAt: t.String({ description: 'Update date' }),
})

export const WorkflowShareStepDtoSchema = t.Object({
  config: t.Union([t.Record(t.String(), t.Unknown()), t.Null()], {
    description: 'Step configuration',
  }),
  enabled: t.Optional(t.Boolean({ description: 'Step is enabled' })),
  method: t.String({ description: 'Step plugin method' }),
})

export const WorkflowShareResponseDtoSchema = t.Object({
  description: t.Union([t.String({ description: 'Workflow description' }), t.Null()]),
  name: t.Union([t.String({ description: 'Workflow name' }), t.Null()]),
  steps: t.Array(WorkflowShareStepDtoSchema, { description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema,
})

export const WorkflowTriggerResponseDtoSchema = t.Object({
  trigger: WorkflowTriggerSchema,
  types: t.Array(WorkflowTypeSchema, { description: 'Workflow types' }),
})

export const WorkflowUpdateDtoSchema = t.Object({
  description: t.Optional(t.Union([t.String({ description: 'Workflow description' }), t.Null()])),
  enabled: t.Optional(t.Boolean({ description: 'Workflow enabled' })),
  logging: t.Optional(t.Boolean({ description: 'Workflow logs run results' })),
  name: t.Optional(t.Union([t.String({ description: 'Workflow name' }), t.Null()])),
  steps: t.Optional(t.Array(WorkflowStepDtoSchema)),
  trigger: t.Optional(WorkflowTriggerSchema),
})
