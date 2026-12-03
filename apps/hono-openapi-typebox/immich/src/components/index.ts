import { Type, type Static } from 'typebox'

export const ReactionTypeSchema = Type.Union([Type.Literal('comment'), Type.Literal('like')], {
  ref: 'ReactionType',
  description: 'Reaction type',
})

export type ReactionType = Static<typeof ReactionTypeSchema>

export const ActivityCreateDtoSchema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    assetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID (if activity is for an asset)',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Comment text (required if type is comment)' }),
    ),
    type: ReactionTypeSchema,
  },
  { ref: 'ActivityCreateDto', description: 'Activity create' },
)

export type ActivityCreateDto = Static<typeof ActivityCreateDtoSchema>

export const UserAvatarColorSchema = Type.Union(
  [
    Type.Literal('primary'),
    Type.Literal('pink'),
    Type.Literal('red'),
    Type.Literal('yellow'),
    Type.Literal('blue'),
    Type.Literal('green'),
    Type.Literal('purple'),
    Type.Literal('orange'),
    Type.Literal('gray'),
    Type.Literal('amber'),
  ],
  { ref: 'UserAvatarColor', description: 'User avatar color' },
)

export type UserAvatarColor = Static<typeof UserAvatarColorSchema>

export const UserResponseDtoSchema = Type.Object(
  {
    avatarColor: UserAvatarColorSchema,
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    profileChangedAt: Type.String({ format: 'date-time', description: 'Profile change date' }),
    profileImagePath: Type.Union([Type.String({ description: 'Profile image path' }), Type.Null()]),
  },
  { ref: 'UserResponseDto' },
)

export type UserResponseDto = Static<typeof UserResponseDtoSchema>

export const ActivityResponseDtoSchema = Type.Object(
  {
    assetId: Type.Union([
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID (if activity is for an asset)',
      }),
      Type.Null(),
    ]),
    comment: Type.Optional(
      Type.Union([
        Type.String({ description: 'Comment text (for comment activities)' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Activity ID',
    }),
    type: ReactionTypeSchema,
    user: UserResponseDtoSchema,
  },
  { ref: 'ActivityResponseDto' },
)

export type ActivityResponseDto = Static<typeof ActivityResponseDtoSchema>

export const ActivityStatisticsResponseDtoSchema = Type.Object(
  {
    comments: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of comments',
    }),
    likes: Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Number of likes' }),
  },
  { ref: 'ActivityStatisticsResponseDto' },
)

export type ActivityStatisticsResponseDto = Static<typeof ActivityStatisticsResponseDtoSchema>

export const AlbumUserRoleSchema = Type.Union(
  [Type.Literal('editor'), Type.Literal('owner'), Type.Literal('viewer')],
  { ref: 'AlbumUserRole', description: 'Album user role' },
)

export type AlbumUserRole = Static<typeof AlbumUserRoleSchema>

export const AlbumUserAddDtoSchema = Type.Object(
  {
    role: Type.Optional(Type.Intersect([AlbumUserRoleSchema], { default: 'editor' })),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'AlbumUserAddDto' },
)

export type AlbumUserAddDto = Static<typeof AlbumUserAddDtoSchema>

export const AddUsersDtoSchema = Type.Object(
  {
    albumUsers: Type.Array(AlbumUserAddDtoSchema, {
      minItems: 1,
      description: 'Album users to add',
    }),
  },
  { ref: 'AddUsersDto' },
)

export type AddUsersDto = Static<typeof AddUsersDtoSchema>

export const AdminConfigDatabaseBackupDtoSchema = Type.Object(
  {
    cronExpression: Type.String({ description: 'Cron expression' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
    keepLastAmount: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Keep last amount',
    }),
  },
  { ref: 'AdminConfigDatabaseBackupDto' },
)

export type AdminConfigDatabaseBackupDto = Static<typeof AdminConfigDatabaseBackupDtoSchema>

export const AdminConfigBackupsDtoSchema = Type.Object(
  {
    beta: Type.Optional(Type.Boolean({ description: 'Whether the backups feature is enabled' })),
    database: AdminConfigDatabaseBackupDtoSchema,
  },
  { ref: 'AdminConfigBackupsDto' },
)

export type AdminConfigBackupsDto = Static<typeof AdminConfigBackupsDtoSchema>

export const AdminConfigClipDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the task is enabled' }),
    modelName: Type.String({ description: 'Name of the model to use' }),
  },
  { ref: 'AdminConfigClipDto' },
)

export type AdminConfigClipDto = Static<typeof AdminConfigClipDtoSchema>

export const TranscodeHWAccelSchema = Type.Union(
  [
    Type.Literal('nvenc'),
    Type.Literal('qsv'),
    Type.Literal('vaapi'),
    Type.Literal('rkmpp'),
    Type.Literal('disabled'),
  ],
  { ref: 'TranscodeHWAccel', description: 'Transcode hardware acceleration' },
)

export type TranscodeHWAccel = Static<typeof TranscodeHWAccelSchema>

export const AudioCodecSchema = Type.Union(
  [Type.Literal('mp3'), Type.Literal('aac'), Type.Literal('opus'), Type.Literal('pcm_s16le')],
  { ref: 'AudioCodec', description: 'Target audio codec' },
)

export type AudioCodec = Static<typeof AudioCodecSchema>

export const VideoContainerSchema = Type.Union(
  [Type.Literal('mov'), Type.Literal('mp4'), Type.Literal('ogg'), Type.Literal('webm')],
  { ref: 'VideoContainer', description: 'Accepted video containers' },
)

export type VideoContainer = Static<typeof VideoContainerSchema>

export const VideoCodecSchema = Type.Union(
  [Type.Literal('h264'), Type.Literal('hevc'), Type.Literal('vp9'), Type.Literal('av1')],
  { ref: 'VideoCodec', description: 'Target video codec' },
)

export type VideoCodec = Static<typeof VideoCodecSchema>

export const CQModeSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('cqp'), Type.Literal('icq')],
  { ref: 'CQMode', description: 'CQ mode' },
)

export type CQMode = Static<typeof CQModeSchema>

export const HlsVideoResolutionSchema = Type.Union(
  [
    Type.Literal(480),
    Type.Literal(720),
    Type.Literal(1080),
    Type.Literal(1440),
    Type.Literal(2160),
  ],
  { ref: 'HlsVideoResolution', description: 'HLS video resolution' },
)

export type HlsVideoResolution = Static<typeof HlsVideoResolutionSchema>

export const AdminConfigFFmpegRealtimeDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }),
    resolutions: Type.Array(HlsVideoResolutionSchema, {
      description: 'Resolutions to use for real-time HLS transcoding',
    }),
    videoCodecs: Type.Array(VideoCodecSchema, {
      description: 'Video codecs to use for real-time HLS transcoding',
    }),
  },
  { ref: 'AdminConfigFFmpegRealtimeDto' },
)

export type AdminConfigFFmpegRealtimeDto = Static<typeof AdminConfigFFmpegRealtimeDtoSchema>

export const ToneMappingSchema = Type.Union(
  [
    Type.Literal('hable'),
    Type.Literal('mobius'),
    Type.Literal('reinhard'),
    Type.Literal('disabled'),
  ],
  { ref: 'ToneMapping', description: 'Tone mapping' },
)

export type ToneMapping = Static<typeof ToneMappingSchema>

export const TranscodePolicySchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('optimal'),
    Type.Literal('bitrate'),
    Type.Literal('required'),
    Type.Literal('disabled'),
  ],
  { ref: 'TranscodePolicy', description: 'Transcode policy' },
)

export type TranscodePolicy = Static<typeof TranscodePolicySchema>

export const AdminConfigFFmpegDtoSchema = Type.Object(
  {
    accel: TranscodeHWAccelSchema,
    accelDecode: Type.Boolean({ description: 'Accelerated decode' }),
    acceptedAudioCodecs: Type.Array(AudioCodecSchema, { description: 'Accepted audio codecs' }),
    acceptedContainers: Type.Array(VideoContainerSchema, { description: 'Accepted containers' }),
    acceptedVideoCodecs: Type.Array(VideoCodecSchema, { description: 'Accepted video codecs' }),
    bframes: Type.Integer({ minimum: -1, maximum: 16, description: 'B-frames' }),
    cqMode: CQModeSchema,
    crf: Type.Integer({ minimum: 0, maximum: 51, description: 'CRF' }),
    gopSize: Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'GOP size' }),
    maxBitrate: Type.String({ description: 'Max bitrate' }),
    preferredHwDevice: Type.String({ description: 'Preferred hardware device' }),
    preset: Type.String({ description: 'Preset' }),
    realtime: AdminConfigFFmpegRealtimeDtoSchema,
    refs: Type.Integer({ minimum: 0, maximum: 6, description: 'References' }),
    targetAudioCodec: AudioCodecSchema,
    targetResolution: Type.String({ description: 'Target resolution' }),
    targetVideoCodec: VideoCodecSchema,
    temporalAQ: Type.Boolean({ description: 'Temporal AQ' }),
    threads: Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Threads' }),
    tonemap: ToneMappingSchema,
    transcode: TranscodePolicySchema,
    twoPass: Type.Boolean({ description: 'Two pass' }),
  },
  { ref: 'AdminConfigFFmpegDto' },
)

export type AdminConfigFFmpegDto = Static<typeof AdminConfigFFmpegDtoSchema>

export const ColorspaceSchema = Type.Union([Type.Literal('srgb'), Type.Literal('p3')], {
  ref: 'Colorspace',
  description: 'Colorspace',
})

export type Colorspace = Static<typeof ColorspaceSchema>

export const ImageEffortSchema = Type.Union(
  [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high'), Type.Literal('max')],
  { ref: 'ImageEffort', description: 'Image effort' },
)

export type ImageEffort = Static<typeof ImageEffortSchema>

export const ImageFormatSchema = Type.Union(
  [Type.Literal('jpeg'), Type.Literal('jxl'), Type.Literal('webp')],
  { ref: 'ImageFormat', description: 'Image format' },
)

export type ImageFormat = Static<typeof ImageFormatSchema>

export const AdminConfigGeneratedFullsizeImageDtoSchema = Type.Object(
  {
    effort: ImageEffortSchema,
    enabled: Type.Boolean({ description: 'Enabled' }),
    format: ImageFormatSchema,
    progressive: Type.Optional(Type.Boolean({ description: 'Progressive' })),
    quality: Type.Integer({ minimum: 1, maximum: 100, description: 'Quality' }),
  },
  { ref: 'AdminConfigGeneratedFullsizeImageDto' },
)

export type AdminConfigGeneratedFullsizeImageDto = Static<
  typeof AdminConfigGeneratedFullsizeImageDtoSchema
>

export const AdminConfigGeneratedImageDtoSchema = Type.Object(
  {
    effort: ImageEffortSchema,
    format: ImageFormatSchema,
    progressive: Type.Optional(Type.Boolean({ description: 'Progressive' })),
    quality: Type.Integer({ minimum: 1, maximum: 100, description: 'Quality' }),
    size: Type.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Size' }),
  },
  { ref: 'AdminConfigGeneratedImageDto' },
)

export type AdminConfigGeneratedImageDto = Static<typeof AdminConfigGeneratedImageDtoSchema>

export const AdminConfigImageDtoSchema = Type.Object(
  {
    colorspace: ColorspaceSchema,
    extractEmbedded: Type.Boolean({ description: 'Extract embedded' }),
    fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
    preview: AdminConfigGeneratedImageDtoSchema,
    thumbnail: AdminConfigGeneratedImageDtoSchema,
  },
  { ref: 'AdminConfigImageDto' },
)

export type AdminConfigImageDto = Static<typeof AdminConfigImageDtoSchema>

export const AdminConfigIntegrityChecksumJobDtoSchema = Type.Object(
  {
    cronExpression: Type.String({
      description: 'Cron expression for when the integrity check should run',
    }),
    enabled: Type.Boolean({ description: 'Enabled' }),
    percentageLimit: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Percentage limit of the integrity checksum job',
    }),
    timeLimit: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'How long the integrity checksum job may run for',
    }),
  },
  { ref: 'AdminConfigIntegrityChecksumJobDto', description: 'Integrity checksum job config' },
)

export type AdminConfigIntegrityChecksumJobDto = Static<
  typeof AdminConfigIntegrityChecksumJobDtoSchema
>

export const AdminConfigIntegrityJobDtoSchema = Type.Object(
  {
    cronExpression: Type.String({
      description: 'Cron expression for when the integrity check should run',
    }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'AdminConfigIntegrityJobDto', description: 'Integrity job config' },
)

export type AdminConfigIntegrityJobDto = Static<typeof AdminConfigIntegrityJobDtoSchema>

export const AdminConfigIntegrityChecksDtoSchema = Type.Object(
  {
    checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
    missingFiles: AdminConfigIntegrityJobDtoSchema,
    untrackedFiles: AdminConfigIntegrityJobDtoSchema,
  },
  { ref: 'AdminConfigIntegrityChecksDto', description: 'Integrity checks config' },
)

export type AdminConfigIntegrityChecksDto = Static<typeof AdminConfigIntegrityChecksDtoSchema>

export const AdminConfigJobSettingsDtoSchema = Type.Object(
  {
    concurrency: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Concurrency',
    }),
  },
  { ref: 'AdminConfigJobSettingsDto' },
)

export type AdminConfigJobSettingsDto = Static<typeof AdminConfigJobSettingsDtoSchema>

export const AdminConfigJobDtoSchema = Type.Object(
  {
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
  },
  { ref: 'AdminConfigJobDto' },
)

export type AdminConfigJobDto = Static<typeof AdminConfigJobDtoSchema>

export const AdminConfigLibraryScanDtoSchema = Type.Object(
  {
    cronExpression: Type.String({ description: 'Cron expression' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'AdminConfigLibraryScanDto' },
)

export type AdminConfigLibraryScanDto = Static<typeof AdminConfigLibraryScanDtoSchema>

export const AdminConfigLibraryWatchDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'AdminConfigLibraryWatchDto' },
)

export type AdminConfigLibraryWatchDto = Static<typeof AdminConfigLibraryWatchDtoSchema>

export const AdminConfigLibraryDtoSchema = Type.Object(
  { scan: AdminConfigLibraryScanDtoSchema, watch: AdminConfigLibraryWatchDtoSchema },
  { ref: 'AdminConfigLibraryDto' },
)

export type AdminConfigLibraryDto = Static<typeof AdminConfigLibraryDtoSchema>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('verbose'),
    Type.Literal('debug'),
    Type.Literal('log'),
    Type.Literal('warn'),
    Type.Literal('error'),
    Type.Literal('fatal'),
  ],
  { ref: 'LogLevel', description: 'Log level' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const AdminConfigLoggingDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }), level: LogLevelSchema },
  { ref: 'AdminConfigLoggingDto' },
)

export type AdminConfigLoggingDto = Static<typeof AdminConfigLoggingDtoSchema>

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enabled' }),
    interval: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    timeout: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  },
  { ref: 'AdminConfigMachineLearningAvailabilityChecksDto' },
)

export type AdminConfigMachineLearningAvailabilityChecksDto = Static<
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema
>

export const AdminConfigDuplicateDetectionDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the task is enabled' }),
    maxDistance: Type.Number({
      minimum: 0.001,
      maximum: 0.1,
      description: 'Maximum distance threshold for duplicate detection',
    }),
  },
  { ref: 'AdminConfigDuplicateDetectionDto' },
)

export type AdminConfigDuplicateDetectionDto = Static<typeof AdminConfigDuplicateDetectionDtoSchema>

export const AdminConfigFacialRecognitionDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the task is enabled' }),
    maxDistance: Type.Number({
      minimum: 0.1,
      maximum: 2,
      description: 'Maximum distance threshold for face recognition',
    }),
    minFaces: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Minimum number of faces required for recognition',
    }),
    minScore: Type.Number({
      minimum: 0.1,
      maximum: 1,
      description: 'Minimum confidence score for face detection',
    }),
    modelName: Type.String({ description: 'Name of the model to use' }),
  },
  { ref: 'AdminConfigFacialRecognitionDto' },
)

export type AdminConfigFacialRecognitionDto = Static<typeof AdminConfigFacialRecognitionDtoSchema>

export const AdminConfigOcrDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the task is enabled' }),
    maxResolution: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Maximum resolution for OCR processing',
    }),
    minDetectionScore: Type.Number({
      minimum: 0.1,
      maximum: 1,
      description: 'Minimum confidence score for text detection',
    }),
    minRecognitionScore: Type.Number({
      minimum: 0.1,
      maximum: 1,
      description: 'Minimum confidence score for text recognition',
    }),
    modelName: Type.String({ description: 'Name of the model to use' }),
  },
  { ref: 'AdminConfigOcrDto' },
)

export type AdminConfigOcrDto = Static<typeof AdminConfigOcrDtoSchema>

export const AdminConfigMachineLearningDtoSchema = Type.Object(
  {
    availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
    clip: AdminConfigClipDtoSchema,
    duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
    enabled: Type.Boolean({ description: 'Enabled' }),
    facialRecognition: AdminConfigFacialRecognitionDtoSchema,
    ocr: AdminConfigOcrDtoSchema,
    urls: Type.Array(Type.String(), { minItems: 1, description: 'ML service URLs' }),
  },
  { ref: 'AdminConfigMachineLearningDto' },
)

export type AdminConfigMachineLearningDto = Static<typeof AdminConfigMachineLearningDtoSchema>

export const AdminConfigMapDtoSchema = Type.Object(
  {
    darkStyle: Type.String({ format: 'uri', description: 'Dark map style URL' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
    lightStyle: Type.String({ format: 'uri', description: 'Light map style URL' }),
  },
  { ref: 'AdminConfigMapDto' },
)

export type AdminConfigMapDto = Static<typeof AdminConfigMapDtoSchema>

export const AdminConfigFacesDtoSchema = Type.Object(
  { import: Type.Boolean({ description: 'Import' }) },
  { ref: 'AdminConfigFacesDto' },
)

export type AdminConfigFacesDto = Static<typeof AdminConfigFacesDtoSchema>

export const AdminConfigMetadataDtoSchema = Type.Object(
  { faces: AdminConfigFacesDtoSchema },
  { ref: 'AdminConfigMetadataDto' },
)

export type AdminConfigMetadataDto = Static<typeof AdminConfigMetadataDtoSchema>

export const ReleaseChannelSchema = Type.Union(
  [Type.Literal('stable'), Type.Literal('releaseCandidate')],
  { ref: 'ReleaseChannel', description: 'Release channel' },
)

export type ReleaseChannel = Static<typeof ReleaseChannelSchema>

export const AdminConfigNewVersionCheckDtoSchema = Type.Object(
  { channel: ReleaseChannelSchema, enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'AdminConfigNewVersionCheckDto' },
)

export type AdminConfigNewVersionCheckDto = Static<typeof AdminConfigNewVersionCheckDtoSchema>

export const AdminConfigNightlyTasksDtoSchema = Type.Object(
  {
    clusterNewFaces: Type.Boolean({ description: 'Cluster new faces' }),
    databaseCleanup: Type.Boolean({ description: 'Database cleanup' }),
    generateMemories: Type.Boolean({ description: 'Generate memories' }),
    missingThumbnails: Type.Boolean({ description: 'Missing thumbnails' }),
    startTime: Type.String({
      pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$',
      description: 'Start time (HH:MM)',
    }),
    syncQuotaUsage: Type.Boolean({ description: 'Sync quota usage' }),
  },
  { ref: 'AdminConfigNightlyTasksDto' },
)

export type AdminConfigNightlyTasksDto = Static<typeof AdminConfigNightlyTasksDtoSchema>

export const AdminConfigSmtpTransportDtoSchema = Type.Object(
  {
    host: Type.String({ description: 'SMTP server hostname' }),
    ignoreCert: Type.Boolean({ description: 'Whether to ignore SSL certificate errors' }),
    password: Type.String({ description: 'SMTP password' }),
    port: Type.Integer({ minimum: 0, maximum: 65535, description: 'SMTP server port' }),
    secure: Type.Boolean({ description: 'Whether to use secure connection (TLS/SSL)' }),
    username: Type.String({ description: 'SMTP username' }),
  },
  { ref: 'AdminConfigSmtpTransportDto' },
)

export type AdminConfigSmtpTransportDto = Static<typeof AdminConfigSmtpTransportDtoSchema>

export const AdminConfigSmtpDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether SMTP email notifications are enabled' }),
    from: Type.String({ description: 'Email address to send from' }),
    replyTo: Type.String({ description: 'Email address for replies' }),
    transport: AdminConfigSmtpTransportDtoSchema,
  },
  { ref: 'AdminConfigSmtpDto' },
)

export type AdminConfigSmtpDto = Static<typeof AdminConfigSmtpDtoSchema>

export const AdminConfigNotificationsDtoSchema = Type.Object(
  { smtp: AdminConfigSmtpDtoSchema },
  { ref: 'AdminConfigNotificationsDto' },
)

export type AdminConfigNotificationsDto = Static<typeof AdminConfigNotificationsDtoSchema>

export const OAuthTokenEndpointAuthMethodSchema = Type.Union(
  [Type.Literal('client_secret_post'), Type.Literal('client_secret_basic')],
  { ref: 'OAuthTokenEndpointAuthMethod', description: 'OAuth token endpoint auth method' },
)

export type OAuthTokenEndpointAuthMethod = Static<typeof OAuthTokenEndpointAuthMethodSchema>

export const AdminConfigOAuthDtoSchema = Type.Object(
  {
    accountManagementUrl: Type.Optional(
      Type.String({ description: 'Account management URL', default: '' }),
    ),
    allowInsecureRequests: Type.Boolean({ description: 'Allow insecure requests' }),
    autoLaunch: Type.Boolean({ description: 'Auto launch' }),
    autoRegister: Type.Boolean({ description: 'Auto register' }),
    buttonText: Type.String({ description: 'Button text' }),
    clientId: Type.String({ description: 'Client ID' }),
    clientSecret: Type.String({ description: 'Client secret' }),
    defaultStorageQuota: Type.Union([
      Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Default storage quota' }),
      Type.Null(),
    ]),
    enabled: Type.Boolean({ description: 'Enabled' }),
    endSessionEndpoint: Type.String({ description: 'End session endpoint' }),
    issuerUrl: Type.String({ description: 'Issuer URL' }),
    mobileOverrideEnabled: Type.Boolean({ description: 'Mobile override enabled' }),
    mobileRedirectUri: Type.String({
      description: 'Mobile redirect URI (set to empty string to disable)',
    }),
    profileSigningAlgorithm: Type.String({ description: 'Profile signing algorithm' }),
    prompt: Type.String({
      description: 'OAuth prompt parameter (e.g. select_account, login, consent)',
    }),
    roleClaim: Type.String({ description: 'Role claim' }),
    scope: Type.String({ description: 'Scope' }),
    signingAlgorithm: Type.String({ description: 'Signing algorithm' }),
    storageLabelClaim: Type.String({ description: 'Storage label claim' }),
    storageQuotaClaim: Type.String({ description: 'Storage quota claim' }),
    timeout: Type.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Timeout' }),
    tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
  },
  { ref: 'AdminConfigOAuthDto' },
)

export type AdminConfigOAuthDto = Static<typeof AdminConfigOAuthDtoSchema>

export const AdminConfigPasskeyDtoSchema = Type.Object(
  {
    additionalDomains: Type.Array(Type.String({ format: 'uri' }), {
      description: 'Additional domains',
    }),
    domain: Type.Union([
      Type.String({ format: 'uri', description: 'Passkey domain' }),
      Type.Null(),
    ]),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'AdminConfigPasskeyDto' },
)

export type AdminConfigPasskeyDto = Static<typeof AdminConfigPasskeyDtoSchema>

export const AdminConfigPasswordLoginDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'AdminConfigPasswordLoginDto' },
)

export type AdminConfigPasswordLoginDto = Static<typeof AdminConfigPasswordLoginDtoSchema>

export const AdminConfigReverseGeocodingDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'AdminConfigReverseGeocodingDto' },
)

export type AdminConfigReverseGeocodingDto = Static<typeof AdminConfigReverseGeocodingDtoSchema>

export const AdminConfigServerDtoSchema = Type.Object(
  {
    externalDomain: Type.String({ description: 'External domain' }),
    loginPageMessage: Type.String({ description: 'Login page message' }),
    publicUsers: Type.Boolean({ description: 'Public users' }),
  },
  { ref: 'AdminConfigServerDto' },
)

export type AdminConfigServerDto = Static<typeof AdminConfigServerDtoSchema>

export const AdminConfigStorageTemplateDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enabled' }),
    hashVerificationEnabled: Type.Boolean({ description: 'Hash verification enabled' }),
    template: Type.String({ description: 'Template' }),
  },
  { ref: 'AdminConfigStorageTemplateDto' },
)

export type AdminConfigStorageTemplateDto = Static<typeof AdminConfigStorageTemplateDtoSchema>

export const AdminConfigTemplateEmailsDtoSchema = Type.Object(
  {
    albumInviteTemplate: Type.String({ description: 'Album invite template' }),
    albumUpdateTemplate: Type.String({ description: 'Album update template' }),
    welcomeTemplate: Type.String({ description: 'Welcome template' }),
  },
  { ref: 'AdminConfigTemplateEmailsDto' },
)

export type AdminConfigTemplateEmailsDto = Static<typeof AdminConfigTemplateEmailsDtoSchema>

export const AdminConfigTemplatesDtoSchema = Type.Object(
  { email: AdminConfigTemplateEmailsDtoSchema },
  { ref: 'AdminConfigTemplatesDto' },
)

export type AdminConfigTemplatesDto = Static<typeof AdminConfigTemplatesDtoSchema>

export const AdminConfigThemeDtoSchema = Type.Object(
  { customCss: Type.String({ description: 'Custom CSS for theming' }) },
  { ref: 'AdminConfigThemeDto' },
)

export type AdminConfigThemeDto = Static<typeof AdminConfigThemeDtoSchema>

export const AdminConfigTrashDtoSchema = Type.Object(
  {
    days: Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Days' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'AdminConfigTrashDto' },
)

export type AdminConfigTrashDto = Static<typeof AdminConfigTrashDtoSchema>

export const AdminConfigUserDtoSchema = Type.Object(
  {
    deleteDelay: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Delete delay',
    }),
  },
  { ref: 'AdminConfigUserDto' },
)

export type AdminConfigUserDto = Static<typeof AdminConfigUserDtoSchema>

export const AdminConfigDtoSchema = Type.Object(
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
  { ref: 'AdminConfigDto', description: 'Configuration properties that are visible to the admin' },
)

export type AdminConfigDto = Static<typeof AdminConfigDtoSchema>

export const AdminOnboardingUpdateDtoSchema = Type.Object(
  { isOnboarded: Type.Boolean({ description: 'Is admin onboarded' }) },
  { ref: 'AdminOnboardingUpdateDto' },
)

export type AdminOnboardingUpdateDto = Static<typeof AdminOnboardingUpdateDtoSchema>

export const AlbumUserResponseDtoSchema = Type.Object(
  { role: AlbumUserRoleSchema, user: UserResponseDtoSchema },
  { ref: 'AlbumUserResponseDto' },
)

export type AlbumUserResponseDto = Static<typeof AlbumUserResponseDtoSchema>

export const ContributorCountResponseDtoSchema = Type.Object(
  {
    assetCount: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of assets contributed',
    }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'ContributorCountResponseDto' },
)

export type ContributorCountResponseDto = Static<typeof ContributorCountResponseDtoSchema>

export const AssetOrderSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'AssetOrder',
  description: 'Asset sort order',
})

export type AssetOrder = Static<typeof AssetOrderSchema>

export const AlbumResponseDtoSchema = Type.Object(
  {
    albumName: Type.String({ description: 'Album name' }),
    albumThumbnailAssetId: Type.Union([
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Thumbnail asset ID',
      }),
      Type.Null(),
    ]),
    albumUsers: Type.Array(AlbumUserResponseDtoSchema, {
      minItems: 1,
      description:
        'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
    }),
    assetCount: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of assets',
    }),
    contributorCounts: Type.Optional(Type.Array(ContributorCountResponseDtoSchema)),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    description: Type.Union([Type.String({ description: 'Album description' }), Type.Null()]),
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC representation of (local) end date (latest asset)',
      }),
    ),
    hasSharedLink: Type.Boolean({ description: 'Has shared link' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    isActivityEnabled: Type.Boolean({ description: 'Activity feed enabled' }),
    lastModifiedAssetTimestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last modified asset timestamp' }),
    ),
    order: Type.Optional(AssetOrderSchema),
    shared: Type.Boolean({ description: 'Is shared album' }),
    startDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC representation of (local) start date (earliest asset)',
      }),
    ),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update date' }),
  },
  { ref: 'AlbumResponseDto' },
)

export type AlbumResponseDto = Static<typeof AlbumResponseDtoSchema>

export const AlbumStatisticsResponseDtoSchema = Type.Object(
  {
    notShared: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of non-shared albums',
    }),
    owned: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of owned albums',
    }),
    shared: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of shared albums',
    }),
  },
  { ref: 'AlbumStatisticsResponseDto' },
)

export type AlbumStatisticsResponseDto = Static<typeof AlbumStatisticsResponseDtoSchema>

export const AlbumUserCreateDtoSchema = Type.Object(
  {
    role: AlbumUserRoleSchema,
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'AlbumUserCreateDto' },
)

export type AlbumUserCreateDto = Static<typeof AlbumUserCreateDtoSchema>

export const AlbumsAddAssetsDtoSchema = Type.Object(
  {
    albumIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Album IDs' },
    ),
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs' },
    ),
  },
  { ref: 'AlbumsAddAssetsDto' },
)

export type AlbumsAddAssetsDto = Static<typeof AlbumsAddAssetsDtoSchema>

export const BulkIdErrorReasonSchema = Type.Union(
  [
    Type.Literal('duplicate'),
    Type.Literal('no_permission'),
    Type.Literal('not_found'),
    Type.Literal('unknown'),
    Type.Literal('validation'),
  ],
  { ref: 'BulkIdErrorReason', description: 'Error reason' },
)

export type BulkIdErrorReason = Static<typeof BulkIdErrorReasonSchema>

export const AlbumsAddAssetsResponseDtoSchema = Type.Object(
  {
    error: Type.Optional(BulkIdErrorReasonSchema),
    success: Type.Boolean({ description: 'Operation success' }),
  },
  { ref: 'AlbumsAddAssetsResponseDto' },
)

export type AlbumsAddAssetsResponseDto = Static<typeof AlbumsAddAssetsResponseDtoSchema>

export const AlbumsResponseSchema = Type.Object(
  { defaultAssetOrder: AssetOrderSchema },
  { ref: 'AlbumsResponse' },
)

export type AlbumsResponse = Static<typeof AlbumsResponseSchema>

export const AlbumsUpdateSchema = Type.Object(
  { defaultAssetOrder: Type.Optional(AssetOrderSchema) },
  { ref: 'AlbumsUpdate', description: 'Album preferences' },
)

export type AlbumsUpdate = Static<typeof AlbumsUpdateSchema>

export const PermissionSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('activity.create'),
    Type.Literal('activity.read'),
    Type.Literal('activity.update'),
    Type.Literal('activity.delete'),
    Type.Literal('activity.statistics'),
    Type.Literal('apiKey.create'),
    Type.Literal('apiKey.read'),
    Type.Literal('apiKey.update'),
    Type.Literal('apiKey.delete'),
    Type.Literal('apiKey.rotate'),
    Type.Literal('asset.read'),
    Type.Literal('asset.update'),
    Type.Literal('asset.delete'),
    Type.Literal('asset.statistics'),
    Type.Literal('asset.share'),
    Type.Literal('asset.view'),
    Type.Literal('asset.download'),
    Type.Literal('asset.upload'),
    Type.Literal('asset.copy'),
    Type.Literal('asset.derive'),
    Type.Literal('assetFile.read'),
    Type.Literal('assetFile.delete'),
    Type.Literal('assetFile.download'),
    Type.Literal('asset.edit.get'),
    Type.Literal('asset.edit.create'),
    Type.Literal('asset.edit.delete'),
    Type.Literal('album.create'),
    Type.Literal('album.read'),
    Type.Literal('album.update'),
    Type.Literal('album.delete'),
    Type.Literal('album.statistics'),
    Type.Literal('album.share'),
    Type.Literal('album.download'),
    Type.Literal('albumAsset.create'),
    Type.Literal('albumAsset.delete'),
    Type.Literal('albumUser.create'),
    Type.Literal('albumUser.update'),
    Type.Literal('albumUser.delete'),
    Type.Literal('auth.changePassword'),
    Type.Literal('authDevice.delete'),
    Type.Literal('archive.read'),
    Type.Literal('backup.list'),
    Type.Literal('backup.download'),
    Type.Literal('backup.upload'),
    Type.Literal('backup.delete'),
    Type.Literal('clusterGroup.read'),
    Type.Literal('clusterGroup.leave'),
    Type.Literal('clusterGroup.admin'),
    Type.Literal('clusterGroupRequest.create'),
    Type.Literal('clusterGroupRequest.read'),
    Type.Literal('clusterGroupRequest.delete'),
    Type.Literal('adminConfig.read'),
    Type.Literal('adminConfig.update'),
    Type.Literal('userConfig.read'),
    Type.Literal('duplicate.read'),
    Type.Literal('duplicate.delete'),
    Type.Literal('face.create'),
    Type.Literal('face.read'),
    Type.Literal('face.update'),
    Type.Literal('face.delete'),
    Type.Literal('folder.read'),
    Type.Literal('job.create'),
    Type.Literal('job.read'),
    Type.Literal('library.create'),
    Type.Literal('library.read'),
    Type.Literal('library.update'),
    Type.Literal('library.delete'),
    Type.Literal('library.statistics'),
    Type.Literal('timeline.read'),
    Type.Literal('timeline.download'),
    Type.Literal('maintenance'),
    Type.Literal('map.read'),
    Type.Literal('map.search'),
    Type.Literal('memory.create'),
    Type.Literal('memory.read'),
    Type.Literal('memory.update'),
    Type.Literal('memory.delete'),
    Type.Literal('memory.statistics'),
    Type.Literal('memoryAsset.create'),
    Type.Literal('memoryAsset.delete'),
    Type.Literal('notification.create'),
    Type.Literal('notification.read'),
    Type.Literal('notification.update'),
    Type.Literal('notification.delete'),
    Type.Literal('partner.create'),
    Type.Literal('partner.read'),
    Type.Literal('partner.update'),
    Type.Literal('partner.delete'),
    Type.Literal('passkey.read'),
    Type.Literal('passkey.update'),
    Type.Literal('passkey.delete'),
    Type.Literal('person.create'),
    Type.Literal('person.read'),
    Type.Literal('person.update'),
    Type.Literal('person.delete'),
    Type.Literal('person.statistics'),
    Type.Literal('person.merge'),
    Type.Literal('person.reassign'),
    Type.Literal('pinCode.create'),
    Type.Literal('pinCode.update'),
    Type.Literal('pinCode.delete'),
    Type.Literal('plugin.create'),
    Type.Literal('plugin.read'),
    Type.Literal('plugin.update'),
    Type.Literal('plugin.delete'),
    Type.Literal('server.about'),
    Type.Literal('server.apkLinks'),
    Type.Literal('server.storage'),
    Type.Literal('server.statistics'),
    Type.Literal('server.versionCheck'),
    Type.Literal('serverLicense.read'),
    Type.Literal('serverLicense.update'),
    Type.Literal('serverLicense.delete'),
    Type.Literal('session.create'),
    Type.Literal('session.read'),
    Type.Literal('session.update'),
    Type.Literal('session.delete'),
    Type.Literal('session.lock'),
    Type.Literal('sharedLink.create'),
    Type.Literal('sharedLink.read'),
    Type.Literal('sharedLink.update'),
    Type.Literal('sharedLink.delete'),
    Type.Literal('stack.create'),
    Type.Literal('stack.read'),
    Type.Literal('stack.update'),
    Type.Literal('stack.delete'),
    Type.Literal('sync.stream'),
    Type.Literal('syncCheckpoint.read'),
    Type.Literal('syncCheckpoint.update'),
    Type.Literal('syncCheckpoint.delete'),
    Type.Literal('systemConfig.read'),
    Type.Literal('systemConfig.update'),
    Type.Literal('systemMetadata.read'),
    Type.Literal('systemMetadata.update'),
    Type.Literal('tag.create'),
    Type.Literal('tag.read'),
    Type.Literal('tag.update'),
    Type.Literal('tag.delete'),
    Type.Literal('tag.asset'),
    Type.Literal('user.read'),
    Type.Literal('user.update'),
    Type.Literal('userLicense.create'),
    Type.Literal('userLicense.read'),
    Type.Literal('userLicense.update'),
    Type.Literal('userLicense.delete'),
    Type.Literal('userOnboarding.read'),
    Type.Literal('userOnboarding.update'),
    Type.Literal('userOnboarding.delete'),
    Type.Literal('userPreference.read'),
    Type.Literal('userPreference.update'),
    Type.Literal('userProfileImage.create'),
    Type.Literal('userProfileImage.read'),
    Type.Literal('userProfileImage.update'),
    Type.Literal('userProfileImage.delete'),
    Type.Literal('queue.read'),
    Type.Literal('queue.update'),
    Type.Literal('queueJob.create'),
    Type.Literal('queueJob.read'),
    Type.Literal('queueJob.update'),
    Type.Literal('queueJob.delete'),
    Type.Literal('workflow.create'),
    Type.Literal('workflow.read'),
    Type.Literal('workflow.update'),
    Type.Literal('workflow.delete'),
    Type.Literal('workflow.logs'),
    Type.Literal('adminUser.create'),
    Type.Literal('adminUser.read'),
    Type.Literal('adminUser.update'),
    Type.Literal('adminUser.delete'),
    Type.Literal('adminSession.read'),
    Type.Literal('adminAuth.unlinkAll'),
  ],
  { ref: 'Permission', description: 'List of permissions' },
)

export type Permission = Static<typeof PermissionSchema>

export const ApiKeyCreateDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'API key name' })),
    permissions: Type.Array(PermissionSchema, { minItems: 1, description: 'List of permissions' }),
  },
  { ref: 'ApiKeyCreateDto' },
)

export type ApiKeyCreateDto = Static<typeof ApiKeyCreateDtoSchema>

export const ApiKeyResponseDtoSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'API key ID',
    }),
    name: Type.String({ description: 'API key name' }),
    permissions: Type.Array(PermissionSchema, { description: 'List of permissions' }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ApiKeyResponseDto' },
)

export type ApiKeyResponseDto = Static<typeof ApiKeyResponseDtoSchema>

export const ApiKeyCreateResponseDtoSchema = Type.Object(
  {
    apiKey: ApiKeyResponseDtoSchema,
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'API key ID',
    }),
    name: Type.String({ description: 'API key name' }),
    permissions: Type.Array(PermissionSchema, { description: 'List of permissions' }),
    secret: Type.String({ description: 'API key secret (only shown once)' }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ApiKeyCreateResponseDto' },
)

export type ApiKeyCreateResponseDto = Static<typeof ApiKeyCreateResponseDtoSchema>

export const ApiKeyUpdateDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'API key name' })),
    permissions: Type.Optional(
      Type.Array(PermissionSchema, { minItems: 1, description: 'List of permissions' }),
    ),
  },
  { ref: 'ApiKeyUpdateDto' },
)

export type ApiKeyUpdateDto = Static<typeof ApiKeyUpdateDtoSchema>

export const AssetBulkDeleteDtoSchema = Type.Object(
  {
    force: Type.Optional(Type.Boolean({ description: 'Force delete even if in use' })),
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'IDs to process' },
    ),
  },
  { ref: 'AssetBulkDeleteDto' },
)

export type AssetBulkDeleteDto = Static<typeof AssetBulkDeleteDtoSchema>

export const AssetVisibilitySchema = Type.Union(
  [
    Type.Literal('archive'),
    Type.Literal('timeline'),
    Type.Literal('hidden'),
    Type.Literal('locked'),
  ],
  { ref: 'AssetVisibility', description: 'Asset visibility' },
)

export type AssetVisibility = Static<typeof AssetVisibilitySchema>

export const AssetBulkUpdateDtoSchema = Type.Object(
  {
    dateTimeOriginal: Type.Optional(Type.String({ description: 'Original date and time' })),
    dateTimeRelative: Type.Optional(
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Relative time offset in minutes',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Asset description' }), Type.Null()]),
    ),
    duplicateId: Type.Optional(
      Type.Union([Type.String({ description: 'Duplicate ID' }), Type.Null()]),
    ),
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs to update' },
    ),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    latitude: Type.Optional(
      Type.Number({ minimum: -90, maximum: 90, description: 'Latitude coordinate' }),
    ),
    longitude: Type.Optional(
      Type.Number({ minimum: -180, maximum: 180, description: 'Longitude coordinate' }),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 5,
          description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
        }),
        Type.Null(),
      ]),
    ),
    timeZone: Type.Optional(Type.String({ description: 'Time zone (IANA timezone)' })),
    visibility: Type.Optional(AssetVisibilitySchema),
  },
  { ref: 'AssetBulkUpdateDto' },
)

export type AssetBulkUpdateDto = Static<typeof AssetBulkUpdateDtoSchema>

export const AssetBulkUploadCheckItemSchema = Type.Object(
  {
    checksum: Type.String({ description: 'Base64 or hex encoded SHA1 hash' }),
    id: Type.String({
      description:
        'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
    }),
  },
  { ref: 'AssetBulkUploadCheckItem' },
)

export type AssetBulkUploadCheckItem = Static<typeof AssetBulkUploadCheckItemSchema>

export const AssetBulkUploadCheckDtoSchema = Type.Object(
  { assets: Type.Array(AssetBulkUploadCheckItemSchema, { description: 'Assets to check' }) },
  { ref: 'AssetBulkUploadCheckDto' },
)

export type AssetBulkUploadCheckDto = Static<typeof AssetBulkUploadCheckDtoSchema>

export const AssetUploadActionSchema = Type.Union(
  [Type.Literal('accept'), Type.Literal('reject')],
  { ref: 'AssetUploadAction', description: 'Upload action' },
)

export type AssetUploadAction = Static<typeof AssetUploadActionSchema>

export const AssetRejectReasonSchema = Type.Union(
  [Type.Literal('duplicate'), Type.Literal('unsupported-format')],
  { ref: 'AssetRejectReason', description: 'Rejection reason if rejected' },
)

export type AssetRejectReason = Static<typeof AssetRejectReasonSchema>

export const AssetBulkUploadCheckResultSchema = Type.Object(
  {
    action: AssetUploadActionSchema,
    assetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Existing asset ID if duplicate',
      }),
    ),
    id: Type.String({
      description: 'Client-side identifier echoed from the request to match results to inputs',
    }),
    isTrashed: Type.Optional(Type.Boolean({ description: 'Whether existing asset is trashed' })),
    reason: Type.Optional(AssetRejectReasonSchema),
  },
  { ref: 'AssetBulkUploadCheckResult' },
)

export type AssetBulkUploadCheckResult = Static<typeof AssetBulkUploadCheckResultSchema>

export const AssetBulkUploadCheckResponseDtoSchema = Type.Object(
  {
    results: Type.Array(AssetBulkUploadCheckResultSchema, { description: 'Upload check results' }),
  },
  { ref: 'AssetBulkUploadCheckResponseDto' },
)

export type AssetBulkUploadCheckResponseDto = Static<typeof AssetBulkUploadCheckResponseDtoSchema>

export const AssetCopyDtoSchema = Type.Object(
  {
    albums: Type.Optional(Type.Boolean({ description: 'Copy album associations', default: true })),
    favorite: Type.Optional(Type.Boolean({ description: 'Copy favorite status', default: true })),
    sharedLinks: Type.Optional(Type.Boolean({ description: 'Copy shared links', default: true })),
    sidecar: Type.Optional(Type.Boolean({ description: 'Copy sidecar file', default: true })),
    sourceId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Source asset ID',
    }),
    stack: Type.Optional(Type.Boolean({ description: 'Copy stack association', default: true })),
    targetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Target asset ID',
    }),
  },
  { ref: 'AssetCopyDto' },
)

export type AssetCopyDto = Static<typeof AssetCopyDtoSchema>

export const AssetEditActionSchema = Type.Union(
  [Type.Literal('crop'), Type.Literal('rotate'), Type.Literal('mirror')],
  { ref: 'AssetEditAction', description: 'Type of edit action to perform' },
)

export type AssetEditAction = Static<typeof AssetEditActionSchema>

export const CropParametersSchema = Type.Object(
  {
    height: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Height of the crop',
    }),
    width: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Width of the crop',
    }),
    x: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Top-Left X coordinate of crop',
    }),
    y: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Top-Left Y coordinate of crop',
    }),
  },
  { ref: 'CropParameters' },
)

export type CropParameters = Static<typeof CropParametersSchema>

export const RotateParametersSchema = Type.Object(
  { angle: Type.Integer({ minimum: 0, maximum: 270, description: 'Rotation angle in degrees' }) },
  { ref: 'RotateParameters' },
)

export type RotateParameters = Static<typeof RotateParametersSchema>

export const MirrorAxisSchema = Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')], {
  ref: 'MirrorAxis',
  description: 'Axis to mirror along',
})

export type MirrorAxis = Static<typeof MirrorAxisSchema>

export const MirrorParametersSchema = Type.Object(
  { axis: MirrorAxisSchema },
  { ref: 'MirrorParameters' },
)

export type MirrorParameters = Static<typeof MirrorParametersSchema>

export const AssetEditActionItemDtoSchema = Type.Object(
  {
    action: AssetEditActionSchema,
    parameters: Type.Union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema], {
      description: 'List of edit actions to apply (crop, rotate, or mirror)',
    }),
  },
  { ref: 'AssetEditActionItemDto' },
)

export type AssetEditActionItemDto = Static<typeof AssetEditActionItemDtoSchema>

export const AssetEditActionItemResponseDtoSchema = Type.Object(
  {
    action: AssetEditActionSchema,
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset edit ID',
    }),
    parameters: Type.Union([CropParametersSchema, RotateParametersSchema, MirrorParametersSchema], {
      description: 'List of edit actions to apply (crop, rotate, or mirror)',
    }),
  },
  { ref: 'AssetEditActionItemResponseDto' },
)

export type AssetEditActionItemResponseDto = Static<typeof AssetEditActionItemResponseDtoSchema>

export const AssetEditsCreateDtoSchema = Type.Object(
  {
    edits: Type.Array(AssetEditActionItemDtoSchema, {
      minItems: 1,
      description: 'List of edit actions to apply (crop, rotate, or mirror)',
    }),
  },
  { ref: 'AssetEditsCreateDto' },
)

export type AssetEditsCreateDto = Static<typeof AssetEditsCreateDtoSchema>

export const AssetEditsResponseDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID these edits belong to',
    }),
    edits: Type.Array(AssetEditActionItemResponseDtoSchema, {
      description: 'List of edit actions applied to the asset',
    }),
  },
  { ref: 'AssetEditsResponseDto' },
)

export type AssetEditsResponseDto = Static<typeof AssetEditsResponseDtoSchema>

export const AssetFaceCreateDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    height: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Face bounding box height',
    }),
    imageHeight: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image height in pixels',
    }),
    imageWidth: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image width in pixels',
    }),
    personId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'User ID',
      }),
    ),
    width: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Face bounding box width',
    }),
    x: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Face bounding box X coordinate',
    }),
    y: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Face bounding box Y coordinate',
    }),
  },
  { ref: 'AssetFaceCreateDto' },
)

export type AssetFaceCreateDto = Static<typeof AssetFaceCreateDtoSchema>

export const AssetFaceDeleteDtoSchema = Type.Object(
  { force: Type.Boolean({ description: 'Force delete even if person has other faces' }) },
  { ref: 'AssetFaceDeleteDto' },
)

export type AssetFaceDeleteDto = Static<typeof AssetFaceDeleteDtoSchema>

export const PersonUserRoleSchema = Type.Union(
  [Type.Literal('read'), Type.Literal('write'), Type.Literal('admin')],
  {
    ref: 'PersonUserRole',
    description: 'Levels of access for managing people resources on behalf of another user.',
  },
)

export type PersonUserRole = Static<typeof PersonUserRoleSchema>

export const PersonOtherResponseDtoSchema = Type.Object(
  {
    birthDate: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
    role: PersonUserRoleSchema,
    sharedById: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  },
  { ref: 'PersonOtherResponseDto' },
)

export type PersonOtherResponseDto = Static<typeof PersonOtherResponseDtoSchema>

export const PeopleUserResponseDtoSchema = Type.Object(
  {
    avatarColor: UserAvatarColorSchema,
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    profileChangedAt: Type.String({ format: 'date-time', description: 'Profile change date' }),
    profileImagePath: Type.Union([Type.String({ description: 'Profile image path' }), Type.Null()]),
    role: PersonUserRoleSchema,
  },
  { ref: 'PeopleUserResponseDto' },
)

export type PeopleUserResponseDto = Static<typeof PeopleUserResponseDtoSchema>

export const PersonResponseDtoSchema = Type.Object(
  {
    birthDate: Type.Union([
      Type.String({ format: 'date', description: 'Person date of birth' }),
      Type.Null(),
    ]),
    color: Type.Optional(Type.String({ description: 'Person color (hex)' })),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Is favorite' })),
    isHidden: Type.Boolean({ description: 'Is hidden' }),
    name: Type.Union([Type.String({ description: 'Person name' }), Type.Null()]),
    otherPeople: Type.Array(PersonOtherResponseDtoSchema),
    sharedBy: Type.Array(PeopleUserResponseDtoSchema, {
      description: 'Users that gave the current user access to this person',
    }),
    sharedWith: Type.Array(PeopleUserResponseDtoSchema, {
      description: 'Users the current user gave access to this person',
    }),
    thumbnailPath: Type.Union([Type.String({ description: 'Thumbnail path' }), Type.Null()]),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', description: 'Last update date' })),
  },
  { ref: 'PersonResponseDto' },
)

export type PersonResponseDto = Static<typeof PersonResponseDtoSchema>

export const SourceTypeSchema = Type.Union(
  [Type.Literal('machine-learning'), Type.Literal('exif'), Type.Literal('manual')],
  { ref: 'SourceType', description: 'Face detection source type' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const AssetFaceResponseDtoSchema = Type.Object(
  {
    boundingBoxX1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X1 coordinate',
    }),
    boundingBoxX2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X2 coordinate',
    }),
    boundingBoxY1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y1 coordinate',
    }),
    boundingBoxY2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y2 coordinate',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Face ID',
    }),
    imageHeight: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Image height in pixels',
    }),
    imageWidth: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Image width in pixels',
    }),
    person: Type.Union([PersonResponseDtoSchema, Type.Null()]),
    sourceType: Type.Optional(SourceTypeSchema),
  },
  { ref: 'AssetFaceResponseDto', description: 'Asset face with person' },
)

export type AssetFaceResponseDto = Static<typeof AssetFaceResponseDtoSchema>

export const AssetFaceUpdateItemSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    personId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'User ID',
      }),
    ),
  },
  { ref: 'AssetFaceUpdateItem' },
)

export type AssetFaceUpdateItem = Static<typeof AssetFaceUpdateItemSchema>

export const AssetFaceUpdateDtoSchema = Type.Object(
  { data: Type.Array(AssetFaceUpdateItemSchema, { description: 'Face update items' }) },
  { ref: 'AssetFaceUpdateDto' },
)

export type AssetFaceUpdateDto = Static<typeof AssetFaceUpdateDtoSchema>

export const AssetFileTypeSchema = Type.Union(
  [
    Type.Literal('fullsize'),
    Type.Literal('preview'),
    Type.Literal('thumbnail'),
    Type.Literal('sidecar'),
    Type.Literal('encoded_video'),
  ],
  { ref: 'AssetFileType', description: 'Type of file' },
)

export type AssetFileType = Static<typeof AssetFileTypeSchema>

export const AssetFileResponseDtoSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset file ID',
    }),
    isEdited: Type.Boolean({ description: 'The file was generated from an edit' }),
    isProgressive: Type.Boolean({ description: 'The file is a progressively encoded JPEG' }),
    isTransparent: Type.Boolean({ description: 'The file is transparent' }),
    path: Type.String({ description: 'File path' }),
    type: AssetFileTypeSchema,
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'AssetFileResponseDto' },
)

export type AssetFileResponseDto = Static<typeof AssetFileResponseDtoSchema>

export const AssetIdErrorReasonSchema = Type.Union(
  [Type.Literal('duplicate'), Type.Literal('no_permission'), Type.Literal('not_found')],
  { ref: 'AssetIdErrorReason', description: 'Error reason if failed' },
)

export type AssetIdErrorReason = Static<typeof AssetIdErrorReasonSchema>

export const AssetIdsDtoSchema = Type.Object(
  {
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs' },
    ),
  },
  { ref: 'AssetIdsDto' },
)

export type AssetIdsDto = Static<typeof AssetIdsDtoSchema>

export const AssetIdsResponseDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    error: Type.Optional(AssetIdErrorReasonSchema),
    success: Type.Boolean({ description: 'Whether operation succeeded' }),
  },
  { ref: 'AssetIdsResponseDto' },
)

export type AssetIdsResponseDto = Static<typeof AssetIdsResponseDtoSchema>

export const AssetJobNameSchema = Type.Union(
  [
    Type.Literal('refresh-faces'),
    Type.Literal('refresh-metadata'),
    Type.Literal('regenerate-thumbnail'),
    Type.Literal('transcode-video'),
  ],
  { ref: 'AssetJobName', description: 'Job name' },
)

export type AssetJobName = Static<typeof AssetJobNameSchema>

export const AssetJobsDtoSchema = Type.Object(
  {
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs' },
    ),
    name: AssetJobNameSchema,
  },
  { ref: 'AssetJobsDto' },
)

export type AssetJobsDto = Static<typeof AssetJobsDtoSchema>

export const AssetMetadataUpsertItemDtoSchema = Type.Object(
  {
    key: Type.String({ description: 'Metadata key' }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Metadata value (object)',
    }),
  },
  { ref: 'AssetMetadataUpsertItemDto' },
)

export type AssetMetadataUpsertItemDto = Static<typeof AssetMetadataUpsertItemDtoSchema>

export const AssetMediaCreateDtoSchema = Type.Object(
  {
    assetData: Type.String({ description: 'Asset file data' }),
    duration: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Duration in milliseconds (for videos)',
      }),
    ),
    fileCreatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'File creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    fileModifiedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'File modification date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    filename: Type.Optional(Type.String({ description: 'Filename' })),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    livePhotoVideoId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Live photo video ID',
      }),
    ),
    metadata: Type.Optional(
      Type.Array(AssetMetadataUpsertItemDtoSchema, { description: 'Asset metadata items' }),
    ),
    sidecarData: Type.Optional(Type.String({ description: 'Sidecar file data' })),
    visibility: Type.Optional(AssetVisibilitySchema),
  },
  { ref: 'AssetMediaCreateDto' },
)

export type AssetMediaCreateDto = Static<typeof AssetMediaCreateDtoSchema>

export const AssetMediaStatusSchema = Type.Union(
  [Type.Literal('created'), Type.Literal('duplicate')],
  { ref: 'AssetMediaStatus', description: 'Upload status' },
)

export type AssetMediaStatus = Static<typeof AssetMediaStatusSchema>

export const AssetMediaResponseDtoSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset media ID',
    }),
    status: AssetMediaStatusSchema,
  },
  { ref: 'AssetMediaResponseDto' },
)

export type AssetMediaResponseDto = Static<typeof AssetMediaResponseDtoSchema>

export const AssetMediaSizeSchema = Type.Union(
  [Type.Literal('fullsize'), Type.Literal('preview'), Type.Literal('thumbnail')],
  { ref: 'AssetMediaSize', description: 'Asset media size' },
)

export type AssetMediaSize = Static<typeof AssetMediaSizeSchema>

export const AssetMetadataBulkDeleteItemDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    key: Type.String({ description: 'Metadata key' }),
  },
  { ref: 'AssetMetadataBulkDeleteItemDto' },
)

export type AssetMetadataBulkDeleteItemDto = Static<typeof AssetMetadataBulkDeleteItemDtoSchema>

export const AssetMetadataBulkDeleteDtoSchema = Type.Object(
  {
    items: Type.Array(AssetMetadataBulkDeleteItemDtoSchema, {
      description: 'Metadata items to delete',
    }),
  },
  { ref: 'AssetMetadataBulkDeleteDto' },
)

export type AssetMetadataBulkDeleteDto = Static<typeof AssetMetadataBulkDeleteDtoSchema>

export const AssetMetadataBulkResponseDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    key: Type.String({ description: 'Metadata key' }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Metadata value (object)',
    }),
  },
  { ref: 'AssetMetadataBulkResponseDto' },
)

export type AssetMetadataBulkResponseDto = Static<typeof AssetMetadataBulkResponseDtoSchema>

export const AssetMetadataBulkUpsertItemDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    key: Type.String({ description: 'Metadata key' }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Metadata value (object)',
    }),
  },
  { ref: 'AssetMetadataBulkUpsertItemDto' },
)

export type AssetMetadataBulkUpsertItemDto = Static<typeof AssetMetadataBulkUpsertItemDtoSchema>

export const AssetMetadataBulkUpsertDtoSchema = Type.Object(
  {
    items: Type.Array(AssetMetadataBulkUpsertItemDtoSchema, {
      description: 'Metadata items to upsert',
    }),
  },
  { ref: 'AssetMetadataBulkUpsertDto' },
)

export type AssetMetadataBulkUpsertDto = Static<typeof AssetMetadataBulkUpsertDtoSchema>

export const AssetMetadataResponseDtoSchema = Type.Object(
  {
    key: Type.String({ description: 'Metadata key' }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Metadata value (object)',
    }),
  },
  { ref: 'AssetMetadataResponseDto' },
)

export type AssetMetadataResponseDto = Static<typeof AssetMetadataResponseDtoSchema>

export const AssetMetadataUpsertDtoSchema = Type.Object(
  {
    items: Type.Array(AssetMetadataUpsertItemDtoSchema, {
      description: 'Metadata items to upsert',
    }),
  },
  { ref: 'AssetMetadataUpsertDto' },
)

export type AssetMetadataUpsertDto = Static<typeof AssetMetadataUpsertDtoSchema>

export const AssetOcrResponseDtoSchema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    boxScore: Type.Number({ description: 'Confidence score for text detection box' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    text: Type.String({ description: 'Recognized text' }),
    textScore: Type.Number({ description: 'Confidence score for text recognition' }),
    x1: Type.Number({ description: 'Normalized x coordinate of box corner 1 (0-1)' }),
    x2: Type.Number({ description: 'Normalized x coordinate of box corner 2 (0-1)' }),
    x3: Type.Number({ description: 'Normalized x coordinate of box corner 3 (0-1)' }),
    x4: Type.Number({ description: 'Normalized x coordinate of box corner 4 (0-1)' }),
    y1: Type.Number({ description: 'Normalized y coordinate of box corner 1 (0-1)' }),
    y2: Type.Number({ description: 'Normalized y coordinate of box corner 2 (0-1)' }),
    y3: Type.Number({ description: 'Normalized y coordinate of box corner 3 (0-1)' }),
    y4: Type.Number({ description: 'Normalized y coordinate of box corner 4 (0-1)' }),
  },
  { ref: 'AssetOcrResponseDto' },
)

export type AssetOcrResponseDto = Static<typeof AssetOcrResponseDtoSchema>

export const AssetOrderBySchema = Type.Union([Type.Literal('takenAt'), Type.Literal('createdAt')], {
  ref: 'AssetOrderBy',
  description: 'Asset sorting property',
})

export type AssetOrderBy = Static<typeof AssetOrderBySchema>

export const ExifResponseDtoSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([Type.String({ description: 'City name', default: null }), Type.Null()]),
    ),
    country: Type.Optional(
      Type.Union([Type.String({ description: 'Country name', default: null }), Type.Null()]),
    ),
    dateTimeOriginal: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Original date/time', default: null }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Image description', default: null }), Type.Null()]),
    ),
    exifImageHeight: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Image height in pixels',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    exifImageWidth: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Image width in pixels',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    exposureTime: Type.Optional(
      Type.Union([Type.String({ description: 'Exposure time', default: null }), Type.Null()]),
    ),
    fNumber: Type.Optional(
      Type.Union([Type.Number({ description: 'F-number (aperture)', default: null }), Type.Null()]),
    ),
    fileSizeInByte: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'File size in bytes',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    focalLength: Type.Optional(
      Type.Union([Type.Number({ description: 'Focal length in mm', default: null }), Type.Null()]),
    ),
    iso: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -9007199254740991,
          maximum: 9007199254740991,
          description: 'ISO sensitivity',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    latitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS latitude', default: null }), Type.Null()]),
    ),
    lensModel: Type.Optional(
      Type.Union([Type.String({ description: 'Lens model', default: null }), Type.Null()]),
    ),
    longitude: Type.Optional(
      Type.Union([Type.Number({ description: 'GPS longitude', default: null }), Type.Null()]),
    ),
    make: Type.Optional(
      Type.Union([Type.String({ description: 'Camera make', default: null }), Type.Null()]),
    ),
    model: Type.Optional(
      Type.Union([Type.String({ description: 'Camera model', default: null }), Type.Null()]),
    ),
    modifyDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Modification date/time', default: null }),
        Type.Null(),
      ]),
    ),
    orientation: Type.Optional(
      Type.Union([Type.String({ description: 'Image orientation', default: null }), Type.Null()]),
    ),
    projectionType: Type.Optional(
      Type.Union([Type.String({ description: 'Projection type', default: null }), Type.Null()]),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 5, description: 'Rating', default: null }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'State/province name', default: null }), Type.Null()]),
    ),
    timeZone: Type.Optional(
      Type.Union([Type.String({ description: 'Time zone', default: null }), Type.Null()]),
    ),
  },
  { ref: 'ExifResponseDto', description: 'EXIF response' },
)

export type ExifResponseDto = Static<typeof ExifResponseDtoSchema>

export const AssetStackResponseDtoSchema = Type.Object(
  {
    assetCount: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of assets in stack',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Stack ID',
    }),
    primaryAssetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Primary asset ID',
    }),
  },
  { ref: 'AssetStackResponseDto' },
)

export type AssetStackResponseDto = Static<typeof AssetStackResponseDtoSchema>

export const TagResponseDtoSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'Tag color (hex)' })),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Tag ID',
    }),
    name: Type.String({ description: 'Tag name' }),
    parentId: Type.Optional(Type.String({ description: 'Parent tag ID' })),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update date' }),
    value: Type.String({ description: 'Tag value (full path)' }),
  },
  { ref: 'TagResponseDto' },
)

export type TagResponseDto = Static<typeof TagResponseDtoSchema>

export const AssetTypeEnumSchema = Type.Union(
  [Type.Literal('IMAGE'), Type.Literal('VIDEO'), Type.Literal('AUDIO'), Type.Literal('OTHER')],
  { ref: 'AssetTypeEnum', description: 'Asset type' },
)

export type AssetTypeEnum = Static<typeof AssetTypeEnumSchema>

export const AssetResponseDtoSchema = Type.Object(
  {
    checksum: Type.String({ description: 'Base64 encoded SHA1 hash' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The UTC timestamp when the asset was originally uploaded to Immich.',
    }),
    duplicateId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Duplicate group ID',
        }),
        Type.Null(),
      ]),
    ),
    duration: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Video/gif duration in milliseconds (null for static images)',
      }),
      Type.Null(),
    ]),
    exifInfo: Type.Optional(ExifResponseDtoSchema),
    fileCreatedAt: Type.String({
      format: 'date-time',
      description:
        'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
    }),
    fileModifiedAt: Type.String({
      format: 'date-time',
      description:
        'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
    }),
    hasMetadata: Type.Boolean({ description: 'Whether asset has metadata' }),
    height: Type.Union([
      Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Asset height' }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    isArchived: Type.Boolean({ description: 'Is archived' }),
    isEdited: Type.Boolean({ description: 'Is edited' }),
    isFavorite: Type.Boolean({ description: 'Is favorite' }),
    isOffline: Type.Boolean({ description: 'Is offline' }),
    isTrashed: Type.Boolean({ description: 'Is trashed' }),
    libraryId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Library ID',
        }),
        Type.Null(),
      ]),
    ),
    livePhotoVideoId: Type.Optional(
      Type.Union([Type.String({ description: 'Live photo video ID' }), Type.Null()]),
    ),
    localDateTime: Type.String({
      format: 'date-time',
      description:
        'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
    }),
    originalFileName: Type.String({ description: 'Original file name' }),
    originalMimeType: Type.Optional(Type.String({ description: 'Original MIME type' })),
    originalPath: Type.String({ description: 'Original file path' }),
    owner: Type.Optional(UserResponseDtoSchema),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
    people: Type.Optional(Type.Array(PersonResponseDtoSchema)),
    stack: Type.Optional(Type.Union([AssetStackResponseDtoSchema, Type.Null()])),
    tags: Type.Optional(Type.Array(TagResponseDtoSchema)),
    thumbhash: Type.Union([
      Type.String({
        description:
          'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
      }),
      Type.Null(),
    ]),
    type: AssetTypeEnumSchema,
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
    }),
    visibility: AssetVisibilitySchema,
    width: Type.Union([
      Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Asset width' }),
      Type.Null(),
    ]),
  },
  { ref: 'AssetResponseDto' },
)

export type AssetResponseDto = Static<typeof AssetResponseDtoSchema>

export const AssetStatsResponseDtoSchema = Type.Object(
  {
    images: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of images',
    }),
    total: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of assets',
    }),
    videos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of videos',
    }),
  },
  { ref: 'AssetStatsResponseDto' },
)

export type AssetStatsResponseDto = Static<typeof AssetStatsResponseDtoSchema>

export const AuthCodeCreateDtoSchema = Type.Object(
  {
    codeChallenge: Type.String({
      pattern: '^[A-Za-z0-9_-]{43}$',
      description: 'PKCE code challenge (S256, base64url)',
    }),
  },
  { ref: 'AuthCodeCreateDto' },
)

export type AuthCodeCreateDto = Static<typeof AuthCodeCreateDtoSchema>

export const AuthCodeExchangeDtoSchema = Type.Object(
  {
    code: Type.String({ minLength: 1, description: 'One-time code' }),
    codeVerifier: Type.String({
      pattern: '^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$',
      minLength: 43,
      maxLength: 128,
      description: 'PKCE code verifier (base64url)',
    }),
  },
  { ref: 'AuthCodeExchangeDto' },
)

export type AuthCodeExchangeDto = Static<typeof AuthCodeExchangeDtoSchema>

export const AuthCodeResponseDtoSchema = Type.Object(
  { code: Type.String({ description: 'One-time code' }) },
  { ref: 'AuthCodeResponseDto' },
)

export type AuthCodeResponseDto = Static<typeof AuthCodeResponseDtoSchema>

export const AuthStatusResponseDtoSchema = Type.Object(
  {
    expiresAt: Type.Optional(Type.String({ description: 'Session expiration date' })),
    isElevated: Type.Boolean({ description: 'Is elevated session' }),
    password: Type.Boolean({ description: 'Has password set' }),
    pinCode: Type.Boolean({ description: 'Has PIN code set' }),
    pinExpiresAt: Type.Optional(Type.String({ description: 'PIN expiration date' })),
  },
  { ref: 'AuthStatusResponseDto' },
)

export type AuthStatusResponseDto = Static<typeof AuthStatusResponseDtoSchema>

export const AvatarUpdateSchema = Type.Object(
  { color: Type.Optional(UserAvatarColorSchema) },
  { ref: 'AvatarUpdate' },
)

export type AvatarUpdate = Static<typeof AvatarUpdateSchema>

export const BoolFilterSchema = Type.Object({ eq: Type.Boolean() }, { ref: 'BoolFilter' })

export type BoolFilter = Static<typeof BoolFilterSchema>

export const BulkIdResponseDtoSchema = Type.Object(
  {
    error: Type.Optional(BulkIdErrorReasonSchema),
    errorMessage: Type.Optional(Type.String()),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'ID',
    }),
    success: Type.Boolean({ description: 'Whether operation succeeded' }),
  },
  { ref: 'BulkIdResponseDto' },
)

export type BulkIdResponseDto = Static<typeof BulkIdResponseDtoSchema>

export const BulkIdsDtoSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'IDs to process' },
    ),
  },
  { ref: 'BulkIdsDto' },
)

export type BulkIdsDto = Static<typeof BulkIdsDtoSchema>

export const CalendarHeatmapResponseDtoSchema = Type.Object(
  {
    from: Type.String({ description: 'Start date in UTC', examples: ['2024-01-01'] }),
    series: Type.Array(
      Type.Object({
        count: Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Activity count',
        }),
        date: Type.String({ description: 'Date in UTC', examples: ['2024-01-01'] }),
      }),
    ),
    to: Type.String({ description: 'End date in UTC', examples: ['2024-12-31'] }),
    totalCount: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total activity count over the period',
    }),
  },
  { ref: 'CalendarHeatmapResponseDto' },
)

export type CalendarHeatmapResponseDto = Static<typeof CalendarHeatmapResponseDtoSchema>

export const CalendarHeatmapTypeSchema = Type.Union(
  [Type.Literal('Upload'), Type.Literal('Taken')],
  { ref: 'CalendarHeatmapType', description: 'Type of calendar heatmap' },
)

export type CalendarHeatmapType = Static<typeof CalendarHeatmapTypeSchema>

export const CastResponseSchema = Type.Object(
  { gCastEnabled: Type.Boolean({ description: 'Whether Google Cast is enabled' }) },
  { ref: 'CastResponse' },
)

export type CastResponse = Static<typeof CastResponseSchema>

export const CastUpdateSchema = Type.Object(
  { gCastEnabled: Type.Optional(Type.Boolean({ description: 'Whether Google Cast is enabled' })) },
  { ref: 'CastUpdate' },
)

export type CastUpdate = Static<typeof CastUpdateSchema>

export const ChangePasswordDtoSchema = Type.Object(
  {
    invalidateSessions: Type.Optional(
      Type.Boolean({ description: 'Invalidate all other sessions', default: false }),
    ),
    newPassword: Type.String({
      minLength: 8,
      description: 'New password (min 8 characters)',
      examples: ['password'],
    }),
    password: Type.String({ description: 'Current password', examples: ['password'] }),
  },
  { ref: 'ChangePasswordDto' },
)

export type ChangePasswordDto = Static<typeof ChangePasswordDtoSchema>

export const ClusterGroupRequestCreateDtoSchema = Type.Object(
  {
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User to invite into the cluster group',
    }),
  },
  { ref: 'ClusterGroupRequestCreateDto' },
)

export type ClusterGroupRequestCreateDto = Static<typeof ClusterGroupRequestCreateDtoSchema>

export const ClusterGroupRequestResponseDtoSchema = Type.Object(
  {
    clusterGroupId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Cluster group the user is invited to join',
    }),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Request ID',
    }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User the request was created for',
    }),
  },
  { ref: 'ClusterGroupRequestResponseDto' },
)

export type ClusterGroupRequestResponseDto = Static<typeof ClusterGroupRequestResponseDtoSchema>

export const CreateAlbumDtoSchema = Type.Object(
  {
    albumName: Type.String({ description: 'Album name' }),
    albumUsers: Type.Optional(Type.Array(AlbumUserCreateDtoSchema, { description: 'Album users' })),
    assetIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Initial asset IDs' },
      ),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Album description' }), Type.Null()]),
    ),
  },
  { ref: 'CreateAlbumDto' },
)

export type CreateAlbumDto = Static<typeof CreateAlbumDtoSchema>

export const CreateLibraryDtoSchema = Type.Object(
  {
    exclusionPatterns: Type.Optional(
      Type.Array(Type.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
    ),
    importPaths: Type.Optional(
      Type.Array(Type.String(), { maxItems: 128, description: 'Import paths (max 128)' }),
    ),
    name: Type.Optional(Type.String({ minLength: 1, description: 'Library name' })),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
  },
  { ref: 'CreateLibraryDto' },
)

export type CreateLibraryDto = Static<typeof CreateLibraryDtoSchema>

export const CreateProfileImageDtoSchema = Type.Object(
  { file: Type.String({ description: 'Profile image file' }) },
  { ref: 'CreateProfileImageDto' },
)

export type CreateProfileImageDto = Static<typeof CreateProfileImageDtoSchema>

export const CreateProfileImageResponseDtoSchema = Type.Object(
  {
    profileChangedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Profile image change date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    profileImagePath: Type.String({ description: 'Profile image file path' }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'CreateProfileImageResponseDto' },
)

export type CreateProfileImageResponseDto = Static<typeof CreateProfileImageResponseDtoSchema>

export const DatabaseBackupDeleteDtoSchema = Type.Object(
  { backups: Type.Array(Type.String(), { description: 'Backup filenames to delete' }) },
  { ref: 'DatabaseBackupDeleteDto' },
)

export type DatabaseBackupDeleteDto = Static<typeof DatabaseBackupDeleteDtoSchema>

export const DatabaseBackupDtoSchema = Type.Object(
  {
    filename: Type.String({ description: 'Backup filename' }),
    filesize: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Backup file size',
    }),
    timezone: Type.String({ description: 'Backup timezone' }),
  },
  { ref: 'DatabaseBackupDto' },
)

export type DatabaseBackupDto = Static<typeof DatabaseBackupDtoSchema>

export const DatabaseBackupListResponseDtoSchema = Type.Object(
  { backups: Type.Array(DatabaseBackupDtoSchema, { description: 'List of backups' }) },
  { ref: 'DatabaseBackupListResponseDto' },
)

export type DatabaseBackupListResponseDto = Static<typeof DatabaseBackupListResponseDtoSchema>

export const DatabaseBackupUploadDtoSchema = Type.Object(
  { file: Type.Optional(Type.String({ description: 'Database backup file' })) },
  { ref: 'DatabaseBackupUploadDto' },
)

export type DatabaseBackupUploadDto = Static<typeof DatabaseBackupUploadDtoSchema>

export const DateFilterSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    gt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    gte: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    lt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    lte: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    ne: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
  },
  { ref: 'DateFilter' },
)

export type DateFilter = Static<typeof DateFilterSchema>

export const DateFilterNullableSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    gt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    gte: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    lt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    lte: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    ne: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DateFilterNullable' },
)

export type DateFilterNullable = Static<typeof DateFilterNullableSchema>

export const DownloadArchiveDtoSchema = Type.Object(
  {
    archiveName: Type.Optional(
      Type.String({ description: 'The name of the archive to download, without extension' }),
    ),
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs' },
    ),
    edited: Type.Optional(Type.Boolean({ description: 'Download edited asset if available' })),
  },
  { ref: 'DownloadArchiveDto' },
)

export type DownloadArchiveDto = Static<typeof DownloadArchiveDtoSchema>

export const DownloadArchiveInfoSchema = Type.Object(
  {
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs in this archive' },
    ),
    size: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Archive size in bytes',
    }),
  },
  { ref: 'DownloadArchiveInfo' },
)

export type DownloadArchiveInfo = Static<typeof DownloadArchiveInfoSchema>

export const DownloadInfoDtoSchema = Type.Object(
  {
    albumId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Album ID to download',
      }),
    ),
    archiveSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Archive size limit in bytes',
      }),
    ),
    assetIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Asset IDs to download' },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'User ID to download assets from',
      }),
    ),
  },
  { ref: 'DownloadInfoDto' },
)

export type DownloadInfoDto = Static<typeof DownloadInfoDtoSchema>

export const DownloadResponseSchema = Type.Object(
  {
    archiveSize: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Maximum archive size in bytes',
    }),
    includeEmbeddedVideos: Type.Boolean({
      description: 'Whether to include embedded videos in downloads',
    }),
  },
  { ref: 'DownloadResponse' },
)

export type DownloadResponse = Static<typeof DownloadResponseSchema>

export const DownloadResponseDtoSchema = Type.Object(
  {
    archives: Type.Array(DownloadArchiveInfoSchema, { description: 'Archive information' }),
    totalSize: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total size in bytes',
    }),
  },
  { ref: 'DownloadResponseDto' },
)

export type DownloadResponseDto = Static<typeof DownloadResponseDtoSchema>

export const DownloadUpdateSchema = Type.Object(
  {
    archiveSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum archive size in bytes',
      }),
    ),
    includeEmbeddedVideos: Type.Optional(
      Type.Boolean({ description: 'Whether to include embedded videos in downloads' }),
    ),
  },
  { ref: 'DownloadUpdate' },
)

export type DownloadUpdate = Static<typeof DownloadUpdateSchema>

export const DuplicateResolveGroupDtoSchema = Type.Object(
  {
    duplicateId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    keepAssetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs to keep' },
    ),
    trashAssetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs to trash or delete' },
    ),
  },
  { ref: 'DuplicateResolveGroupDto' },
)

export type DuplicateResolveGroupDto = Static<typeof DuplicateResolveGroupDtoSchema>

export const DuplicateResolveDtoSchema = Type.Object(
  {
    groups: Type.Array(DuplicateResolveGroupDtoSchema, {
      minItems: 1,
      description: 'List of duplicate groups to resolve',
    }),
  },
  { ref: 'DuplicateResolveDto' },
)

export type DuplicateResolveDto = Static<typeof DuplicateResolveDtoSchema>

export const DuplicateResponseDtoSchema = Type.Object(
  {
    assets: Type.Array(AssetResponseDtoSchema, { description: 'Duplicate assets' }),
    duplicateId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Duplicate group ID',
    }),
    suggestedKeepAssetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Suggested asset IDs to keep based on file size and EXIF data' },
    ),
  },
  { ref: 'DuplicateResponseDto' },
)

export type DuplicateResponseDto = Static<typeof DuplicateResponseDtoSchema>

export const EmailNotificationsResponseSchema = Type.Object(
  {
    albumInvite: Type.Boolean({
      description: 'Whether to receive email notifications for album invites',
    }),
    albumUpdate: Type.Boolean({
      description: 'Whether to receive email notifications for album updates',
    }),
    enabled: Type.Boolean({ description: 'Whether email notifications are enabled' }),
  },
  { ref: 'EmailNotificationsResponse' },
)

export type EmailNotificationsResponse = Static<typeof EmailNotificationsResponseSchema>

export const EmailNotificationsUpdateSchema = Type.Object(
  {
    albumInvite: Type.Optional(
      Type.Boolean({ description: 'Whether to receive email notifications for album invites' }),
    ),
    albumUpdate: Type.Optional(
      Type.Boolean({ description: 'Whether to receive email notifications for album updates' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether email notifications are enabled' }),
    ),
  },
  { ref: 'EmailNotificationsUpdate' },
)

export type EmailNotificationsUpdate = Static<typeof EmailNotificationsUpdateSchema>

export const EmailTemplateSchema = Type.Union(
  [
    Type.Literal('test'),
    Type.Literal('welcome'),
    Type.Literal('reset-password'),
    Type.Literal('album-invite'),
    Type.Literal('album-update'),
  ],
  { ref: 'EmailTemplate', description: 'Email template name' },
)

export type EmailTemplate = Static<typeof EmailTemplateSchema>

export const EnumFilterAssetTypeSchema = Type.Object(
  {
    eq: Type.Optional(AssetTypeEnumSchema),
    in: Type.Optional(Type.Array(AssetTypeEnumSchema, { minItems: 1 })),
    ne: Type.Optional(AssetTypeEnumSchema),
    notIn: Type.Optional(Type.Array(AssetTypeEnumSchema, { minItems: 1 })),
  },
  { ref: 'EnumFilterAssetType' },
)

export type EnumFilterAssetType = Static<typeof EnumFilterAssetTypeSchema>

export const EnumFilterAssetVisibilitySchema = Type.Object(
  {
    eq: Type.Optional(AssetVisibilitySchema),
    in: Type.Optional(Type.Array(AssetVisibilitySchema, { minItems: 1 })),
    ne: Type.Optional(AssetVisibilitySchema),
    notIn: Type.Optional(Type.Array(AssetVisibilitySchema, { minItems: 1 })),
  },
  { ref: 'EnumFilterAssetVisibility' },
)

export type EnumFilterAssetVisibility = Static<typeof EnumFilterAssetVisibilitySchema>

export const FaceDtoSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Face ID',
    }),
  },
  { ref: 'FaceDto' },
)

export type FaceDto = Static<typeof FaceDtoSchema>

export const FoldersResponseSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether folders are enabled' }),
    sidebarWeb: Type.Boolean({ description: 'Whether folders appear in web sidebar' }),
  },
  { ref: 'FoldersResponse' },
)

export type FoldersResponse = Static<typeof FoldersResponseSchema>

export const FoldersUpdateSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether folders are enabled' })),
    sidebarWeb: Type.Optional(
      Type.Boolean({ description: 'Whether folders appear in web sidebar' }),
    ),
  },
  { ref: 'FoldersUpdate' },
)

export type FoldersUpdate = Static<typeof FoldersUpdateSchema>

export const IdFilterSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    ne: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
  },
  { ref: 'IdFilter' },
)

export type IdFilter = Static<typeof IdFilterSchema>

export const IdFilterNullableSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        Type.Null(),
      ]),
    ),
    ne: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IdFilterNullable' },
)

export type IdFilterNullable = Static<typeof IdFilterNullableSchema>

export const IdsFilterSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { minItems: 1 },
      ),
    ),
    any: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { minItems: 1 },
      ),
    ),
    none: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { minItems: 1 },
      ),
    ),
  },
  { ref: 'IdsFilter' },
)

export type IdsFilter = Static<typeof IdsFilterSchema>

export const IntegrityReportSchema = Type.Union(
  [Type.Literal('untracked_file'), Type.Literal('missing_file'), Type.Literal('checksum_mismatch')],
  { ref: 'IntegrityReport', description: 'Integrity report type' },
)

export type IntegrityReport = Static<typeof IntegrityReportSchema>

export const IntegrityReportResponseDtoSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Integrity report item id',
        }),
        path: Type.String({ description: 'Integrity report item path' }),
        type: IntegrityReportSchema,
      }),
    ),
    nextCursor: Type.Optional(Type.String()),
  },
  { ref: 'IntegrityReportResponseDto' },
)

export type IntegrityReportResponseDto = Static<typeof IntegrityReportResponseDtoSchema>

export const IntegrityReportSummaryResponseDtoSchema = Type.Object(
  {
    checksum_mismatch: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
    missing_file: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
    untracked_file: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
  },
  { ref: 'IntegrityReportSummaryResponseDto' },
)

export type IntegrityReportSummaryResponseDto = Static<
  typeof IntegrityReportSummaryResponseDtoSchema
>

export const ManualJobNameSchema = Type.Union(
  [
    Type.Literal('person-cleanup'),
    Type.Literal('tag-cleanup'),
    Type.Literal('user-cleanup'),
    Type.Literal('memory-cleanup'),
    Type.Literal('memory-create'),
    Type.Literal('backup-database'),
    Type.Literal('integrity-missing-files'),
    Type.Literal('integrity-untracked-files'),
    Type.Literal('integrity-checksum-mismatch'),
    Type.Literal('integrity-missing-files-refresh'),
    Type.Literal('integrity-untracked-files-refresh'),
    Type.Literal('integrity-checksum-mismatch-refresh'),
    Type.Literal('integrity-missing-files-delete-all'),
    Type.Literal('integrity-untracked-files-delete-all'),
    Type.Literal('integrity-checksum-mismatch-delete-all'),
  ],
  { ref: 'ManualJobName', description: 'Manual job name' },
)

export type ManualJobName = Static<typeof ManualJobNameSchema>

export const JobCreateDtoSchema = Type.Object(
  { name: ManualJobNameSchema },
  { ref: 'JobCreateDto' },
)

export type JobCreateDto = Static<typeof JobCreateDtoSchema>

export const JobNameSchema = Type.Union(
  [
    Type.Literal('AssetDelete'),
    Type.Literal('AssetDeleteCheck'),
    Type.Literal('AssetDetectFacesQueueAll'),
    Type.Literal('AssetDetectFaces'),
    Type.Literal('AssetDetectDuplicatesQueueAll'),
    Type.Literal('AssetDetectDuplicates'),
    Type.Literal('AssetEditThumbnailGeneration'),
    Type.Literal('AssetEncodeVideoQueueAll'),
    Type.Literal('AssetEncodeVideo'),
    Type.Literal('AssetEmptyTrash'),
    Type.Literal('AssetExtractMetadataQueueAll'),
    Type.Literal('AssetExtractMetadata'),
    Type.Literal('AssetFileMigration'),
    Type.Literal('AssetGenerateThumbnailsQueueAll'),
    Type.Literal('AssetGenerateThumbnails'),
    Type.Literal('AuditTableCleanup'),
    Type.Literal('AuthChallengeCleanup'),
    Type.Literal('DatabaseBackup'),
    Type.Literal('FacialRecognitionQueueAll'),
    Type.Literal('FacialRecognition'),
    Type.Literal('FileDelete'),
    Type.Literal('FileMigrationQueueAll'),
    Type.Literal('LibraryDeleteCheck'),
    Type.Literal('LibraryDelete'),
    Type.Literal('LibraryRemoveAsset'),
    Type.Literal('LibrarySyncFilesQueueAll'),
    Type.Literal('LibrarySyncFiles'),
    Type.Literal('LibraryScanQueueAll'),
    Type.Literal('HlsSessionCleanup'),
    Type.Literal('MemoryCleanup'),
    Type.Literal('MemoryGenerate'),
    Type.Literal('NotificationsCleanup'),
    Type.Literal('NotifyUserSignup'),
    Type.Literal('NotifyAlbumInvite'),
    Type.Literal('NotifyAlbumUpdate'),
    Type.Literal('UserDelete'),
    Type.Literal('UserDeleteCheck'),
    Type.Literal('UserSyncUsage'),
    Type.Literal('PersonCleanup'),
    Type.Literal('PersonFileMigration'),
    Type.Literal('PersonGenerateThumbnail'),
    Type.Literal('SessionCleanup'),
    Type.Literal('SendMail'),
    Type.Literal('SidecarQueueAll'),
    Type.Literal('SidecarCheck'),
    Type.Literal('SidecarWrite'),
    Type.Literal('SmartSearchQueueAll'),
    Type.Literal('SmartSearch'),
    Type.Literal('StorageTemplateMigration'),
    Type.Literal('StorageTemplateMigrationSingle'),
    Type.Literal('TagCleanup'),
    Type.Literal('VersionCheck'),
    Type.Literal('OcrQueueAll'),
    Type.Literal('Ocr'),
    Type.Literal('WorkflowAssetTrigger'),
    Type.Literal('IntegrityUntrackedFilesQueueAll'),
    Type.Literal('IntegrityUntrackedFiles'),
    Type.Literal('IntegrityUntrackedRefresh'),
    Type.Literal('IntegrityMissingFilesQueueAll'),
    Type.Literal('IntegrityMissingFiles'),
    Type.Literal('IntegrityMissingFilesRefresh'),
    Type.Literal('IntegrityChecksumFiles'),
    Type.Literal('IntegrityChecksumFilesRefresh'),
    Type.Literal('IntegrityDeleteReportType'),
    Type.Literal('IntegrityDeleteReports'),
  ],
  { ref: 'JobName', description: 'Job name' },
)

export type JobName = Static<typeof JobNameSchema>

export const LibraryResponseDtoSchema = Type.Object(
  {
    assetCount: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of assets',
    }),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    exclusionPatterns: Type.Array(Type.String(), { description: 'Exclusion patterns' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Library ID',
    }),
    importPaths: Type.Array(Type.String(), { description: 'Import paths' }),
    name: Type.String({ description: 'Library name' }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
    refreshedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Last refresh date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'LibraryResponseDto' },
)

export type LibraryResponseDto = Static<typeof LibraryResponseDtoSchema>

export const LibraryStatsResponseDtoSchema = Type.Object(
  {
    photos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of photos',
    }),
    total: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of assets',
    }),
    usage: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Storage usage in bytes',
    }),
    videos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of videos',
    }),
  },
  { ref: 'LibraryStatsResponseDto' },
)

export type LibraryStatsResponseDto = Static<typeof LibraryStatsResponseDtoSchema>

export const LicenseKeyDtoSchema = Type.Object(
  {
    activationKey: Type.String({ description: 'Activation key' }),
    licenseKey: Type.String({
      pattern: '^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$',
      description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
    }),
  },
  { ref: 'LicenseKeyDto' },
)

export type LicenseKeyDto = Static<typeof LicenseKeyDtoSchema>

export const UserLicenseSchema = Type.Object(
  {
    activatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Activation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    activationKey: Type.String({ description: 'Activation key' }),
    licenseKey: Type.String({
      pattern: '^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$',
      description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
    }),
  },
  { ref: 'UserLicense' },
)

export type UserLicense = Static<typeof UserLicenseSchema>

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDto = Static<typeof LicenseResponseDtoSchema>

export const LoginCredentialDtoSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
      examples: ['testuser@email.com'],
    }),
    password: Type.String({ description: 'User password', examples: ['password'] }),
  },
  { ref: 'LoginCredentialDto' },
)

export type LoginCredentialDto = Static<typeof LoginCredentialDtoSchema>

export const LoginResponseDtoSchema = Type.Object(
  {
    accessToken: Type.String({ description: 'Access token' }),
    isAdmin: Type.Boolean({ description: 'Is admin user' }),
    isOnboarded: Type.Boolean({ description: 'Is onboarded' }),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    profileImagePath: Type.Union([Type.String({ description: 'Profile image path' }), Type.Null()]),
    shouldChangePassword: Type.Boolean({ description: 'Should change password' }),
    userEmail: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'LoginResponseDto' },
)

export type LoginResponseDto = Static<typeof LoginResponseDtoSchema>

export const LogoutResponseDtoSchema = Type.Object(
  {
    redirectUri: Type.String({ description: 'Redirect URI' }),
    successful: Type.Boolean({ description: 'Logout successful' }),
  },
  { ref: 'LogoutResponseDto' },
)

export type LogoutResponseDto = Static<typeof LogoutResponseDtoSchema>

export const MaintenanceActionSchema = Type.Union(
  [
    Type.Literal('start'),
    Type.Literal('end'),
    Type.Literal('select_database_restore'),
    Type.Literal('restore_database'),
    Type.Literal('rollback'),
  ],
  { ref: 'MaintenanceAction', description: 'Maintenance action' },
)

export type MaintenanceAction = Static<typeof MaintenanceActionSchema>

export const MaintenanceAuthDtoSchema = Type.Object(
  { username: Type.String({ description: 'Maintenance username' }) },
  { ref: 'MaintenanceAuthDto' },
)

export type MaintenanceAuthDto = Static<typeof MaintenanceAuthDtoSchema>

export const StorageFolderSchema = Type.Union(
  [
    Type.Literal('encoded-video'),
    Type.Literal('library'),
    Type.Literal('upload'),
    Type.Literal('profile'),
    Type.Literal('thumbs'),
    Type.Literal('backups'),
  ],
  { ref: 'StorageFolder', description: 'Storage folder' },
)

export type StorageFolder = Static<typeof StorageFolderSchema>

export const MaintenanceDetectInstallStorageFolderDtoSchema = Type.Object(
  {
    files: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of files in the folder',
    }),
    folder: StorageFolderSchema,
    readable: Type.Boolean({ description: 'Whether the folder is readable' }),
    writable: Type.Boolean({ description: 'Whether the folder is writable' }),
  },
  { ref: 'MaintenanceDetectInstallStorageFolderDto' },
)

export type MaintenanceDetectInstallStorageFolderDto = Static<
  typeof MaintenanceDetectInstallStorageFolderDtoSchema
>

export const MaintenanceDetectInstallResponseDtoSchema = Type.Object(
  { storage: Type.Array(MaintenanceDetectInstallStorageFolderDtoSchema) },
  { ref: 'MaintenanceDetectInstallResponseDto' },
)

export type MaintenanceDetectInstallResponseDto = Static<
  typeof MaintenanceDetectInstallResponseDtoSchema
>

export const MaintenanceLoginDtoSchema = Type.Object(
  { token: Type.Optional(Type.String({ description: 'Maintenance token' })) },
  { ref: 'MaintenanceLoginDto' },
)

export type MaintenanceLoginDto = Static<typeof MaintenanceLoginDtoSchema>

export const MaintenanceStatusResponseDtoSchema = Type.Object(
  {
    action: MaintenanceActionSchema,
    active: Type.Boolean(),
    error: Type.Optional(Type.String()),
    futoBackupsJobId: Type.Optional(Type.String({ description: 'FUTO Backups job ID' })),
    progress: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    task: Type.Optional(Type.String()),
  },
  { ref: 'MaintenanceStatusResponseDto' },
)

export type MaintenanceStatusResponseDto = Static<typeof MaintenanceStatusResponseDtoSchema>

export const MapMarkerResponseDtoSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'City name' }), Type.Null()]),
    country: Type.Union([Type.String({ description: 'Country name' }), Type.Null()]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    lat: Type.Number({ description: 'Latitude' }),
    lon: Type.Number({ description: 'Longitude' }),
    state: Type.Union([Type.String({ description: 'State/Province name' }), Type.Null()]),
  },
  { ref: 'MapMarkerResponseDto' },
)

export type MapMarkerResponseDto = Static<typeof MapMarkerResponseDtoSchema>

export const MapReverseGeocodeResponseDtoSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'City name' }), Type.Null()]),
    country: Type.Union([Type.String({ description: 'Country name' }), Type.Null()]),
    state: Type.Union([Type.String({ description: 'State/Province name' }), Type.Null()]),
  },
  { ref: 'MapReverseGeocodeResponseDto' },
)

export type MapReverseGeocodeResponseDto = Static<typeof MapReverseGeocodeResponseDtoSchema>

export const MemoriesResponseSchema = Type.Object(
  {
    duration: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Memory duration in seconds',
    }),
    enabled: Type.Boolean({ description: 'Whether memories are enabled' }),
    sidebarWeb: Type.Boolean({ description: 'Whether memories appear in web sidebar' }),
  },
  { ref: 'MemoriesResponse' },
)

export type MemoriesResponse = Static<typeof MemoriesResponseSchema>

export const MemoriesUpdateSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Memory duration in seconds',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Whether memories are enabled' })),
    sidebarWeb: Type.Optional(
      Type.Boolean({ description: 'Whether memories appear in web sidebar' }),
    ),
  },
  { ref: 'MemoriesUpdate' },
)

export type MemoriesUpdate = Static<typeof MemoriesUpdateSchema>

export const MemoryDataDtoSchema = Type.Object(
  {
    personId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Person ID (birthday memories)',
      }),
    ),
    personName: Type.Optional(
      Type.String({
        description: 'Name of the person when the memory was created (birthday memories)',
      }),
    ),
    year: Type.Integer({ minimum: 1000, maximum: 9999, description: 'Year of the memory' }),
  },
  { ref: 'MemoryDataDto' },
)

export type MemoryDataDto = Static<typeof MemoryDataDtoSchema>

export const MemoryTypeSchema = Type.Union(
  [Type.Literal('on_this_day'), Type.Literal('birthday')],
  { ref: 'MemoryType', description: 'Memory type' },
)

export type MemoryType = Static<typeof MemoryTypeSchema>

export const MemoryCreateDtoSchema = Type.Object(
  {
    assetIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Asset IDs to associate with memory' },
      ),
    ),
    data: MemoryDataDtoSchema,
    hideAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory should be hidden',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    isSaved: Type.Optional(Type.Boolean({ description: 'Is memory saved' })),
    memoryAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Memory date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    seenAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory was seen',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    showAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory should be shown',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    type: MemoryTypeSchema,
  },
  { ref: 'MemoryCreateDto' },
)

export type MemoryCreateDto = Static<typeof MemoryCreateDtoSchema>

export const MemoryResponseDtoSchema = Type.Object(
  {
    assets: Type.Array(AssetResponseDtoSchema),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    data: MemoryDataDtoSchema,
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deletion date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    hideAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory should be hidden',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
    isSaved: Type.Boolean({ description: 'Is memory saved' }),
    memoryAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Memory date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
    seenAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory was seen',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    showAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory should be shown',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    type: MemoryTypeSchema,
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'MemoryResponseDto' },
)

export type MemoryResponseDto = Static<typeof MemoryResponseDtoSchema>

export const MemorySearchOrderSchema = Type.Union(
  [Type.Literal('asc'), Type.Literal('desc'), Type.Literal('random')],
  { ref: 'MemorySearchOrder', description: 'Sort order' },
)

export type MemorySearchOrder = Static<typeof MemorySearchOrderSchema>

export const MemoryStatisticsResponseDtoSchema = Type.Object(
  {
    total: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of memories',
    }),
  },
  { ref: 'MemoryStatisticsResponseDto' },
)

export type MemoryStatisticsResponseDto = Static<typeof MemoryStatisticsResponseDtoSchema>

export const MemoryTypeV1Schema = Type.Literal('on_this_day', { ref: 'MemoryTypeV1' })

export type MemoryTypeV1 = Static<typeof MemoryTypeV1Schema>

export const MemoryUpdateDtoSchema = Type.Object(
  {
    isSaved: Type.Optional(Type.Boolean({ description: 'Is memory saved' })),
    memoryAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Memory date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    seenAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when memory was seen',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
  },
  { ref: 'MemoryUpdateDto' },
)

export type MemoryUpdateDto = Static<typeof MemoryUpdateDtoSchema>

export const MergePersonDtoSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Person IDs to merge' },
    ),
  },
  { ref: 'MergePersonDto' },
)

export type MergePersonDto = Static<typeof MergePersonDtoSchema>

export const StringFilterSchema = Type.Object(
  {
    eq: Type.Optional(Type.String()),
    in: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
    ne: Type.Optional(Type.String()),
    notIn: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
  },
  { ref: 'StringFilter' },
)

export type StringFilter = Static<typeof StringFilterSchema>

export const StringFilterNullableSchema = Type.Object(
  {
    eq: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    in: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
    ne: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notIn: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
  },
  { ref: 'StringFilterNullable' },
)

export type StringFilterNullable = Static<typeof StringFilterNullableSchema>

export const StringPatternFilterSchema = Type.Object(
  {
    endsWith: Type.Optional(Type.String({ minLength: 1 })),
    eq: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    in: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
    like: Type.Optional(Type.String({ minLength: 1 })),
    ne: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notIn: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
    notLike: Type.Optional(Type.String({ minLength: 1 })),
    startsWith: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'StringPatternFilter' },
)

export type StringPatternFilter = Static<typeof StringPatternFilterSchema>

export const NumberFilterSchema = Type.Object(
  {
    eq: Type.Optional(Type.Number()),
    gt: Type.Optional(Type.Number()),
    gte: Type.Optional(Type.Number()),
    in: Type.Optional(Type.Array(Type.Number(), { minItems: 1 })),
    lt: Type.Optional(Type.Number()),
    lte: Type.Optional(Type.Number()),
    ne: Type.Optional(Type.Number()),
    notIn: Type.Optional(Type.Array(Type.Number(), { minItems: 1 })),
  },
  { ref: 'NumberFilter' },
)

export type NumberFilter = Static<typeof NumberFilterSchema>

export const StringSimilarityFilterSchema = Type.Object(
  { matches: Type.String({ minLength: 1 }) },
  { ref: 'StringSimilarityFilter' },
)

export type StringSimilarityFilter = Static<typeof StringSimilarityFilterSchema>

export const NumberFilterNullableSchema = Type.Object(
  {
    eq: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    gt: Type.Optional(Type.Number()),
    gte: Type.Optional(Type.Number()),
    in: Type.Optional(Type.Array(Type.Number(), { minItems: 1 })),
    lt: Type.Optional(Type.Number()),
    lte: Type.Optional(Type.Number()),
    ne: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    notIn: Type.Optional(Type.Array(Type.Number(), { minItems: 1 })),
  },
  { ref: 'NumberFilterNullable' },
)

export type NumberFilterNullable = Static<typeof NumberFilterNullableSchema>

export const SearchFilterBranchSchema = Type.Object(
  {
    albumIds: Type.Optional(IdsFilterSchema),
    checksum: Type.Optional(StringFilterSchema),
    city: Type.Optional(StringFilterNullableSchema),
    country: Type.Optional(StringFilterNullableSchema),
    createdAt: Type.Optional(DateFilterSchema),
    description: Type.Optional(StringPatternFilterSchema),
    encodedVideoPath: Type.Optional(StringFilterSchema),
    fileSizeInBytes: Type.Optional(NumberFilterSchema),
    hasAlbums: Type.Optional(BoolFilterSchema),
    hasPeople: Type.Optional(BoolFilterSchema),
    hasTags: Type.Optional(BoolFilterSchema),
    id: Type.Optional(IdFilterSchema),
    isEncoded: Type.Optional(BoolFilterSchema),
    isFavorite: Type.Optional(BoolFilterSchema),
    isMotion: Type.Optional(BoolFilterSchema),
    isOffline: Type.Optional(BoolFilterSchema),
    lensModel: Type.Optional(StringFilterNullableSchema),
    libraryId: Type.Optional(IdFilterNullableSchema),
    make: Type.Optional(StringFilterNullableSchema),
    model: Type.Optional(StringFilterNullableSchema),
    ocr: Type.Optional(StringSimilarityFilterSchema),
    originalFileName: Type.Optional(StringPatternFilterSchema),
    originalPath: Type.Optional(StringPatternFilterSchema),
    personIds: Type.Optional(IdsFilterSchema),
    rating: Type.Optional(NumberFilterNullableSchema),
    state: Type.Optional(StringFilterNullableSchema),
    tagIds: Type.Optional(IdsFilterSchema),
    takenAt: Type.Optional(DateFilterSchema),
    trashedAt: Type.Optional(DateFilterNullableSchema),
    type: Type.Optional(EnumFilterAssetTypeSchema),
    updatedAt: Type.Optional(DateFilterSchema),
    visibility: Type.Optional(EnumFilterAssetVisibilitySchema),
  },
  { ref: 'SearchFilterBranch', additionalProperties: false },
)

export type SearchFilterBranch = Static<typeof SearchFilterBranchSchema>

export const SearchFilterSchema = Type.Object(
  {
    albumIds: Type.Optional(IdsFilterSchema),
    checksum: Type.Optional(StringFilterSchema),
    city: Type.Optional(StringFilterNullableSchema),
    country: Type.Optional(StringFilterNullableSchema),
    createdAt: Type.Optional(DateFilterSchema),
    description: Type.Optional(StringPatternFilterSchema),
    encodedVideoPath: Type.Optional(StringFilterSchema),
    fileSizeInBytes: Type.Optional(NumberFilterSchema),
    hasAlbums: Type.Optional(BoolFilterSchema),
    hasPeople: Type.Optional(BoolFilterSchema),
    hasTags: Type.Optional(BoolFilterSchema),
    id: Type.Optional(IdFilterSchema),
    isEncoded: Type.Optional(BoolFilterSchema),
    isFavorite: Type.Optional(BoolFilterSchema),
    isMotion: Type.Optional(BoolFilterSchema),
    isOffline: Type.Optional(BoolFilterSchema),
    lensModel: Type.Optional(StringFilterNullableSchema),
    libraryId: Type.Optional(IdFilterNullableSchema),
    make: Type.Optional(StringFilterNullableSchema),
    model: Type.Optional(StringFilterNullableSchema),
    ocr: Type.Optional(StringSimilarityFilterSchema),
    or: Type.Optional(Type.Array(SearchFilterBranchSchema, { minItems: 1 })),
    originalFileName: Type.Optional(StringPatternFilterSchema),
    originalPath: Type.Optional(StringPatternFilterSchema),
    personIds: Type.Optional(IdsFilterSchema),
    rating: Type.Optional(NumberFilterNullableSchema),
    state: Type.Optional(StringFilterNullableSchema),
    tagIds: Type.Optional(IdsFilterSchema),
    takenAt: Type.Optional(DateFilterSchema),
    trashedAt: Type.Optional(DateFilterNullableSchema),
    type: Type.Optional(EnumFilterAssetTypeSchema),
    updatedAt: Type.Optional(DateFilterSchema),
    visibility: Type.Optional(EnumFilterAssetVisibilitySchema),
  },
  { ref: 'SearchFilter', additionalProperties: false },
)

export type SearchFilter = Static<typeof SearchFilterSchema>

export const SearchOrderFieldSchema = Type.Union(
  [
    Type.Literal('fileCreatedAt'),
    Type.Literal('localDateTime'),
    Type.Literal('fileSizeInBytes'),
    Type.Literal('rating'),
  ],
  { ref: 'SearchOrderField' },
)

export type SearchOrderField = Static<typeof SearchOrderFieldSchema>

export const SearchOrderSchema = Type.Object(
  {
    direction: Type.Optional(Type.Intersect([AssetOrderSchema], { default: 'desc' })),
    field: Type.Optional(Type.Intersect([SearchOrderFieldSchema], { default: 'fileCreatedAt' })),
  },
  { ref: 'SearchOrder' },
)

export type SearchOrder = Static<typeof SearchOrderSchema>

export const MetadataSearchDtoSchema = Type.Object(
  {
    albumIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by album IDs', deprecated: true },
      ),
    ),
    checksum: Type.Optional(
      Type.String({ description: 'Filter by file checksum', deprecated: true }),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by city name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by country name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    createdAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    createdBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    cursor: Type.Optional(
      Type.String({ minLength: 1, description: 'Cursor for the next page of results' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Filter by description text', deprecated: true }),
    ),
    encodedVideoPath: Type.Optional(
      Type.String({ description: 'Filter by encoded video file path', deprecated: true }),
    ),
    filter: Type.Optional(SearchFilterSchema),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Filter by asset ID',
        deprecated: true,
      }),
    ),
    isEncoded: Type.Optional(
      Type.Boolean({ description: 'Filter by encoded status', deprecated: true }),
    ),
    isFavorite: Type.Optional(
      Type.Boolean({ description: 'Filter by favorite status', deprecated: true }),
    ),
    isMotion: Type.Optional(
      Type.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
    ),
    isNotInAlbum: Type.Optional(
      Type.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
    ),
    isOffline: Type.Optional(
      Type.Boolean({ description: 'Filter by offline status', deprecated: true }),
    ),
    lensModel: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by lens model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    libraryId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Library ID to filter by',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    make: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera make', deprecated: true }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    ocr: Type.Optional(
      Type.String({ description: 'Filter by OCR text content', deprecated: true }),
    ),
    order: Type.Optional(AssetOrderSchema),
    orderBy: Type.Optional(SearchOrderSchema),
    originalFileName: Type.Optional(
      Type.String({ description: 'Filter by original file name', deprecated: true }),
    ),
    originalPath: Type.Optional(
      Type.String({ description: 'Filter by original file path', deprecated: true }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Page number',
        deprecated: true,
      }),
    ),
    personIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by person IDs', deprecated: true },
      ),
    ),
    previewPath: Type.Optional(
      Type.String({ description: 'Filter by preview file path', deprecated: true }),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description: 'Filter by rating [1-5], or null for unrated',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results to return',
        default: 250,
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by state/province name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    tagIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          { description: 'Filter by tag IDs', deprecated: true },
        ),
        Type.Null(),
      ]),
    ),
    takenAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    takenBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    thumbnailPath: Type.Optional(
      Type.String({ description: 'Filter by thumbnail file path', deprecated: true }),
    ),
    trashedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    type: Type.Optional(AssetTypeEnumSchema),
    updatedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    updatedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    visibility: Type.Optional(AssetVisibilitySchema),
    withDeleted: Type.Optional(
      Type.Boolean({ description: 'Include deleted assets', deprecated: true }),
    ),
    withExif: Type.Optional(Type.Boolean({ description: 'Include EXIF data in response' })),
    withPeople: Type.Optional(Type.Boolean({ description: 'Include people data in response' })),
    withStacked: Type.Optional(Type.Boolean({ description: 'Include stacked assets' })),
  },
  { ref: 'MetadataSearchDto' },
)

export type MetadataSearchDto = Static<typeof MetadataSearchDtoSchema>

export const NotificationLevelSchema = Type.Union(
  [Type.Literal('success'), Type.Literal('error'), Type.Literal('warning'), Type.Literal('info')],
  { ref: 'NotificationLevel', description: 'Notification level' },
)

export type NotificationLevel = Static<typeof NotificationLevelSchema>

export const NotificationTypeSchema = Type.Union(
  [
    Type.Literal('JobFailed'),
    Type.Literal('BackupFailed'),
    Type.Literal('SystemMessage'),
    Type.Literal('AlbumInvite'),
    Type.Literal('AlbumUpdate'),
    Type.Literal('ClusterGroupRequest'),
    Type.Literal('Custom'),
  ],
  { ref: 'NotificationType', description: 'Notification type' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const NotificationCreateDtoSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description: 'Additional notification data',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Notification description' }), Type.Null()]),
    ),
    level: Type.Optional(NotificationLevelSchema),
    readAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          description: 'Date when notification was read',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    title: Type.String({ description: 'Notification title' }),
    type: Type.Optional(NotificationTypeSchema),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID to send notification to',
    }),
  },
  { ref: 'NotificationCreateDto' },
)

export type NotificationCreateDto = Static<typeof NotificationCreateDtoSchema>

export const NotificationDeleteAllDtoSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 1, description: 'Notification IDs to delete' },
    ),
  },
  { ref: 'NotificationDeleteAllDto' },
)

export type NotificationDeleteAllDto = Static<typeof NotificationDeleteAllDtoSchema>

export const NotificationDtoSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    data: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description: 'Additional notification data',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Notification description' })),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Notification ID',
    }),
    level: NotificationLevelSchema,
    readAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date when notification was read',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    title: Type.String({ description: 'Notification title' }),
    type: NotificationTypeSchema,
  },
  { ref: 'NotificationDto' },
)

export type NotificationDto = Static<typeof NotificationDtoSchema>

export const NotificationUpdateAllDtoSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 1, description: 'Notification IDs to update' },
    ),
    readAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          description: 'Date when notifications were read',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NotificationUpdateAllDto' },
)

export type NotificationUpdateAllDto = Static<typeof NotificationUpdateAllDtoSchema>

export const NotificationUpdateDtoSchema = Type.Object(
  {
    readAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          description: 'Date when notification was read',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NotificationUpdateDto' },
)

export type NotificationUpdateDto = Static<typeof NotificationUpdateDtoSchema>

export const OAuthAuthorizeResponseDtoSchema = Type.Object(
  { url: Type.String({ description: 'OAuth authorization URL' }) },
  { ref: 'OAuthAuthorizeResponseDto' },
)

export type OAuthAuthorizeResponseDto = Static<typeof OAuthAuthorizeResponseDtoSchema>

export const OAuthBackchannelLogoutDtoSchema = Type.Object(
  { logout_token: Type.String({ description: 'OAuth logout token' }) },
  { ref: 'OAuthBackchannelLogoutDto' },
)

export type OAuthBackchannelLogoutDto = Static<typeof OAuthBackchannelLogoutDtoSchema>

export const OAuthCallbackDtoSchema = Type.Object(
  {
    codeVerifier: Type.Optional(Type.String({ description: 'OAuth code verifier (PKCE)' })),
    state: Type.Optional(Type.String({ description: 'OAuth state parameter' })),
    url: Type.String({ minLength: 1, description: 'OAuth callback URL' }),
  },
  { ref: 'OAuthCallbackDto' },
)

export type OAuthCallbackDto = Static<typeof OAuthCallbackDtoSchema>

export const OAuthConfigDtoSchema = Type.Object(
  {
    codeChallenge: Type.Optional(Type.String({ description: 'OAuth code challenge (PKCE)' })),
    redirectUri: Type.String({ description: 'OAuth redirect URI' }),
    state: Type.Optional(Type.String({ description: 'OAuth state parameter' })),
  },
  { ref: 'OAuthConfigDto' },
)

export type OAuthConfigDto = Static<typeof OAuthConfigDtoSchema>

export const OnboardingDtoSchema = Type.Object(
  { isOnboarded: Type.Boolean({ description: 'Is user onboarded' }) },
  { ref: 'OnboardingDto' },
)

export type OnboardingDto = Static<typeof OnboardingDtoSchema>

export const OnboardingResponseDtoSchema = Type.Object(
  { isOnboarded: Type.Boolean({ description: 'Is user onboarded' }) },
  { ref: 'OnboardingResponseDto' },
)

export type OnboardingResponseDto = Static<typeof OnboardingResponseDtoSchema>

export const PartnerCreateDtoSchema = Type.Object(
  {
    sharedWithId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID to share with',
    }),
  },
  { ref: 'PartnerCreateDto' },
)

export type PartnerCreateDto = Static<typeof PartnerCreateDtoSchema>

export const PartnerDirectionSchema = Type.Union(
  [Type.Literal('shared-by'), Type.Literal('shared-with')],
  { ref: 'PartnerDirection', description: 'Partner direction' },
)

export type PartnerDirection = Static<typeof PartnerDirectionSchema>

export const PartnerResponseDtoSchema = Type.Object(
  {
    avatarColor: UserAvatarColorSchema,
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    inTimeline: Type.Optional(Type.Boolean({ description: 'Show in timeline' })),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    profileChangedAt: Type.String({ format: 'date-time', description: 'Profile change date' }),
    profileImagePath: Type.Union([Type.String({ description: 'Profile image path' }), Type.Null()]),
  },
  { ref: 'PartnerResponseDto', description: 'Partner response' },
)

export type PartnerResponseDto = Static<typeof PartnerResponseDtoSchema>

export const PartnerUpdateDtoSchema = Type.Object(
  { inTimeline: Type.Boolean({ description: 'Show partner assets in timeline' }) },
  { ref: 'PartnerUpdateDto' },
)

export type PartnerUpdateDto = Static<typeof PartnerUpdateDtoSchema>

export const PasskeyAuthenticationFinishDtoSchema = Type.Object(
  {
    response: Type.Object(
      {
        id: Type.String({
          pattern: '^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$',
          description: 'Credential ID',
        }),
        response: Type.Object(
          {
            userHandle: Type.Optional(
              Type.String({
                pattern: '^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$',
                description: 'User handle',
              }),
            ),
          },
          { additionalProperties: Type.Any() },
        ),
      },
      {
        additionalProperties: Type.Any(),
        description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
      },
    ),
  },
  { ref: 'PasskeyAuthenticationFinishDto' },
)

export type PasskeyAuthenticationFinishDto = Static<typeof PasskeyAuthenticationFinishDtoSchema>

export const PasskeyAuthenticationOptionsDtoSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'PasskeyAuthenticationOptionsDto',
  propertyNames: Type.String(),
  description: "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
})

export type PasskeyAuthenticationOptionsDto = Static<typeof PasskeyAuthenticationOptionsDtoSchema>

export const PasskeyRegistrationFinishDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Passkey name' })),
    response: Type.Any({
      description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
    }),
  },
  { ref: 'PasskeyRegistrationFinishDto' },
)

export type PasskeyRegistrationFinishDto = Static<typeof PasskeyRegistrationFinishDtoSchema>

export const PasskeyRegistrationOptionsDtoSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'PasskeyRegistrationOptionsDto',
  propertyNames: Type.String(),
  description: "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
})

export type PasskeyRegistrationOptionsDto = Static<typeof PasskeyRegistrationOptionsDtoSchema>

export const PasskeyResponseDtoSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Passkey ID',
    }),
    name: Type.Union([Type.String({ description: 'Passkey name' }), Type.Null()]),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    usedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Last used date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PasskeyResponseDto' },
)

export type PasskeyResponseDto = Static<typeof PasskeyResponseDtoSchema>

export const PasskeyUpdateDtoSchema = Type.Object(
  { name: Type.Union([Type.String({ minLength: 1, description: 'Passkey name' }), Type.Null()]) },
  { ref: 'PasskeyUpdateDto' },
)

export type PasskeyUpdateDto = Static<typeof PasskeyUpdateDtoSchema>

export const PeopleDeleteDtoSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'IDs to process' },
    ),
    userId: Type.Optional(Type.String()),
  },
  { ref: 'PeopleDeleteDto' },
)

export type PeopleDeleteDto = Static<typeof PeopleDeleteDtoSchema>

export const PersonUpdateStrategySchema = Type.Union(
  [Type.Literal('self'), Type.Literal('everyone')],
  {
    ref: 'PersonUpdateStrategy',
    description: 'Which person records to update when editing a person',
  },
)

export type PersonUpdateStrategy = Static<typeof PersonUpdateStrategySchema>

export const PeopleResponseSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether people are enabled' }),
    minimumFaces: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9007199254740991, description: 'People face threshold' }),
    ),
    sidebarWeb: Type.Boolean({ description: 'Whether people appear in web sidebar' }),
    updateStrategy: PersonUpdateStrategySchema,
  },
  { ref: 'PeopleResponse' },
)

export type PeopleResponse = Static<typeof PeopleResponseSchema>

export const PeopleResponseDtoSchema = Type.Object(
  {
    hasNextPage: Type.Optional(Type.Boolean({ description: 'Whether there are more pages' })),
    hidden: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of hidden people',
    }),
    people: Type.Array(PersonResponseDtoSchema),
    total: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of people',
    }),
  },
  { ref: 'PeopleResponseDto', description: 'People response' },
)

export type PeopleResponseDto = Static<typeof PeopleResponseDtoSchema>

export const PeopleUpdateSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether people are enabled' })),
    minimumFaces: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9007199254740991, description: 'People face threshold' }),
    ),
    sidebarWeb: Type.Optional(
      Type.Boolean({ description: 'Whether people appear in web sidebar' }),
    ),
    updateStrategy: Type.Optional(PersonUpdateStrategySchema),
  },
  { ref: 'PeopleUpdate' },
)

export type PeopleUpdate = Static<typeof PeopleUpdateSchema>

export const PeopleUpdateItemSchema = Type.Object(
  {
    birthDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
          description: 'Person date of birth',
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
          description: 'Person color (hex)',
        }),
        Type.Null(),
      ]),
    ),
    featureFaceAssetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID used for feature face thumbnail',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    isHidden: Type.Optional(Type.Boolean({ description: 'Person visibility (hidden)' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Person name' }), Type.Null()])),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        description: 'Restrict the update to the person record of this User ID',
      }),
    ),
  },
  { ref: 'PeopleUpdateItem' },
)

export type PeopleUpdateItem = Static<typeof PeopleUpdateItemSchema>

export const PeopleUpdateDtoSchema = Type.Object(
  { people: Type.Array(PeopleUpdateItemSchema, { description: 'People to update' }) },
  { ref: 'PeopleUpdateDto' },
)

export type PeopleUpdateDto = Static<typeof PeopleUpdateDtoSchema>

export const PeopleUsersUpsertTypeSchema = Type.Literal('everyone', {
  ref: 'PeopleUsersUpsertType',
  description: 'Which people to update when personIds is omitted',
})

export type PeopleUsersUpsertType = Static<typeof PeopleUsersUpsertTypeSchema>

export const PeopleUsersUpsertDtoSchema = Type.Object(
  {
    personIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        }),
        { description: 'Person IDs, required when type is omitted' },
      ),
    ),
    role: PersonUserRoleSchema,
    sharedWithIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
      { description: 'User IDs that should be given access to the person' },
    ),
    type: Type.Optional(PeopleUsersUpsertTypeSchema),
  },
  { ref: 'PeopleUsersUpsertDto' },
)

export type PeopleUsersUpsertDto = Static<typeof PeopleUsersUpsertDtoSchema>

export const PersonCreateDtoSchema = Type.Object(
  {
    birthDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
          description: 'Person date of birth',
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
          description: 'Person color (hex)',
        }),
        Type.Null(),
      ]),
    ),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    isHidden: Type.Optional(Type.Boolean({ description: 'Person visibility (hidden)' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Person name' }), Type.Null()])),
  },
  { ref: 'PersonCreateDto' },
)

export type PersonCreateDto = Static<typeof PersonCreateDtoSchema>

export const PersonDeleteDtoSchema = Type.Optional(
  Type.Object({ userId: Type.Optional(Type.String()) }, { ref: 'PersonDeleteDto', default: {} }),
)

export type PersonDeleteDto = Static<typeof PersonDeleteDtoSchema>

export const PersonStatisticsResponseDtoSchema = Type.Object(
  {
    assets: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of assets',
    }),
  },
  { ref: 'PersonStatisticsResponseDto' },
)

export type PersonStatisticsResponseDto = Static<typeof PersonStatisticsResponseDtoSchema>

export const PersonUpdateDtoSchema = Type.Object(
  {
    birthDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
          description: 'Person date of birth',
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
          description: 'Person color (hex)',
        }),
        Type.Null(),
      ]),
    ),
    featureFaceAssetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID used for feature face thumbnail',
      }),
    ),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    isHidden: Type.Optional(Type.Boolean({ description: 'Person visibility (hidden)' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Person name' }), Type.Null()])),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        description: 'Restrict the update to the person record of this User ID',
      }),
    ),
  },
  { ref: 'PersonUpdateDto' },
)

export type PersonUpdateDto = Static<typeof PersonUpdateDtoSchema>

export const PersonUsersDeleteDtoSchema = Type.Array(
  Type.Object({
    personId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Person ID',
    }),
    sharedById: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        description: 'User ID of the user that gave access to the person',
      }),
    ),
    sharedWithId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that was given access to the person',
    }),
  }),
  { ref: 'PersonUsersDeleteDto' },
)

export type PersonUsersDeleteDto = Static<typeof PersonUsersDeleteDtoSchema>

export const PersonUsersResponseDtoSchema = Type.Array(
  Type.Object({
    personId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'Person ID',
    }),
    role: PersonUserRoleSchema,
    sharedBy: UserResponseDtoSchema,
    sharedById: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that gave access to this person',
    }),
    sharedWith: UserResponseDtoSchema,
    sharedWithId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      description: 'User ID of the user that was given access to this person',
    }),
  }),
  { ref: 'PersonUsersResponseDto' },
)

export type PersonUsersResponseDto = Static<typeof PersonUsersResponseDtoSchema>

export const PinCodeChangeDtoSchema = Type.Object(
  {
    newPinCode: Type.String({ pattern: '^\\d{6}$', description: 'New PIN code (4-6 digits)' }),
    password: Type.Optional(
      Type.String({
        description: 'User password (required if PIN code is not provided)',
        examples: ['password'],
      }),
    ),
    pinCode: Type.Optional(
      Type.String({
        pattern: '^\\d{6}$',
        description: 'New PIN code (4-6 digits)',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'PinCodeChangeDto' },
)

export type PinCodeChangeDto = Static<typeof PinCodeChangeDtoSchema>

export const PinCodeResetDtoSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description: 'User password (required if PIN code is not provided)',
        examples: ['password'],
      }),
    ),
    pinCode: Type.Optional(
      Type.String({
        pattern: '^\\d{6}$',
        description: 'New PIN code (4-6 digits)',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'PinCodeResetDto' },
)

export type PinCodeResetDto = Static<typeof PinCodeResetDtoSchema>

export const PinCodeSetupDtoSchema = Type.Object(
  {
    pinCode: Type.String({
      pattern: '^\\d{6}$',
      description: 'PIN code (4-6 digits)',
      examples: ['123456'],
    }),
  },
  { ref: 'PinCodeSetupDto' },
)

export type PinCodeSetupDto = Static<typeof PinCodeSetupDtoSchema>

export const PlacesResponseDtoSchema = Type.Object(
  {
    admin1name: Type.Optional(
      Type.String({ description: 'Administrative level 1 name (state/province)' }),
    ),
    admin2name: Type.Optional(
      Type.String({ description: 'Administrative level 2 name (county/district)' }),
    ),
    latitude: Type.Number({ description: 'Latitude coordinate' }),
    longitude: Type.Number({ description: 'Longitude coordinate' }),
    name: Type.String({ description: 'Place name' }),
  },
  { ref: 'PlacesResponseDto' },
)

export type PlacesResponseDto = Static<typeof PlacesResponseDtoSchema>

export const WorkflowTypeSchema = Type.Literal('AssetV1', {
  ref: 'WorkflowType',
  description: 'Workflow type',
})

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const PluginMethodResponseDtoSchema = Type.Object(
  {
    description: Type.String({ description: 'Description' }),
    hostFunctions: Type.Boolean(),
    key: Type.String({ description: 'Key' }),
    name: Type.String({ description: 'Name' }),
    schema: Type.Optional(Type.Object({})),
    title: Type.String({ description: 'Title' }),
    types: Type.Array(WorkflowTypeSchema, { description: 'Workflow types' }),
    uiHints: Type.Array(Type.String(), { description: 'Ui hints' }),
  },
  { ref: 'PluginMethodResponseDto' },
)

export type PluginMethodResponseDto = Static<typeof PluginMethodResponseDtoSchema>

export const PluginResponseDtoSchema = Type.Object(
  {
    author: Type.String({ description: 'Plugin author' }),
    createdAt: Type.String({ description: 'Creation date' }),
    description: Type.String({ description: 'Plugin description' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Plugin ID',
    }),
    methods: Type.Array(PluginMethodResponseDtoSchema, { description: 'Plugin methods' }),
    name: Type.String({ description: 'Plugin name' }),
    title: Type.String({ description: 'Plugin title' }),
    updatedAt: Type.String({ description: 'Last update date' }),
    version: Type.String({ description: 'Plugin version' }),
  },
  { ref: 'PluginResponseDto' },
)

export type PluginResponseDto = Static<typeof PluginResponseDtoSchema>

export const PluginTemplateStepResponseDtoSchema = Type.Object(
  {
    config: Type.Union(
      [Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }), Type.Null()],
      { description: 'Step configuration' },
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Whether the step is enabled' })),
    method: Type.String({ description: 'Step plugin method' }),
  },
  { ref: 'PluginTemplateStepResponseDto' },
)

export type PluginTemplateStepResponseDto = Static<typeof PluginTemplateStepResponseDtoSchema>

export const WorkflowTriggerSchema = Type.Union(
  [
    Type.Literal('AssetCreate'),
    Type.Literal('AssetMetadataExtraction'),
    Type.Literal('AssetOcrExtraction'),
    Type.Literal('AssetTagged'),
  ],
  { ref: 'WorkflowTrigger', description: 'Plugin trigger type' },
)

export type WorkflowTrigger = Static<typeof WorkflowTriggerSchema>

export const PluginTemplateResponseDtoSchema = Type.Object(
  {
    description: Type.String({ description: 'Template description' }),
    key: Type.String({ description: 'Template key (unique across all templates)' }),
    steps: Type.Array(PluginTemplateStepResponseDtoSchema, { description: 'Workflow steps' }),
    title: Type.String({ description: 'Template title' }),
    trigger: WorkflowTriggerSchema,
    uiHints: Type.Array(Type.String(), { description: 'Ui hints, for example "smart-album"' }),
  },
  { ref: 'PluginTemplateResponseDto' },
)

export type PluginTemplateResponseDto = Static<typeof PluginTemplateResponseDtoSchema>

export const PublicConfigFFmpegRealtimeDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }) },
  { ref: 'PublicConfigFFmpegRealtimeDto' },
)

export type PublicConfigFFmpegRealtimeDto = Static<typeof PublicConfigFFmpegRealtimeDtoSchema>

export const PublicConfigFFmpegDtoSchema = Type.Object(
  { realtime: PublicConfigFFmpegRealtimeDtoSchema },
  { ref: 'PublicConfigFFmpegDto' },
)

export type PublicConfigFFmpegDto = Static<typeof PublicConfigFFmpegDtoSchema>

export const PublicConfigMapDtoSchema = Type.Object(
  {
    darkStyle: Type.String({ format: 'uri', description: 'Dark map style URL' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
    lightStyle: Type.String({ format: 'uri', description: 'Light map style URL' }),
  },
  { ref: 'PublicConfigMapDto' },
)

export type PublicConfigMapDto = Static<typeof PublicConfigMapDtoSchema>

export const PublicConfigOAuthDtoSchema = Type.Object(
  {
    autoLaunch: Type.Boolean({ description: 'Auto launch' }),
    buttonText: Type.String({ description: 'Button text' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'PublicConfigOAuthDto' },
)

export type PublicConfigOAuthDto = Static<typeof PublicConfigOAuthDtoSchema>

export const PublicConfigPasskeyDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'PublicConfigPasskeyDto' },
)

export type PublicConfigPasskeyDto = Static<typeof PublicConfigPasskeyDtoSchema>

export const PublicConfigPasswordLoginDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'PublicConfigPasswordLoginDto' },
)

export type PublicConfigPasswordLoginDto = Static<typeof PublicConfigPasswordLoginDtoSchema>

export const PublicConfigServerDtoSchema = Type.Object(
  { loginPageMessage: Type.String({ description: 'Login page message' }) },
  { ref: 'PublicConfigServerDto' },
)

export type PublicConfigServerDto = Static<typeof PublicConfigServerDtoSchema>

export const PublicConfigDtoSchema = Type.Object(
  {
    ffmpeg: PublicConfigFFmpegDtoSchema,
    map: PublicConfigMapDtoSchema,
    oauth: PublicConfigOAuthDtoSchema,
    passkey: PublicConfigPasskeyDtoSchema,
    passwordLogin: PublicConfigPasswordLoginDtoSchema,
    server: PublicConfigServerDtoSchema,
  },
  { ref: 'PublicConfigDto', description: 'Configuration properties that are visible to everyone' },
)

export type PublicConfigDto = Static<typeof PublicConfigDtoSchema>

export const PurchaseResponseSchema = Type.Object(
  {
    hideBuyButtonUntil: Type.String({ description: 'Date until which to hide buy button' }),
    showSupportBadge: Type.Boolean({ description: 'Whether to show support badge' }),
  },
  { ref: 'PurchaseResponse' },
)

export type PurchaseResponse = Static<typeof PurchaseResponseSchema>

export const PurchaseUpdateSchema = Type.Object(
  {
    hideBuyButtonUntil: Type.Optional(
      Type.String({ description: 'Date until which to hide buy button' }),
    ),
    showSupportBadge: Type.Optional(Type.Boolean({ description: 'Whether to show support badge' })),
  },
  { ref: 'PurchaseUpdate' },
)

export type PurchaseUpdate = Static<typeof PurchaseUpdateSchema>

export const QueueCommandSchema = Type.Union(
  [
    Type.Literal('start'),
    Type.Literal('pause'),
    Type.Literal('resume'),
    Type.Literal('empty'),
    Type.Literal('clear-failed'),
  ],
  { ref: 'QueueCommand', description: 'Queue command to execute' },
)

export type QueueCommand = Static<typeof QueueCommandSchema>

export const QueueCommandDtoSchema = Type.Object(
  {
    command: QueueCommandSchema,
    force: Type.Optional(
      Type.Boolean({ description: 'Force the command execution (if applicable)' }),
    ),
  },
  { ref: 'QueueCommandDto' },
)

export type QueueCommandDto = Static<typeof QueueCommandDtoSchema>

export const QueueDeleteDtoSchema = Type.Object(
  {
    failed: Type.Optional(
      Type.Boolean({ description: 'If true, will also remove failed jobs from the queue.' }),
    ),
  },
  { ref: 'QueueDeleteDto' },
)

export type QueueDeleteDto = Static<typeof QueueDeleteDtoSchema>

export const QueueJobResponseDtoSchema = Type.Object(
  {
    data: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Job data payload',
    }),
    id: Type.Optional(Type.String({ description: 'Job ID' })),
    name: JobNameSchema,
    timestamp: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Job creation timestamp',
    }),
  },
  { ref: 'QueueJobResponseDto' },
)

export type QueueJobResponseDto = Static<typeof QueueJobResponseDtoSchema>

export const QueueJobStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('failed'),
    Type.Literal('completed'),
    Type.Literal('delayed'),
    Type.Literal('waiting'),
  ],
  { ref: 'QueueJobStatus', description: 'Queue job status' },
)

export type QueueJobStatus = Static<typeof QueueJobStatusSchema>

export const QueueNameSchema = Type.Union(
  [
    Type.Literal('thumbnailGeneration'),
    Type.Literal('metadataExtraction'),
    Type.Literal('videoConversion'),
    Type.Literal('faceDetection'),
    Type.Literal('facialRecognition'),
    Type.Literal('smartSearch'),
    Type.Literal('duplicateDetection'),
    Type.Literal('backgroundTask'),
    Type.Literal('storageTemplateMigration'),
    Type.Literal('migration'),
    Type.Literal('search'),
    Type.Literal('sidecar'),
    Type.Literal('library'),
    Type.Literal('notifications'),
    Type.Literal('backupDatabase'),
    Type.Literal('ocr'),
    Type.Literal('workflow'),
    Type.Literal('integrityCheck'),
    Type.Literal('editor'),
  ],
  { ref: 'QueueName', description: 'Queue name' },
)

export type QueueName = Static<typeof QueueNameSchema>

export const QueueStatisticsDtoSchema = Type.Object(
  {
    active: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of active jobs',
    }),
    completed: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of completed jobs',
    }),
    delayed: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of delayed jobs',
    }),
    failed: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of failed jobs',
    }),
    paused: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of paused jobs',
    }),
    waiting: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of waiting jobs',
    }),
  },
  { ref: 'QueueStatisticsDto' },
)

export type QueueStatisticsDto = Static<typeof QueueStatisticsDtoSchema>

export const QueueResponseDtoSchema = Type.Object(
  {
    isPaused: Type.Boolean({ description: 'Whether the queue is paused' }),
    name: QueueNameSchema,
    statistics: QueueStatisticsDtoSchema,
  },
  { ref: 'QueueResponseDto' },
)

export type QueueResponseDto = Static<typeof QueueResponseDtoSchema>

export const QueueStatusLegacyDtoSchema = Type.Object(
  {
    isActive: Type.Boolean({
      description: 'Whether the queue is currently active (has running jobs)',
    }),
    isPaused: Type.Boolean({ description: 'Whether the queue is paused' }),
  },
  { ref: 'QueueStatusLegacyDto' },
)

export type QueueStatusLegacyDto = Static<typeof QueueStatusLegacyDtoSchema>

export const QueueResponseLegacyDtoSchema = Type.Object(
  { jobCounts: QueueStatisticsDtoSchema, queueStatus: QueueStatusLegacyDtoSchema },
  { ref: 'QueueResponseLegacyDto' },
)

export type QueueResponseLegacyDto = Static<typeof QueueResponseLegacyDtoSchema>

export const QueueUpdateDtoSchema = Type.Object(
  { isPaused: Type.Optional(Type.Boolean({ description: 'Whether to pause the queue' })) },
  { ref: 'QueueUpdateDto' },
)

export type QueueUpdateDto = Static<typeof QueueUpdateDtoSchema>

export const QueuesResponseLegacyDtoSchema = Type.Object(
  {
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
  },
  { ref: 'QueuesResponseLegacyDto' },
)

export type QueuesResponseLegacyDto = Static<typeof QueuesResponseLegacyDtoSchema>

export const RandomSearchDtoSchema = Type.Object(
  {
    albumIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by album IDs', deprecated: true },
      ),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by city name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by country name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    createdAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    createdBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    filter: Type.Optional(SearchFilterSchema),
    isEncoded: Type.Optional(
      Type.Boolean({ description: 'Filter by encoded status', deprecated: true }),
    ),
    isFavorite: Type.Optional(
      Type.Boolean({ description: 'Filter by favorite status', deprecated: true }),
    ),
    isMotion: Type.Optional(
      Type.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
    ),
    isNotInAlbum: Type.Optional(
      Type.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
    ),
    isOffline: Type.Optional(
      Type.Boolean({ description: 'Filter by offline status', deprecated: true }),
    ),
    lensModel: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by lens model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    libraryId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Library ID to filter by',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    make: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera make', deprecated: true }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    ocr: Type.Optional(
      Type.String({ description: 'Filter by OCR text content', deprecated: true }),
    ),
    personIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by person IDs', deprecated: true },
      ),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description: 'Filter by rating [1-5], or null for unrated',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results to return',
        default: 250,
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by state/province name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    tagIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          { description: 'Filter by tag IDs', deprecated: true },
        ),
        Type.Null(),
      ]),
    ),
    takenAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    takenBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    type: Type.Optional(AssetTypeEnumSchema),
    updatedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    updatedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    visibility: Type.Optional(AssetVisibilitySchema),
    withDeleted: Type.Optional(
      Type.Boolean({ description: 'Include deleted assets', deprecated: true }),
    ),
    withExif: Type.Optional(Type.Boolean({ description: 'Include EXIF data in response' })),
    withPeople: Type.Optional(Type.Boolean({ description: 'Include people data in response' })),
    withStacked: Type.Optional(Type.Boolean({ description: 'Include stacked assets' })),
  },
  { ref: 'RandomSearchDto' },
)

export type RandomSearchDto = Static<typeof RandomSearchDtoSchema>

export const RatingsResponseSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether ratings are enabled' }) },
  { ref: 'RatingsResponse' },
)

export type RatingsResponse = Static<typeof RatingsResponseSchema>

export const RatingsUpdateSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Whether ratings are enabled' })) },
  { ref: 'RatingsUpdate' },
)

export type RatingsUpdate = Static<typeof RatingsUpdateSchema>

export const ReactionLevelSchema = Type.Union([Type.Literal('album'), Type.Literal('asset')], {
  ref: 'ReactionLevel',
  description: 'Reaction level',
})

export type ReactionLevel = Static<typeof ReactionLevelSchema>

export const RecentlyAddedResponseSchema = Type.Object(
  {
    sidebarWeb: Type.Boolean({
      description: 'Whether the recently added page appears in the web sidebar',
    }),
  },
  { ref: 'RecentlyAddedResponse' },
)

export type RecentlyAddedResponse = Static<typeof RecentlyAddedResponseSchema>

export const RecentlyAddedUpdateSchema = Type.Object(
  {
    sidebarWeb: Type.Optional(
      Type.Boolean({ description: 'Whether the recently added page appears in the web sidebar' }),
    ),
  },
  { ref: 'RecentlyAddedUpdate' },
)

export type RecentlyAddedUpdate = Static<typeof RecentlyAddedUpdateSchema>

export const ServerVersionResponseDtoSchema = Type.Object(
  {
    featureLevel: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Highest feature level supported by the server, which increments independently of the release version',
    }),
    major: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Major version number',
    }),
    minor: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Minor version number',
    }),
    patch: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Patch version number',
    }),
    prerelease: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Pre-release version number',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'ServerVersionResponseDto' },
)

export type ServerVersionResponseDto = Static<typeof ServerVersionResponseDtoSchema>

export const ReleaseTypeSchema = Type.Union(
  [
    Type.Literal('major'),
    Type.Literal('premajor'),
    Type.Literal('minor'),
    Type.Literal('preminor'),
    Type.Literal('patch'),
    Type.Literal('prepatch'),
    Type.Literal('prerelease'),
  ],
  { ref: 'ReleaseType' },
)

export type ReleaseType = Static<typeof ReleaseTypeSchema>

export const ReleaseEventV1Schema = Type.Object(
  {
    checkedAt: Type.String({
      description: 'When the server last checked for a latest version. As an ISO timestamp',
    }),
    isAvailable: Type.Boolean({ description: 'Whether a new version is available' }),
    releaseVersion: ServerVersionResponseDtoSchema,
    serverVersion: ServerVersionResponseDtoSchema,
    type: Type.Union([ReleaseTypeSchema, Type.Null()], { description: 'Release type' }),
  },
  { ref: 'ReleaseEventV1' },
)

export type ReleaseEventV1 = Static<typeof ReleaseEventV1Schema>

export const ReverseGeocodingStateResponseDtoSchema = Type.Object(
  {
    lastImportFileName: Type.Union([
      Type.String({ description: 'Last import file name' }),
      Type.Null(),
    ]),
    lastUpdate: Type.Union([Type.String({ description: 'Last update timestamp' }), Type.Null()]),
  },
  { ref: 'ReverseGeocodingStateResponseDto' },
)

export type ReverseGeocodingStateResponseDto = Static<typeof ReverseGeocodingStateResponseDtoSchema>

export const SearchFacetCountResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of assets with this facet value',
    }),
    value: Type.String({ description: 'Facet value' }),
  },
  { ref: 'SearchFacetCountResponseDto' },
)

export type SearchFacetCountResponseDto = Static<typeof SearchFacetCountResponseDtoSchema>

export const SearchFacetResponseDtoSchema = Type.Object(
  {
    counts: Type.Array(SearchFacetCountResponseDtoSchema),
    fieldName: Type.String({ description: 'Facet field name' }),
  },
  { ref: 'SearchFacetResponseDto' },
)

export type SearchFacetResponseDto = Static<typeof SearchFacetResponseDtoSchema>

export const SearchAlbumResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of albums in this page',
    }),
    facets: Type.Array(SearchFacetResponseDtoSchema),
    items: Type.Array(AlbumResponseDtoSchema),
    total: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of matching albums',
    }),
  },
  { ref: 'SearchAlbumResponseDto' },
)

export type SearchAlbumResponseDto = Static<typeof SearchAlbumResponseDtoSchema>

export const SearchAssetResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of assets in this page',
    }),
    facets: Type.Array(SearchFacetResponseDtoSchema),
    items: Type.Array(AssetResponseDtoSchema),
    nextCursor: Type.Union([
      Type.String({ description: 'Cursor for the next page of results' }),
      Type.Null(),
    ]),
    nextPage: Type.Union([
      Type.String({ description: 'Next page token', deprecated: true }),
      Type.Null(),
    ]),
  },
  { ref: 'SearchAssetResponseDto' },
)

export type SearchAssetResponseDto = Static<typeof SearchAssetResponseDtoSchema>

export const SearchExploreItemSchema = Type.Object(
  { data: AssetResponseDtoSchema, value: Type.String({ description: 'Explore value' }) },
  { ref: 'SearchExploreItem' },
)

export type SearchExploreItem = Static<typeof SearchExploreItemSchema>

export const SearchExploreResponseDtoSchema = Type.Object(
  {
    fieldName: Type.String({ description: 'Explore field name' }),
    items: Type.Array(SearchExploreItemSchema),
  },
  { ref: 'SearchExploreResponseDto' },
)

export type SearchExploreResponseDto = Static<typeof SearchExploreResponseDtoSchema>

export const SearchResponseDtoSchema = Type.Object(
  { albums: SearchAlbumResponseDtoSchema, assets: SearchAssetResponseDtoSchema },
  { ref: 'SearchResponseDto' },
)

export type SearchResponseDto = Static<typeof SearchResponseDtoSchema>

export const SearchStatisticsResponseDtoSchema = Type.Object(
  {
    total: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of matching assets',
    }),
  },
  { ref: 'SearchStatisticsResponseDto' },
)

export type SearchStatisticsResponseDto = Static<typeof SearchStatisticsResponseDtoSchema>

export const SearchSuggestionTypeSchema = Type.Union(
  [
    Type.Literal('country'),
    Type.Literal('state'),
    Type.Literal('city'),
    Type.Literal('camera-make'),
    Type.Literal('camera-model'),
    Type.Literal('camera-lens-model'),
  ],
  { ref: 'SearchSuggestionType', description: 'Suggestion type' },
)

export type SearchSuggestionType = Static<typeof SearchSuggestionTypeSchema>

export const ServerAboutResponseDtoSchema = Type.Object(
  {
    build: Type.Optional(Type.String({ description: 'Build identifier' })),
    buildImage: Type.Optional(Type.String({ description: 'Build image name' })),
    buildImageUrl: Type.Optional(Type.String({ description: 'Build image URL' })),
    buildUrl: Type.Optional(Type.String({ description: 'Build URL' })),
    exiftool: Type.Optional(Type.String({ description: 'ExifTool version' })),
    ffmpeg: Type.Optional(Type.String({ description: 'FFmpeg version' })),
    imagemagick: Type.Optional(Type.String({ description: 'ImageMagick version' })),
    libvips: Type.Optional(Type.String({ description: 'libvips version' })),
    licensed: Type.Boolean({ description: 'Whether the server is licensed' }),
    nodejs: Type.Optional(Type.String({ description: 'Node.js version' })),
    repository: Type.Optional(Type.String({ description: 'Repository name' })),
    repositoryUrl: Type.Optional(Type.String({ description: 'Repository URL' })),
    sourceCommit: Type.Optional(Type.String({ description: 'Source commit hash' })),
    sourceRef: Type.Optional(Type.String({ description: 'Source reference (branch/tag)' })),
    sourceUrl: Type.Optional(Type.String({ description: 'Source URL' })),
    thirdPartyBugFeatureUrl: Type.Optional(
      Type.String({ description: 'Third-party bug/feature URL' }),
    ),
    thirdPartyDocumentationUrl: Type.Optional(
      Type.String({ description: 'Third-party documentation URL' }),
    ),
    thirdPartySourceUrl: Type.Optional(Type.String({ description: 'Third-party source URL' })),
    thirdPartySupportUrl: Type.Optional(Type.String({ description: 'Third-party support URL' })),
    version: Type.String({ description: 'Server version' }),
    versionUrl: Type.String({ description: 'URL to version information' }),
  },
  { ref: 'ServerAboutResponseDto' },
)

export type ServerAboutResponseDto = Static<typeof ServerAboutResponseDtoSchema>

export const ServerApkLinksDtoSchema = Type.Object(
  {
    arm64v8a: Type.String({ description: 'APK download link for ARM64 v8a architecture' }),
    armeabiv7a: Type.String({ description: 'APK download link for ARM EABI v7a architecture' }),
    universal: Type.String({ description: 'APK download link for universal architecture' }),
    x86_64: Type.String({ description: 'APK download link for x86_64 architecture' }),
  },
  { ref: 'ServerApkLinksDto' },
)

export type ServerApkLinksDto = Static<typeof ServerApkLinksDtoSchema>

export const ServerConfigDtoSchema = Type.Object(
  {
    externalDomain: Type.String({ description: 'External domain URL' }),
    isInitialized: Type.Boolean({ description: 'Whether the server has been initialized' }),
    isOnboarded: Type.Boolean({ description: 'Whether the admin has completed onboarding' }),
    loginPageMessage: Type.String({ description: 'Login page message' }),
    maintenanceMode: Type.Boolean({ description: 'Whether maintenance mode is active' }),
    mapDarkStyleUrl: Type.String({ description: 'Map dark style URL' }),
    mapLightStyleUrl: Type.String({ description: 'Map light style URL' }),
    minFaces: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'People min faces server default',
    }),
    oauthAccountManagementUrl: Type.Optional(
      Type.String({ description: 'OAuth account management URL', default: '' }),
    ),
    oauthButtonText: Type.String({ description: 'OAuth button text' }),
    publicUsers: Type.Boolean({ description: 'Whether public user registration is enabled' }),
    trashDays: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of days before trashed assets are permanently deleted',
    }),
    userDeleteDelay: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Delay in days before deleted users are permanently removed',
    }),
  },
  { ref: 'ServerConfigDto' },
)

export type ServerConfigDto = Static<typeof ServerConfigDtoSchema>

export const ServerFeatureLevelSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'ServerFeatureLevel', description: 'Server feature level' },
)

export type ServerFeatureLevel = Static<typeof ServerFeatureLevelSchema>

export const ServerFeaturesDtoSchema = Type.Object(
  {
    backups: Type.Boolean({ description: 'Whether the backups feature is enabled' }),
    configFile: Type.Boolean({ description: 'Whether config file is available' }),
    duplicateDetection: Type.Boolean({ description: 'Whether duplicate detection is enabled' }),
    email: Type.Boolean({ description: 'Whether email notifications are enabled' }),
    facialRecognition: Type.Boolean({ description: 'Whether facial recognition is enabled' }),
    importFaces: Type.Boolean({ description: 'Whether face import is enabled' }),
    map: Type.Boolean({ description: 'Whether map feature is enabled' }),
    oauth: Type.Boolean({ description: 'Whether OAuth is enabled' }),
    oauthAutoLaunch: Type.Boolean({ description: 'Whether OAuth auto-launch is enabled' }),
    ocr: Type.Boolean({ description: 'Whether OCR is enabled' }),
    passwordLogin: Type.Boolean({ description: 'Whether password login is enabled' }),
    realtimeTranscoding: Type.Boolean({ description: 'Whether real-time transcoding is enabled' }),
    reverseGeocoding: Type.Boolean({ description: 'Whether reverse geocoding is enabled' }),
    search: Type.Boolean({ description: 'Whether search is enabled' }),
    sidecar: Type.Boolean({ description: 'Whether sidecar files are supported' }),
    smartSearch: Type.Boolean({ description: 'Whether smart search is enabled' }),
    trash: Type.Boolean({ description: 'Whether trash feature is enabled' }),
  },
  { ref: 'ServerFeaturesDto' },
)

export type ServerFeaturesDto = Static<typeof ServerFeaturesDtoSchema>

export const ServerMediaTypesResponseDtoSchema = Type.Object(
  {
    image: Type.Array(Type.String(), { description: 'Supported image MIME types' }),
    sidecar: Type.Array(Type.String(), { description: 'Supported sidecar MIME types' }),
    video: Type.Array(Type.String(), { description: 'Supported video MIME types' }),
  },
  { ref: 'ServerMediaTypesResponseDto' },
)

export type ServerMediaTypesResponseDto = Static<typeof ServerMediaTypesResponseDtoSchema>

export const ServerPingResponseSchema = Type.Object(
  { res: Type.String({ examples: ['pong'] }) },
  { ref: 'ServerPingResponse' },
)

export type ServerPingResponse = Static<typeof ServerPingResponseSchema>

export const UsageByUserDtoSchema = Type.Object(
  {
    photos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of photos',
    }),
    quotaSizeInBytes: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'User quota size in bytes (null if unlimited)',
      }),
      Type.Null(),
    ]),
    usage: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total storage usage in bytes',
    }),
    usagePhotos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Storage usage for photos in bytes',
    }),
    usageVideos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Storage usage for videos in bytes',
    }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    userName: Type.String({ description: 'User name' }),
    videos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of videos',
    }),
  },
  { ref: 'UsageByUserDto' },
)

export type UsageByUserDto = Static<typeof UsageByUserDtoSchema>

export const ServerStatsResponseDtoSchema = Type.Object(
  {
    photos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of photos',
    }),
    usage: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total storage usage in bytes',
    }),
    usageByUser: Type.Array(UsageByUserDtoSchema, { description: 'Array of usage for each user' }),
    usagePhotos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Storage usage for photos in bytes',
    }),
    usageVideos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Storage usage for videos in bytes',
    }),
    videos: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total number of videos',
    }),
  },
  { ref: 'ServerStatsResponseDto' },
)

export type ServerStatsResponseDto = Static<typeof ServerStatsResponseDtoSchema>

export const ServerStorageResponseDtoSchema = Type.Object(
  {
    diskAvailable: Type.String({ description: 'Available disk space (human-readable format)' }),
    diskAvailableRaw: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Available disk space in bytes',
    }),
    diskSize: Type.String({ description: 'Total disk size (human-readable format)' }),
    diskSizeRaw: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Total disk size in bytes',
    }),
    diskUsagePercentage: Type.Number({ description: 'Disk usage percentage (0-100)' }),
    diskUse: Type.String({ description: 'Used disk space (human-readable format)' }),
    diskUseRaw: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Used disk space in bytes',
    }),
  },
  { ref: 'ServerStorageResponseDto' },
)

export type ServerStorageResponseDto = Static<typeof ServerStorageResponseDtoSchema>

export const ServerVersionHistoryResponseDtoSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'When this version was first seen',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Version history entry ID',
    }),
    version: Type.String({ description: 'Version string' }),
  },
  { ref: 'ServerVersionHistoryResponseDto' },
)

export type ServerVersionHistoryResponseDto = Static<typeof ServerVersionHistoryResponseDtoSchema>

export const SessionCreateDtoSchema = Type.Object(
  {
    deviceOS: Type.Optional(Type.Union([Type.String({ description: 'Device OS' }), Type.Null()])),
    deviceType: Type.Optional(
      Type.Union([Type.String({ description: 'Device type' }), Type.Null()]),
    ),
    duration: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Session duration in seconds',
      }),
    ),
  },
  { ref: 'SessionCreateDto' },
)

export type SessionCreateDto = Static<typeof SessionCreateDtoSchema>

export const SessionCreateResponseDtoSchema = Type.Object(
  {
    appVersion: Type.Union([Type.String({ description: 'App version' }), Type.Null()]),
    createdAt: Type.String({ description: 'Creation date' }),
    current: Type.Boolean({ description: 'Is current session' }),
    deviceOS: Type.Union([Type.String({ description: 'Device OS' }), Type.Null()]),
    deviceType: Type.Union([Type.String({ description: 'Device type' }), Type.Null()]),
    expiresAt: Type.Optional(Type.String({ description: 'Expiration date' })),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Session ID',
    }),
    isPendingSyncReset: Type.Boolean({ description: 'Is pending sync reset' }),
    token: Type.String({ description: 'Session token' }),
    updatedAt: Type.String({ description: 'Last update date' }),
  },
  { ref: 'SessionCreateResponseDto' },
)

export type SessionCreateResponseDto = Static<typeof SessionCreateResponseDtoSchema>

export const SessionResponseDtoSchema = Type.Object(
  {
    appVersion: Type.Union([Type.String({ description: 'App version' }), Type.Null()]),
    createdAt: Type.String({ description: 'Creation date' }),
    current: Type.Boolean({ description: 'Is current session' }),
    deviceOS: Type.Union([Type.String({ description: 'Device OS' }), Type.Null()]),
    deviceType: Type.Union([Type.String({ description: 'Device type' }), Type.Null()]),
    expiresAt: Type.Optional(Type.String({ description: 'Expiration date' })),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Session ID',
    }),
    isPendingSyncReset: Type.Boolean({ description: 'Is pending sync reset' }),
    updatedAt: Type.String({ description: 'Last update date' }),
  },
  { ref: 'SessionResponseDto' },
)

export type SessionResponseDto = Static<typeof SessionResponseDtoSchema>

export const SessionUnlockDtoSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description: 'User password (required if PIN code is not provided)',
        examples: ['password'],
      }),
    ),
    pinCode: Type.Optional(
      Type.String({
        pattern: '^\\d{6}$',
        description: 'New PIN code (4-6 digits)',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'SessionUnlockDto' },
)

export type SessionUnlockDto = Static<typeof SessionUnlockDtoSchema>

export const SessionUpdateDtoSchema = Type.Object(
  { isPendingSyncReset: Type.Optional(Type.Boolean({ description: 'Reset pending sync state' })) },
  { ref: 'SessionUpdateDto' },
)

export type SessionUpdateDto = Static<typeof SessionUpdateDtoSchema>

export const SetMaintenanceModeDtoSchema = Type.Object(
  {
    action: MaintenanceActionSchema,
    restoreBackupFilename: Type.Optional(Type.String({ description: 'Restore backup filename' })),
    rollbackRepositoryId: Type.Optional(Type.String({ description: 'Rollback repository ID' })),
    rollbackSnapshotId: Type.Optional(Type.String({ description: 'Rollback snapshot ID' })),
  },
  { ref: 'SetMaintenanceModeDto' },
)

export type SetMaintenanceModeDto = Static<typeof SetMaintenanceModeDtoSchema>

export const SharedLinkTypeSchema = Type.Union(
  [Type.Literal('ALBUM'), Type.Literal('INDIVIDUAL')],
  { ref: 'SharedLinkType', description: 'Shared link type' },
)

export type SharedLinkType = Static<typeof SharedLinkTypeSchema>

export const SharedLinkCreateDtoSchema = Type.Object(
  {
    albumId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Album ID (for album sharing)',
      }),
    ),
    allowDownload: Type.Optional(Type.Boolean({ description: 'Allow downloads', default: true })),
    allowUpload: Type.Optional(Type.Boolean({ description: 'Allow uploads', default: false })),
    assetIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Asset IDs (for individual assets)' },
      ),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Link description' }), Type.Null()]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          description: 'Expiration date',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([Type.String({ description: 'Link password' }), Type.Null()]),
    ),
    showMetadata: Type.Optional(Type.Boolean({ description: 'Show metadata', default: true })),
    slug: Type.Optional(Type.Union([Type.String({ description: 'Custom URL slug' }), Type.Null()])),
    type: SharedLinkTypeSchema,
  },
  { ref: 'SharedLinkCreateDto' },
)

export type SharedLinkCreateDto = Static<typeof SharedLinkCreateDtoSchema>

export const SharedLinkEditDtoSchema = Type.Object(
  {
    allowDownload: Type.Optional(Type.Boolean({ description: 'Allow downloads' })),
    allowUpload: Type.Optional(Type.Boolean({ description: 'Allow uploads' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Link description' }), Type.Null()]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
          description: 'Expiration date',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([Type.String({ description: 'Link password' }), Type.Null()]),
    ),
    showMetadata: Type.Optional(Type.Boolean({ description: 'Show metadata' })),
    slug: Type.Optional(Type.Union([Type.String({ description: 'Custom URL slug' }), Type.Null()])),
  },
  { ref: 'SharedLinkEditDto' },
)

export type SharedLinkEditDto = Static<typeof SharedLinkEditDtoSchema>

export const SharedLinkLoginDtoSchema = Type.Object(
  { password: Type.String({ description: 'Shared link password', examples: ['password'] }) },
  { ref: 'SharedLinkLoginDto' },
)

export type SharedLinkLoginDto = Static<typeof SharedLinkLoginDtoSchema>

export const SharedLinkResponseDtoSchema = Type.Object(
  {
    album: Type.Optional(AlbumResponseDtoSchema),
    allowDownload: Type.Boolean({ description: 'Allow downloads' }),
    allowUpload: Type.Boolean({ description: 'Allow uploads' }),
    assets: Type.Array(AssetResponseDtoSchema),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    description: Type.Union([Type.String({ description: 'Link description' }), Type.Null()]),
    expiresAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Expiration date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared link ID',
    }),
    key: Type.String({ description: 'Encryption key (base64url)' }),
    password: Type.Union([Type.String({ description: 'Has password' }), Type.Null()]),
    showMetadata: Type.Boolean({ description: 'Show metadata' }),
    slug: Type.Union([Type.String({ description: 'Custom URL slug' }), Type.Null()]),
    type: SharedLinkTypeSchema,
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner user ID',
    }),
  },
  { ref: 'SharedLinkResponseDto', description: 'Shared link response' },
)

export type SharedLinkResponseDto = Static<typeof SharedLinkResponseDtoSchema>

export const SharedLinksResponseSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether shared links are enabled' }),
    sidebarWeb: Type.Boolean({ description: 'Whether shared links appear in web sidebar' }),
  },
  { ref: 'SharedLinksResponse' },
)

export type SharedLinksResponse = Static<typeof SharedLinksResponseSchema>

export const SharedLinksUpdateSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether shared links are enabled' })),
    sidebarWeb: Type.Optional(
      Type.Boolean({ description: 'Whether shared links appear in web sidebar' }),
    ),
  },
  { ref: 'SharedLinksUpdate' },
)

export type SharedLinksUpdate = Static<typeof SharedLinksUpdateSchema>

export const SharingDirectionSchema = Type.Union(
  [Type.Literal('shared-by'), Type.Literal('shared-with')],
  { ref: 'SharingDirection', description: 'Sharing direction' },
)

export type SharingDirection = Static<typeof SharingDirectionSchema>

export const SignUpDtoSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
      examples: ['testuser@email.com'],
    }),
    name: Type.Union([Type.String({ description: 'User name', examples: ['Admin'] }), Type.Null()]),
    password: Type.String({ description: 'User password', examples: ['password'] }),
  },
  { ref: 'SignUpDto' },
)

export type SignUpDto = Static<typeof SignUpDtoSchema>

export const SmartSearchDtoSchema = Type.Object(
  {
    albumIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by album IDs', deprecated: true },
      ),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by city name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by country name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    createdAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    createdBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    filter: Type.Optional(SearchFilterSchema),
    isEncoded: Type.Optional(
      Type.Boolean({ description: 'Filter by encoded status', deprecated: true }),
    ),
    isFavorite: Type.Optional(
      Type.Boolean({ description: 'Filter by favorite status', deprecated: true }),
    ),
    isMotion: Type.Optional(
      Type.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
    ),
    isNotInAlbum: Type.Optional(
      Type.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
    ),
    isOffline: Type.Optional(
      Type.Boolean({ description: 'Filter by offline status', deprecated: true }),
    ),
    language: Type.Optional(Type.String({ description: 'Search language code' })),
    lensModel: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by lens model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    libraryId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Library ID to filter by',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    make: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera make', deprecated: true }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    ocr: Type.Optional(
      Type.String({ description: 'Filter by OCR text content', deprecated: true }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Page number',
        deprecated: true,
      }),
    ),
    personIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by person IDs', deprecated: true },
      ),
    ),
    query: Type.Optional(Type.String({ description: 'Natural language search query' })),
    queryAssetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Asset ID to use as search reference',
      }),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description: 'Filter by rating [1-5], or null for unrated',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results to return',
        default: 100,
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by state/province name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    tagIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          { description: 'Filter by tag IDs', deprecated: true },
        ),
        Type.Null(),
      ]),
    ),
    takenAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    takenBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    type: Type.Optional(AssetTypeEnumSchema),
    updatedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    updatedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    visibility: Type.Optional(AssetVisibilitySchema),
    withDeleted: Type.Optional(
      Type.Boolean({ description: 'Include deleted assets', deprecated: true }),
    ),
    withExif: Type.Optional(Type.Boolean({ description: 'Include EXIF data in response' })),
  },
  { ref: 'SmartSearchDto' },
)

export type SmartSearchDto = Static<typeof SmartSearchDtoSchema>

export const StackCreateDtoSchema = Type.Object(
  {
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { minItems: 2, description: 'Asset IDs (first becomes primary, min 2)' },
    ),
  },
  { ref: 'StackCreateDto' },
)

export type StackCreateDto = Static<typeof StackCreateDtoSchema>

export const StackResponseDtoSchema = Type.Object(
  {
    assets: Type.Array(AssetResponseDtoSchema),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Stack ID',
    }),
    primaryAssetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Primary asset ID',
    }),
  },
  { ref: 'StackResponseDto', description: 'Stack response' },
)

export type StackResponseDto = Static<typeof StackResponseDtoSchema>

export const StackUpdateDtoSchema = Type.Object(
  {
    primaryAssetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Primary asset ID',
      }),
    ),
  },
  { ref: 'StackUpdateDto' },
)

export type StackUpdateDto = Static<typeof StackUpdateDtoSchema>

export const StatisticsSearchDtoSchema = Type.Object(
  {
    albumIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by album IDs', deprecated: true },
      ),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by city name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by country name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    createdAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    createdBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by creation date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Filter by description text', deprecated: true }),
    ),
    filter: Type.Optional(SearchFilterSchema),
    isEncoded: Type.Optional(
      Type.Boolean({ description: 'Filter by encoded status', deprecated: true }),
    ),
    isFavorite: Type.Optional(
      Type.Boolean({ description: 'Filter by favorite status', deprecated: true }),
    ),
    isMotion: Type.Optional(
      Type.Boolean({ description: 'Filter by motion photo status', deprecated: true }),
    ),
    isNotInAlbum: Type.Optional(
      Type.Boolean({ description: 'Filter assets not in any album', deprecated: true }),
    ),
    isOffline: Type.Optional(
      Type.Boolean({ description: 'Filter by offline status', deprecated: true }),
    ),
    lensModel: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by lens model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    libraryId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Library ID to filter by',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    make: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera make', deprecated: true }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by camera model', deprecated: true }),
        Type.Null(),
      ]),
    ),
    ocr: Type.Optional(
      Type.String({ description: 'Filter by OCR text content', deprecated: true }),
    ),
    personIds: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        { description: 'Filter by person IDs', deprecated: true },
      ),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description: 'Filter by rating [1-5], or null for unrated',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'Filter by state/province name', deprecated: true }),
        Type.Null(),
      ]),
    ),
    tagIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          { description: 'Filter by tag IDs', deprecated: true },
        ),
        Type.Null(),
      ]),
    ),
    takenAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    takenBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by taken date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    trashedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by trash date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    type: Type.Optional(AssetTypeEnumSchema),
    updatedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (after)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    updatedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Filter by update date (before)',
        examples: ['2024-01-01T00:00:00.000Z'],
        deprecated: true,
      }),
    ),
    visibility: Type.Optional(AssetVisibilitySchema),
  },
  { ref: 'StatisticsSearchDto' },
)

export type StatisticsSearchDto = Static<typeof StatisticsSearchDtoSchema>

export const StorageTemplatePresetDtoSchema = Type.Object(
  {
    preview: Type.String({ description: 'Example path rendered from the preset' }),
    template: Type.String({ description: 'Preset storage template' }),
  },
  { ref: 'StorageTemplatePresetDto' },
)

export type StorageTemplatePresetDto = Static<typeof StorageTemplatePresetDtoSchema>

export const StorageTemplateOptionsResponseDtoSchema = Type.Object(
  {
    dayOptions: Type.Array(Type.String(), {
      description: 'Available day format options for storage template',
    }),
    hourOptions: Type.Array(Type.String(), {
      description: 'Available hour format options for storage template',
    }),
    minuteOptions: Type.Array(Type.String(), {
      description: 'Available minute format options for storage template',
    }),
    monthOptions: Type.Array(Type.String(), {
      description: 'Available month format options for storage template',
    }),
    presets: Type.Array(StorageTemplatePresetDtoSchema, {
      description: 'Preset storage templates with an example path',
    }),
    secondOptions: Type.Array(Type.String(), {
      description: 'Available second format options for storage template',
    }),
    weekOptions: Type.Array(Type.String(), {
      description: 'Available week format options for storage template',
    }),
    yearOptions: Type.Array(Type.String(), {
      description: 'Available year format options for storage template',
    }),
  },
  { ref: 'StorageTemplateOptionsResponseDto' },
)

export type StorageTemplateOptionsResponseDto = Static<
  typeof StorageTemplateOptionsResponseDtoSchema
>

export const StorageTemplatePreviewDtoSchema = Type.Object(
  { template: Type.String({ description: 'Storage template' }) },
  { ref: 'StorageTemplatePreviewDto' },
)

export type StorageTemplatePreviewDto = Static<typeof StorageTemplatePreviewDtoSchema>

export const StorageTemplatePreviewResponseDtoSchema = Type.Object(
  { preview: Type.String({ description: 'Example path rendered from the template' }) },
  { ref: 'StorageTemplatePreviewResponseDto' },
)

export type StorageTemplatePreviewResponseDto = Static<
  typeof StorageTemplatePreviewResponseDtoSchema
>

export const SyncEntityTypeSchema = Type.Union(
  [
    Type.Literal('AuthUserV1'),
    Type.Literal('AuthUserV2'),
    Type.Literal('UserV1'),
    Type.Literal('UserDeleteV1'),
    Type.Literal('AssetV1'),
    Type.Literal('AssetV2'),
    Type.Literal('AssetDeleteV1'),
    Type.Literal('AssetExifV1'),
    Type.Literal('AssetEditV1'),
    Type.Literal('AssetEditDeleteV1'),
    Type.Literal('AssetMetadataV1'),
    Type.Literal('AssetMetadataDeleteV1'),
    Type.Literal('AssetOcrV1'),
    Type.Literal('AssetOcrDeleteV1'),
    Type.Literal('PartnerV1'),
    Type.Literal('PartnerDeleteV1'),
    Type.Literal('PartnerAssetV1'),
    Type.Literal('PartnerAssetV2'),
    Type.Literal('PartnerAssetBackfillV1'),
    Type.Literal('PartnerAssetBackfillV2'),
    Type.Literal('PartnerAssetDeleteV1'),
    Type.Literal('PartnerAssetExifV1'),
    Type.Literal('PartnerAssetExifBackfillV1'),
    Type.Literal('PartnerStackBackfillV1'),
    Type.Literal('PartnerStackDeleteV1'),
    Type.Literal('PartnerStackV1'),
    Type.Literal('AlbumV1'),
    Type.Literal('AlbumV2'),
    Type.Literal('AlbumDeleteV1'),
    Type.Literal('AlbumUserV1'),
    Type.Literal('AlbumUserBackfillV1'),
    Type.Literal('AlbumUserDeleteV1'),
    Type.Literal('AlbumAssetCreateV1'),
    Type.Literal('AlbumAssetCreateV2'),
    Type.Literal('AlbumAssetUpdateV1'),
    Type.Literal('AlbumAssetUpdateV2'),
    Type.Literal('AlbumAssetBackfillV1'),
    Type.Literal('AlbumAssetBackfillV2'),
    Type.Literal('AlbumAssetExifCreateV1'),
    Type.Literal('AlbumAssetExifUpdateV1'),
    Type.Literal('AlbumAssetExifBackfillV1'),
    Type.Literal('AlbumToAssetV1'),
    Type.Literal('AlbumToAssetDeleteV1'),
    Type.Literal('AlbumToAssetBackfillV1'),
    Type.Literal('MemoryV1'),
    Type.Literal('MemoryV2'),
    Type.Literal('MemoryDeleteV1'),
    Type.Literal('MemoryToAssetV1'),
    Type.Literal('MemoryToAssetV2'),
    Type.Literal('MemoryToAssetDeleteV1'),
    Type.Literal('StackV1'),
    Type.Literal('StackDeleteV1'),
    Type.Literal('PersonV1'),
    Type.Literal('PersonDeleteV1'),
    Type.Literal('AssetFaceV1'),
    Type.Literal('AssetFaceV2'),
    Type.Literal('AssetFaceV3'),
    Type.Literal('AssetFaceDeleteV1'),
    Type.Literal('UserMetadataV1'),
    Type.Literal('UserMetadataDeleteV1'),
    Type.Literal('SyncAckV1'),
    Type.Literal('SyncResetV1'),
    Type.Literal('SyncCompleteV1'),
    Type.Literal('SyncPendingResetV1'),
  ],
  { ref: 'SyncEntityType', description: 'Sync entity type' },
)

export type SyncEntityType = Static<typeof SyncEntityTypeSchema>

export const SyncAckDeleteDtoSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Array(SyncEntityTypeSchema, { description: 'Sync entity types to delete acks for' }),
    ),
  },
  { ref: 'SyncAckDeleteDto' },
)

export type SyncAckDeleteDto = Static<typeof SyncAckDeleteDtoSchema>

export const SyncAckDtoSchema = Type.Object(
  { ack: Type.String({ description: 'Acknowledgment ID' }), type: SyncEntityTypeSchema },
  { ref: 'SyncAckDto' },
)

export type SyncAckDto = Static<typeof SyncAckDtoSchema>

export const SyncAckSetDtoSchema = Type.Object(
  {
    acks: Type.Array(Type.String(), {
      maxItems: 1000,
      description: 'Acknowledgment IDs (max 1000)',
    }),
  },
  { ref: 'SyncAckSetDto' },
)

export type SyncAckSetDto = Static<typeof SyncAckSetDtoSchema>

export const SyncAckV1Schema = Type.Object({}, { ref: 'SyncAckV1' })

export type SyncAckV1 = Static<typeof SyncAckV1Schema>

export const SyncAlbumDeleteV1Schema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
  },
  { ref: 'SyncAlbumDeleteV1' },
)

export type SyncAlbumDeleteV1 = Static<typeof SyncAlbumDeleteV1Schema>

export const SyncAlbumToAssetDeleteV1Schema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
  },
  { ref: 'SyncAlbumToAssetDeleteV1' },
)

export type SyncAlbumToAssetDeleteV1 = Static<typeof SyncAlbumToAssetDeleteV1Schema>

export const SyncAlbumToAssetV1Schema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
  },
  { ref: 'SyncAlbumToAssetV1' },
)

export type SyncAlbumToAssetV1 = Static<typeof SyncAlbumToAssetV1Schema>

export const SyncAlbumUserDeleteV1Schema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'SyncAlbumUserDeleteV1' },
)

export type SyncAlbumUserDeleteV1 = Static<typeof SyncAlbumUserDeleteV1Schema>

export const SyncAlbumUserV1Schema = Type.Object(
  {
    albumId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    role: AlbumUserRoleSchema,
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'SyncAlbumUserV1' },
)

export type SyncAlbumUserV1 = Static<typeof SyncAlbumUserV1Schema>

export const SyncAlbumV1Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    description: Type.String({ description: 'Album description' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    isActivityEnabled: Type.Boolean({ description: 'Is activity enabled' }),
    name: Type.String({ description: 'Album name' }),
    order: AssetOrderSchema,
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    thumbnailAssetId: Type.Union([Type.String({ description: 'Thumbnail asset ID' }), Type.Null()]),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncAlbumV1' },
)

export type SyncAlbumV1 = Static<typeof SyncAlbumV1Schema>

export const SyncAlbumV2Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    description: Type.String({ description: 'Album description' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Album ID',
    }),
    isActivityEnabled: Type.Boolean({ description: 'Is activity enabled' }),
    name: Type.String({ description: 'Album name' }),
    order: AssetOrderSchema,
    thumbnailAssetId: Type.Union([Type.String({ description: 'Thumbnail asset ID' }), Type.Null()]),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncAlbumV2' },
)

export type SyncAlbumV2 = Static<typeof SyncAlbumV2Schema>

export const SyncAssetDeleteV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
  },
  { ref: 'SyncAssetDeleteV1' },
)

export type SyncAssetDeleteV1 = Static<typeof SyncAssetDeleteV1Schema>

export const SyncAssetEditDeleteV1Schema = Type.Object(
  {
    editId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Edit ID',
    }),
  },
  { ref: 'SyncAssetEditDeleteV1' },
)

export type SyncAssetEditDeleteV1 = Static<typeof SyncAssetEditDeleteV1Schema>

export const SyncAssetEditV1Schema = Type.Object(
  {
    action: AssetEditActionSchema,
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Edit ID',
    }),
    parameters: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Edit parameters',
    }),
    sequence: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Edit sequence',
    }),
  },
  { ref: 'SyncAssetEditV1' },
)

export type SyncAssetEditV1 = Static<typeof SyncAssetEditV1Schema>

export const SyncAssetExifV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    city: Type.Union([Type.String({ description: 'City' }), Type.Null()]),
    country: Type.Union([Type.String({ description: 'Country' }), Type.Null()]),
    dateTimeOriginal: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Date time original',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ description: 'Description' }), Type.Null()]),
    exifImageHeight: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Exif image height',
      }),
      Type.Null(),
    ]),
    exifImageWidth: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Exif image width',
      }),
      Type.Null(),
    ]),
    exposureTime: Type.Union([Type.String({ description: 'Exposure time' }), Type.Null()]),
    fNumber: Type.Union([Type.Number({ description: 'F number' }), Type.Null()]),
    fileSizeInByte: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'File size in byte',
      }),
      Type.Null(),
    ]),
    focalLength: Type.Union([Type.Number({ description: 'Focal length' }), Type.Null()]),
    fps: Type.Union([Type.Number({ description: 'FPS' }), Type.Null()]),
    iso: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991, description: 'ISO' }),
      Type.Null(),
    ]),
    latitude: Type.Union([Type.Number({ description: 'Latitude' }), Type.Null()]),
    lensModel: Type.Union([Type.String({ description: 'Lens model' }), Type.Null()]),
    longitude: Type.Union([Type.Number({ description: 'Longitude' }), Type.Null()]),
    make: Type.Union([Type.String({ description: 'Make' }), Type.Null()]),
    model: Type.Union([Type.String({ description: 'Model' }), Type.Null()]),
    modifyDate: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Modify date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    orientation: Type.Union([Type.String({ description: 'Orientation' }), Type.Null()]),
    profileDescription: Type.Union([
      Type.String({ description: 'Profile description' }),
      Type.Null(),
    ]),
    projectionType: Type.Union([Type.String({ description: 'Projection type' }), Type.Null()]),
    rating: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Rating',
      }),
      Type.Null(),
    ]),
    state: Type.Union([Type.String({ description: 'State' }), Type.Null()]),
    timeZone: Type.Union([Type.String({ description: 'Time zone' }), Type.Null()]),
  },
  { ref: 'SyncAssetExifV1' },
)

export type SyncAssetExifV1 = Static<typeof SyncAssetExifV1Schema>

export const SyncAssetFaceDeleteV1Schema = Type.Object(
  {
    assetFaceId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset face ID',
    }),
  },
  { ref: 'SyncAssetFaceDeleteV1' },
)

export type SyncAssetFaceDeleteV1 = Static<typeof SyncAssetFaceDeleteV1Schema>

export const SyncAssetFaceV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    boundingBoxX1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X1',
    }),
    boundingBoxX2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X2',
    }),
    boundingBoxY1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y1',
    }),
    boundingBoxY2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y2',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset face ID',
    }),
    imageHeight: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image height',
    }),
    imageWidth: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image width',
    }),
    personId: Type.Union([Type.String({ description: 'Person ID' }), Type.Null()]),
    sourceType: Type.String({ description: 'Source type' }),
  },
  { ref: 'SyncAssetFaceV1' },
)

export type SyncAssetFaceV1 = Static<typeof SyncAssetFaceV1Schema>

export const SyncAssetFaceV3Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    boundingBoxX1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X1',
    }),
    boundingBoxX2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box X2',
    }),
    boundingBoxY1: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y1',
    }),
    boundingBoxY2: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Bounding box Y2',
    }),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Face deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset face ID',
    }),
    imageHeight: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image height',
    }),
    imageWidth: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Image width',
    }),
    isVisible: Type.Boolean({ description: 'Is the face visible in the asset' }),
    personId: Type.Union([Type.String({ description: 'Person ID' }), Type.Null()]),
    sourceType: Type.String({ description: 'Source type' }),
  },
  { ref: 'SyncAssetFaceV3' },
)

export type SyncAssetFaceV3 = Static<typeof SyncAssetFaceV3Schema>

export const SyncAssetMetadataDeleteV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    key: Type.String({ description: 'Key' }),
  },
  { ref: 'SyncAssetMetadataDeleteV1' },
)

export type SyncAssetMetadataDeleteV1 = Static<typeof SyncAssetMetadataDeleteV1Schema>

export const SyncAssetMetadataV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    key: Type.String({ description: 'Key' }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Value',
    }),
  },
  { ref: 'SyncAssetMetadataV1' },
)

export type SyncAssetMetadataV1 = Static<typeof SyncAssetMetadataV1Schema>

export const SyncAssetOcrDeleteV1Schema = Type.Object(
  {
    assetId: Type.String({ description: 'Original asset ID of the deleted OCR entry' }),
    deletedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Timestamp when the OCR entry was deleted',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({ description: 'Audit row ID of the deleted OCR entry' }),
  },
  { ref: 'SyncAssetOcrDeleteV1' },
)

export type SyncAssetOcrDeleteV1 = Static<typeof SyncAssetOcrDeleteV1Schema>

export const SyncAssetOcrV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    boxScore: Type.Number({ description: 'Confidence score of the bounding box' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'OCR entry ID',
    }),
    isVisible: Type.Boolean({ description: 'Whether the OCR entry is visible' }),
    text: Type.String({ description: 'Recognized text content' }),
    textScore: Type.Number({ description: 'Confidence score of the recognized text' }),
    x1: Type.Number({ description: 'Top-left X coordinate (normalized 0–1)' }),
    x2: Type.Number({ description: 'Top-right X coordinate (normalized 0–1)' }),
    x3: Type.Number({ description: 'Bottom-right X coordinate (normalized 0–1)' }),
    x4: Type.Number({ description: 'Bottom-left X coordinate (normalized 0–1)' }),
    y1: Type.Number({ description: 'Top-left Y coordinate (normalized 0–1)' }),
    y2: Type.Number({ description: 'Top-right Y coordinate (normalized 0–1)' }),
    y3: Type.Number({ description: 'Bottom-right Y coordinate (normalized 0–1)' }),
    y4: Type.Number({ description: 'Bottom-left Y coordinate (normalized 0–1)' }),
  },
  { ref: 'SyncAssetOcrV1' },
)

export type SyncAssetOcrV1 = Static<typeof SyncAssetOcrV1Schema>

export const SyncAssetV1Schema = Type.Object(
  {
    checksum: Type.String({ description: 'Checksum' }),
    createdAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Uploaded to Immich at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    duration: Type.Union([Type.String({ description: 'Duration' }), Type.Null()]),
    fileCreatedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'File created at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    fileModifiedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'File modified at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    height: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Asset height',
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    isEdited: Type.Boolean({ description: 'Is edited' }),
    isFavorite: Type.Boolean({ description: 'Is favorite' }),
    libraryId: Type.Union([Type.String({ description: 'Library ID' }), Type.Null()]),
    livePhotoVideoId: Type.Union([
      Type.String({ description: 'Live photo video ID' }),
      Type.Null(),
    ]),
    localDateTime: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Local date time',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    originalFileName: Type.String({ description: 'Original file name' }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    stackId: Type.Union([Type.String({ description: 'Stack ID' }), Type.Null()]),
    thumbhash: Type.Union([Type.String({ description: 'Thumbhash' }), Type.Null()]),
    type: AssetTypeEnumSchema,
    visibility: AssetVisibilitySchema,
    width: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Asset width',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'SyncAssetV1' },
)

export type SyncAssetV1 = Static<typeof SyncAssetV1Schema>

export const SyncAssetV2Schema = Type.Object(
  {
    checksum: Type.String({ description: 'Checksum' }),
    createdAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Uploaded to Immich at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    duration: Type.Union([
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'Duration' }),
      Type.Null(),
    ]),
    fileCreatedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'File created at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    fileModifiedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'File modified at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    height: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Asset height',
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    isEdited: Type.Boolean({ description: 'Is edited' }),
    isFavorite: Type.Boolean({ description: 'Is favorite' }),
    libraryId: Type.Union([Type.String({ description: 'Library ID' }), Type.Null()]),
    livePhotoVideoId: Type.Union([
      Type.String({ description: 'Live photo video ID' }),
      Type.Null(),
    ]),
    localDateTime: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Local date time',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    originalFileName: Type.String({ description: 'Original file name' }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    stackId: Type.Union([Type.String({ description: 'Stack ID' }), Type.Null()]),
    thumbhash: Type.Union([Type.String({ description: 'Thumbhash' }), Type.Null()]),
    type: AssetTypeEnumSchema,
    visibility: AssetVisibilitySchema,
    width: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Asset width',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'SyncAssetV2' },
)

export type SyncAssetV2 = Static<typeof SyncAssetV2Schema>

export const SyncAuthUserV1Schema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'User deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    email: Type.String({ description: 'User email' }),
    hasProfileImage: Type.Boolean({ description: 'User has profile image' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    isAdmin: Type.Boolean({ description: 'User is admin' }),
    name: Type.String({ description: 'User name' }),
    oauthId: Type.String({ description: 'User OAuth ID' }),
    pinCode: Type.Union([Type.String({ description: 'User pin code' }), Type.Null()]),
    profileChangedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'User profile changed at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    quotaSizeInBytes: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Quota size in bytes',
      }),
      Type.Null(),
    ]),
    quotaUsageInBytes: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Quota usage in bytes',
    }),
    storageLabel: Type.Union([Type.String({ description: 'User storage label' }), Type.Null()]),
  },
  { ref: 'SyncAuthUserV1' },
)

export type SyncAuthUserV1 = Static<typeof SyncAuthUserV1Schema>

export const SyncAuthUserV2Schema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'User deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    email: Type.String({ description: 'User email' }),
    hasProfileImage: Type.Boolean({ description: 'User has profile image' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    isAdmin: Type.Boolean({ description: 'User is admin' }),
    name: Type.String({ description: 'User name' }),
    oauthId: Type.Union([Type.String({ description: 'User OAuth ID' }), Type.Null()]),
    pinCode: Type.Union([Type.String({ description: 'User pin code' }), Type.Null()]),
    profileChangedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'User profile changed at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    quotaSizeInBytes: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'Quota size in bytes',
      }),
      Type.Null(),
    ]),
    quotaUsageInBytes: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Quota usage in bytes',
    }),
    storageLabel: Type.Union([Type.String({ description: 'User storage label' }), Type.Null()]),
  },
  { ref: 'SyncAuthUserV2' },
)

export type SyncAuthUserV2 = Static<typeof SyncAuthUserV2Schema>

export const SyncCompleteV1Schema = Type.Object({}, { ref: 'SyncCompleteV1' })

export type SyncCompleteV1 = Static<typeof SyncCompleteV1Schema>

export const SyncMemoryAssetDeleteV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    memoryId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
  },
  { ref: 'SyncMemoryAssetDeleteV1' },
)

export type SyncMemoryAssetDeleteV1 = Static<typeof SyncMemoryAssetDeleteV1Schema>

export const SyncMemoryAssetV1Schema = Type.Object(
  {
    assetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Asset ID',
    }),
    memoryId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
  },
  { ref: 'SyncMemoryAssetV1' },
)

export type SyncMemoryAssetV1 = Static<typeof SyncMemoryAssetV1Schema>

export const SyncMemoryDeleteV1Schema = Type.Object(
  {
    memoryId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
  },
  { ref: 'SyncMemoryDeleteV1' },
)

export type SyncMemoryDeleteV1 = Static<typeof SyncMemoryDeleteV1Schema>

export const SyncMemoryV1Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    data: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Data',
    }),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    hideAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Hide at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
    isSaved: Type.Boolean({ description: 'Is saved' }),
    memoryAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Memory at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    seenAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Seen at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    showAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Show at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    type: MemoryTypeV1Schema,
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncMemoryV1' },
)

export type SyncMemoryV1 = Static<typeof SyncMemoryV1Schema>

export const SyncMemoryV2Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    data: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'Data',
    }),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    hideAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Hide at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Memory ID',
    }),
    isSaved: Type.Boolean({ description: 'Is saved' }),
    memoryAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Memory at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    seenAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Seen at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    showAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Show at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    type: MemoryTypeSchema,
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncMemoryV2' },
)

export type SyncMemoryV2 = Static<typeof SyncMemoryV2Schema>

export const SyncPartnerDeleteV1Schema = Type.Object(
  {
    sharedById: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared by ID',
    }),
    sharedWithId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared with ID',
    }),
  },
  { ref: 'SyncPartnerDeleteV1' },
)

export type SyncPartnerDeleteV1 = Static<typeof SyncPartnerDeleteV1Schema>

export const SyncPartnerV1Schema = Type.Object(
  {
    inTimeline: Type.Boolean({ description: 'In timeline' }),
    sharedById: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared by ID',
    }),
    sharedWithId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Shared with ID',
    }),
  },
  { ref: 'SyncPartnerV1' },
)

export type SyncPartnerV1 = Static<typeof SyncPartnerV1Schema>

export const SyncRequestTypeSchema = Type.Union(
  [
    Type.Literal('AlbumsV2'),
    Type.Literal('AlbumUsersV1'),
    Type.Literal('AlbumToAssetsV1'),
    Type.Literal('AlbumAssetsV2'),
    Type.Literal('AlbumAssetExifsV1'),
    Type.Literal('AssetsV2'),
    Type.Literal('AssetExifsV1'),
    Type.Literal('AssetEditsV1'),
    Type.Literal('AssetMetadataV1'),
    Type.Literal('AssetOcrV1'),
    Type.Literal('AuthUsersV1'),
    Type.Literal('AuthUsersV2'),
    Type.Literal('MemoriesV1'),
    Type.Literal('MemoriesV2'),
    Type.Literal('MemoryToAssetsV1'),
    Type.Literal('MemoryToAssetsV2'),
    Type.Literal('PartnersV1'),
    Type.Literal('PartnerAssetsV2'),
    Type.Literal('PartnerAssetExifsV1'),
    Type.Literal('PartnerStacksV1'),
    Type.Literal('StacksV1'),
    Type.Literal('UsersV1'),
    Type.Literal('PeopleV1'),
    Type.Literal('AssetFacesV2'),
    Type.Literal('AssetFacesV3'),
    Type.Literal('UserMetadataV1'),
    Type.Literal('PendingResetV1'),
  ],
  { ref: 'SyncRequestType', description: 'Sync request type' },
)

export type SyncRequestType = Static<typeof SyncRequestTypeSchema>

export const SyncPendingResetV1Schema = Type.Object(
  { type: SyncRequestTypeSchema },
  { ref: 'SyncPendingResetV1' },
)

export type SyncPendingResetV1 = Static<typeof SyncPendingResetV1Schema>

export const SyncPersonDeleteV1Schema = Type.Object(
  {
    personId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
  },
  { ref: 'SyncPersonDeleteV1' },
)

export type SyncPersonDeleteV1 = Static<typeof SyncPersonDeleteV1Schema>

export const SyncPersonV1Schema = Type.Object(
  {
    birthDate: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Birth date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    color: Type.Union([Type.String({ description: 'Color' }), Type.Null()]),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    faceAssetId: Type.Union([Type.String({ description: 'Face asset ID' }), Type.Null()]),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Person ID',
    }),
    isFavorite: Type.Boolean({ description: 'Is favorite' }),
    isHidden: Type.Boolean({ description: 'Is hidden' }),
    name: Type.String({ description: 'Person name' }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncPersonV1' },
)

export type SyncPersonV1 = Static<typeof SyncPersonV1Schema>

export const SyncResetV1Schema = Type.Object({}, { ref: 'SyncResetV1' })

export type SyncResetV1 = Static<typeof SyncResetV1Schema>

export const SyncStackDeleteV1Schema = Type.Object(
  {
    stackId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Stack ID',
    }),
  },
  { ref: 'SyncStackDeleteV1' },
)

export type SyncStackDeleteV1 = Static<typeof SyncStackDeleteV1Schema>

export const SyncStackV1Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Created at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Stack ID',
    }),
    ownerId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Owner ID',
    }),
    primaryAssetId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Primary asset ID',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Updated at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncStackV1' },
)

export type SyncStackV1 = Static<typeof SyncStackV1Schema>

export const SyncStreamDtoSchema = Type.Object(
  {
    reset: Type.Optional(Type.Boolean({ description: 'Reset sync state' })),
    types: Type.Array(SyncRequestTypeSchema, { description: 'Sync request types' }),
  },
  { ref: 'SyncStreamDto' },
)

export type SyncStreamDto = Static<typeof SyncStreamDtoSchema>

export const SyncUserDeleteV1Schema = Type.Object(
  {
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'SyncUserDeleteV1' },
)

export type SyncUserDeleteV1 = Static<typeof SyncUserDeleteV1Schema>

export const UserMetadataKeySchema = Type.Union(
  [Type.Literal('preferences'), Type.Literal('license'), Type.Literal('onboarding')],
  { ref: 'UserMetadataKey', description: 'User metadata key' },
)

export type UserMetadataKey = Static<typeof UserMetadataKeySchema>

export const SyncUserMetadataDeleteV1Schema = Type.Object(
  {
    key: UserMetadataKeySchema,
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
  },
  { ref: 'SyncUserMetadataDeleteV1' },
)

export type SyncUserMetadataDeleteV1 = Static<typeof SyncUserMetadataDeleteV1Schema>

export const SyncUserMetadataV1Schema = Type.Object(
  {
    key: UserMetadataKeySchema,
    userId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    value: Type.Record(Type.String(), Type.Any(), {
      propertyNames: Type.String(),
      description: 'User metadata value',
    }),
  },
  { ref: 'SyncUserMetadataV1' },
)

export type SyncUserMetadataV1 = Static<typeof SyncUserMetadataV1Schema>

export const SyncUserV1Schema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'User deleted at',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    email: Type.String({ description: 'User email' }),
    hasProfileImage: Type.Boolean({ description: 'User has profile image' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    name: Type.String({ description: 'User name' }),
    profileChangedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'User profile changed at',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'SyncUserV1' },
)

export type SyncUserV1 = Static<typeof SyncUserV1Schema>

export const SystemConfigTemplateStorageOptionDtoSchema = Type.Object(
  {
    dayOptions: Type.Array(Type.String(), {
      description: 'Available day format options for storage template',
    }),
    hourOptions: Type.Array(Type.String(), {
      description: 'Available hour format options for storage template',
    }),
    minuteOptions: Type.Array(Type.String(), {
      description: 'Available minute format options for storage template',
    }),
    monthOptions: Type.Array(Type.String(), {
      description: 'Available month format options for storage template',
    }),
    presetOptions: Type.Array(Type.String(), { description: 'Available preset template options' }),
    secondOptions: Type.Array(Type.String(), {
      description: 'Available second format options for storage template',
    }),
    weekOptions: Type.Array(Type.String(), {
      description: 'Available week format options for storage template',
    }),
    yearOptions: Type.Array(Type.String(), {
      description: 'Available year format options for storage template',
    }),
  },
  { ref: 'SystemConfigTemplateStorageOptionDto' },
)

export type SystemConfigTemplateStorageOptionDto = Static<
  typeof SystemConfigTemplateStorageOptionDtoSchema
>

export const TagBulkAssetsDtoSchema = Type.Object(
  {
    assetIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Asset IDs' },
    ),
    tagIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
      { description: 'Tag IDs' },
    ),
  },
  { ref: 'TagBulkAssetsDto' },
)

export type TagBulkAssetsDto = Static<typeof TagBulkAssetsDtoSchema>

export const TagBulkAssetsResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of assets tagged',
    }),
  },
  { ref: 'TagBulkAssetsResponseDto' },
)

export type TagBulkAssetsResponseDto = Static<typeof TagBulkAssetsResponseDtoSchema>

export const TagCreateDtoSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
          description: 'Tag color (hex)',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ pattern: '^[^/]*$', description: 'Tag name' }),
    parentId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Parent tag ID',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TagCreateDto' },
)

export type TagCreateDto = Static<typeof TagCreateDtoSchema>

export const TagUpdateDtoSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$',
          description: 'Tag color (hex)',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ pattern: '^[^/]*$', description: 'Tag name' })),
  },
  { ref: 'TagUpdateDto' },
)

export type TagUpdateDto = Static<typeof TagUpdateDtoSchema>

export const TagUpsertDtoSchema = Type.Object(
  { tags: Type.Array(Type.String(), { description: 'Tag names to upsert' }) },
  { ref: 'TagUpsertDto' },
)

export type TagUpsertDto = Static<typeof TagUpsertDtoSchema>

export const TagsResponseSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether tags are enabled' }),
    sidebarWeb: Type.Boolean({ description: 'Whether tags appear in web sidebar' }),
  },
  { ref: 'TagsResponse' },
)

export type TagsResponse = Static<typeof TagsResponseSchema>

export const TagsUpdateSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether tags are enabled' })),
    sidebarWeb: Type.Optional(Type.Boolean({ description: 'Whether tags appear in web sidebar' })),
  },
  { ref: 'TagsUpdate' },
)

export type TagsUpdate = Static<typeof TagsUpdateSchema>

export const TemplateDtoSchema = Type.Object(
  { template: Type.String({ description: 'Template name' }) },
  { ref: 'TemplateDto' },
)

export type TemplateDto = Static<typeof TemplateDtoSchema>

export const TemplateResponseDtoSchema = Type.Object(
  {
    html: Type.String({ description: 'Template HTML content' }),
    name: Type.String({ description: 'Template name' }),
  },
  { ref: 'TemplateResponseDto' },
)

export type TemplateResponseDto = Static<typeof TemplateResponseDtoSchema>

export const TestEmailResponseDtoSchema = Type.Object(
  { messageId: Type.String({ description: 'Email message ID' }) },
  { ref: 'TestEmailResponseDto' },
)

export type TestEmailResponseDto = Static<typeof TestEmailResponseDtoSchema>

export const TimeBucketAssetResponseDtoSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: 'Array of city names extracted from EXIF GPS data',
      }),
    ),
    country: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description: 'Array of country names extracted from EXIF GPS data',
      }),
    ),
    createdAt: Type.Array(Type.String(), {
      description: 'Array of UTC timestamps when each asset was originally uploaded to Immich',
    }),
    duration: Type.Array(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
      { description: 'Array of video/gif durations in milliseconds (null for static images)' },
    ),
    fileCreatedAt: Type.Array(Type.String(), {
      description: 'Array of file creation timestamps in UTC',
    }),
    id: Type.Array(Type.String(), { description: 'Array of asset IDs in the time bucket' }),
    isFavorite: Type.Array(Type.Boolean(), {
      description: 'Array indicating whether each asset is favorited',
    }),
    isImage: Type.Array(Type.Boolean(), {
      description: 'Array indicating whether each asset is an image (false for videos)',
    }),
    isTrashed: Type.Array(Type.Boolean(), {
      description: 'Array indicating whether each asset is in the trash',
    }),
    latitude: Type.Optional(
      Type.Array(Type.Union([Type.Number(), Type.Null()]), {
        description: 'Array of latitude coordinates extracted from EXIF GPS data',
      }),
    ),
    livePhotoVideoId: Type.Array(Type.Union([Type.String(), Type.Null()]), {
      description: 'Array of live photo video asset IDs (null for non-live photos)',
    }),
    localOffsetHours: Type.Array(Type.Number(), {
      description:
        "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
    }),
    longitude: Type.Optional(
      Type.Array(Type.Union([Type.Number(), Type.Null()]), {
        description: 'Array of longitude coordinates extracted from EXIF GPS data',
      }),
    ),
    ownerId: Type.Array(Type.String(), { description: 'Array of owner IDs for each asset' }),
    projectionType: Type.Array(Type.Union([Type.String(), Type.Null()]), {
      description:
        'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
    }),
    ratio: Type.Array(Type.Number(), {
      description: 'Array of aspect ratios (width/height) for each asset',
    }),
    stack: Type.Optional(
      Type.Array(
        Type.Union([Type.Array(Type.String(), { minItems: 2, maxItems: 2 }), Type.Null()]),
        {
          description:
            'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
        },
      ),
    ),
    thumbhash: Type.Array(Type.Union([Type.String(), Type.Null()]), {
      description: 'Array of BlurHash strings for generating asset previews (base64 encoded)',
    }),
    visibility: Type.Array(AssetVisibilitySchema, {
      description:
        'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
    }),
  },
  { ref: 'TimeBucketAssetResponseDto' },
)

export type TimeBucketAssetResponseDto = Static<typeof TimeBucketAssetResponseDtoSchema>

export const TimeBucketsResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of assets in this time bucket',
      examples: [42],
    }),
    timeBucket: Type.String({
      description:
        'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
      examples: ['2024-01-01'],
    }),
  },
  { ref: 'TimeBucketsResponseDto' },
)

export type TimeBucketsResponseDto = Static<typeof TimeBucketsResponseDtoSchema>

export const TrashResponseDtoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'Number of items in trash',
    }),
  },
  { ref: 'TrashResponseDto' },
)

export type TrashResponseDto = Static<typeof TrashResponseDtoSchema>

export const UpdateAlbumDtoSchema = Type.Object(
  {
    albumName: Type.Optional(Type.String({ description: 'Album name' })),
    albumThumbnailAssetId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Album thumbnail asset ID',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Album description' }), Type.Null()]),
    ),
    isActivityEnabled: Type.Optional(Type.Boolean({ description: 'Enable activity feed' })),
    order: Type.Optional(AssetOrderSchema),
  },
  { ref: 'UpdateAlbumDto' },
)

export type UpdateAlbumDto = Static<typeof UpdateAlbumDtoSchema>

export const UpdateAlbumUserDtoSchema = Type.Object(
  { role: AlbumUserRoleSchema },
  { ref: 'UpdateAlbumUserDto' },
)

export type UpdateAlbumUserDto = Static<typeof UpdateAlbumUserDtoSchema>

export const UpdateAssetDtoSchema = Type.Object(
  {
    dateTimeOriginal: Type.Optional(Type.String({ description: 'Original date and time' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Asset description' }), Type.Null()]),
    ),
    isFavorite: Type.Optional(Type.Boolean({ description: 'Mark as favorite' })),
    latitude: Type.Optional(
      Type.Number({ minimum: -90, maximum: 90, description: 'Latitude coordinate' }),
    ),
    livePhotoVideoId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          description: 'Live photo video ID',
        }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(
      Type.Number({ minimum: -180, maximum: 180, description: 'Longitude coordinate' }),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 5,
          description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
        }),
        Type.Null(),
      ]),
    ),
    visibility: Type.Optional(AssetVisibilitySchema),
  },
  { ref: 'UpdateAssetDto' },
)

export type UpdateAssetDto = Static<typeof UpdateAssetDtoSchema>

export const UpdateLibraryDtoSchema = Type.Object(
  {
    exclusionPatterns: Type.Optional(
      Type.Array(Type.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
    ),
    importPaths: Type.Optional(
      Type.Array(Type.String(), { maxItems: 128, description: 'Import paths (max 128)' }),
    ),
    name: Type.Optional(Type.String({ minLength: 1, description: 'Library name' })),
  },
  { ref: 'UpdateLibraryDto' },
)

export type UpdateLibraryDto = Static<typeof UpdateLibraryDtoSchema>

export const UserAdminCreateDtoSchema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    isAdmin: Type.Optional(Type.Boolean({ description: 'Grant admin privileges' })),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    notify: Type.Optional(Type.Boolean({ description: 'Send notification email' })),
    password: Type.String({ description: 'User password' }),
    pinCode: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^\\d{6}$', description: 'PIN code', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    quotaSizeInBytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Storage quota in bytes',
        }),
        Type.Null(),
      ]),
    ),
    shouldChangePassword: Type.Optional(
      Type.Boolean({ description: 'Require password change on next login' }),
    ),
    storageLabel: Type.Optional(
      Type.Union([Type.String({ description: 'Storage label' }), Type.Null()]),
    ),
  },
  { ref: 'UserAdminCreateDto' },
)

export type UserAdminCreateDto = Static<typeof UserAdminCreateDtoSchema>

export const UserAdminDeleteDtoSchema = Type.Object(
  { force: Type.Optional(Type.Boolean({ description: 'Force delete even if user has assets' })) },
  { ref: 'UserAdminDeleteDto' },
)

export type UserAdminDeleteDto = Static<typeof UserAdminDeleteDtoSchema>

export const UserStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('removing'), Type.Literal('deleted')],
  { ref: 'UserStatus', description: 'User status' },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const UserAdminResponseDtoSchema = Type.Object(
  {
    avatarColor: UserAvatarColorSchema,
    clusterGroupId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Cluster group the user is a member of',
    }),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Creation date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    deletedAt: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'Deletion date',
        examples: ['2024-01-01T00:00:00.000Z'],
      }),
      Type.Null(),
    ]),
    email: Type.String({
      format: 'email',
      pattern:
        "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
      description: 'User email',
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'User ID',
    }),
    isAdmin: Type.Boolean({ description: 'Is admin user' }),
    license: Type.Union([UserLicenseSchema, Type.Null()]),
    name: Type.Union([Type.String({ description: 'User name' }), Type.Null()]),
    oauthId: Type.Union([Type.String({ description: 'OAuth ID' }), Type.Null()]),
    profileChangedAt: Type.String({ format: 'date-time', description: 'Profile change date' }),
    profileImagePath: Type.Union([Type.String({ description: 'Profile image path' }), Type.Null()]),
    quotaSizeInBytes: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Storage quota in bytes',
      }),
      Type.Null(),
    ]),
    quotaUsageInBytes: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Storage usage in bytes',
      }),
      Type.Null(),
    ]),
    shouldChangePassword: Type.Boolean({ description: 'Require password change on next login' }),
    status: UserStatusSchema,
    storageLabel: Type.Union([Type.String({ description: 'Storage label' }), Type.Null()]),
    updatedAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Last update date',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'UserAdminResponseDto' },
)

export type UserAdminResponseDto = Static<typeof UserAdminResponseDtoSchema>

export const UserAdminUpdateDtoSchema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    email: Type.Optional(
      Type.String({
        format: 'email',
        pattern:
          "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
        description: 'User email',
      }),
    ),
    isAdmin: Type.Optional(Type.Boolean({ description: 'Grant admin privileges' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'User name' }), Type.Null()])),
    password: Type.Optional(Type.String({ description: 'User password' })),
    pinCode: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^\\d{6}$', description: 'PIN code', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    quotaSizeInBytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Storage quota in bytes',
        }),
        Type.Null(),
      ]),
    ),
    shouldChangePassword: Type.Optional(
      Type.Boolean({ description: 'Require password change on next login' }),
    ),
    storageLabel: Type.Optional(
      Type.Union([Type.String({ description: 'Storage label' }), Type.Null()]),
    ),
  },
  { ref: 'UserAdminUpdateDto' },
)

export type UserAdminUpdateDto = Static<typeof UserAdminUpdateDtoSchema>

export const UserConfigClipDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether the task is enabled' }) },
  { ref: 'UserConfigClipDto' },
)

export type UserConfigClipDto = Static<typeof UserConfigClipDtoSchema>

export const UserConfigFFmpegRealtimeDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enable real-time HLS transcoding (alpha)' }),
    resolutions: Type.Array(HlsVideoResolutionSchema, {
      description: 'Resolutions to use for real-time HLS transcoding',
    }),
    videoCodecs: Type.Array(VideoCodecSchema, {
      description: 'Video codecs to use for real-time HLS transcoding',
    }),
  },
  { ref: 'UserConfigFFmpegRealtimeDto' },
)

export type UserConfigFFmpegRealtimeDto = Static<typeof UserConfigFFmpegRealtimeDtoSchema>

export const UserConfigFFmpegDtoSchema = Type.Object(
  { realtime: UserConfigFFmpegRealtimeDtoSchema },
  { ref: 'UserConfigFFmpegDto' },
)

export type UserConfigFFmpegDto = Static<typeof UserConfigFFmpegDtoSchema>

export const UserConfigGeneratedFullsizeImageDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'UserConfigGeneratedFullsizeImageDto' },
)

export type UserConfigGeneratedFullsizeImageDto = Static<
  typeof UserConfigGeneratedFullsizeImageDtoSchema
>

export const UserConfigGeneratedImageDtoSchema = Type.Object(
  { size: Type.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Size' }) },
  { ref: 'UserConfigGeneratedImageDto' },
)

export type UserConfigGeneratedImageDto = Static<typeof UserConfigGeneratedImageDtoSchema>

export const UserConfigImageDtoSchema = Type.Object(
  {
    fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
    preview: UserConfigGeneratedImageDtoSchema,
    thumbnail: UserConfigGeneratedImageDtoSchema,
  },
  { ref: 'UserConfigImageDto' },
)

export type UserConfigImageDto = Static<typeof UserConfigImageDtoSchema>

export const UserConfigDuplicateDetectionDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether the task is enabled' }) },
  { ref: 'UserConfigDuplicateDetectionDto' },
)

export type UserConfigDuplicateDetectionDto = Static<typeof UserConfigDuplicateDetectionDtoSchema>

export const UserConfigFacialRecognitionDtoSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the task is enabled' }),
    minFaces: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Minimum number of faces required for recognition',
    }),
  },
  { ref: 'UserConfigFacialRecognitionDto' },
)

export type UserConfigFacialRecognitionDto = Static<typeof UserConfigFacialRecognitionDtoSchema>

export const UserConfigOcrDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether the task is enabled' }) },
  { ref: 'UserConfigOcrDto' },
)

export type UserConfigOcrDto = Static<typeof UserConfigOcrDtoSchema>

export const UserConfigMachineLearningDtoSchema = Type.Object(
  {
    clip: UserConfigClipDtoSchema,
    duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
    enabled: Type.Boolean({ description: 'Enabled' }),
    facialRecognition: UserConfigFacialRecognitionDtoSchema,
    ocr: UserConfigOcrDtoSchema,
  },
  { ref: 'UserConfigMachineLearningDto' },
)

export type UserConfigMachineLearningDto = Static<typeof UserConfigMachineLearningDtoSchema>

export const UserConfigMapDtoSchema = Type.Object(
  {
    darkStyle: Type.String({ format: 'uri', description: 'Dark map style URL' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
    lightStyle: Type.String({ format: 'uri', description: 'Light map style URL' }),
  },
  { ref: 'UserConfigMapDto' },
)

export type UserConfigMapDto = Static<typeof UserConfigMapDtoSchema>

export const UserConfigSmtpDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether SMTP email notifications are enabled' }) },
  { ref: 'UserConfigSmtpDto' },
)

export type UserConfigSmtpDto = Static<typeof UserConfigSmtpDtoSchema>

export const UserConfigNotificationsDtoSchema = Type.Object(
  { smtp: UserConfigSmtpDtoSchema },
  { ref: 'UserConfigNotificationsDto' },
)

export type UserConfigNotificationsDto = Static<typeof UserConfigNotificationsDtoSchema>

export const UserConfigOAuthDtoSchema = Type.Object(
  {
    accountManagementUrl: Type.Optional(
      Type.String({ description: 'Account management URL', default: '' }),
    ),
    autoLaunch: Type.Boolean({ description: 'Auto launch' }),
    buttonText: Type.String({ description: 'Button text' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'UserConfigOAuthDto' },
)

export type UserConfigOAuthDto = Static<typeof UserConfigOAuthDtoSchema>

export const UserConfigPasskeyDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'UserConfigPasskeyDto' },
)

export type UserConfigPasskeyDto = Static<typeof UserConfigPasskeyDtoSchema>

export const UserConfigPasswordLoginDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'UserConfigPasswordLoginDto' },
)

export type UserConfigPasswordLoginDto = Static<typeof UserConfigPasswordLoginDtoSchema>

export const UserConfigReverseGeocodingDtoSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Enabled' }) },
  { ref: 'UserConfigReverseGeocodingDto' },
)

export type UserConfigReverseGeocodingDto = Static<typeof UserConfigReverseGeocodingDtoSchema>

export const UserConfigServerDtoSchema = Type.Object(
  {
    externalDomain: Type.String({ description: 'External domain' }),
    loginPageMessage: Type.String({ description: 'Login page message' }),
    publicUsers: Type.Boolean({ description: 'Public users' }),
  },
  { ref: 'UserConfigServerDto' },
)

export type UserConfigServerDto = Static<typeof UserConfigServerDtoSchema>

export const UserConfigTrashDtoSchema = Type.Object(
  {
    days: Type.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Days' }),
    enabled: Type.Boolean({ description: 'Enabled' }),
  },
  { ref: 'UserConfigTrashDto' },
)

export type UserConfigTrashDto = Static<typeof UserConfigTrashDtoSchema>

export const UserConfigUserDtoSchema = Type.Object(
  {
    deleteDelay: Type.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Delete delay',
    }),
  },
  { ref: 'UserConfigUserDto' },
)

export type UserConfigUserDto = Static<typeof UserConfigUserDtoSchema>

export const UserConfigDtoSchema = Type.Object(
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
  {
    ref: 'UserConfigDto',
    description: 'Configuration properties that are visible to a logged user',
  },
)

export type UserConfigDto = Static<typeof UserConfigDtoSchema>

export const UserPreferencesResponseDtoSchema = Type.Object(
  {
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
  },
  { ref: 'UserPreferencesResponseDto' },
)

export type UserPreferencesResponseDto = Static<typeof UserPreferencesResponseDtoSchema>

export const UserPreferencesUpdateDtoSchema = Type.Object(
  {
    albums: Type.Optional(AlbumsUpdateSchema),
    avatar: Type.Optional(AvatarUpdateSchema),
    cast: Type.Optional(CastUpdateSchema),
    download: Type.Optional(DownloadUpdateSchema),
    emailNotifications: Type.Optional(EmailNotificationsUpdateSchema),
    folders: Type.Optional(FoldersUpdateSchema),
    memories: Type.Optional(MemoriesUpdateSchema),
    people: Type.Optional(PeopleUpdateSchema),
    purchase: Type.Optional(PurchaseUpdateSchema),
    ratings: Type.Optional(RatingsUpdateSchema),
    recentlyAdded: Type.Optional(RecentlyAddedUpdateSchema),
    sharedLinks: Type.Optional(SharedLinksUpdateSchema),
    tags: Type.Optional(TagsUpdateSchema),
  },
  { ref: 'UserPreferencesUpdateDto' },
)

export type UserPreferencesUpdateDto = Static<typeof UserPreferencesUpdateDtoSchema>

export const UserUpdateMeDtoSchema = Type.Object(
  {
    avatarColor: Type.Optional(Type.Union([UserAvatarColorSchema, Type.Null()])),
    email: Type.Optional(
      Type.String({
        format: 'email',
        pattern:
          "^[\\p{L}\\p{M}\\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?)*$",
        description: 'User email',
      }),
    ),
    name: Type.Optional(Type.Union([Type.String({ description: 'User name' }), Type.Null()])),
  },
  { ref: 'UserUpdateMeDto' },
)

export type UserUpdateMeDto = Static<typeof UserUpdateMeDtoSchema>

export const ValidateAccessTokenResponseDtoSchema = Type.Object(
  { authStatus: Type.Boolean({ description: 'Authentication status' }) },
  { ref: 'ValidateAccessTokenResponseDto' },
)

export type ValidateAccessTokenResponseDto = Static<typeof ValidateAccessTokenResponseDtoSchema>

export const ValidateLibraryDtoSchema = Type.Object(
  {
    exclusionPatterns: Type.Optional(
      Type.Array(Type.String(), { maxItems: 128, description: 'Exclusion patterns (max 128)' }),
    ),
    importPaths: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 128,
        description: 'Import paths to validate (max 128)',
      }),
    ),
  },
  { ref: 'ValidateLibraryDto' },
)

export type ValidateLibraryDto = Static<typeof ValidateLibraryDtoSchema>

export const ValidateLibraryImportPathResponseDtoSchema = Type.Object(
  {
    importPath: Type.String({ description: 'Import path' }),
    isValid: Type.Boolean({ description: 'Is valid' }),
    message: Type.Optional(Type.String({ description: 'Validation message' })),
  },
  { ref: 'ValidateLibraryImportPathResponseDto' },
)

export type ValidateLibraryImportPathResponseDto = Static<
  typeof ValidateLibraryImportPathResponseDtoSchema
>

export const ValidateLibraryResponseDtoSchema = Type.Object(
  {
    importPaths: Type.Optional(
      Type.Array(ValidateLibraryImportPathResponseDtoSchema, {
        description: 'Validation results for import paths',
      }),
    ),
  },
  { ref: 'ValidateLibraryResponseDto' },
)

export type ValidateLibraryResponseDto = Static<typeof ValidateLibraryResponseDtoSchema>

export const VersionCheckStateResponseDtoSchema = Type.Object(
  {
    checkedAt: Type.Union([Type.String({ description: 'Last check timestamp' }), Type.Null()]),
    releaseVersion: Type.Union([Type.String({ description: 'Release version' }), Type.Null()]),
  },
  { ref: 'VersionCheckStateResponseDto' },
)

export type VersionCheckStateResponseDto = Static<typeof VersionCheckStateResponseDtoSchema>

export const WorkflowStepDtoSchema = Type.Object(
  {
    config: Type.Union(
      [Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }), Type.Null()],
      { description: 'Step configuration' },
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Step is enabled' })),
    method: Type.String({ description: 'Step plugin method' }),
  },
  { ref: 'WorkflowStepDto' },
)

export type WorkflowStepDto = Static<typeof WorkflowStepDtoSchema>

export const WorkflowCreateDtoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Workflow description' }), Type.Null()]),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Workflow enabled' })),
    logging: Type.Optional(Type.Boolean({ description: 'Workflow logs run results' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Workflow name' }), Type.Null()])),
    steps: Type.Optional(Type.Array(WorkflowStepDtoSchema)),
    trigger: WorkflowTriggerSchema,
  },
  { ref: 'WorkflowCreateDto' },
)

export type WorkflowCreateDto = Static<typeof WorkflowCreateDtoSchema>

export const WorkflowResultSchema = Type.Union(
  [Type.Literal('completed'), Type.Literal('halted'), Type.Literal('error')],
  { ref: 'WorkflowResult', description: 'Workflow run result' },
)

export type WorkflowResult = Static<typeof WorkflowResultSchema>

export const WorkflowLogEntryDtoSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Workflow run date/time',
      examples: ['2024-01-01T00:00:00.000Z'],
    }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Workflow log entry ID',
    }),
    lastStep: Type.Optional(
      Type.Object(
        {
          index: Type.Integer({
            exclusiveMinimum: 0,
            maximum: 9007199254740991,
            description: 'Index of the step in the workflow',
          }),
          method: Type.String({ description: 'Method of the step' }),
        },
        { description: 'Last step ran, if the workflow ended early' },
      ),
    ),
    result: WorkflowResultSchema,
    triggerDataId: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        description: 'Workflow trigger data ID',
      }),
    ),
  },
  { ref: 'WorkflowLogEntryDto' },
)

export type WorkflowLogEntryDto = Static<typeof WorkflowLogEntryDtoSchema>

export const WorkflowResponseDtoSchema = Type.Object(
  {
    createdAt: Type.String({ description: 'Creation date' }),
    description: Type.Union([Type.String({ description: 'Workflow description' }), Type.Null()]),
    enabled: Type.Boolean({ description: 'Workflow enabled' }),
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      description: 'Workflow ID',
    }),
    logging: Type.Boolean({ description: 'Workflow logs run results' }),
    name: Type.Union([Type.String({ description: 'Workflow name' }), Type.Null()]),
    steps: Type.Array(WorkflowStepDtoSchema, { description: 'Workflow steps' }),
    trigger: WorkflowTriggerSchema,
    updatedAt: Type.String({ description: 'Update date' }),
  },
  { ref: 'WorkflowResponseDto' },
)

export type WorkflowResponseDto = Static<typeof WorkflowResponseDtoSchema>

export const WorkflowShareStepDtoSchema = Type.Object(
  {
    config: Type.Union(
      [Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }), Type.Null()],
      { description: 'Step configuration' },
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Step is enabled' })),
    method: Type.String({ description: 'Step plugin method' }),
  },
  { ref: 'WorkflowShareStepDto' },
)

export type WorkflowShareStepDto = Static<typeof WorkflowShareStepDtoSchema>

export const WorkflowShareResponseDtoSchema = Type.Object(
  {
    description: Type.Union([Type.String({ description: 'Workflow description' }), Type.Null()]),
    name: Type.Union([Type.String({ description: 'Workflow name' }), Type.Null()]),
    steps: Type.Array(WorkflowShareStepDtoSchema, { description: 'Workflow steps' }),
    trigger: WorkflowTriggerSchema,
  },
  { ref: 'WorkflowShareResponseDto' },
)

export type WorkflowShareResponseDto = Static<typeof WorkflowShareResponseDtoSchema>

export const WorkflowTriggerResponseDtoSchema = Type.Object(
  {
    trigger: WorkflowTriggerSchema,
    types: Type.Array(WorkflowTypeSchema, { description: 'Workflow types' }),
  },
  { ref: 'WorkflowTriggerResponseDto' },
)

export type WorkflowTriggerResponseDto = Static<typeof WorkflowTriggerResponseDtoSchema>

export const WorkflowUpdateDtoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Workflow description' }), Type.Null()]),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Workflow enabled' })),
    logging: Type.Optional(Type.Boolean({ description: 'Workflow logs run results' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Workflow name' }), Type.Null()])),
    steps: Type.Optional(Type.Array(WorkflowStepDtoSchema)),
    trigger: Type.Optional(WorkflowTriggerSchema),
  },
  { ref: 'WorkflowUpdateDto' },
)

export type WorkflowUpdateDto = Static<typeof WorkflowUpdateDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  in: 'header',
  scheme: 'Bearer',
  type: 'http',
}
export const CookieSecurityScheme = { in: 'cookie', name: 'immich_access_token', type: 'apiKey' }
