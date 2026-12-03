import { t } from 'elysia'

export const CancelJobResponseSchema = t.Object(
  {},
  {
    description:
      'The response body contains a JSON object. If the job is successfully canceled, the value of <code>Success</code> is <code>true</code>.',
  },
)

export const ValidationExceptionSchema = t.Unknown()

export const IncompatibleVersionExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const IdSchema = t.String({ pattern: '^\\d{13}-\\w{6}$' })

export const StringSchema = t.String()

export const LongKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const FrameRateSchema = t.String({
  pattern: '(^auto$)|(^10$)|(^15$)|(^23.97$)|(^24$)|(^25$)|(^29.97$)|(^30$)|(^50$)|(^60$)',
})

export const ResolutionSchema = t.String({ pattern: '(^auto$)|(^\\d{1,5}x\\d{1,5}$)' })

export const AspectRatioSchema = t.String({ pattern: '(^auto$)|(^1:1$)|(^4:3$)|(^3:2$)|(^16:9$)' })

export const InterlacedSchema = t.String({ pattern: '(^auto$)|(^true$)|(^false$)' })

export const JobContainerSchema = t.String({
  pattern:
    '(^auto$)|(^3gp$)|(^asf$)|(^avi$)|(^divx$)|(^flv$)|(^mkv$)|(^mov$)|(^mp4$)|(^mpeg$)|(^mpeg-ps$)|(^mpeg-ts$)|(^mxf$)|(^ogg$)|(^ts$)|(^vob$)|(^wav$)|(^webm$)|(^mp3$)|(^m4a$)|(^aac$)',
})

export const EncryptionModeSchema = t.String({
  pattern: '(^s3$)|(^s3-aws-kms$)|(^aes-cbc-pkcs7$)|(^aes-ctr$)|(^aes-gcm$)',
})

export const Base64EncodedStringSchema = t.String({
  pattern: '^$|(^(?:[A-Za-z0-9\\+/]{4})*(?:[A-Za-z0-9\\+/]{2}==|[A-Za-z0-9\\+/]{3}=)?$)',
})

export const ZeroTo255StringSchema = t.String({ minLength: 0, maxLength: 255 })

export const EncryptionSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([Base64EncodedStringSchema, t.Unknown()])),
    KeyMd5: t.Optional(t.Intersect([Base64EncodedStringSchema, t.Unknown()])),
    InitializationVector: t.Optional(t.Intersect([ZeroTo255StringSchema, t.Unknown()])),
  },
  {
    description:
      'The encryption settings, if any, that are used for decrypting your input files or encrypting your output files. If your input file is encrypted, you must specify the mode that Elastic Transcoder uses to decrypt your file, otherwise you must specify the mode you want Elastic Transcoder to use to encrypt your output files.',
  },
)

export const TimeSchema = t.String({
  pattern:
    '(^\\d{1,5}(\\.\\d{0,3})?$)|(^([0-1]?[0-9]:|2[0-3]:)?([0-5]?[0-9]:)?[0-5]?[0-9](\\.\\d{0,3})?$)',
})

export const TimeSpanSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'Settings that determine when a clip begins and how long it lasts.' },
)

export const CaptionMergePolicySchema = t.String({
  pattern: '(^MergeOverride$)|(^MergeRetain$)|(^Override$)',
})

export const KeySchema = t.String({ minLength: 1, maxLength: 255 })

export const TimeOffsetSchema = t.String({
  pattern:
    '(^[+-]?\\d{1,5}(\\.\\d{0,3})?$)|(^[+-]?([0-1]?[0-9]:|2[0-3]:)?([0-5]?[0-9]:)?[0-5]?[0-9](\\.\\d{0,3})?$)',
})

export const NameSchema = t.String({ minLength: 1, maxLength: 40 })

export const CaptionSourceSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([LongKeySchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    TimeOffset: t.Optional(t.Intersect([TimeOffsetSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
  },
  {
    description:
      'A source file for the input sidecar captions used during the transcoding process.',
  },
)

export const CaptionSourcesSchema = t.Array(CaptionSourceSchema, { maxItems: 20 })

export const InputCaptionsSchema = t.Object(
  {
    MergePolicy: t.Optional(t.Intersect([CaptionMergePolicySchema, t.Unknown()])),
    CaptionSources: t.Optional(t.Intersect([CaptionSourcesSchema, t.Unknown()])),
  },
  { description: 'The captions to be created, if any.' },
)

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const FloatStringSchema = t.String({ pattern: '^\\d{1,5}(\\.\\d{0,5})?$' })

export const NullableLongSchema = t.Integer({ maximum: 9007199254740991 })

export const DetectedPropertiesSchema = t.Object(
  {
    Width: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    FrameRate: t.Optional(t.Intersect([FloatStringSchema, t.Unknown()])),
    FileSize: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  {
    description:
      'The detected properties of the input file. Elastic Transcoder identifies these values from the input file.',
  },
)

export const JobInputSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([LongKeySchema, t.Unknown()])),
    FrameRate: t.Optional(t.Intersect([FrameRateSchema, t.Unknown()])),
    Resolution: t.Optional(t.Intersect([ResolutionSchema, t.Unknown()])),
    AspectRatio: t.Optional(t.Intersect([AspectRatioSchema, t.Unknown()])),
    Interlaced: t.Optional(t.Intersect([InterlacedSchema, t.Unknown()])),
    Container: t.Optional(t.Intersect([JobContainerSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    TimeSpan: t.Optional(t.Intersect([TimeSpanSchema, t.Unknown()])),
    InputCaptions: t.Optional(t.Intersect([InputCaptionsSchema, t.Unknown()])),
    DetectedProperties: t.Optional(t.Intersect([DetectedPropertiesSchema, t.Unknown()])),
  },
  { description: "Information about the file that you're transcoding." },
)

export const JobInputsSchema = t.Array(JobInputSchema, { maxItems: 200 })

export const ThumbnailPatternSchema = t.String({ pattern: '(^$)|(^.*\\{count\\}.*$)' })

export const RotateSchema = t.String({ pattern: '(^auto$)|(^0$)|(^90$)|(^180$)|(^270$)' })

export const JobStatusSchema = t.String({
  pattern: '(^Submitted$)|(^Progressing$)|(^Complete$)|(^Canceled$)|(^Error$)',
})

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 255 })

export const PresetWatermarkIdSchema = t.String({ minLength: 1, maxLength: 40 })

export const WatermarkKeySchema = t.String({
  pattern: '(^.{1,1020}.jpg$)|(^.{1,1019}.jpeg$)|(^.{1,1020}.png$)',
  minLength: 1,
  maxLength: 1024,
})

export const JobWatermarkSchema = t.Object(
  {
    PresetWatermarkId: t.Optional(t.Intersect([PresetWatermarkIdSchema, t.Unknown()])),
    InputKey: t.Optional(t.Intersect([WatermarkKeySchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
  },
  {
    description:
      'Watermarks can be in .png or .jpg format. If you want to display a watermark that is not rectangular, use the .png format, which supports transparency.',
  },
)

export const JobWatermarksSchema = t.Array(JobWatermarkSchema)

export const MergePolicySchema = t.String({
  pattern: '(^Replace$)|(^Prepend$)|(^Append$)|(^Fallback$)',
})

export const DigitsOrAutoSchema = t.String({ pattern: '(^auto$)|(^\\d{2,4}$)' })

export const SizingPolicySchema = t.String({
  pattern: '(^Fit$)|(^Fill$)|(^Stretch$)|(^Keep$)|(^ShrinkToFit$)|(^ShrinkToFill$)',
})

export const PaddingPolicySchema = t.String({ pattern: '(^Pad$)|(^NoPad$)' })

export const JpgOrPngSchema = t.String({ pattern: '(^jpg$)|(^png$)' })

export const ArtworkSchema = t.Object(
  {
    InputKey: t.Optional(t.Intersect([WatermarkKeySchema, t.Unknown()])),
    MaxWidth: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    MaxHeight: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    SizingPolicy: t.Optional(t.Intersect([SizingPolicySchema, t.Unknown()])),
    PaddingPolicy: t.Optional(t.Intersect([PaddingPolicySchema, t.Unknown()])),
    AlbumArtFormat: t.Optional(t.Intersect([JpgOrPngSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The file to be used as album art. There can be multiple artworks associated with an audio file, to a maximum of 20.</p> <p>To remove artwork or leave the artwork empty, you can either set <code>Artwork</code> to null, or set the <code>Merge Policy</code> to "Replace" and use an empty <code>Artwork</code> array.</p> <p>To pass through existing artwork unchanged, set the <code>Merge Policy</code> to "Prepend", "Append", or "Fallback", and use an empty <code>Artwork</code> array.</p>',
  },
)

export const ArtworksSchema = t.Array(ArtworkSchema)

export const JobAlbumArtSchema = t.Object(
  {
    MergePolicy: t.Optional(t.Intersect([MergePolicySchema, t.Unknown()])),
    Artwork: t.Optional(t.Intersect([ArtworksSchema, t.Unknown()])),
  },
  { description: 'The .jpg or .png file associated with an audio file.' },
)

export const ClipSchema = t.Object(
  { TimeSpan: t.Optional(t.Intersect([TimeSpanSchema, t.Unknown()])) },
  {
    description:
      'Settings for one clip in a composition. All jobs in a playlist must have the same clip settings.',
    deprecated: true,
  },
)

export const CompositionSchema = t.Array(ClipSchema, { deprecated: true })

export const CaptionFormatFormatSchema = t.String({
  pattern: '(^mov-text$)|(^srt$)|(^scc$)|(^webvtt$)|(^dfxp$)|(^cea-708$)',
})

export const CaptionFormatPatternSchema = t.String({ pattern: '(^$)|(^.*\\{language\\}.*$)' })

export const CaptionFormatSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([CaptionFormatFormatSchema, t.Unknown()])),
    Pattern: t.Optional(t.Intersect([CaptionFormatPatternSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
  },
  {
    description:
      'The file format of the output captions. If you leave this value blank, Elastic Transcoder returns an error.',
  },
)

export const CaptionFormatsSchema = t.Array(CaptionFormatSchema, { maxItems: 4 })

export const CaptionsSchema = t.Object(
  {
    MergePolicy: t.Optional(t.Intersect([CaptionMergePolicySchema, t.Unknown()])),
    CaptionSources: t.Optional(t.Intersect([CaptionSourcesSchema, t.Unknown()])),
    CaptionFormats: t.Optional(t.Intersect([CaptionFormatsSchema, t.Unknown()])),
  },
  { description: 'The captions to be created, if any.' },
)

export const JobOutputSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ThumbnailPattern: t.Optional(t.Intersect([ThumbnailPatternSchema, t.Unknown()])),
    ThumbnailEncryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    Rotate: t.Optional(t.Intersect([RotateSchema, t.Unknown()])),
    PresetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    SegmentDuration: t.Optional(t.Intersect([FloatStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    StatusDetail: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    Width: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    FrameRate: t.Optional(t.Intersect([FloatStringSchema, t.Unknown()])),
    FileSize: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    Watermarks: t.Optional(t.Intersect([JobWatermarksSchema, t.Unknown()])),
    AlbumArt: t.Optional(t.Intersect([JobAlbumArtSchema, t.Unknown()])),
    Composition: t.Optional(t.Intersect([CompositionSchema, t.Unknown()])),
    Captions: t.Optional(t.Intersect([CaptionsSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    AppliedColorSpaceConversion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<important> <p>Outputs recommended instead.</p> </important> <p>If you specified one output for a job, information about that output. If you specified multiple outputs for a job, the <code>Output</code> object lists information about the first output. This duplicates the information that is listed for the first output in the <code>Outputs</code> object.</p>',
  },
)

export const JobOutputsSchema = t.Array(JobOutputSchema)

export const FilenameSchema = t.String({ minLength: 1, maxLength: 255 })

export const PlaylistFormatSchema = t.String({
  pattern: '(^HLSv3$)|(^HLSv4$)|(^Smooth$)|(^MPEG-DASH$)',
})

export const OutputKeysSchema = t.Array(KeySchema, { maxItems: 30 })

export const HlsContentProtectionMethodSchema = t.String({ pattern: '(^aes-128$)' })

export const ZeroTo512StringSchema = t.String({ minLength: 0, maxLength: 512 })

export const KeyStoragePolicySchema = t.String({ pattern: '(^NoStore$)|(^WithVariantPlaylists$)' })

export const HlsContentProtectionSchema = t.Object(
  {
    Method: t.Optional(t.Intersect([HlsContentProtectionMethodSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([Base64EncodedStringSchema, t.Unknown()])),
    KeyMd5: t.Optional(t.Intersect([Base64EncodedStringSchema, t.Unknown()])),
    InitializationVector: t.Optional(t.Intersect([ZeroTo255StringSchema, t.Unknown()])),
    LicenseAcquisitionUrl: t.Optional(t.Intersect([ZeroTo512StringSchema, t.Unknown()])),
    KeyStoragePolicy: t.Optional(t.Intersect([KeyStoragePolicySchema, t.Unknown()])),
  },
  {
    description:
      'The HLS content protection settings, if any, that you want Elastic Transcoder to apply to your output files.',
  },
)

export const PlayReadyDrmFormatStringSchema = t.String({
  pattern: '(^microsoft$)|(^discretix-3.0$)',
})

export const NonEmptyBase64EncodedStringSchema = t.String({
  pattern: '(^(?:[A-Za-z0-9\\+/]{4})*(?:[A-Za-z0-9\\+/]{2}==|[A-Za-z0-9\\+/]{3}=)?$)',
})

export const KeyIdGuidSchema = t.String({
  pattern:
    '(^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$)|(^[0-9A-Fa-f]{32}$)',
})

export const OneTo512StringSchema = t.String({ minLength: 1, maxLength: 512 })

export const PlayReadyDrmSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([PlayReadyDrmFormatStringSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([NonEmptyBase64EncodedStringSchema, t.Unknown()])),
    KeyMd5: t.Optional(t.Intersect([NonEmptyBase64EncodedStringSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([KeyIdGuidSchema, t.Unknown()])),
    InitializationVector: t.Optional(t.Intersect([ZeroTo255StringSchema, t.Unknown()])),
    LicenseAcquisitionUrl: t.Optional(t.Intersect([OneTo512StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The PlayReady DRM settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.</p> <p>PlayReady DRM encrypts your media files using <code>aes-ctr</code> encryption.</p> <p>If you use DRM for an <code>HLSv3</code> playlist, your outputs must have a master playlist.</p>',
  },
)

export const PlaylistSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilenameSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([PlaylistFormatSchema, t.Unknown()])),
    OutputKeys: t.Optional(t.Intersect([OutputKeysSchema, t.Unknown()])),
    HlsContentProtection: t.Optional(t.Intersect([HlsContentProtectionSchema, t.Unknown()])),
    PlayReadyDrm: t.Optional(t.Intersect([PlayReadyDrmSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    StatusDetail: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      ' Use Only for Fragmented MP4 or MPEG-TS Outputs. If you specify a preset for which the value of Container is <code>fmp4</code> (Fragmented MP4) or <code>ts</code> (MPEG-TS), Playlists contains information about the master playlists that you want Elastic Transcoder to create. We recommend that you create only one master playlist per output format. The maximum number of master playlists in a job is 30. ',
  },
)

export const PlaylistsSchema = t.Array(PlaylistSchema)

export const UserMetadataSchema = t.Record(t.String(), StringSchema)

export const TimingSchema = t.Object(
  {
    SubmitTimeMillis: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    StartTimeMillis: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    FinishTimeMillis: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  { description: 'Details about the timing of a job.' },
)

export const JobSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PipelineId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Input: t.Optional(t.Intersect([JobInputSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([JobInputsSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([JobOutputSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([JobOutputsSchema, t.Unknown()])),
    OutputKeyPrefix: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    Playlists: t.Optional(t.Intersect([PlaylistsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([UserMetadataSchema, t.Unknown()])),
    Timing: t.Optional(t.Intersect([TimingSchema, t.Unknown()])),
  },
  {
    description:
      'A section of the response body that provides information about the job that is created.',
  },
)

export const CreateJobResponseSchema = t.Object(
  { Job: t.Optional(t.Intersect([JobSchema, t.Unknown()])) },
  { description: 'The CreateJobResponse structure.' },
)

export const CreateJobOutputSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ThumbnailPattern: t.Optional(t.Intersect([ThumbnailPatternSchema, t.Unknown()])),
    ThumbnailEncryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    Rotate: t.Optional(t.Intersect([RotateSchema, t.Unknown()])),
    PresetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    SegmentDuration: t.Optional(t.Intersect([FloatStringSchema, t.Unknown()])),
    Watermarks: t.Optional(t.Intersect([JobWatermarksSchema, t.Unknown()])),
    AlbumArt: t.Optional(t.Intersect([JobAlbumArtSchema, t.Unknown()])),
    Composition: t.Optional(t.Intersect([CompositionSchema, t.Unknown()])),
    Captions: t.Optional(t.Intersect([CaptionsSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
  },
  { description: 'The <code>CreateJobOutput</code> structure.' },
)

export const CreateJobPlaylistSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilenameSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([PlaylistFormatSchema, t.Unknown()])),
    OutputKeys: t.Optional(t.Intersect([OutputKeysSchema, t.Unknown()])),
    HlsContentProtection: t.Optional(t.Intersect([HlsContentProtectionSchema, t.Unknown()])),
    PlayReadyDrm: t.Optional(t.Intersect([PlayReadyDrmSchema, t.Unknown()])),
  },
  { description: 'Information about the master playlist.' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const PipelineStatusSchema = t.String({ pattern: '(^Active$)|(^Paused$)' })

export const BucketNameSchema = t.String({ pattern: '^(\\w|\\.|-){1,255}$' })

export const RoleSchema = t.String({ pattern: '^arn:aws:iam::\\w{12}:role/.+$' })

export const KeyArnSchema = t.String({ minLength: 0, maxLength: 255 })

export const SnsTopicSchema = t.String({ pattern: '(^$)|(^arn:aws:sns:.*:\\w{12}:.+$)' })

export const NotificationsSchema = t.Object(
  {
    Progressing: t.Optional(t.Intersect([SnsTopicSchema, t.Unknown()])),
    Completed: t.Optional(t.Intersect([SnsTopicSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([SnsTopicSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([SnsTopicSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The Amazon Simple Notification Service (Amazon SNS) topic or topics to notify in order to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important>',
  },
)

export const StorageClassSchema = t.String({ pattern: '(^ReducedRedundancy$)|(^Standard$)' })

export const GranteeTypeSchema = t.String({ pattern: '(^Canonical$)|(^Email$)|(^Group$)' })

export const GranteeSchema = t.String({ minLength: 1, maxLength: 255 })

export const AccessControlSchema = t.String({
  pattern: '(^FullControl$)|(^Read$)|(^ReadAcp$)|(^WriteAcp$)',
})

export const AccessControlsSchema = t.Array(AccessControlSchema, { maxItems: 30 })

export const PermissionSchema = t.Object(
  {
    GranteeType: t.Optional(t.Intersect([GranteeTypeSchema, t.Unknown()])),
    Grantee: t.Optional(t.Intersect([GranteeSchema, t.Unknown()])),
    Access: t.Optional(t.Intersect([AccessControlsSchema, t.Unknown()])),
  },
  { description: 'The <code>Permission</code> structure.' },
)

export const PermissionsSchema = t.Array(PermissionSchema, { maxItems: 30 })

export const PipelineOutputConfigSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
  },
  { description: 'The <code>PipelineOutputConfig</code> structure.' },
)

export const PipelineSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
    InputBucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    OutputBucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    AwsKmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([NotificationsSchema, t.Unknown()])),
    ContentConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
    ThumbnailConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
  },
  { description: 'The pipeline (queue) that is used to manage jobs.' },
)

export const WarningSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Elastic Transcoder returns a warning if the resources used by your pipeline are not in the same region as the pipeline.</p> <p>Using resources in the same region, such as your Amazon S3 buckets, Amazon SNS notification topics, and AWS KMS key, reduces processing time and prevents cross-regional charges.</p>',
  },
)

export const WarningsSchema = t.Array(WarningSchema)

export const CreatePipelineResponseSchema = t.Object(
  {
    Pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  },
  {
    description:
      'When you create a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export const PresetContainerSchema = t.String({
  pattern:
    '(^mp4$)|(^ts$)|(^webm$)|(^mp3$)|(^flac$)|(^oga$)|(^ogg$)|(^fmp4$)|(^mpg$)|(^flv$)|(^gif$)|(^mxf$)|(^wav$)|(^mp2$)',
})

export const AudioCodecSchema = t.String({
  pattern: '(^AAC$)|(^vorbis$)|(^mp3$)|(^mp2$)|(^pcm$)|(^flac$)',
})

export const AudioSampleRateSchema = t.String({
  pattern: '(^auto$)|(^22050$)|(^32000$)|(^44100$)|(^48000$)|(^96000$)|(^192000$)',
})

export const AudioBitRateSchema = t.String({ pattern: '^\\d{1,3}$' })

export const AudioChannelsSchema = t.String({ pattern: '(^auto$)|(^0$)|(^1$)|(^2$)' })

export const AudioPackingModeSchema = t.String({
  pattern: '(^SingleTrack$)|(^OneChannelPerTrack$)|(^OneChannelPerTrackWithMosTo8Tracks$)',
})

export const AudioCodecProfileSchema = t.String({
  pattern: '(^auto$)|(^AAC-LC$)|(^HE-AAC$)|(^HE-AACv2$)',
})

export const AudioBitDepthSchema = t.String({ pattern: '(^8$)|(^16$)|(^24$)|(^32$)' })

export const AudioBitOrderSchema = t.String({ pattern: '(^LittleEndian$)' })

export const AudioSignedSchema = t.String({ pattern: '(^Unsigned$)|(^Signed$)' })

export const AudioCodecOptionsSchema = t.Object(
  {
    Profile: t.Optional(t.Intersect([AudioCodecProfileSchema, t.Unknown()])),
    BitDepth: t.Optional(t.Intersect([AudioBitDepthSchema, t.Unknown()])),
    BitOrder: t.Optional(t.Intersect([AudioBitOrderSchema, t.Unknown()])),
    Signed: t.Optional(t.Intersect([AudioSignedSchema, t.Unknown()])),
  },
  { description: 'Options associated with your audio codec.' },
)

export const AudioParametersSchema = t.Object(
  {
    Codec: t.Optional(t.Intersect([AudioCodecSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([AudioSampleRateSchema, t.Unknown()])),
    BitRate: t.Optional(t.Intersect([AudioBitRateSchema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([AudioChannelsSchema, t.Unknown()])),
    AudioPackingMode: t.Optional(t.Intersect([AudioPackingModeSchema, t.Unknown()])),
    CodecOptions: t.Optional(t.Intersect([AudioCodecOptionsSchema, t.Unknown()])),
  },
  { description: 'Parameters required for transcoding audio.' },
)

export const VideoCodecSchema = t.String({
  pattern: '(^H\\.264$)|(^vp8$)|(^vp9$)|(^mpeg2$)|(^gif$)',
})

export const CodecOptionSchema = t.String({ minLength: 1, maxLength: 255 })

export const CodecOptionsSchema = t.Record(t.String(), CodecOptionSchema, { maxProperties: 30 })

export const KeyframesMaxDistSchema = t.String({ pattern: '^\\d{1,6}$' })

export const FixedGOPSchema = t.String({ pattern: '(^true$)|(^false$)' })

export const VideoBitRateSchema = t.String({ pattern: '(^\\d{2,5}$)|(^auto$)' })

export const MaxFrameRateSchema = t.String({
  pattern: '(^10$)|(^15$)|(^23.97$)|(^24$)|(^25$)|(^29.97$)|(^30$)|(^50$)|(^60$)',
})

export const PixelsOrPercentSchema = t.String({
  pattern: '(^\\d{1,3}(\\.\\d{0,5})?%$)|(^\\d{1,4}?px$)',
})

export const WatermarkSizingPolicySchema = t.String({
  pattern: '(^Fit$)|(^Stretch$)|(^ShrinkToFit$)',
})

export const HorizontalAlignSchema = t.String({ pattern: '(^Left$)|(^Right$)|(^Center$)' })

export const VerticalAlignSchema = t.String({ pattern: '(^Top$)|(^Bottom$)|(^Center$)' })

export const OpacitySchema = t.String({ pattern: '^\\d{1,3}(\\.\\d{0,20})?$' })

export const TargetSchema = t.String({ pattern: '(^Content$)|(^Frame$)' })

export const PresetWatermarkSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([PresetWatermarkIdSchema, t.Unknown()])),
    MaxWidth: t.Optional(t.Intersect([PixelsOrPercentSchema, t.Unknown()])),
    MaxHeight: t.Optional(t.Intersect([PixelsOrPercentSchema, t.Unknown()])),
    SizingPolicy: t.Optional(t.Intersect([WatermarkSizingPolicySchema, t.Unknown()])),
    HorizontalAlign: t.Optional(t.Intersect([HorizontalAlignSchema, t.Unknown()])),
    HorizontalOffset: t.Optional(t.Intersect([PixelsOrPercentSchema, t.Unknown()])),
    VerticalAlign: t.Optional(t.Intersect([VerticalAlignSchema, t.Unknown()])),
    VerticalOffset: t.Optional(t.Intersect([PixelsOrPercentSchema, t.Unknown()])),
    Opacity: t.Optional(t.Intersect([OpacitySchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([TargetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Settings for the size, location, and opacity of graphics that you want Elastic Transcoder to overlay over videos that are transcoded using this preset. You can specify settings for up to four watermarks. Watermarks appear in the specified size and location, and with the specified opacity for the duration of the transcoded video.</p> <p>Watermarks can be in .png or .jpg format. If you want to display a watermark that is not rectangular, use the .png format, which supports transparency.</p> <p>When you create a job that uses this preset, you specify the .png or .jpg graphics that you want Elastic Transcoder to include in the transcoded videos. You can specify fewer graphics in the job than you specify watermark settings in the preset, which allows you to use the same preset for up to four watermarks that have different dimensions.</p>',
  },
)

export const PresetWatermarksSchema = t.Array(PresetWatermarkSchema)

export const VideoParametersSchema = t.Object(
  {
    Codec: t.Optional(t.Intersect([VideoCodecSchema, t.Unknown()])),
    CodecOptions: t.Optional(t.Intersect([CodecOptionsSchema, t.Unknown()])),
    KeyframesMaxDist: t.Optional(t.Intersect([KeyframesMaxDistSchema, t.Unknown()])),
    FixedGOP: t.Optional(t.Intersect([FixedGOPSchema, t.Unknown()])),
    BitRate: t.Optional(t.Intersect([VideoBitRateSchema, t.Unknown()])),
    FrameRate: t.Optional(t.Intersect([FrameRateSchema, t.Unknown()])),
    MaxFrameRate: t.Optional(t.Intersect([MaxFrameRateSchema, t.Unknown()])),
    Resolution: t.Optional(t.Intersect([ResolutionSchema, t.Unknown()])),
    AspectRatio: t.Optional(t.Intersect([AspectRatioSchema, t.Unknown()])),
    MaxWidth: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    MaxHeight: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    DisplayAspectRatio: t.Optional(t.Intersect([AspectRatioSchema, t.Unknown()])),
    SizingPolicy: t.Optional(t.Intersect([SizingPolicySchema, t.Unknown()])),
    PaddingPolicy: t.Optional(t.Intersect([PaddingPolicySchema, t.Unknown()])),
    Watermarks: t.Optional(t.Intersect([PresetWatermarksSchema, t.Unknown()])),
  },
  { description: 'The <code>VideoParameters</code> structure.' },
)

export const DigitsSchema = t.String({ pattern: '^\\d{1,5}$' })

export const ThumbnailResolutionSchema = t.String({ pattern: '^\\d{1,5}x\\d{1,5}$' })

export const ThumbnailsSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([JpgOrPngSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([DigitsSchema, t.Unknown()])),
    Resolution: t.Optional(t.Intersect([ThumbnailResolutionSchema, t.Unknown()])),
    AspectRatio: t.Optional(t.Intersect([AspectRatioSchema, t.Unknown()])),
    MaxWidth: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    MaxHeight: t.Optional(t.Intersect([DigitsOrAutoSchema, t.Unknown()])),
    SizingPolicy: t.Optional(t.Intersect([SizingPolicySchema, t.Unknown()])),
    PaddingPolicy: t.Optional(t.Intersect([PaddingPolicySchema, t.Unknown()])),
  },
  { description: 'Thumbnails for videos.' },
)

export const PresetTypeSchema = t.String({ pattern: '(^System$)|(^Custom$)' })

export const PresetSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Container: t.Optional(t.Intersect([PresetContainerSchema, t.Unknown()])),
    Audio: t.Optional(t.Intersect([AudioParametersSchema, t.Unknown()])),
    Video: t.Optional(t.Intersect([VideoParametersSchema, t.Unknown()])),
    Thumbnails: t.Optional(t.Intersect([ThumbnailsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PresetTypeSchema, t.Unknown()])),
  },
  {
    description:
      "Presets are templates that contain most of the settings for transcoding media files from one format to another. Elastic Transcoder includes some default presets for common formats, for example, several iPod and iPhone versions. You can also create your own presets for formats that aren't included among the default presets. You specify which preset you want to use when you create a job.",
  },
)

export const CreatePresetResponseSchema = t.Object(
  {
    Preset: t.Optional(t.Intersect([PresetSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The <code>CreatePresetResponse</code> structure.' },
)

export const DeletePipelineResponseSchema = t.Object(
  {},
  { description: 'The <code>DeletePipelineResponse</code> structure.' },
)

export const DeletePresetResponseSchema = t.Object(
  {},
  { description: 'The <code>DeletePresetResponse</code> structure.' },
)

export const JobsSchema = t.Array(JobSchema)

export const ListJobsByPipelineResponseSchema = t.Object(
  {
    Jobs: t.Optional(t.Intersect([JobsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'The <code>ListJobsByPipelineResponse</code> structure.' },
)

export const ListJobsByStatusResponseSchema = t.Object(
  {
    Jobs: t.Optional(t.Intersect([JobsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: ' The <code>ListJobsByStatusResponse</code> structure. ' },
)

export const PipelinesSchema = t.Array(PipelineSchema)

export const ListPipelinesResponseSchema = t.Object(
  {
    Pipelines: t.Optional(t.Intersect([PipelinesSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'A list of the pipelines associated with the current AWS account.' },
)

export const PresetsSchema = t.Array(PresetSchema)

export const ListPresetsResponseSchema = t.Object(
  {
    Presets: t.Optional(t.Intersect([PresetsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'The <code>ListPresetsResponse</code> structure.' },
)

export const ReadJobResponseSchema = t.Object(
  { Job: t.Optional(t.Intersect([JobSchema, t.Unknown()])) },
  { description: 'The <code>ReadJobResponse</code> structure.' },
)

export const ReadPipelineResponseSchema = t.Object(
  {
    Pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  },
  { description: 'The <code>ReadPipelineResponse</code> structure.' },
)

export const ReadPresetResponseSchema = t.Object(
  { Preset: t.Optional(t.Intersect([PresetSchema, t.Unknown()])) },
  { description: 'The <code>ReadPresetResponse</code> structure.' },
)

export const SuccessSchema = t.String({ pattern: '(^true$)|(^false$)' })

export const ExceptionMessagesSchema = t.Array(StringSchema)

export const TestRoleResponseSchema = t.Object(
  {
    Success: t.Optional(t.Intersect([SuccessSchema, t.Unknown()])),
    Messages: t.Optional(t.Intersect([ExceptionMessagesSchema, t.Unknown()])),
  },
  { description: 'The <code>TestRoleResponse</code> structure.', deprecated: true },
)

export const UpdatePipelineResponseSchema = t.Object(
  {
    Pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  },
  {
    description:
      'When you update a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export const UpdatePipelineNotificationsResponseSchema = t.Object(
  { Pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])) },
  { description: 'The <code>UpdatePipelineNotificationsResponse</code> structure.' },
)

export const UpdatePipelineStatusResponseSchema = t.Object(
  { Pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])) },
  {
    description:
      'When you update status for a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export const AscendingSchema = t.String({ pattern: '(^true$)|(^false$)' })

export const CancelJobRequestSchema = t.Object(
  {},
  { title: 'CancelJobRequest', description: 'The <code>CancelJobRequest</code> structure.' },
)

export const CreateJobOutputsSchema = t.Array(CreateJobOutputSchema, { maxItems: 30 })

export const CreateJobPlaylistsSchema = t.Array(CreateJobPlaylistSchema, { maxItems: 30 })

export const CreateJobRequestSchema = t.Object(
  {
    PipelineId: t.Intersect([IdSchema, t.Unknown()]),
    Input: t.Optional(t.Intersect([JobInputSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([JobInputsSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([CreateJobOutputSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([CreateJobOutputsSchema, t.Unknown()])),
    OutputKeyPrefix: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    Playlists: t.Optional(t.Intersect([CreateJobPlaylistsSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([UserMetadataSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest', description: 'The <code>CreateJobRequest</code> structure.' },
)

export const CreatePipelineRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    InputBucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    OutputBucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    AwsKmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([NotificationsSchema, t.Unknown()])),
    ContentConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
    ThumbnailConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
  },
  {
    title: 'CreatePipelineRequest',
    description: 'The <code>CreatePipelineRequest</code> structure.',
  },
)

export const CreatePresetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Container: t.Intersect([PresetContainerSchema, t.Unknown()]),
    Video: t.Optional(t.Intersect([VideoParametersSchema, t.Unknown()])),
    Audio: t.Optional(t.Intersect([AudioParametersSchema, t.Unknown()])),
    Thumbnails: t.Optional(t.Intersect([ThumbnailsSchema, t.Unknown()])),
  },
  { title: 'CreatePresetRequest', description: 'The <code>CreatePresetRequest</code> structure.' },
)

export const DeletePipelineRequestSchema = t.Object(
  {},
  {
    title: 'DeletePipelineRequest',
    description: 'The <code>DeletePipelineRequest</code> structure.',
  },
)

export const DeletePresetRequestSchema = t.Object(
  {},
  { title: 'DeletePresetRequest', description: 'The <code>DeletePresetRequest</code> structure.' },
)

export const ListJobsByPipelineRequestSchema = t.Object(
  {},
  {
    title: 'ListJobsByPipelineRequest',
    description: 'The <code>ListJobsByPipelineRequest</code> structure.',
  },
)

export const ListJobsByStatusRequestSchema = t.Object(
  {},
  {
    title: 'ListJobsByStatusRequest',
    description: 'The <code>ListJobsByStatusRequest</code> structure.',
  },
)

export const ListPipelinesRequestSchema = t.Object(
  {},
  { title: 'ListPipelinesRequest', description: 'The <code>ListPipelineRequest</code> structure.' },
)

export const ListPresetsRequestSchema = t.Object(
  {},
  { title: 'ListPresetsRequest', description: 'The <code>ListPresetsRequest</code> structure.' },
)

export const ReadJobRequestSchema = t.Object(
  {},
  { title: 'ReadJobRequest', description: 'The <code>ReadJobRequest</code> structure.' },
)

export const ReadPipelineRequestSchema = t.Object(
  {},
  { title: 'ReadPipelineRequest', description: 'The <code>ReadPipelineRequest</code> structure.' },
)

export const ReadPresetRequestSchema = t.Object(
  {},
  { title: 'ReadPresetRequest', description: 'The <code>ReadPresetRequest</code> structure.' },
)

export const SnsTopicsSchema = t.Array(SnsTopicSchema, { maxItems: 30 })

export const TestRoleRequestSchema = t.Object(
  {
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    InputBucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    OutputBucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    Topics: t.Intersect([SnsTopicsSchema, t.Unknown()]),
  },
  {
    title: 'TestRoleRequest',
    description: ' The <code>TestRoleRequest</code> structure. ',
    deprecated: true,
  },
)

export const UpdatePipelineNotificationsRequestSchema = t.Object(
  { Notifications: t.Intersect([NotificationsSchema, t.Unknown()]) },
  {
    title: 'UpdatePipelineNotificationsRequest',
    description: 'The <code>UpdatePipelineNotificationsRequest</code> structure.',
  },
)

export const UpdatePipelineRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    InputBucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    AwsKmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([NotificationsSchema, t.Unknown()])),
    ContentConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
    ThumbnailConfig: t.Optional(t.Intersect([PipelineOutputConfigSchema, t.Unknown()])),
  },
  {
    title: 'UpdatePipelineRequest',
    description: 'The <code>UpdatePipelineRequest</code> structure.',
  },
)

export const UpdatePipelineStatusRequestSchema = t.Object(
  { Status: t.Intersect([PipelineStatusSchema, t.Unknown()]) },
  {
    title: 'UpdatePipelineStatusRequest',
    description: 'The <code>UpdatePipelineStatusRequest</code> structure.',
  },
)
