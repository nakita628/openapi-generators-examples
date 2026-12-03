import { t, type UnwrapSchema } from 'elysia'
import {
  AspectRatioSchema,
  AudioBitRateSchema,
  AudioChannelsSchema,
  AudioCodecSchema,
  AudioCodecOptionsSchema,
  AudioPackingModeSchema,
  AudioSampleRateSchema,
  BucketNameSchema,
  CaptionsSchema,
  CodecOptionsSchema,
  CompositionSchema,
  CreateJobOutputSchema,
  CreateJobPlaylistSchema,
  DetectedPropertiesSchema,
  DigitsSchema,
  DigitsOrAutoSchema,
  EncryptionSchema,
  FixedGOPSchema,
  FloatStringSchema,
  FrameRateSchema,
  IdSchema,
  InputCaptionsSchema,
  InterlacedSchema,
  JobAlbumArtSchema,
  JobContainerSchema,
  JobInputSchema,
  JobWatermarksSchema,
  JpgOrPngSchema,
  KeySchema,
  KeyframesMaxDistSchema,
  LongKeySchema,
  MaxFrameRateSchema,
  PaddingPolicySchema,
  PermissionsSchema,
  PresetWatermarksSchema,
  ResolutionSchema,
  RotateSchema,
  SizingPolicySchema,
  SnsTopicSchema,
  StorageClassSchema,
  StringSchema,
  ThumbnailPatternSchema,
  ThumbnailResolutionSchema,
  TimeSpanSchema,
  VideoBitRateSchema,
  VideoCodecSchema,
} from '../../components/schemas'

export const _20120925Model = {
  ReadJobParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  ReadJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobBody: t.Object({
    PipelineId: t.String({
      pattern: '^\\d{13}-\\w{6}$',
      description:
        'The <code>Id</code> of the pipeline that you want Elastic Transcoder to use for transcoding. The pipeline determines several settings, including the Amazon S3 bucket from which Elastic Transcoder gets the files to transcode and the bucket into which Elastic Transcoder puts the transcoded files.',
    }),
    Input: t.Optional(
      t.Object(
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
      ),
    ),
    Inputs: t.Optional(
      t.Array(JobInputSchema, {
        maxItems: 200,
        description:
          'A section of the request body that provides information about the files that are being transcoded.',
      }),
    ),
    Output: t.Optional(
      t.Object(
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
      ),
    ),
    Outputs: t.Optional(
      t.Array(CreateJobOutputSchema, {
        maxItems: 30,
        description:
          ' A section of the request body that provides information about the transcoded (target) files. We recommend that you use the <code>Outputs</code> syntax instead of the <code>Output</code> syntax. ',
      }),
    ),
    OutputKeyPrefix: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The value, if any, that you want Elastic Transcoder to prepend to the names of all files that this job creates, including output files, thumbnails, and playlists.',
      }),
    ),
    Playlists: t.Optional(
      t.Array(CreateJobPlaylistSchema, {
        maxItems: 30,
        description:
          '<p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is fmp4 (Fragmented MP4) or ts (MPEG-TS), Playlists contains information about the master playlists that you want Elastic Transcoder to create.</p> <p>The maximum number of master playlists in a job is 30.</p>',
      }),
    ),
    UserMetadata: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'User-defined metadata that you want to associate with an Elastic Transcoder job. You specify metadata in <code>key/value</code> pairs, and you can add up to 10 <code>key/value</code> pairs per job. Elastic Transcoder does not guarantee that <code>key/value</code> pairs are returned in the same order in which you specify them.',
      }),
    ),
  }),
  ListPipelinesQuery: t.Object({
    Ascending: t.Optional(t.String({ pattern: '(^true$)|(^false$)' })),
    PageToken: t.Optional(t.String({ pattern: '^\\d{13}-\\w{6}$' })),
  }),
  ListPipelinesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePipelineBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        '<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters.</p>',
    }),
    InputBucket: t.String({
      pattern: '^(\\w|\\.|-){1,255}$',
      description:
        'The Amazon S3 bucket in which you saved the media files that you want to transcode.',
    }),
    OutputBucket: t.Optional(
      t.String({
        pattern: '^(\\w|\\.|-){1,255}$',
        description:
          '<p>The Amazon S3 bucket in which you want Elastic Transcoder to save the transcoded files. (Use this, or use ContentConfig:Bucket plus ThumbnailConfig:Bucket.)</p> <p>Specify this value when all of the following are true:</p> <ul> <li> <p>You want to save transcoded files, thumbnails (if any), and playlists (if any) together in one bucket.</p> </li> <li> <p>You do not want to specify the users or groups who have access to the transcoded files, thumbnails, and playlists.</p> </li> <li> <p>You do not want to specify the permissions that Elastic Transcoder grants to the files. </p> <important> <p>When Elastic Transcoder saves files in <code>OutputBucket</code>, it grants full control over the files only to the AWS account that owns the role that is specified by <code>Role</code>.</p> </important> </li> <li> <p>You want to associate the transcoded files and thumbnails with the Amazon S3 Standard storage class.</p> </li> </ul> <p>If you want to save transcoded files and playlists in one bucket and thumbnails in another bucket, specify which users can access the transcoded files or the permissions the users have, or change the Amazon S3 storage class, omit <code>OutputBucket</code> and specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code> instead.</p>',
      }),
    ),
    Role: t.String({
      pattern: '^arn:aws:iam::\\w{12}:role/.+$',
      description:
        'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to create the pipeline.',
    }),
    AwsKmsKeyArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
      }),
    ),
    Notifications: t.Optional(
      t.Object(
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
      ),
    ),
    ContentConfig: t.Optional(
      t.Object(
        {
          Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
          StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
          Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
        },
        { description: 'The <code>PipelineOutputConfig</code> structure.' },
      ),
    ),
    ThumbnailConfig: t.Optional(
      t.Object(
        {
          Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
          StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
          Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
        },
        { description: 'The <code>PipelineOutputConfig</code> structure.' },
      ),
    ),
  }),
  ListPresetsQuery: t.Object({
    Ascending: t.Optional(t.String({ pattern: '(^true$)|(^false$)' })),
    PageToken: t.Optional(t.String({ pattern: '^\\d{13}-\\w{6}$' })),
  }),
  ListPresetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePresetBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'The name of the preset. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.',
    }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'A description of the preset.' }),
    ),
    Container: t.String({
      pattern:
        '(^mp4$)|(^ts$)|(^webm$)|(^mp3$)|(^flac$)|(^oga$)|(^ogg$)|(^fmp4$)|(^mpg$)|(^flv$)|(^gif$)|(^mxf$)|(^wav$)|(^mp2$)',
      description:
        'The container type for the output file. Valid values include <code>flac</code>, <code>flv</code>, <code>fmp4</code>, <code>gif</code>, <code>mp3</code>, <code>mp4</code>, <code>mpg</code>, <code>mxf</code>, <code>oga</code>, <code>ogg</code>, <code>ts</code>, and <code>webm</code>.',
    }),
    Video: t.Optional(
      t.Object(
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
      ),
    ),
    Audio: t.Optional(
      t.Object(
        {
          Codec: t.Optional(t.Intersect([AudioCodecSchema, t.Unknown()])),
          SampleRate: t.Optional(t.Intersect([AudioSampleRateSchema, t.Unknown()])),
          BitRate: t.Optional(t.Intersect([AudioBitRateSchema, t.Unknown()])),
          Channels: t.Optional(t.Intersect([AudioChannelsSchema, t.Unknown()])),
          AudioPackingMode: t.Optional(t.Intersect([AudioPackingModeSchema, t.Unknown()])),
          CodecOptions: t.Optional(t.Intersect([AudioCodecOptionsSchema, t.Unknown()])),
        },
        { description: 'Parameters required for transcoding audio.' },
      ),
    ),
    Thumbnails: t.Optional(
      t.Object(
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
      ),
    ),
  }),
  ReadPipelineParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  ReadPipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  UpdatePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineBody: t.Object({
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          '<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters</p>',
      }),
    ),
    InputBucket: t.Optional(
      t.String({
        pattern: '^(\\w|\\.|-){1,255}$',
        description:
          'The Amazon S3 bucket in which you saved the media files that you want to transcode and the graphics that you want to use as watermarks.',
      }),
    ),
    Role: t.Optional(
      t.String({
        pattern: '^arn:aws:iam::\\w{12}:role/.+$',
        description:
          'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to transcode jobs for this pipeline.',
      }),
    ),
    AwsKmsKeyArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
      }),
    ),
    Notifications: t.Optional(
      t.Object(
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
      ),
    ),
    ContentConfig: t.Optional(
      t.Object(
        {
          Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
          StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
          Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
        },
        { description: 'The <code>PipelineOutputConfig</code> structure.' },
      ),
    ),
    ThumbnailConfig: t.Optional(
      t.Object(
        {
          Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
          StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
          Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
        },
        { description: 'The <code>PipelineOutputConfig</code> structure.' },
      ),
    ),
  }),
  DeletePipelineParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  DeletePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReadPresetParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  ReadPresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePresetParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  DeletePresetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsByPipelineParams: t.Object({ PipelineId: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  ListJobsByPipelineQuery: t.Object({
    Ascending: t.Optional(t.String({ pattern: '(^true$)|(^false$)' })),
    PageToken: t.Optional(t.String({ pattern: '^\\d{13}-\\w{6}$' })),
  }),
  ListJobsByPipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsByStatusParams: t.Object({
    Status: t.String({
      pattern: '(^Submitted$)|(^Progressing$)|(^Complete$)|(^Canceled$)|(^Error$)',
    }),
  }),
  ListJobsByStatusQuery: t.Object({
    Ascending: t.Optional(t.String({ pattern: '(^true$)|(^false$)' })),
    PageToken: t.Optional(t.String({ pattern: '^\\d{13}-\\w{6}$' })),
  }),
  ListJobsByStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestRoleBody: t.Object({
    Role: t.String({
      pattern: '^arn:aws:iam::\\w{12}:role/.+$',
      description:
        'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to test.',
    }),
    InputBucket: t.String({
      pattern: '^(\\w|\\.|-){1,255}$',
      description:
        'The Amazon S3 bucket that contains media files to be transcoded. The action attempts to read from this bucket.',
    }),
    OutputBucket: t.String({
      pattern: '^(\\w|\\.|-){1,255}$',
      description:
        'The Amazon S3 bucket that Elastic Transcoder writes transcoded media files to. The action attempts to read from this bucket.',
    }),
    Topics: t.Array(SnsTopicSchema, {
      maxItems: 30,
      description:
        'The ARNs of one or more Amazon Simple Notification Service (Amazon SNS) topics that you want the action to send a test notification to.',
    }),
  }),
  UpdatePipelineNotificationsParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  UpdatePipelineNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineNotificationsBody: t.Object({
    Notifications: t.Object(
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
    ),
  }),
  UpdatePipelineStatusParams: t.Object({ Id: t.String({ pattern: '^\\d{13}-\\w{6}$' }) }),
  UpdatePipelineStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineStatusBody: t.Object({
    Status: t.String({
      pattern: '(^Active$)|(^Paused$)',
      description:
        '<p>The desired status of the pipeline:</p> <ul> <li> <p> <code>Active</code>: The pipeline is processing jobs.</p> </li> <li> <p> <code>Paused</code>: The pipeline is not currently processing jobs.</p> </li> </ul>',
    }),
  }),
} as const

export type _20120925Model = {
  [k in keyof typeof _20120925Model]: UnwrapSchema<(typeof _20120925Model)[k]>
}
