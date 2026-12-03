import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const CancelJobResponseSchema = Type.Object(
  {},
  {
    ref: 'CancelJobResponse',
    description:
      'The response body contains a JSON object. If the job is successfully canceled, the value of <code>Success</code> is <code>true</code>.',
  },
)

export type CancelJobResponse = Static<typeof CancelJobResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const IncompatibleVersionExceptionSchema = Type.Any({ ref: 'IncompatibleVersionException' })

export type IncompatibleVersionException = Static<typeof IncompatibleVersionExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const IdSchema = Type.String({ ref: 'Id', pattern: '^\\d{13}-\\w{6}$' })

export type Id = Static<typeof IdSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const LongKeySchema = Type.String({ ref: 'LongKey', minLength: 1, maxLength: 1024 })

export type LongKey = Static<typeof LongKeySchema>

export const FrameRateSchema = Type.String({
  ref: 'FrameRate',
  pattern: '(^auto$)|(^10$)|(^15$)|(^23.97$)|(^24$)|(^25$)|(^29.97$)|(^30$)|(^50$)|(^60$)',
})

export type FrameRate = Static<typeof FrameRateSchema>

export const ResolutionSchema = Type.String({
  ref: 'Resolution',
  pattern: '(^auto$)|(^\\d{1,5}x\\d{1,5}$)',
})

export type Resolution = Static<typeof ResolutionSchema>

export const AspectRatioSchema = Type.String({
  ref: 'AspectRatio',
  pattern: '(^auto$)|(^1:1$)|(^4:3$)|(^3:2$)|(^16:9$)',
})

export type AspectRatio = Static<typeof AspectRatioSchema>

export const InterlacedSchema = Type.String({
  ref: 'Interlaced',
  pattern: '(^auto$)|(^true$)|(^false$)',
})

export type Interlaced = Static<typeof InterlacedSchema>

export const JobContainerSchema = Type.String({
  ref: 'JobContainer',
  pattern:
    '(^auto$)|(^3gp$)|(^asf$)|(^avi$)|(^divx$)|(^flv$)|(^mkv$)|(^mov$)|(^mp4$)|(^mpeg$)|(^mpeg-ps$)|(^mpeg-ts$)|(^mxf$)|(^ogg$)|(^ts$)|(^vob$)|(^wav$)|(^webm$)|(^mp3$)|(^m4a$)|(^aac$)',
})

export type JobContainer = Static<typeof JobContainerSchema>

export const EncryptionModeSchema = Type.String({
  ref: 'EncryptionMode',
  pattern: '(^s3$)|(^s3-aws-kms$)|(^aes-cbc-pkcs7$)|(^aes-ctr$)|(^aes-gcm$)',
})

export type EncryptionMode = Static<typeof EncryptionModeSchema>

export const Base64EncodedStringSchema = Type.String({
  ref: 'Base64EncodedString',
  pattern: '^$|(^(?:[A-Za-z0-9\\+/]{4})*(?:[A-Za-z0-9\\+/]{2}==|[A-Za-z0-9\\+/]{3}=)?$)',
})

export type Base64EncodedString = Static<typeof Base64EncodedStringSchema>

export const ZeroTo255StringSchema = Type.String({
  ref: 'ZeroTo255String',
  minLength: 0,
  maxLength: 255,
})

export type ZeroTo255String = Static<typeof ZeroTo255StringSchema>

export const EncryptionSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            "<p>The specific server-side encryption mode that you want Elastic Transcoder to use when decrypting your input files or encrypting your output files. Elastic Transcoder supports the following options:</p> <ul> <li> <p> <b>s3:</b> Amazon S3 creates and manages the keys used for encrypting your files.</p> </li> <li> <p> <b>s3-aws-kms:</b> Amazon S3 calls the Amazon Key Management Service, which creates and manages the keys that are used for encrypting your files. If you specify <code>s3-aws-kms</code> and you don't want to use the default key, you must add the AWS-KMS key that you want to use to your pipeline.</p> </li> <li> <p> <b>aes-cbc-pkcs7:</b> A padded cipher-block mode of operation originally used for HLS files.</p> </li> <li> <p> <b>aes-ctr:</b> AES Counter Mode.</p> </li> <li> <p> <b>aes-gcm:</b> AES Galois Counter Mode, a mode of operation that is an authenticated encryption format, meaning that a file, key, or initialization vector that has been tampered with fails the decryption process.</p> </li> </ul> <p>For all three AES options, you must provide the following settings, which must be base64-encoded:</p> <ul> <li> <p> <b>Key</b> </p> </li> <li> <p> <b>Key MD5</b> </p> </li> <li> <p> <b>Initialization Vector</b> </p> </li> </ul> <important> <p>For the AES modes, your private encryption keys and your unencrypted data are never stored by AWS; therefore, it is important that you safely manage your encryption keys. If you lose them, you won't be able to unencrypt your data.</p> </important>",
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        Base64EncodedStringSchema,
        Type.Any({
          description:
            '<p>The data encryption key that you want Elastic Transcoder to use to encrypt your output file, or that was used to encrypt your input file. The key must be base64-encoded and it must be one of the following bit lengths before being base64-encoded:</p> <p> <code>128</code>, <code>192</code>, or <code>256</code>. </p> <p>The key must also be encrypted by using the Amazon Key Management Service.</p>',
        }),
      ]),
    ),
    KeyMd5: Type.Optional(
      Type.Intersect([
        Base64EncodedStringSchema,
        Type.Any({
          description:
            'The MD5 digest of the key that you used to encrypt your input file, or that you want Elastic Transcoder to use to encrypt your output file. Elastic Transcoder uses the key digest as a checksum to make sure your key was not corrupted in transit. The key MD5 must be base64-encoded, and it must be exactly 16 bytes long before being base64-encoded.',
        }),
      ]),
    ),
    InitializationVector: Type.Optional(
      Type.Intersect([
        ZeroTo255StringSchema,
        Type.Any({
          description:
            'The series of random bits created by a random bit generator, unique for every encryption operation, that you used to encrypt your input files or that you want Elastic Transcoder to use to encrypt your output files. The initialization vector must be base64-encoded, and it must be exactly 16 bytes long before being base64-encoded.',
        }),
      ]),
    ),
  },
  {
    ref: 'Encryption',
    description:
      'The encryption settings, if any, that are used for decrypting your input files or encrypting your output files. If your input file is encrypted, you must specify the mode that Elastic Transcoder uses to decrypt your file, otherwise you must specify the mode you want Elastic Transcoder to use to encrypt your output files.',
  },
)

export type Encryption = Static<typeof EncryptionSchema>

export const TimeSchema = Type.String({
  ref: 'Time',
  pattern:
    '(^\\d{1,5}(\\.\\d{0,3})?$)|(^([0-1]?[0-9]:|2[0-3]:)?([0-5]?[0-9]:)?[0-5]?[0-9](\\.\\d{0,3})?$)',
})

export type Time = Static<typeof TimeSchema>

export const TimeSpanSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "The place in the input file where you want a clip to start. The format can be either HH:mm:ss.SSS (maximum value: 23:59:59.999; SSS is thousandths of a second) or sssss.SSS (maximum value: 86399.999). If you don't specify a value, Elastic Transcoder starts at the beginning of the input file.",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "<p>The duration of the clip. The format can be either HH:mm:ss.SSS (maximum value: 23:59:59.999; SSS is thousandths of a second) or sssss.SSS (maximum value: 86399.999). If you don't specify a value, Elastic Transcoder creates an output file from StartTime to the end of the file.</p> <p>If you specify a value longer than the duration of the input file, Elastic Transcoder transcodes the file and returns a warning message.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'TimeSpan',
    description: 'Settings that determine when a clip begins and how long it lasts.',
  },
)

export type TimeSpan = Static<typeof TimeSpanSchema>

export const CaptionMergePolicySchema = Type.String({
  ref: 'CaptionMergePolicy',
  pattern: '(^MergeOverride$)|(^MergeRetain$)|(^Override$)',
})

export type CaptionMergePolicy = Static<typeof CaptionMergePolicySchema>

export const KeySchema = Type.String({ ref: 'Key', minLength: 1, maxLength: 255 })

export type Key = Static<typeof KeySchema>

export const TimeOffsetSchema = Type.String({
  ref: 'TimeOffset',
  pattern:
    '(^[+-]?\\d{1,5}(\\.\\d{0,3})?$)|(^[+-]?([0-1]?[0-9]:|2[0-3]:)?([0-5]?[0-9]:)?[0-5]?[0-9](\\.\\d{0,3})?$)',
})

export type TimeOffset = Static<typeof TimeOffsetSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 1, maxLength: 40 })

export type Name = Static<typeof NameSchema>

export const CaptionSourceSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        LongKeySchema,
        Type.Any({
          description:
            'The name of the sidecar caption file that you want Elastic Transcoder to include in the output file.',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            '<p>A string that specifies the language of the caption. If you specified multiple inputs with captions, the caption language must match in order to be included in the output. Specify this as one of:</p> <ul> <li> <p>2-character ISO 639-1 code</p> </li> <li> <p>3-character ISO 639-2 code</p> </li> </ul> <p>For more information on ISO language codes and language names, see the List of ISO 639-1 codes.</p>',
        }),
      ]),
    ),
    TimeOffset: Type.Optional(
      Type.Intersect([
        TimeOffsetSchema,
        Type.Any({
          description:
            '<p>For clip generation or captions that do not start at the same time as the associated video file, the <code>TimeOffset</code> tells Elastic Transcoder how much of the video to encode before including captions.</p> <p>Specify the TimeOffset in the form [+-]SS.sss or [+-]HH:mm:SS.ss.</p>',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The label of the caption shown in the player when choosing a language. We recommend that you put the caption language name here, in the language of the captions.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that Elastic Transcoder needs to decyrpt your caption sources, or that you want Elastic Transcoder to apply to your caption sources.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionSource',
    description:
      'A source file for the input sidecar captions used during the transcoding process.',
  },
)

export type CaptionSource = Static<typeof CaptionSourceSchema>

export const CaptionSourcesSchema = Type.Array(CaptionSourceSchema, {
  ref: 'CaptionSources',
  maxItems: 20,
})

export type CaptionSources = Static<typeof CaptionSourcesSchema>

export const InputCaptionsSchema = Type.Object(
  {
    MergePolicy: Type.Optional(
      Type.Intersect([
        CaptionMergePolicySchema,
        Type.Any({
          description:
            '<p>A policy that determines how Elastic Transcoder handles the existence of multiple captions.</p> <ul> <li> <p> <b>MergeOverride:</b> Elastic Transcoder transcodes both embedded and sidecar captions into outputs. If captions for a language are embedded in the input file and also appear in a sidecar file, Elastic Transcoder uses the sidecar captions and ignores the embedded captions for that language.</p> </li> <li> <p> <b>MergeRetain:</b> Elastic Transcoder transcodes both embedded and sidecar captions into outputs. If captions for a language are embedded in the input file and also appear in a sidecar file, Elastic Transcoder uses the embedded captions and ignores the sidecar captions for that language. If <code>CaptionSources</code> is empty, Elastic Transcoder omits all sidecar captions from the output files.</p> </li> <li> <p> <b>Override:</b> Elastic Transcoder transcodes only the sidecar captions that you specify in <code>CaptionSources</code>.</p> </li> </ul> <p> <code>MergePolicy</code> cannot be null.</p>',
        }),
      ]),
    ),
    CaptionSources: Type.Optional(
      Type.Intersect([
        CaptionSourcesSchema,
        Type.Any({
          description:
            'Source files for the input sidecar captions used during the transcoding process. To omit all sidecar captions, leave <code>CaptionSources</code> blank.',
        }),
      ]),
    ),
  },
  { ref: 'InputCaptions', description: 'The captions to be created, if any.' },
)

export type InputCaptions = Static<typeof InputCaptionsSchema>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const FloatStringSchema = Type.String({
  ref: 'FloatString',
  pattern: '^\\d{1,5}(\\.\\d{0,5})?$',
})

export type FloatString = Static<typeof FloatStringSchema>

export const NullableLongSchema = Type.Integer({ ref: 'NullableLong' })

export type NullableLong = Static<typeof NullableLongSchema>

export const DetectedPropertiesSchema = Type.Object(
  {
    Width: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The detected width of the input file, in pixels.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The detected height of the input file, in pixels.' }),
      ]),
    ),
    FrameRate: Type.Optional(
      Type.Intersect([
        FloatStringSchema,
        Type.Any({
          description: 'The detected frame rate of the input file, in frames per second.',
        }),
      ]),
    ),
    FileSize: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The detected file size of the input file, in bytes.' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The detected duration of the input file, in milliseconds.' }),
      ]),
    ),
  },
  {
    ref: 'DetectedProperties',
    description:
      'The detected properties of the input file. Elastic Transcoder identifies these values from the input file.',
  },
)

export type DetectedProperties = Static<typeof DetectedPropertiesSchema>

export const JobInputSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        LongKeySchema,
        Type.Any({
          description:
            "<p> The name of the file to transcode. Elsewhere in the body of the JSON block is the the ID of the pipeline to use for processing the job. The <code>InputBucket</code> object in that pipeline tells Elastic Transcoder which Amazon S3 bucket to get the file from. </p> <p>If the file name includes a prefix, such as <code>cooking/lasagna.mpg</code>, include the prefix in the key. If the file isn't in the specified bucket, Elastic Transcoder returns an error.</p>",
        }),
      ]),
    ),
    FrameRate: Type.Optional(
      Type.Intersect([
        FrameRateSchema,
        Type.Any({
          description:
            '<p>The frame rate of the input file. If you want Elastic Transcoder to automatically detect the frame rate of the input file, specify <code>auto</code>. If you want to specify the frame rate for the input file, enter one of the following values: </p> <p> <code>10</code>, <code>15</code>, <code>23.97</code>, <code>24</code>, <code>25</code>, <code>29.97</code>, <code>30</code>, <code>60</code> </p> <p>If you specify a value other than <code>auto</code>, Elastic Transcoder disables automatic detection of the frame rate.</p>',
        }),
      ]),
    ),
    Resolution: Type.Optional(
      Type.Intersect([
        ResolutionSchema,
        Type.Any({
          description:
            'This value must be <code>auto</code>, which causes Elastic Transcoder to automatically detect the resolution of the input file.',
        }),
      ]),
    ),
    AspectRatio: Type.Optional(
      Type.Intersect([
        AspectRatioSchema,
        Type.Any({
          description:
            '<p> The aspect ratio of the input file. If you want Elastic Transcoder to automatically detect the aspect ratio of the input file, specify <code>auto</code>. If you want to specify the aspect ratio for the output file, enter one of the following values: </p> <p> <code>1:1</code>, <code>4:3</code>, <code>3:2</code>, <code>16:9</code> </p> <p> If you specify a value other than <code>auto</code>, Elastic Transcoder disables automatic detection of the aspect ratio. </p>',
        }),
      ]),
    ),
    Interlaced: Type.Optional(
      Type.Intersect([
        InterlacedSchema,
        Type.Any({
          description:
            '<p>Whether the input file is interlaced. If you want Elastic Transcoder to automatically detect whether the input file is interlaced, specify <code>auto</code>. If you want to specify whether the input file is interlaced, enter one of the following values:</p> <p> <code>true</code>, <code>false</code> </p> <p>If you specify a value other than <code>auto</code>, Elastic Transcoder disables automatic detection of interlacing.</p>',
        }),
      ]),
    ),
    Container: Type.Optional(
      Type.Intersect([
        JobContainerSchema,
        Type.Any({
          description:
            '<p>The container type for the input file. If you want Elastic Transcoder to automatically detect the container type of the input file, specify <code>auto</code>. If you want to specify the container type for the input file, enter one of the following values: </p> <p> <code>3gp</code>, <code>aac</code>, <code>asf</code>, <code>avi</code>, <code>divx</code>, <code>flv</code>, <code>m4a</code>, <code>mkv</code>, <code>mov</code>, <code>mp3</code>, <code>mp4</code>, <code>mpeg</code>, <code>mpeg-ps</code>, <code>mpeg-ts</code>, <code>mxf</code>, <code>ogg</code>, <code>vob</code>, <code>wav</code>, <code>webm</code> </p>',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that are used for decrypting your input files. If your input file is encrypted, you must specify the mode that Elastic Transcoder uses to decrypt your file.',
        }),
      ]),
    ),
    TimeSpan: Type.Optional(
      Type.Intersect([
        TimeSpanSchema,
        Type.Any({
          description:
            'Settings for clipping an input. Each input can have different clip settings.',
        }),
      ]),
    ),
    InputCaptions: Type.Optional(
      Type.Intersect([
        InputCaptionsSchema,
        Type.Any({
          description:
            '<p>You can configure Elastic Transcoder to transcode captions, or subtitles, from one format to another. All captions must be in UTF-8. Elastic Transcoder supports two types of captions:</p> <ul> <li> <p> <b>Embedded:</b> Embedded captions are included in the same file as the audio and video. Elastic Transcoder supports only one embedded caption per language, to a maximum of 300 embedded captions per file.</p> <p>Valid input values include: <code>CEA-608 (EIA-608</code>, first non-empty channel only), <code>CEA-708 (EIA-708</code>, first non-empty channel only), and <code>mov-text</code> </p> <p>Valid outputs include: <code>mov-text</code> </p> <p>Elastic Transcoder supports a maximum of one embedded format per output.</p> </li> <li> <p> <b>Sidecar:</b> Sidecar captions are kept in a separate metadata file from the audio and video data. Sidecar captions require a player that is capable of understanding the relationship between the video file and the sidecar file. Elastic Transcoder supports only one sidecar caption per language, to a maximum of 20 sidecar captions per file.</p> <p>Valid input values include: <code>dfxp</code> (first div element only), <code>ebu-tt</code>, <code>scc</code>, <code>smpt</code>, <code>srt</code>, <code>ttml</code> (first div element only), and <code>webvtt</code> </p> <p>Valid outputs include: <code>dfxp</code> (first div element only), <code>scc</code>, <code>srt</code>, and <code>webvtt</code>.</p> </li> </ul> <p>If you want ttml or smpte-tt compatible captions, specify dfxp as your output format.</p> <p>Elastic Transcoder does not support OCR (Optical Character Recognition), does not accept pictures as a valid input for captions, and is not available for audio-only transcoding. Elastic Transcoder does not preserve text formatting (for example, italics) during the transcoding process.</p> <p>To remove captions or leave the captions empty, set <code>Captions</code> to null. To pass through existing captions unchanged, set the <code>MergePolicy</code> to <code>MergeRetain</code>, and pass in a null <code>CaptionSources</code> array.</p> <p>For more information on embedded files, see the Subtitles Wikipedia page.</p> <p>For more information on sidecar files, see the Extensible Metadata Platform and Sidecar file Wikipedia pages.</p>',
        }),
      ]),
    ),
    DetectedProperties: Type.Optional(
      Type.Intersect([
        DetectedPropertiesSchema,
        Type.Any({ description: 'The detected properties of the input file.' }),
      ]),
    ),
  },
  { ref: 'JobInput', description: "Information about the file that you're transcoding." },
)

export type JobInput = Static<typeof JobInputSchema>

export const JobInputsSchema = Type.Array(JobInputSchema, { ref: 'JobInputs', maxItems: 200 })

export type JobInputs = Static<typeof JobInputsSchema>

export const ThumbnailPatternSchema = Type.String({
  ref: 'ThumbnailPattern',
  pattern: '(^$)|(^.*\\{count\\}.*$)',
})

export type ThumbnailPattern = Static<typeof ThumbnailPatternSchema>

export const RotateSchema = Type.String({
  ref: 'Rotate',
  pattern: '(^auto$)|(^0$)|(^90$)|(^180$)|(^270$)',
})

export type Rotate = Static<typeof RotateSchema>

export const JobStatusSchema = Type.String({
  ref: 'JobStatus',
  pattern: '(^Submitted$)|(^Progressing$)|(^Complete$)|(^Canceled$)|(^Error$)',
})

export type JobStatus = Static<typeof JobStatusSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 255 })

export type Description = Static<typeof DescriptionSchema>

export const PresetWatermarkIdSchema = Type.String({
  ref: 'PresetWatermarkId',
  minLength: 1,
  maxLength: 40,
})

export type PresetWatermarkId = Static<typeof PresetWatermarkIdSchema>

export const WatermarkKeySchema = Type.String({
  ref: 'WatermarkKey',
  pattern: '(^.{1,1020}.jpg$)|(^.{1,1019}.jpeg$)|(^.{1,1020}.png$)',
  minLength: 1,
  maxLength: 1024,
})

export type WatermarkKey = Static<typeof WatermarkKeySchema>

export const JobWatermarkSchema = Type.Object(
  {
    PresetWatermarkId: Type.Optional(
      Type.Intersect([
        PresetWatermarkIdSchema,
        Type.Any({
          description:
            'The ID of the watermark settings that Elastic Transcoder uses to add watermarks to the video during transcoding. The settings are in the preset specified by Preset for the current output. In that preset, the value of Watermarks Id tells Elastic Transcoder which settings to use.',
        }),
      ]),
    ),
    InputKey: Type.Optional(
      Type.Intersect([
        WatermarkKeySchema,
        Type.Any({
          description:
            "<p> The name of the .png or .jpg file that you want to use for the watermark. To determine which Amazon S3 bucket contains the specified file, Elastic Transcoder checks the pipeline specified by <code>Pipeline</code>; the <code>Input Bucket</code> object in that pipeline identifies the bucket.</p> <p> If the file name includes a prefix, for example, <b>logos/128x64.png</b>, include the prefix in the key. If the file isn't in the specified bucket, Elastic Transcoder returns an error. </p>",
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your watermarks.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobWatermark',
    description:
      'Watermarks can be in .png or .jpg format. If you want to display a watermark that is not rectangular, use the .png format, which supports transparency.',
  },
)

export type JobWatermark = Static<typeof JobWatermarkSchema>

export const JobWatermarksSchema = Type.Array(JobWatermarkSchema, { ref: 'JobWatermarks' })

export type JobWatermarks = Static<typeof JobWatermarksSchema>

export const MergePolicySchema = Type.String({
  ref: 'MergePolicy',
  pattern: '(^Replace$)|(^Prepend$)|(^Append$)|(^Fallback$)',
})

export type MergePolicy = Static<typeof MergePolicySchema>

export const DigitsOrAutoSchema = Type.String({
  ref: 'DigitsOrAuto',
  pattern: '(^auto$)|(^\\d{2,4}$)',
})

export type DigitsOrAuto = Static<typeof DigitsOrAutoSchema>

export const SizingPolicySchema = Type.String({
  ref: 'SizingPolicy',
  pattern: '(^Fit$)|(^Fill$)|(^Stretch$)|(^Keep$)|(^ShrinkToFit$)|(^ShrinkToFill$)',
})

export type SizingPolicy = Static<typeof SizingPolicySchema>

export const PaddingPolicySchema = Type.String({
  ref: 'PaddingPolicy',
  pattern: '(^Pad$)|(^NoPad$)',
})

export type PaddingPolicy = Static<typeof PaddingPolicySchema>

export const JpgOrPngSchema = Type.String({ ref: 'JpgOrPng', pattern: '(^jpg$)|(^png$)' })

export type JpgOrPng = Static<typeof JpgOrPngSchema>

export const ArtworkSchema = Type.Object(
  {
    InputKey: Type.Optional(
      Type.Intersect([
        WatermarkKeySchema,
        Type.Any({
          description:
            "<p>The name of the file to be used as album art. To determine which Amazon S3 bucket contains the specified file, Elastic Transcoder checks the pipeline specified by <code>PipelineId</code>; the <code>InputBucket</code> object in that pipeline identifies the bucket.</p> <p>If the file name includes a prefix, for example, <code>cooking/pie.jpg</code>, include the prefix in the key. If the file isn't in the specified bucket, Elastic Transcoder returns an error.</p>",
        }),
      ]),
    ),
    MaxWidth: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            'The maximum width of the output album art in pixels. If you specify <code>auto</code>, Elastic Transcoder uses 600 as the default value. If you specify a numeric value, enter an even integer between 32 and 4096, inclusive.',
        }),
      ]),
    ),
    MaxHeight: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            'The maximum height of the output album art in pixels. If you specify <code>auto</code>, Elastic Transcoder uses 600 as the default value. If you specify a numeric value, enter an even integer between 32 and 3072, inclusive.',
        }),
      ]),
    ),
    SizingPolicy: Type.Optional(
      Type.Intersect([
        SizingPolicySchema,
        Type.Any({
          description:
            '<p>Specify one of the following values to control scaling of the output album art:</p> <ul> <li> <p> <code>Fit:</code> Elastic Transcoder scales the output art so it matches the value that you specified in either <code>MaxWidth</code> or <code>MaxHeight</code> without exceeding the other value.</p> </li> <li> <p> <code>Fill:</code> Elastic Transcoder scales the output art so it matches the value that you specified in either <code>MaxWidth</code> or <code>MaxHeight</code> and matches or exceeds the other value. Elastic Transcoder centers the output art and then crops it in the dimension (if any) that exceeds the maximum value. </p> </li> <li> <p> <code>Stretch:</code> Elastic Transcoder stretches the output art to match the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>. If the relative proportions of the input art and the output art are different, the output art will be distorted.</p> </li> <li> <p> <code>Keep:</code> Elastic Transcoder does not scale the output art. If either dimension of the input art exceeds the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>, Elastic Transcoder crops the output art.</p> </li> <li> <p> <code>ShrinkToFit:</code> Elastic Transcoder scales the output art down so that its dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without exceeding either value. If you specify this option, Elastic Transcoder does not scale the art up.</p> </li> <li> <p> <code>ShrinkToFill</code> Elastic Transcoder scales the output art down so that its dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without dropping below either value. If you specify this option, Elastic Transcoder does not scale the art up.</p> </li> </ul>',
        }),
      ]),
    ),
    PaddingPolicy: Type.Optional(
      Type.Intersect([
        PaddingPolicySchema,
        Type.Any({
          description:
            'When you set <code>PaddingPolicy</code> to <code>Pad</code>, Elastic Transcoder may add white bars to the top and bottom and/or left and right sides of the output album art to make the total size of the output art match the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>.',
        }),
      ]),
    ),
    AlbumArtFormat: Type.Optional(
      Type.Intersect([
        JpgOrPngSchema,
        Type.Any({
          description:
            'The format of album art, if any. Valid formats are <code>.jpg</code> and <code>.png</code>.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your artwork.',
        }),
      ]),
    ),
  },
  {
    ref: 'Artwork',
    description:
      '<p>The file to be used as album art. There can be multiple artworks associated with an audio file, to a maximum of 20.</p> <p>To remove artwork or leave the artwork empty, you can either set <code>Artwork</code> to null, or set the <code>Merge Policy</code> to "Replace" and use an empty <code>Artwork</code> array.</p> <p>To pass through existing artwork unchanged, set the <code>Merge Policy</code> to "Prepend", "Append", or "Fallback", and use an empty <code>Artwork</code> array.</p>',
  },
)

export type Artwork = Static<typeof ArtworkSchema>

export const ArtworksSchema = Type.Array(ArtworkSchema, { ref: 'Artworks' })

export type Artworks = Static<typeof ArtworksSchema>

export const JobAlbumArtSchema = Type.Object(
  {
    MergePolicy: Type.Optional(
      Type.Intersect([
        MergePolicySchema,
        Type.Any({
          description:
            '<p>A policy that determines how Elastic Transcoder handles the existence of multiple album artwork files.</p> <ul> <li> <p> <code>Replace:</code> The specified album art replaces any existing album art.</p> </li> <li> <p> <code>Prepend:</code> The specified album art is placed in front of any existing album art.</p> </li> <li> <p> <code>Append:</code> The specified album art is placed after any existing album art.</p> </li> <li> <p> <code>Fallback:</code> If the original input file contains artwork, Elastic Transcoder uses that artwork for the output. If the original input does not contain artwork, Elastic Transcoder uses the specified album art file.</p> </li> </ul>',
        }),
      ]),
    ),
    Artwork: Type.Optional(
      Type.Intersect([
        ArtworksSchema,
        Type.Any({
          description:
            'The file to be used as album art. There can be multiple artworks associated with an audio file, to a maximum of 20. Valid formats are <code>.jpg</code> and <code>.png</code> ',
        }),
      ]),
    ),
  },
  { ref: 'JobAlbumArt', description: 'The .jpg or .png file associated with an audio file.' },
)

export type JobAlbumArt = Static<typeof JobAlbumArtSchema>

export const ClipSchema = Type.Object(
  {
    TimeSpan: Type.Optional(
      Type.Intersect([
        TimeSpanSchema,
        Type.Any({
          description: 'Settings that determine when a clip begins and how long it lasts.',
        }),
      ]),
    ),
  },
  {
    ref: 'Clip',
    description:
      'Settings for one clip in a composition. All jobs in a playlist must have the same clip settings.',
    deprecated: true,
  },
)

export type Clip = Static<typeof ClipSchema>

export const CompositionSchema = Type.Array(ClipSchema, { ref: 'Composition', deprecated: true })

export type Composition = Static<typeof CompositionSchema>

export const CaptionFormatFormatSchema = Type.String({
  ref: 'CaptionFormatFormat',
  pattern: '(^mov-text$)|(^srt$)|(^scc$)|(^webvtt$)|(^dfxp$)|(^cea-708$)',
})

export type CaptionFormatFormat = Static<typeof CaptionFormatFormatSchema>

export const CaptionFormatPatternSchema = Type.String({
  ref: 'CaptionFormatPattern',
  pattern: '(^$)|(^.*\\{language\\}.*$)',
})

export type CaptionFormatPattern = Static<typeof CaptionFormatPatternSchema>

export const CaptionFormatSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        CaptionFormatFormatSchema,
        Type.Any({
          description:
            '<p>The format you specify determines whether Elastic Transcoder generates an embedded or sidecar caption for this output.</p> <ul> <li> <p> <b>Valid Embedded Caption Formats:</b> </p> <ul> <li> <p> <b>for FLAC</b>: None</p> </li> <li> <p> <b>For MP3</b>: None</p> </li> <li> <p> <b>For MP4</b>: mov-text</p> </li> <li> <p> <b>For MPEG-TS</b>: None</p> </li> <li> <p> <b>For ogg</b>: None</p> </li> <li> <p> <b>For webm</b>: None</p> </li> </ul> </li> <li> <p> <b>Valid Sidecar Caption Formats:</b> Elastic Transcoder supports dfxp (first div element only), scc, srt, and webvtt. If you want ttml or smpte-tt compatible captions, specify dfxp as your output format.</p> <ul> <li> <p> <b>For FMP4</b>: dfxp</p> </li> <li> <p> <b>Non-FMP4 outputs</b>: All sidecar types</p> </li> </ul> <p> <code>fmp4</code> captions have an extension of <code>.ismt</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Pattern: Type.Optional(
      Type.Intersect([
        CaptionFormatPatternSchema,
        Type.Any({
          description:
            '<p>The prefix for caption filenames, in the form <i>description</i>-<code>{language}</code>, where:</p> <ul> <li> <p> <i>description</i> is a description of the video.</p> </li> <li> <p> <code>{language}</code> is a literal value that Elastic Transcoder replaces with the two- or three-letter code for the language of the caption in the output file names.</p> </li> </ul> <p>If you don\'t include <code>{language}</code> in the file name pattern, Elastic Transcoder automatically appends "<code>{language}</code>" to the value that you specify for the description. In addition, Elastic Transcoder automatically appends the count to the end of the segment files.</p> <p>For example, suppose you\'re transcoding into srt format. When you enter "Sydney-{language}-sunrise", and the language of the captions is English (en), the name of the first caption file is be Sydney-en-sunrise00000.srt.</p>',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your caption formats.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptionFormat',
    description:
      'The file format of the output captions. If you leave this value blank, Elastic Transcoder returns an error.',
  },
)

export type CaptionFormat = Static<typeof CaptionFormatSchema>

export const CaptionFormatsSchema = Type.Array(CaptionFormatSchema, {
  ref: 'CaptionFormats',
  maxItems: 4,
})

export type CaptionFormats = Static<typeof CaptionFormatsSchema>

export const CaptionsSchema = Type.Object(
  {
    MergePolicy: Type.Optional(
      Type.Intersect([
        CaptionMergePolicySchema,
        Type.Any({
          description:
            '<p>A policy that determines how Elastic Transcoder handles the existence of multiple captions.</p> <ul> <li> <p> <b>MergeOverride:</b> Elastic Transcoder transcodes both embedded and sidecar captions into outputs. If captions for a language are embedded in the input file and also appear in a sidecar file, Elastic Transcoder uses the sidecar captions and ignores the embedded captions for that language.</p> </li> <li> <p> <b>MergeRetain:</b> Elastic Transcoder transcodes both embedded and sidecar captions into outputs. If captions for a language are embedded in the input file and also appear in a sidecar file, Elastic Transcoder uses the embedded captions and ignores the sidecar captions for that language. If <code>CaptionSources</code> is empty, Elastic Transcoder omits all sidecar captions from the output files.</p> </li> <li> <p> <b>Override:</b> Elastic Transcoder transcodes only the sidecar captions that you specify in <code>CaptionSources</code>.</p> </li> </ul> <p> <code>MergePolicy</code> cannot be null.</p>',
          deprecated: true,
        }),
      ]),
    ),
    CaptionSources: Type.Optional(
      Type.Intersect([
        CaptionSourcesSchema,
        Type.Any({
          description:
            'Source files for the input sidecar captions used during the transcoding process. To omit all sidecar captions, leave <code>CaptionSources</code> blank.',
          deprecated: true,
        }),
      ]),
    ),
    CaptionFormats: Type.Optional(
      Type.Intersect([
        CaptionFormatsSchema,
        Type.Any({
          description:
            'The array of file formats for the output captions. If you leave this value blank, Elastic Transcoder returns an error.',
        }),
      ]),
    ),
  },
  { ref: 'Captions', description: 'The captions to be created, if any.' },
)

export type Captions = Static<typeof CaptionsSchema>

export const JobOutputSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A sequential counter, starting with 1, that identifies an output among the outputs from the current job. In the Output syntax, this value is always 1.',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            ' The name to assign to the transcoded file. Elastic Transcoder saves the file in the Amazon S3 bucket specified by the <code>OutputBucket</code> object in the pipeline that is specified by the pipeline ID.',
        }),
      ]),
    ),
    ThumbnailPattern: Type.Optional(
      Type.Intersect([
        ThumbnailPatternSchema,
        Type.Any({
          description:
            '<p>Whether you want Elastic Transcoder to create thumbnails for your videos and, if so, how you want Elastic Transcoder to name the files.</p> <p>If you don\'t want Elastic Transcoder to create thumbnails, specify "".</p> <p>If you do want Elastic Transcoder to create thumbnails, specify the information that you want to include in the file name for each thumbnail. You can specify the following values in any sequence:</p> <ul> <li> <p> <b> <code>{count}</code> (Required)</b>: If you want to create thumbnails, you must include <code>{count}</code> in the <code>ThumbnailPattern</code> object. Wherever you specify <code>{count}</code>, Elastic Transcoder adds a five-digit sequence number (beginning with <b>00001</b>) to thumbnail file names. The number indicates where a given thumbnail appears in the sequence of thumbnails for a transcoded file. </p> <important> <p>If you specify a literal value and/or <code>{resolution}</code> but you omit <code>{count}</code>, Elastic Transcoder returns a validation error and does not create the job.</p> </important> </li> <li> <p> <b>Literal values (Optional)</b>: You can specify literal values anywhere in the <code>ThumbnailPattern</code> object. For example, you can include them as a file name prefix or as a delimiter between <code>{resolution}</code> and <code>{count}</code>. </p> </li> <li> <p> <b> <code>{resolution}</code> (Optional)</b>: If you want Elastic Transcoder to include the resolution in the file name, include <code>{resolution}</code> in the <code>ThumbnailPattern</code> object. </p> </li> </ul> <p>When creating thumbnails, Elastic Transcoder automatically saves the files in the format (.jpg or .png) that appears in the preset that you specified in the <code>PresetID</code> value of <code>CreateJobOutput</code>. Elastic Transcoder also appends the applicable file name extension.</p>',
        }),
      ]),
    ),
    ThumbnailEncryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your thumbnail.',
        }),
      ]),
    ),
    Rotate: Type.Optional(
      Type.Intersect([
        RotateSchema,
        Type.Any({
          description:
            "<p>The number of degrees clockwise by which you want Elastic Transcoder to rotate the output relative to the input. Enter one of the following values:</p> <p> <code>auto</code>, <code>0</code>, <code>90</code>, <code>180</code>, <code>270</code> </p> <p> The value <code>auto</code> generally works only if the file that you're transcoding contains rotation metadata.</p>",
        }),
      ]),
    ),
    PresetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The value of the <code>Id</code> object for the preset that you want to use for this job. The preset determines the audio, video, and thumbnail settings that Elastic Transcoder uses for transcoding. To use a preset that you created, specify the preset ID that Elastic Transcoder returned in the response when you created the preset. You can also use the Elastic Transcoder system presets, which you can get with <code>ListPresets</code>.',
        }),
      ]),
    ),
    SegmentDuration: Type.Optional(
      Type.Intersect([
        FloatStringSchema,
        Type.Any({
          description:
            '<important> <p>(Outputs in Fragmented MP4 or MPEG-TS format only.</p> </important> <p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is <code>fmp4</code> (Fragmented MP4) or <code>ts</code> (MPEG-TS), <code>SegmentDuration</code> is the target maximum duration of each segment in seconds. For <code>HLSv3</code> format playlists, each media segment is stored in a separate <code>.ts</code> file. For <code>HLSv4</code>, <code>MPEG-DASH</code>, and <code>Smooth</code> playlists, all media segments for an output are stored in a single file. Each segment is approximately the length of the <code>SegmentDuration</code>, though individual segments might be shorter or longer.</p> <p>The range of valid values is 1 to 60 seconds. If the duration of the video is not evenly divisible by <code>SegmentDuration</code>, the duration of the last segment is the remainder of total length/SegmentDuration.</p> <p>Elastic Transcoder creates an output-specific playlist for each output <code>HLS</code> output that you specify in OutputKeys. To add an output to the master playlist for this job, include it in the <code>OutputKeys</code> of the associated playlist.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            '<p> The status of one output in a job. If you specified only one output for the job, <code>Outputs:Status</code> is always the same as <code>Job:Status</code>. If you specified more than one output: </p> <ul> <li> <p> <code>Job:Status</code> and <code>Outputs:Status</code> for all of the outputs is Submitted until Elastic Transcoder starts to process the first output.</p> </li> <li> <p>When Elastic Transcoder starts to process the first output, <code>Outputs:Status</code> for that output and <code>Job:Status</code> both change to Progressing. For each output, the value of <code>Outputs:Status</code> remains Submitted until Elastic Transcoder starts to process the output.</p> </li> <li> <p>Job:Status remains Progressing until all of the outputs reach a terminal status, either Complete or Error.</p> </li> <li> <p>When all of the outputs reach a terminal status, <code>Job:Status</code> changes to Complete only if <code>Outputs:Status</code> for all of the outputs is <code>Complete</code>. If <code>Outputs:Status</code> for one or more outputs is <code>Error</code>, the terminal status for <code>Job:Status</code> is also <code>Error</code>.</p> </li> </ul> <p>The value of <code>Status</code> is one of the following: <code>Submitted</code>, <code>Progressing</code>, <code>Complete</code>, <code>Canceled</code>, or <code>Error</code>. </p>',
        }),
      ]),
    ),
    StatusDetail: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information that further explains <code>Status</code>.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'Duration of the output file, in seconds.' }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Specifies the width of the output file in pixels.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Height of the output file, in pixels.' }),
      ]),
    ),
    FrameRate: Type.Optional(
      Type.Intersect([
        FloatStringSchema,
        Type.Any({ description: 'Frame rate of the output file, in frames per second.' }),
      ]),
    ),
    FileSize: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'File size of the output file, in bytes.' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'Duration of the output file, in milliseconds.' }),
      ]),
    ),
    Watermarks: Type.Optional(
      Type.Intersect([
        JobWatermarksSchema,
        Type.Any({
          description:
            '<p>Information about the watermarks that you want Elastic Transcoder to add to the video during transcoding. You can specify up to four watermarks for each output. Settings for each watermark must be defined in the preset that you specify in <code>Preset</code> for the current output.</p> <p>Watermarks are added to the output video in the sequence in which you list them in the job output—the first watermark in the list is added to the output video first, the second watermark in the list is added next, and so on. As a result, if the settings in a preset cause Elastic Transcoder to place all watermarks in the same location, the second watermark that you add covers the first one, the third one covers the second, and the fourth one covers the third.</p>',
        }),
      ]),
    ),
    AlbumArt: Type.Optional(
      Type.Intersect([
        JobAlbumArtSchema,
        Type.Any({ description: 'The album art to be associated with the output file, if any.' }),
      ]),
    ),
    Composition: Type.Optional(
      Type.Intersect([
        CompositionSchema,
        Type.Any({
          description:
            'You can create an output file that contains an excerpt from the input file. This excerpt, called a clip, can come from the beginning, middle, or end of the file. The Composition object contains settings for the clips that make up an output file. For the current release, you can only specify settings for a single clip per output file. The Composition object cannot be null.',
          deprecated: true,
        }),
      ]),
    ),
    Captions: Type.Optional(
      Type.Intersect([
        CaptionsSchema,
        Type.Any({
          description:
            '<p>You can configure Elastic Transcoder to transcode captions, or subtitles, from one format to another. All captions must be in UTF-8. Elastic Transcoder supports two types of captions:</p> <ul> <li> <p> <b>Embedded:</b> Embedded captions are included in the same file as the audio and video. Elastic Transcoder supports only one embedded caption per language, to a maximum of 300 embedded captions per file.</p> <p>Valid input values include: <code>CEA-608 (EIA-608</code>, first non-empty channel only), <code>CEA-708 (EIA-708</code>, first non-empty channel only), and <code>mov-text</code> </p> <p>Valid outputs include: <code>mov-text</code> </p> <p>Elastic Transcoder supports a maximum of one embedded format per output.</p> </li> <li> <p> <b>Sidecar:</b> Sidecar captions are kept in a separate metadata file from the audio and video data. Sidecar captions require a player that is capable of understanding the relationship between the video file and the sidecar file. Elastic Transcoder supports only one sidecar caption per language, to a maximum of 20 sidecar captions per file.</p> <p>Valid input values include: <code>dfxp</code> (first div element only), <code>ebu-tt</code>, <code>scc</code>, <code>smpt</code>, <code>srt</code>, <code>ttml</code> (first div element only), and <code>webvtt</code> </p> <p>Valid outputs include: <code>dfxp</code> (first div element only), <code>scc</code>, <code>srt</code>, and <code>webvtt</code>.</p> </li> </ul> <p>If you want ttml or smpte-tt compatible captions, specify dfxp as your output format.</p> <p>Elastic Transcoder does not support OCR (Optical Character Recognition), does not accept pictures as a valid input for captions, and is not available for audio-only transcoding. Elastic Transcoder does not preserve text formatting (for example, italics) during the transcoding process.</p> <p>To remove captions or leave the captions empty, set <code>Captions</code> to null. To pass through existing captions unchanged, set the <code>MergePolicy</code> to <code>MergeRetain</code>, and pass in a null <code>CaptionSources</code> array.</p> <p>For more information on embedded files, see the Subtitles Wikipedia page.</p> <p>For more information on sidecar files, see the Extensible Metadata Platform and Sidecar file Wikipedia pages.</p>',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your output files. If you choose to use encryption, you must specify a mode to use. If you choose not to use encryption, Elastic Transcoder writes an unencrypted file to your Amazon S3 bucket.',
        }),
      ]),
    ),
    AppliedColorSpaceConversion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If Elastic Transcoder used a preset with a <code>ColorSpaceConversionMode</code> to transcode the output file, the <code>AppliedColorSpaceConversion</code> parameter shows the conversion used. If no <code>ColorSpaceConversionMode</code> was defined in the preset, this parameter is not be included in the job response.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobOutput',
    description:
      '<important> <p>Outputs recommended instead.</p> </important> <p>If you specified one output for a job, information about that output. If you specified multiple outputs for a job, the <code>Output</code> object lists information about the first output. This duplicates the information that is listed for the first output in the <code>Outputs</code> object.</p>',
  },
)

export type JobOutput = Static<typeof JobOutputSchema>

export const JobOutputsSchema = Type.Array(JobOutputSchema, { ref: 'JobOutputs' })

export type JobOutputs = Static<typeof JobOutputsSchema>

export const FilenameSchema = Type.String({ ref: 'Filename', minLength: 1, maxLength: 255 })

export type Filename = Static<typeof FilenameSchema>

export const PlaylistFormatSchema = Type.String({
  ref: 'PlaylistFormat',
  pattern: '(^HLSv3$)|(^HLSv4$)|(^Smooth$)|(^MPEG-DASH$)',
})

export type PlaylistFormat = Static<typeof PlaylistFormatSchema>

export const OutputKeysSchema = Type.Array(KeySchema, { ref: 'OutputKeys', maxItems: 30 })

export type OutputKeys = Static<typeof OutputKeysSchema>

export const HlsContentProtectionMethodSchema = Type.String({
  ref: 'HlsContentProtectionMethod',
  pattern: '(^aes-128$)',
})

export type HlsContentProtectionMethod = Static<typeof HlsContentProtectionMethodSchema>

export const ZeroTo512StringSchema = Type.String({
  ref: 'ZeroTo512String',
  minLength: 0,
  maxLength: 512,
})

export type ZeroTo512String = Static<typeof ZeroTo512StringSchema>

export const KeyStoragePolicySchema = Type.String({
  ref: 'KeyStoragePolicy',
  pattern: '(^NoStore$)|(^WithVariantPlaylists$)',
})

export type KeyStoragePolicy = Static<typeof KeyStoragePolicySchema>

export const HlsContentProtectionSchema = Type.Object(
  {
    Method: Type.Optional(
      Type.Intersect([
        HlsContentProtectionMethodSchema,
        Type.Any({
          description:
            '<p>The content protection method for your output. The only valid value is: <code>aes-128</code>.</p> <p>This value is written into the method attribute of the <code>EXT-X-KEY</code> metadata tag in the output playlist.</p>',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        Base64EncodedStringSchema,
        Type.Any({
          description:
            '<p>If you want Elastic Transcoder to generate a key for you, leave this field blank.</p> <p>If you choose to supply your own key, you must encrypt the key by using AWS KMS. The key must be base64-encoded, and it must be one of the following bit lengths before being base64-encoded:</p> <p> <code>128</code>, <code>192</code>, or <code>256</code>. </p>',
        }),
      ]),
    ),
    KeyMd5: Type.Optional(
      Type.Intersect([
        Base64EncodedStringSchema,
        Type.Any({
          description:
            '<p>If Elastic Transcoder is generating your key for you, you must leave this field blank.</p> <p>The MD5 digest of the key that you want Elastic Transcoder to use to encrypt your output file, and that you want Elastic Transcoder to use as a checksum to make sure your key was not corrupted in transit. The key MD5 must be base64-encoded, and it must be exactly 16 bytes before being base64- encoded.</p>',
        }),
      ]),
    ),
    InitializationVector: Type.Optional(
      Type.Intersect([
        ZeroTo255StringSchema,
        Type.Any({
          description:
            '<p>If Elastic Transcoder is generating your key for you, you must leave this field blank.</p> <p>The series of random bits created by a random bit generator, unique for every encryption operation, that you want Elastic Transcoder to use to encrypt your output files. The initialization vector must be base64-encoded, and it must be exactly 16 bytes before being base64-encoded.</p>',
        }),
      ]),
    ),
    LicenseAcquisitionUrl: Type.Optional(
      Type.Intersect([
        ZeroTo512StringSchema,
        Type.Any({
          description:
            'The location of the license key required to decrypt your HLS playlist. The URL must be an absolute path, and is referenced in the URI attribute of the EXT-X-KEY metadata tag in the playlist file.',
        }),
      ]),
    ),
    KeyStoragePolicy: Type.Optional(
      Type.Intersect([
        KeyStoragePolicySchema,
        Type.Any({
          description:
            'Specify whether you want Elastic Transcoder to write your HLS license key to an Amazon S3 bucket. If you choose <code>WithVariantPlaylists</code>, <code>LicenseAcquisitionUrl</code> must be left blank and Elastic Transcoder writes your data key into the same bucket as the associated playlist.',
        }),
      ]),
    ),
  },
  {
    ref: 'HlsContentProtection',
    description:
      'The HLS content protection settings, if any, that you want Elastic Transcoder to apply to your output files.',
  },
)

export type HlsContentProtection = Static<typeof HlsContentProtectionSchema>

export const PlayReadyDrmFormatStringSchema = Type.String({
  ref: 'PlayReadyDrmFormatString',
  pattern: '(^microsoft$)|(^discretix-3.0$)',
})

export type PlayReadyDrmFormatString = Static<typeof PlayReadyDrmFormatStringSchema>

export const NonEmptyBase64EncodedStringSchema = Type.String({
  ref: 'NonEmptyBase64EncodedString',
  pattern: '(^(?:[A-Za-z0-9\\+/]{4})*(?:[A-Za-z0-9\\+/]{2}==|[A-Za-z0-9\\+/]{3}=)?$)',
})

export type NonEmptyBase64EncodedString = Static<typeof NonEmptyBase64EncodedStringSchema>

export const KeyIdGuidSchema = Type.String({
  ref: 'KeyIdGuid',
  pattern:
    '(^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$)|(^[0-9A-Fa-f]{32}$)',
})

export type KeyIdGuid = Static<typeof KeyIdGuidSchema>

export const OneTo512StringSchema = Type.String({
  ref: 'OneTo512String',
  minLength: 1,
  maxLength: 512,
})

export type OneTo512String = Static<typeof OneTo512StringSchema>

export const PlayReadyDrmSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        PlayReadyDrmFormatStringSchema,
        Type.Any({
          description:
            'The type of DRM, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        NonEmptyBase64EncodedStringSchema,
        Type.Any({
          description:
            '<p>The DRM key for your file, provided by your DRM license provider. The key must be base64-encoded, and it must be one of the following bit lengths before being base64-encoded:</p> <p> <code>128</code>, <code>192</code>, or <code>256</code>. </p> <p>The key must also be encrypted by using AWS KMS.</p>',
        }),
      ]),
    ),
    KeyMd5: Type.Optional(
      Type.Intersect([
        NonEmptyBase64EncodedStringSchema,
        Type.Any({
          description:
            'The MD5 digest of the key used for DRM on your file, and that you want Elastic Transcoder to use as a checksum to make sure your key was not corrupted in transit. The key MD5 must be base64-encoded, and it must be exactly 16 bytes before being base64-encoded.',
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        KeyIdGuidSchema,
        Type.Any({
          description:
            '<p>The ID for your DRM key, so that your DRM license provider knows which key to provide.</p> <p>The key ID must be provided in big endian, and Elastic Transcoder converts it to little endian before inserting it into the PlayReady DRM headers. If you are unsure whether your license server provides your key ID in big or little endian, check with your DRM provider.</p>',
        }),
      ]),
    ),
    InitializationVector: Type.Optional(
      Type.Intersect([
        ZeroTo255StringSchema,
        Type.Any({
          description:
            'The series of random bits created by a random bit generator, unique for every encryption operation, that you want Elastic Transcoder to use to encrypt your files. The initialization vector must be base64-encoded, and it must be exactly 8 bytes long before being base64-encoded. If no initialization vector is provided, Elastic Transcoder generates one for you.',
        }),
      ]),
    ),
    LicenseAcquisitionUrl: Type.Optional(
      Type.Intersect([
        OneTo512StringSchema,
        Type.Any({
          description:
            'The location of the license key required to play DRM content. The URL must be an absolute path, and is referenced by the PlayReady header. The PlayReady header is referenced in the protection header of the client manifest for Smooth Streaming outputs, and in the EXT-X-DXDRM and EXT-XDXDRMINFO metadata tags for HLS playlist outputs. An example URL looks like this: <code>https://www.example.com/exampleKey/</code> ',
        }),
      ]),
    ),
  },
  {
    ref: 'PlayReadyDrm',
    description:
      '<p>The PlayReady DRM settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.</p> <p>PlayReady DRM encrypts your media files using <code>aes-ctr</code> encryption.</p> <p>If you use DRM for an <code>HLSv3</code> playlist, your outputs must have a master playlist.</p>',
  },
)

export type PlayReadyDrm = Static<typeof PlayReadyDrmSchema>

export const PlaylistSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilenameSchema,
        Type.Any({
          description:
            '<p>The name that you want Elastic Transcoder to assign to the master playlist, for example, nyc-vacation.m3u8. If the name includes a <code>/</code> character, the section of the name before the last <code>/</code> must be identical for all <code>Name</code> objects. If you create more than one master playlist, the values of all <code>Name</code> objects must be unique.</p> <note> <p>Elastic Transcoder automatically appends the relevant file extension to the file name (<code>.m3u8</code> for <code>HLSv3</code> and <code>HLSv4</code> playlists, and <code>.ism</code> and <code>.ismc</code> for <code>Smooth</code> playlists). If you include a file extension in <code>Name</code>, the file name will have two extensions.</p> </note>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        PlaylistFormatSchema,
        Type.Any({
          description:
            'The format of the output playlist. Valid formats include <code>HLSv3</code>, <code>HLSv4</code>, and <code>Smooth</code>.',
        }),
      ]),
    ),
    OutputKeys: Type.Optional(
      Type.Intersect([
        OutputKeysSchema,
        Type.Any({
          description:
            '<p>For each output in this job that you want to include in a master playlist, the value of the Outputs:Key object.</p> <ul> <li> <p>If your output is not <code>HLS</code> or does not have a segment duration set, the name of the output file is a concatenation of <code>OutputKeyPrefix</code> and <code>Outputs:Key</code>:</p> <p>OutputKeyPrefix<code>Outputs:Key</code> </p> </li> <li> <p>If your output is <code>HLSv3</code> and has a segment duration set, or is not included in a playlist, Elastic Transcoder creates an output playlist file with a file extension of <code>.m3u8</code>, and a series of <code>.ts</code> files that include a five-digit sequential counter beginning with 00000:</p> <p>OutputKeyPrefix<code>Outputs:Key</code>.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>00000.ts</p> </li> <li> <p>If your output is <code>HLSv4</code>, has a segment duration set, and is included in an <code>HLSv4</code> playlist, Elastic Transcoder creates an output playlist file with a file extension of <code>_v4.m3u8</code>. If the output is video, Elastic Transcoder also creates an output file with an extension of <code>_iframe.m3u8</code>:</p> <p>OutputKeyPrefix<code>Outputs:Key</code>_v4.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>_iframe.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>.ts</p> </li> </ul> <p>Elastic Transcoder automatically appends the relevant file extension to the file name. If you include a file extension in Output Key, the file name will have two extensions.</p> <p>If you include more than one output in a playlist, any segment duration settings, clip settings, or caption settings must be the same for all outputs in the playlist. For <code>Smooth</code> playlists, the <code>Audio:Profile</code>, <code>Video:Profile</code>, and <code>Video:FrameRate</code> to <code>Video:KeyframesMaxDist</code> ratio must be the same for all outputs.</p>',
        }),
      ]),
    ),
    HlsContentProtection: Type.Optional(
      Type.Intersect([
        HlsContentProtectionSchema,
        Type.Any({
          description:
            'The HLS content protection settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.',
        }),
      ]),
    ),
    PlayReadyDrm: Type.Optional(
      Type.Intersect([
        PlayReadyDrmSchema,
        Type.Any({
          description:
            'The DRM settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status of the job with which the playlist is associated.' }),
      ]),
    ),
    StatusDetail: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information that further explains the status.' }),
      ]),
    ),
  },
  {
    ref: 'Playlist',
    description:
      ' Use Only for Fragmented MP4 or MPEG-TS Outputs. If you specify a preset for which the value of Container is <code>fmp4</code> (Fragmented MP4) or <code>ts</code> (MPEG-TS), Playlists contains information about the master playlists that you want Elastic Transcoder to create. We recommend that you create only one master playlist per output format. The maximum number of master playlists in a job is 30. ',
  },
)

export type Playlist = Static<typeof PlaylistSchema>

export const PlaylistsSchema = Type.Array(PlaylistSchema, { ref: 'Playlists' })

export type Playlists = Static<typeof PlaylistsSchema>

export const UserMetadataSchema = Type.Record(Type.String(), StringSchema, { ref: 'UserMetadata' })

export type UserMetadata = Static<typeof UserMetadataSchema>

export const TimingSchema = Type.Object(
  {
    SubmitTimeMillis: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The time the job was submitted to Elastic Transcoder, in epoch milliseconds.',
        }),
      ]),
    ),
    StartTimeMillis: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The time the job began transcoding, in epoch milliseconds.' }),
      ]),
    ),
    FinishTimeMillis: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The time the job finished transcoding, in epoch milliseconds.' }),
      ]),
    ),
  },
  { ref: 'Timing', description: 'Details about the timing of a job.' },
)

export type Timing = Static<typeof TimingSchema>

export const JobSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier that Elastic Transcoder assigned to the job. You use this value to get settings for the job or to delete the job.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the job.' }),
      ]),
    ),
    PipelineId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            ' The <code>Id</code> of the pipeline that you want Elastic Transcoder to use for transcoding. The pipeline determines several settings, including the Amazon S3 bucket from which Elastic Transcoder gets the files to transcode and the bucket into which Elastic Transcoder puts the transcoded files. ',
        }),
      ]),
    ),
    Input: Type.Optional(
      Type.Intersect([
        JobInputSchema,
        Type.Any({
          description:
            'A section of the request or response body that provides information about the file that is being transcoded.',
        }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        JobInputsSchema,
        Type.Any({
          description:
            "Information about the files that you're transcoding. If you specified multiple files for this job, Elastic Transcoder stitches the files together to make one output.",
        }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        JobOutputSchema,
        Type.Any({
          description:
            '<p>If you specified one output for a job, information about that output. If you specified multiple outputs for a job, the Output object lists information about the first output. This duplicates the information that is listed for the first output in the Outputs object.</p> <important> <p>Outputs recommended instead.</p> </important> <p>A section of the request or response body that provides information about the transcoded (target) file. </p>',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        JobOutputsSchema,
        Type.Any({
          description:
            '<p>Information about the output files. We recommend that you use the <code>Outputs</code> syntax for all jobs, even when you want Elastic Transcoder to transcode a file into only one format. Do not use both the <code>Outputs</code> and <code>Output</code> syntaxes in the same request. You can create a maximum of 30 outputs per job. </p> <p>If you specify more than one output for a job, Elastic Transcoder creates the files for each output in the order in which you specify them in the job.</p>',
        }),
      ]),
    ),
    OutputKeyPrefix: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            'The value, if any, that you want Elastic Transcoder to prepend to the names of all files that this job creates, including output files, thumbnails, and playlists. We recommend that you add a / or some other delimiter to the end of the <code>OutputKeyPrefix</code>.',
        }),
      ]),
    ),
    Playlists: Type.Optional(
      Type.Intersect([
        PlaylistsSchema,
        Type.Any({
          description:
            '<important> <p>Outputs in Fragmented MP4 or MPEG-TS format only.</p> </important> <p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is fmp4 (Fragmented MP4) or ts (MPEG-TS), <code>Playlists</code> contains information about the master playlists that you want Elastic Transcoder to create.</p> <p>The maximum number of master playlists in a job is 30.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            ' The status of the job: <code>Submitted</code>, <code>Progressing</code>, <code>Complete</code>, <code>Canceled</code>, or <code>Error</code>. ',
        }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        UserMetadataSchema,
        Type.Any({
          description:
            '<p>User-defined metadata that you want to associate with an Elastic Transcoder job. You specify metadata in <code>key/value</code> pairs, and you can add up to 10 <code>key/value</code> pairs per job. Elastic Transcoder does not guarantee that <code>key/value</code> pairs are returned in the same order in which you specify them.</p> <p>Metadata <code>keys</code> and <code>values</code> must use characters from the following list:</p> <ul> <li> <p> <code>0-9</code> </p> </li> <li> <p> <code>A-Z</code> and <code>a-z</code> </p> </li> <li> <p> <code>Space</code> </p> </li> <li> <p>The following symbols: <code>_.:/=+-%@</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Timing: Type.Optional(
      Type.Intersect([
        TimingSchema,
        Type.Any({ description: 'Details about the timing of a job.' }),
      ]),
    ),
  },
  {
    ref: 'Job',
    description:
      'A section of the response body that provides information about the job that is created.',
  },
)

export type Job = Static<typeof JobSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the job that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobResponse', description: 'The CreateJobResponse structure.' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const CreateJobOutputSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            ' The name to assign to the transcoded file. Elastic Transcoder saves the file in the Amazon S3 bucket specified by the <code>OutputBucket</code> object in the pipeline that is specified by the pipeline ID. If a file with the specified name already exists in the output bucket, the job fails. ',
        }),
      ]),
    ),
    ThumbnailPattern: Type.Optional(
      Type.Intersect([
        ThumbnailPatternSchema,
        Type.Any({
          description:
            '<p>Whether you want Elastic Transcoder to create thumbnails for your videos and, if so, how you want Elastic Transcoder to name the files.</p> <p>If you don\'t want Elastic Transcoder to create thumbnails, specify "".</p> <p>If you do want Elastic Transcoder to create thumbnails, specify the information that you want to include in the file name for each thumbnail. You can specify the following values in any sequence:</p> <ul> <li> <p> <b> <code>{count}</code> (Required)</b>: If you want to create thumbnails, you must include <code>{count}</code> in the <code>ThumbnailPattern</code> object. Wherever you specify <code>{count}</code>, Elastic Transcoder adds a five-digit sequence number (beginning with <b>00001</b>) to thumbnail file names. The number indicates where a given thumbnail appears in the sequence of thumbnails for a transcoded file. </p> <important> <p>If you specify a literal value and/or <code>{resolution}</code> but you omit <code>{count}</code>, Elastic Transcoder returns a validation error and does not create the job.</p> </important> </li> <li> <p> <b>Literal values (Optional)</b>: You can specify literal values anywhere in the <code>ThumbnailPattern</code> object. For example, you can include them as a file name prefix or as a delimiter between <code>{resolution}</code> and <code>{count}</code>. </p> </li> <li> <p> <b> <code>{resolution}</code> (Optional)</b>: If you want Elastic Transcoder to include the resolution in the file name, include <code>{resolution}</code> in the <code>ThumbnailPattern</code> object. </p> </li> </ul> <p>When creating thumbnails, Elastic Transcoder automatically saves the files in the format (.jpg or .png) that appears in the preset that you specified in the <code>PresetID</code> value of <code>CreateJobOutput</code>. Elastic Transcoder also appends the applicable file name extension.</p>',
        }),
      ]),
    ),
    ThumbnailEncryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The encryption settings, if any, that you want Elastic Transcoder to apply to your thumbnail.',
        }),
      ]),
    ),
    Rotate: Type.Optional(
      Type.Intersect([
        RotateSchema,
        Type.Any({
          description:
            " The number of degrees clockwise by which you want Elastic Transcoder to rotate the output relative to the input. Enter one of the following values: <code>auto</code>, <code>0</code>, <code>90</code>, <code>180</code>, <code>270</code>. The value <code>auto</code> generally works only if the file that you're transcoding contains rotation metadata. ",
        }),
      ]),
    ),
    PresetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            ' The <code>Id</code> of the preset to use for this job. The preset determines the audio, video, and thumbnail settings that Elastic Transcoder uses for transcoding. ',
        }),
      ]),
    ),
    SegmentDuration: Type.Optional(
      Type.Intersect([
        FloatStringSchema,
        Type.Any({
          description:
            '<important> <p>(Outputs in Fragmented MP4 or MPEG-TS format only.</p> </important> <p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is <code>fmp4</code> (Fragmented MP4) or <code>ts</code> (MPEG-TS), <code>SegmentDuration</code> is the target maximum duration of each segment in seconds. For <code>HLSv3</code> format playlists, each media segment is stored in a separate <code>.ts</code> file. For <code>HLSv4</code> and <code>Smooth</code> playlists, all media segments for an output are stored in a single file. Each segment is approximately the length of the <code>SegmentDuration</code>, though individual segments might be shorter or longer.</p> <p>The range of valid values is 1 to 60 seconds. If the duration of the video is not evenly divisible by <code>SegmentDuration</code>, the duration of the last segment is the remainder of total length/SegmentDuration.</p> <p>Elastic Transcoder creates an output-specific playlist for each output <code>HLS</code> output that you specify in OutputKeys. To add an output to the master playlist for this job, include it in the <code>OutputKeys</code> of the associated playlist.</p>',
        }),
      ]),
    ),
    Watermarks: Type.Optional(
      Type.Intersect([
        JobWatermarksSchema,
        Type.Any({
          description:
            'Information about the watermarks that you want Elastic Transcoder to add to the video during transcoding. You can specify up to four watermarks for each output. Settings for each watermark must be defined in the preset for the current output.',
        }),
      ]),
    ),
    AlbumArt: Type.Optional(
      Type.Intersect([
        JobAlbumArtSchema,
        Type.Any({
          description:
            'Information about the album art that you want Elastic Transcoder to add to the file during transcoding. You can specify up to twenty album artworks for each output. Settings for each artwork must be defined in the job for the current output.',
        }),
      ]),
    ),
    Composition: Type.Optional(
      Type.Intersect([
        CompositionSchema,
        Type.Any({
          description:
            'You can create an output file that contains an excerpt from the input file. This excerpt, called a clip, can come from the beginning, middle, or end of the file. The Composition object contains settings for the clips that make up an output file. For the current release, you can only specify settings for a single clip per output file. The Composition object cannot be null.',
          deprecated: true,
        }),
      ]),
    ),
    Captions: Type.Optional(
      Type.Intersect([
        CaptionsSchema,
        Type.Any({
          description:
            '<p>You can configure Elastic Transcoder to transcode captions, or subtitles, from one format to another. All captions must be in UTF-8. Elastic Transcoder supports two types of captions:</p> <ul> <li> <p> <b>Embedded:</b> Embedded captions are included in the same file as the audio and video. Elastic Transcoder supports only one embedded caption per language, to a maximum of 300 embedded captions per file.</p> <p>Valid input values include: <code>CEA-608 (EIA-608</code>, first non-empty channel only), <code>CEA-708 (EIA-708</code>, first non-empty channel only), and <code>mov-text</code> </p> <p>Valid outputs include: <code>mov-text</code> </p> <p>Elastic Transcoder supports a maximum of one embedded format per output.</p> </li> <li> <p> <b>Sidecar:</b> Sidecar captions are kept in a separate metadata file from the audio and video data. Sidecar captions require a player that is capable of understanding the relationship between the video file and the sidecar file. Elastic Transcoder supports only one sidecar caption per language, to a maximum of 20 sidecar captions per file.</p> <p>Valid input values include: <code>dfxp</code> (first div element only), <code>ebu-tt</code>, <code>scc</code>, <code>smpt</code>, <code>srt</code>, <code>ttml</code> (first div element only), and <code>webvtt</code> </p> <p>Valid outputs include: <code>dfxp</code> (first div element only), <code>scc</code>, <code>srt</code>, and <code>webvtt</code>.</p> </li> </ul> <p>If you want ttml or smpte-tt compatible captions, specify dfxp as your output format.</p> <p>Elastic Transcoder does not support OCR (Optical Character Recognition), does not accept pictures as a valid input for captions, and is not available for audio-only transcoding. Elastic Transcoder does not preserve text formatting (for example, italics) during the transcoding process.</p> <p>To remove captions or leave the captions empty, set <code>Captions</code> to null. To pass through existing captions unchanged, set the <code>MergePolicy</code> to <code>MergeRetain</code>, and pass in a null <code>CaptionSources</code> array.</p> <p>For more information on embedded files, see the Subtitles Wikipedia page.</p> <p>For more information on sidecar files, see the Extensible Metadata Platform and Sidecar file Wikipedia pages.</p>',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'You can specify encryption settings for any output files that you want to use for a transcoding job. This includes the output file and any watermarks, thumbnails, album art, or captions that you want to use. You must specify encryption settings for each file individually.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobOutput', description: 'The <code>CreateJobOutput</code> structure.' },
)

export type CreateJobOutput = Static<typeof CreateJobOutputSchema>

export const CreateJobPlaylistSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilenameSchema,
        Type.Any({
          description:
            '<p>The name that you want Elastic Transcoder to assign to the master playlist, for example, nyc-vacation.m3u8. If the name includes a <code>/</code> character, the section of the name before the last <code>/</code> must be identical for all <code>Name</code> objects. If you create more than one master playlist, the values of all <code>Name</code> objects must be unique.</p> <note> <p> Elastic Transcoder automatically appends the relevant file extension to the file name (<code>.m3u8</code> for <code>HLSv3</code> and <code>HLSv4</code> playlists, and <code>.ism</code> and <code>.ismc</code> for <code>Smooth</code> playlists). If you include a file extension in <code>Name</code>, the file name will have two extensions.</p> </note>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        PlaylistFormatSchema,
        Type.Any({
          description:
            'The format of the output playlist. Valid formats include <code>HLSv3</code>, <code>HLSv4</code>, and <code>Smooth</code>.',
        }),
      ]),
    ),
    OutputKeys: Type.Optional(
      Type.Intersect([
        OutputKeysSchema,
        Type.Any({
          description:
            '<p>For each output in this job that you want to include in a master playlist, the value of the <code>Outputs:Key</code> object. </p> <ul> <li> <p>If your output is not <code>HLS</code> or does not have a segment duration set, the name of the output file is a concatenation of <code>OutputKeyPrefix</code> and <code>Outputs:Key</code>:</p> <p>OutputKeyPrefix<code>Outputs:Key</code> </p> </li> <li> <p>If your output is <code>HLSv3</code> and has a segment duration set, or is not included in a playlist, Elastic Transcoder creates an output playlist file with a file extension of <code>.m3u8</code>, and a series of <code>.ts</code> files that include a five-digit sequential counter beginning with 00000:</p> <p>OutputKeyPrefix<code>Outputs:Key</code>.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>00000.ts</p> </li> <li> <p>If your output is <code>HLSv4</code>, has a segment duration set, and is included in an <code>HLSv4</code> playlist, Elastic Transcoder creates an output playlist file with a file extension of <code>_v4.m3u8</code>. If the output is video, Elastic Transcoder also creates an output file with an extension of <code>_iframe.m3u8</code>:</p> <p>OutputKeyPrefix<code>Outputs:Key</code>_v4.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>_iframe.m3u8</p> <p>OutputKeyPrefix<code>Outputs:Key</code>.ts</p> </li> </ul> <p>Elastic Transcoder automatically appends the relevant file extension to the file name. If you include a file extension in Output Key, the file name will have two extensions.</p> <p>If you include more than one output in a playlist, any segment duration settings, clip settings, or caption settings must be the same for all outputs in the playlist. For <code>Smooth</code> playlists, the <code>Audio:Profile</code>, <code>Video:Profile</code>, and <code>Video:FrameRate</code> to <code>Video:KeyframesMaxDist</code> ratio must be the same for all outputs.</p>',
        }),
      ]),
    ),
    HlsContentProtection: Type.Optional(
      Type.Intersect([
        HlsContentProtectionSchema,
        Type.Any({
          description:
            'The HLS content protection settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.',
        }),
      ]),
    ),
    PlayReadyDrm: Type.Optional(
      Type.Intersect([
        PlayReadyDrmSchema,
        Type.Any({
          description:
            'The DRM settings, if any, that you want Elastic Transcoder to apply to the output files associated with this playlist.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobPlaylist', description: 'Information about the master playlist.' },
)

export type CreateJobPlaylist = Static<typeof CreateJobPlaylistSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const PipelineStatusSchema = Type.String({
  ref: 'PipelineStatus',
  pattern: '(^Active$)|(^Paused$)',
})

export type PipelineStatus = Static<typeof PipelineStatusSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName', pattern: '^(\\w|\\.|-){1,255}$' })

export type BucketName = Static<typeof BucketNameSchema>

export const RoleSchema = Type.String({ ref: 'Role', pattern: '^arn:aws:iam::\\w{12}:role/.+$' })

export type Role = Static<typeof RoleSchema>

export const KeyArnSchema = Type.String({ ref: 'KeyArn', minLength: 0, maxLength: 255 })

export type KeyArn = Static<typeof KeyArnSchema>

export const SnsTopicSchema = Type.String({
  ref: 'SnsTopic',
  pattern: '(^$)|(^arn:aws:sns:.*:\\w{12}:.+$)',
})

export type SnsTopic = Static<typeof SnsTopicSchema>

export const NotificationsSchema = Type.Object(
  {
    Progressing: Type.Optional(
      Type.Intersect([
        SnsTopicSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) topic that you want to notify when Elastic Transcoder has started to process the job.',
        }),
      ]),
    ),
    Completed: Type.Optional(
      Type.Intersect([
        SnsTopicSchema,
        Type.Any({
          description:
            'The Amazon SNS topic that you want to notify when Elastic Transcoder has finished processing the job.',
        }),
      ]),
    ),
    Warning: Type.Optional(
      Type.Intersect([
        SnsTopicSchema,
        Type.Any({
          description:
            'The Amazon SNS topic that you want to notify when Elastic Transcoder encounters a warning condition.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        SnsTopicSchema,
        Type.Any({
          description:
            'The Amazon SNS topic that you want to notify when Elastic Transcoder encounters an error condition.',
        }),
      ]),
    ),
  },
  {
    ref: 'Notifications',
    description:
      '<p>The Amazon Simple Notification Service (Amazon SNS) topic or topics to notify in order to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important>',
  },
)

export type Notifications = Static<typeof NotificationsSchema>

export const StorageClassSchema = Type.String({
  ref: 'StorageClass',
  pattern: '(^ReducedRedundancy$)|(^Standard$)',
})

export type StorageClass = Static<typeof StorageClassSchema>

export const GranteeTypeSchema = Type.String({
  ref: 'GranteeType',
  pattern: '(^Canonical$)|(^Email$)|(^Group$)',
})

export type GranteeType = Static<typeof GranteeTypeSchema>

export const GranteeSchema = Type.String({ ref: 'Grantee', minLength: 1, maxLength: 255 })

export type Grantee = Static<typeof GranteeSchema>

export const AccessControlSchema = Type.String({
  ref: 'AccessControl',
  pattern: '(^FullControl$)|(^Read$)|(^ReadAcp$)|(^WriteAcp$)',
})

export type AccessControl = Static<typeof AccessControlSchema>

export const AccessControlsSchema = Type.Array(AccessControlSchema, {
  ref: 'AccessControls',
  maxItems: 30,
})

export type AccessControls = Static<typeof AccessControlsSchema>

export const PermissionSchema = Type.Object(
  {
    GranteeType: Type.Optional(
      Type.Intersect([
        GranteeTypeSchema,
        Type.Any({
          description:
            '<p>The type of value that appears in the Grantee object:</p> <ul> <li> <p> <code>Canonical</code>: Either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <code>Email</code>: The registered email address of an AWS account.</p> </li> <li> <p> <code>Group</code>: One of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Grantee: Type.Optional(
      Type.Intersect([
        GranteeSchema,
        Type.Any({
          description:
            'The AWS user or group that you want to have access to transcoded files and playlists. To identify the user or group, you can specify the canonical user ID for an AWS account, an origin access identity for a CloudFront distribution, the registered email address of an AWS account, or a predefined Amazon S3 group.',
        }),
      ]),
    ),
    Access: Type.Optional(
      Type.Intersect([
        AccessControlsSchema,
        Type.Any({
          description:
            '<p> The permission that you want to give to the AWS user that is listed in Grantee. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the thumbnails and metadata for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has READ, READ_ACP, and WRITE_ACP permissions for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Permission', description: 'The <code>Permission</code> structure.' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionsSchema = Type.Array(PermissionSchema, { ref: 'Permissions', maxItems: 30 })

export type Permissions = Static<typeof PermissionsSchema>

export const PipelineOutputConfigSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p> The Amazon S3 bucket in which you want Elastic Transcoder to save the transcoded files. Specify this value when all of the following are true:</p> <ul> <li> <p>You want to save transcoded files, thumbnails (if any), and playlists (if any) together in one bucket.</p> </li> <li> <p>You do not want to specify the users or groups who have access to the transcoded files, thumbnails, and playlists.</p> </li> <li> <p>You do not want to specify the permissions that Elastic Transcoder grants to the files.</p> </li> <li> <p>You want to associate the transcoded files and thumbnails with the Amazon S3 Standard storage class.</p> </li> </ul> <p>If you want to save transcoded files and playlists in one bucket and thumbnails in another bucket, specify which users can access the transcoded files or the permissions the users have, or change the Amazon S3 storage class, omit OutputBucket and specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code> instead. </p>',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            ' The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the video files and playlists that it stores in your Amazon S3 bucket. ',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsSchema,
        Type.Any({
          description:
            '<p>Optional. The <code>Permissions</code> object specifies which users and/or predefined Amazon S3 groups you want to have access to transcoded files and playlists, and the type of access you want them to have. You can grant permissions to a maximum of 30 users and/or predefined Amazon S3 groups.</p> <p>If you include <code>Permissions</code>, Elastic Transcoder grants only the permissions that you specify. It does not grant full permissions to the owner of the role specified by <code>Role</code>. If you want that user to have full control, you must explicitly grant full control to the user.</p> <p> If you omit <code>Permissions</code>, Elastic Transcoder grants full control over the transcoded files and playlists to the owner of the role specified by <code>Role</code>, and grants no other permissions to any other user or group.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PipelineOutputConfig', description: 'The <code>PipelineOutputConfig</code> structure.' },
)

export type PipelineOutputConfig = Static<typeof PipelineOutputConfigSchema>

export const PipelineSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier for the pipeline. You use this value to identify the pipeline in which you want to perform a variety of operations, such as creating a job or a preset.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the pipeline.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PipelineStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the pipeline:</p> <ul> <li> <p> <code>Active</code>: The pipeline is processing jobs.</p> </li> <li> <p> <code>Paused</code>: The pipeline is not currently processing jobs.</p> </li> </ul>',
        }),
      ]),
    ),
    InputBucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket from which Elastic Transcoder gets media files for transcoding and the graphics files, if any, that you want to use for watermarks.',
        }),
      ]),
    ),
    OutputBucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files, thumbnails, and playlists. Either you specify this value, or you specify both <code>ContentConfig</code> and <code>ThumbnailConfig</code>.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The IAM Amazon Resource Name (ARN) for the role that Elastic Transcoder uses to transcode jobs for this pipeline.',
        }),
      ]),
    ),
    AwsKmsKeyArn: Type.Optional(
      Type.Intersect([
        KeyArnSchema,
        Type.Any({
          description:
            "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
        }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        NotificationsSchema,
        Type.Any({
          description:
            '<p>The Amazon Simple Notification Service (Amazon SNS) topic that you want to notify to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important> <ul> <li> <p> <b>Progressing</b> (optional): The Amazon Simple Notification Service (Amazon SNS) topic that you want to notify when Elastic Transcoder has started to process the job.</p> </li> <li> <p> <b>Complete</b> (optional): The Amazon SNS topic that you want to notify when Elastic Transcoder has finished processing the job.</p> </li> <li> <p> <b>Warning</b> (optional): The Amazon SNS topic that you want to notify when Elastic Transcoder encounters a warning condition.</p> </li> <li> <p> <b>Error</b> (optional): The Amazon SNS topic that you want to notify when Elastic Transcoder encounters an error condition.</p> </li> </ul>',
        }),
      ]),
    ),
    ContentConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            '<p>Information about the Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists. Either you specify both <code>ContentConfig</code> and <code>ThumbnailConfig</code>, or you specify <code>OutputBucket</code>.</p> <ul> <li> <p> <b>Bucket</b>: The Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists.</p> </li> <li> <p> <b>Permissions</b>: A list of the users and/or predefined Amazon S3 groups you want to have access to transcoded files and playlists, and the type of access that you want them to have. </p> <ul> <li> <p>GranteeType: The type of value that appears in the <code>Grantee</code> object: </p> <ul> <li> <p> <code>Canonical</code>: Either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution.</p> </li> <li> <p> <code>Email</code>: The registered email address of an AWS account.</p> </li> <li> <p> <code>Group</code>: One of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <code>Grantee</code>: The AWS user or group that you want to have access to transcoded files and playlists.</p> </li> <li> <p> <code>Access</code>: The permission that you want to give to the AWS user that is listed in <code>Grantee</code>. Valid values include:</p> <ul> <li> <p> <code>READ</code>: The grantee can read the objects and metadata for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has <code>READ</code>, <code>READ_ACP</code>, and <code>WRITE_ACP</code> permissions for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>StorageClass</b>: The Amazon S3 storage class, Standard or ReducedRedundancy, that you want Elastic Transcoder to assign to the video files and playlists that it stores in your Amazon S3 bucket. </p> </li> </ul>',
        }),
      ]),
    ),
    ThumbnailConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            '<p>Information about the Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files. Either you specify both <code>ContentConfig</code> and <code>ThumbnailConfig</code>, or you specify <code>OutputBucket</code>.</p> <ul> <li> <p> <code>Bucket</code>: The Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files. </p> </li> <li> <p> <code>Permissions</code>: A list of the users and/or predefined Amazon S3 groups you want to have access to thumbnail files, and the type of access that you want them to have. </p> <ul> <li> <p>GranteeType: The type of value that appears in the Grantee object:</p> <ul> <li> <p> <code>Canonical</code>: Either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <code>Email</code>: The registered email address of an AWS account.</p> </li> <li> <p> <code>Group</code>: One of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <code>Grantee</code>: The AWS user or group that you want to have access to thumbnail files.</p> </li> <li> <p>Access: The permission that you want to give to the AWS user that is listed in Grantee. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the thumbnails and metadata for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has READ, READ_ACP, and WRITE_ACP permissions for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul> </li> </ul> </li> <li> <p> <code>StorageClass</code>: The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the thumbnails that it stores in your Amazon S3 bucket.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Pipeline', description: 'The pipeline (queue) that is used to manage jobs.' },
)

export type Pipeline = Static<typeof PipelineSchema>

export const WarningSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The code of the cross-regional warning.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The message explaining what resources are in a different region from the pipeline.</p> <note> <p>AWS KMS keys must be in the same region as the pipeline.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'Warning',
    description:
      '<p>Elastic Transcoder returns a warning if the resources used by your pipeline are not in the same region as the pipeline.</p> <p>Using resources in the same region, such as your Amazon S3 buckets, Amazon SNS notification topics, and AWS KMS key, reduces processing time and prevents cross-regional charges.</p>',
  },
)

export type Warning = Static<typeof WarningSchema>

export const WarningsSchema = Type.Array(WarningSchema, { ref: 'Warnings' })

export type Warnings = Static<typeof WarningsSchema>

export const CreatePipelineResponseSchema = Type.Object(
  {
    Pipeline: Type.Optional(
      Type.Intersect([
        PipelineSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the pipeline that is created.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description:
            '<p>Elastic Transcoder returns a warning if the resources used by your pipeline are not in the same region as the pipeline.</p> <p>Using resources in the same region, such as your Amazon S3 buckets, Amazon SNS notification topics, and AWS KMS key, reduces processing time and prevents cross-regional charges.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreatePipelineResponse',
    description:
      'When you create a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export type CreatePipelineResponse = Static<typeof CreatePipelineResponseSchema>

export const PresetContainerSchema = Type.String({
  ref: 'PresetContainer',
  pattern:
    '(^mp4$)|(^ts$)|(^webm$)|(^mp3$)|(^flac$)|(^oga$)|(^ogg$)|(^fmp4$)|(^mpg$)|(^flv$)|(^gif$)|(^mxf$)|(^wav$)|(^mp2$)',
})

export type PresetContainer = Static<typeof PresetContainerSchema>

export const AudioCodecSchema = Type.String({
  ref: 'AudioCodec',
  pattern: '(^AAC$)|(^vorbis$)|(^mp3$)|(^mp2$)|(^pcm$)|(^flac$)',
})

export type AudioCodec = Static<typeof AudioCodecSchema>

export const AudioSampleRateSchema = Type.String({
  ref: 'AudioSampleRate',
  pattern: '(^auto$)|(^22050$)|(^32000$)|(^44100$)|(^48000$)|(^96000$)|(^192000$)',
})

export type AudioSampleRate = Static<typeof AudioSampleRateSchema>

export const AudioBitRateSchema = Type.String({ ref: 'AudioBitRate', pattern: '^\\d{1,3}$' })

export type AudioBitRate = Static<typeof AudioBitRateSchema>

export const AudioChannelsSchema = Type.String({
  ref: 'AudioChannels',
  pattern: '(^auto$)|(^0$)|(^1$)|(^2$)',
})

export type AudioChannels = Static<typeof AudioChannelsSchema>

export const AudioPackingModeSchema = Type.String({
  ref: 'AudioPackingMode',
  pattern: '(^SingleTrack$)|(^OneChannelPerTrack$)|(^OneChannelPerTrackWithMosTo8Tracks$)',
})

export type AudioPackingMode = Static<typeof AudioPackingModeSchema>

export const AudioCodecProfileSchema = Type.String({
  ref: 'AudioCodecProfile',
  pattern: '(^auto$)|(^AAC-LC$)|(^HE-AAC$)|(^HE-AACv2$)',
})

export type AudioCodecProfile = Static<typeof AudioCodecProfileSchema>

export const AudioBitDepthSchema = Type.String({
  ref: 'AudioBitDepth',
  pattern: '(^8$)|(^16$)|(^24$)|(^32$)',
})

export type AudioBitDepth = Static<typeof AudioBitDepthSchema>

export const AudioBitOrderSchema = Type.String({
  ref: 'AudioBitOrder',
  pattern: '(^LittleEndian$)',
})

export type AudioBitOrder = Static<typeof AudioBitOrderSchema>

export const AudioSignedSchema = Type.String({
  ref: 'AudioSigned',
  pattern: '(^Unsigned$)|(^Signed$)',
})

export type AudioSigned = Static<typeof AudioSignedSchema>

export const AudioCodecOptionsSchema = Type.Object(
  {
    Profile: Type.Optional(
      Type.Intersect([
        AudioCodecProfileSchema,
        Type.Any({
          description:
            '<p>You can only choose an audio profile when you specify AAC for the value of Audio:Codec.</p> <p>Specify the AAC profile for the output file. Elastic Transcoder supports the following profiles:</p> <ul> <li> <p> <code>auto</code>: If you specify <code>auto</code>, Elastic Transcoder selects the profile based on the bit rate selected for the output file.</p> </li> <li> <p> <code>AAC-LC</code>: The most common AAC profile. Use for bit rates larger than 64 kbps.</p> </li> <li> <p> <code>HE-AAC</code>: Not supported on some older players and devices. Use for bit rates between 40 and 80 kbps.</p> </li> <li> <p> <code>HE-AACv2</code>: Not supported on some players and devices. Use for bit rates less than 48 kbps.</p> </li> </ul> <p>All outputs in a <code>Smooth</code> playlist must have the same value for <code>Profile</code>.</p> <note> <p>If you created any presets before AAC profiles were added, Elastic Transcoder automatically updated your presets to use AAC-LC. You can change the value as required.</p> </note>',
        }),
      ]),
    ),
    BitDepth: Type.Optional(
      Type.Intersect([
        AudioBitDepthSchema,
        Type.Any({
          description:
            '<p>You can only choose an audio bit depth when you specify <code>flac</code> or <code>pcm</code> for the value of Audio:Codec.</p> <p>The bit depth of a sample is how many bits of information are included in the audio samples. The higher the bit depth, the better the audio, but the larger the file.</p> <p>Valid values are <code>16</code> and <code>24</code>.</p> <p>The most common bit depth is <code>24</code>.</p>',
        }),
      ]),
    ),
    BitOrder: Type.Optional(
      Type.Intersect([
        AudioBitOrderSchema,
        Type.Any({
          description:
            '<p>You can only choose an audio bit order when you specify <code>pcm</code> for the value of Audio:Codec.</p> <p>The order the bits of a PCM sample are stored in.</p> <p>The supported value is <code>LittleEndian</code>.</p>',
        }),
      ]),
    ),
    Signed: Type.Optional(
      Type.Intersect([
        AudioSignedSchema,
        Type.Any({
          description:
            '<p>You can only choose whether an audio sample is signed when you specify <code>pcm</code> for the value of Audio:Codec.</p> <p>Whether audio samples are represented with negative and positive numbers (signed) or only positive numbers (unsigned).</p> <p>The supported value is <code>Signed</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AudioCodecOptions', description: 'Options associated with your audio codec.' },
)

export type AudioCodecOptions = Static<typeof AudioCodecOptionsSchema>

export const AudioParametersSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Intersect([
        AudioCodecSchema,
        Type.Any({
          description:
            'The audio codec for the output file. Valid values include <code>aac</code>, <code>flac</code>, <code>mp2</code>, <code>mp3</code>, <code>pcm</code>, and <code>vorbis</code>.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        AudioSampleRateSchema,
        Type.Any({
          description:
            '<p>The sample rate of the audio stream in the output file, in Hertz. Valid values include:</p> <p> <code>auto</code>, <code>22050</code>, <code>32000</code>, <code>44100</code>, <code>48000</code>, <code>96000</code> </p> <p>If you specify <code>auto</code>, Elastic Transcoder automatically detects the sample rate.</p>',
        }),
      ]),
    ),
    BitRate: Type.Optional(
      Type.Intersect([
        AudioBitRateSchema,
        Type.Any({
          description:
            'The bit rate of the audio stream in the output file, in kilobits/second. Enter an integer between 64 and 320, inclusive.',
        }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        AudioChannelsSchema,
        Type.Any({
          description:
            '<p>The number of audio channels in the output file. The following values are valid:</p> <p> <code>auto</code>, <code>0</code>, <code>1</code>, <code>2</code> </p> <p>One channel carries the information played by a single speaker. For example, a stereo track with two channels sends one channel to the left speaker, and the other channel to the right speaker. The output channels are organized into tracks. If you want Elastic Transcoder to automatically detect the number of audio channels in the input file and use that value for the output file, select <code>auto</code>.</p> <p>The output of a specific channel value and inputs are as follows:</p> <ul> <li> <p> <code>auto</code> <b> channel specified, with any input:</b> Pass through up to eight input channels.</p> </li> <li> <p> <code>0</code> <b> channels specified, with any input:</b> Audio omitted from the output.</p> </li> <li> <p> <code>1</code> <b> channel specified, with at least one input channel:</b> Mono sound.</p> </li> <li> <p> <code>2</code> <b> channels specified, with any input:</b> Two identical mono channels or stereo. For more information about tracks, see <code>Audio:AudioPackingMode.</code> </p> </li> </ul> <p> For more information about how Elastic Transcoder organizes channels and tracks, see <code>Audio:AudioPackingMode</code>.</p>',
        }),
      ]),
    ),
    AudioPackingMode: Type.Optional(
      Type.Intersect([
        AudioPackingModeSchema,
        Type.Any({
          description:
            '<p>The method of organizing audio channels and tracks. Use <code>Audio:Channels</code> to specify the number of channels in your output, and <code>Audio:AudioPackingMode</code> to specify the number of tracks and their relation to the channels. If you do not specify an <code>Audio:AudioPackingMode</code>, Elastic Transcoder uses <code>SingleTrack</code>.</p> <p>The following values are valid:</p> <p> <code>SingleTrack</code>, <code>OneChannelPerTrack</code>, and <code>OneChannelPerTrackWithMosTo8Tracks</code> </p> <p>When you specify <code>SingleTrack</code>, Elastic Transcoder creates a single track for your output. The track can have up to eight channels. Use <code>SingleTrack</code> for all non-<code>mxf</code> containers.</p> <p>The outputs of <code>SingleTrack</code> for a specific channel value and inputs are as follows:</p> <ul> <li> <p> <code>0</code> <b> channels with any input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1, 2, or auto </code> <b>channels with no audio input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1 </code> <b>channel with any input with audio:</b> One track with one channel, downmixed if necessary</p> </li> <li> <p> <code>2 </code> <b>channels with one track with one channel:</b> One track with two identical channels</p> </li> <li> <p> <code>2 or auto </code> <b>channels with two tracks with one channel each:</b> One track with two channels</p> </li> <li> <p> <code>2 or auto </code> <b>channels with one track with two channels:</b> One track with two channels</p> </li> <li> <p> <code>2 </code> <b>channels with one track with multiple channels:</b> One track with two channels</p> </li> <li> <p> <code>auto </code> <b>channels with one track with one channel:</b> One track with one channel</p> </li> <li> <p> <code>auto </code> <b>channels with one track with multiple channels:</b> One track with multiple channels</p> </li> </ul> <p>When you specify <code>OneChannelPerTrack</code>, Elastic Transcoder creates a new track for every channel in your output. Your output can have up to eight single-channel tracks.</p> <p>The outputs of <code>OneChannelPerTrack</code> for a specific channel value and inputs are as follows:</p> <ul> <li> <p> <code>0 </code> <b>channels with any input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1, 2, or auto </code> <b>channels with no audio input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1 </code> <b>channel with any input with audio:</b> One track with one channel, downmixed if necessary</p> </li> <li> <p> <code>2 </code> <b>channels with one track with one channel:</b> Two tracks with one identical channel each</p> </li> <li> <p> <code>2 or auto </code> <b>channels with two tracks with one channel each:</b> Two tracks with one channel each</p> </li> <li> <p> <code>2 or auto </code> <b>channels with one track with two channels:</b> Two tracks with one channel each</p> </li> <li> <p> <code>2 </code> <b>channels with one track with multiple channels:</b> Two tracks with one channel each</p> </li> <li> <p> <code>auto </code> <b>channels with one track with one channel:</b> One track with one channel</p> </li> <li> <p> <code>auto </code> <b>channels with one track with multiple channels:</b> Up to eight tracks with one channel each</p> </li> </ul> <p>When you specify <code>OneChannelPerTrackWithMosTo8Tracks</code>, Elastic Transcoder creates eight single-channel tracks for your output. All tracks that do not contain audio data from an input channel are MOS, or Mit Out Sound, tracks.</p> <p>The outputs of <code>OneChannelPerTrackWithMosTo8Tracks</code> for a specific channel value and inputs are as follows:</p> <ul> <li> <p> <code>0 </code> <b>channels with any input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1, 2, or auto </code> <b>channels with no audio input:</b> Audio omitted from the output</p> </li> <li> <p> <code>1 </code> <b>channel with any input with audio:</b> One track with one channel, downmixed if necessary, plus six MOS tracks</p> </li> <li> <p> <code>2 </code> <b>channels with one track with one channel:</b> Two tracks with one identical channel each, plus six MOS tracks</p> </li> <li> <p> <code>2 or auto </code> <b>channels with two tracks with one channel each:</b> Two tracks with one channel each, plus six MOS tracks</p> </li> <li> <p> <code>2 or auto </code> <b>channels with one track with two channels:</b> Two tracks with one channel each, plus six MOS tracks</p> </li> <li> <p> <code>2 </code> <b>channels with one track with multiple channels:</b> Two tracks with one channel each, plus six MOS tracks</p> </li> <li> <p> <code>auto </code> <b>channels with one track with one channel:</b> One track with one channel, plus seven MOS tracks</p> </li> <li> <p> <code>auto </code> <b>channels with one track with multiple channels:</b> Up to eight tracks with one channel each, plus MOS tracks until there are eight tracks in all</p> </li> </ul>',
        }),
      ]),
    ),
    CodecOptions: Type.Optional(
      Type.Intersect([
        AudioCodecOptionsSchema,
        Type.Any({
          description:
            '<p>If you specified <code>AAC</code> for <code>Audio:Codec</code>, this is the <code>AAC</code> compression profile to use. Valid values include:</p> <p> <code>auto</code>, <code>AAC-LC</code>, <code>HE-AAC</code>, <code>HE-AACv2</code> </p> <p>If you specify <code>auto</code>, Elastic Transcoder chooses a profile based on the bit rate of the output file.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AudioParameters', description: 'Parameters required for transcoding audio.' },
)

export type AudioParameters = Static<typeof AudioParametersSchema>

export const VideoCodecSchema = Type.String({
  ref: 'VideoCodec',
  pattern: '(^H\\.264$)|(^vp8$)|(^vp9$)|(^mpeg2$)|(^gif$)',
})

export type VideoCodec = Static<typeof VideoCodecSchema>

export const CodecOptionSchema = Type.String({ ref: 'CodecOption', minLength: 1, maxLength: 255 })

export type CodecOption = Static<typeof CodecOptionSchema>

export const CodecOptionsSchema = Type.Record(Type.String(), CodecOptionSchema, {
  ref: 'CodecOptions',
  maxProperties: 30,
})

export type CodecOptions = Static<typeof CodecOptionsSchema>

export const KeyframesMaxDistSchema = Type.String({
  ref: 'KeyframesMaxDist',
  pattern: '^\\d{1,6}$',
})

export type KeyframesMaxDist = Static<typeof KeyframesMaxDistSchema>

export const FixedGOPSchema = Type.String({ ref: 'FixedGOP', pattern: '(^true$)|(^false$)' })

export type FixedGOP = Static<typeof FixedGOPSchema>

export const VideoBitRateSchema = Type.String({
  ref: 'VideoBitRate',
  pattern: '(^\\d{2,5}$)|(^auto$)',
})

export type VideoBitRate = Static<typeof VideoBitRateSchema>

export const MaxFrameRateSchema = Type.String({
  ref: 'MaxFrameRate',
  pattern: '(^10$)|(^15$)|(^23.97$)|(^24$)|(^25$)|(^29.97$)|(^30$)|(^50$)|(^60$)',
})

export type MaxFrameRate = Static<typeof MaxFrameRateSchema>

export const PixelsOrPercentSchema = Type.String({
  ref: 'PixelsOrPercent',
  pattern: '(^\\d{1,3}(\\.\\d{0,5})?%$)|(^\\d{1,4}?px$)',
})

export type PixelsOrPercent = Static<typeof PixelsOrPercentSchema>

export const WatermarkSizingPolicySchema = Type.String({
  ref: 'WatermarkSizingPolicy',
  pattern: '(^Fit$)|(^Stretch$)|(^ShrinkToFit$)',
})

export type WatermarkSizingPolicy = Static<typeof WatermarkSizingPolicySchema>

export const HorizontalAlignSchema = Type.String({
  ref: 'HorizontalAlign',
  pattern: '(^Left$)|(^Right$)|(^Center$)',
})

export type HorizontalAlign = Static<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = Type.String({
  ref: 'VerticalAlign',
  pattern: '(^Top$)|(^Bottom$)|(^Center$)',
})

export type VerticalAlign = Static<typeof VerticalAlignSchema>

export const OpacitySchema = Type.String({ ref: 'Opacity', pattern: '^\\d{1,3}(\\.\\d{0,20})?$' })

export type Opacity = Static<typeof OpacitySchema>

export const TargetSchema = Type.String({ ref: 'Target', pattern: '(^Content$)|(^Frame$)' })

export type Target = Static<typeof TargetSchema>

export const PresetWatermarkSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        PresetWatermarkIdSchema,
        Type.Any({
          description:
            ' A unique identifier for the settings for one watermark. The value of <code>Id</code> can be up to 40 characters long. ',
        }),
      ]),
    ),
    MaxWidth: Type.Optional(
      Type.Intersect([
        PixelsOrPercentSchema,
        Type.Any({
          description:
            '<p>The maximum width of the watermark in one of the following formats: </p> <ul> <li> <p>number of pixels (px): The minimum value is 16 pixels, and the maximum value is the value of <code>MaxWidth</code>.</p> </li> <li> <p>integer percentage (%): The range of valid values is 0 to 100. Use the value of <code>Target</code> to specify whether you want Elastic Transcoder to include the black bars that are added by Elastic Transcoder, if any, in the calculation.</p> <p>If you specify the value in pixels, it must be less than or equal to the value of <code>MaxWidth</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxHeight: Type.Optional(
      Type.Intersect([
        PixelsOrPercentSchema,
        Type.Any({
          description:
            '<p>The maximum height of the watermark in one of the following formats: </p> <ul> <li> <p>number of pixels (px): The minimum value is 16 pixels, and the maximum value is the value of <code>MaxHeight</code>.</p> </li> <li> <p>integer percentage (%): The range of valid values is 0 to 100. Use the value of <code>Target</code> to specify whether you want Elastic Transcoder to include the black bars that are added by Elastic Transcoder, if any, in the calculation.</p> </li> </ul> <p>If you specify the value in pixels, it must be less than or equal to the value of <code>MaxHeight</code>.</p>',
        }),
      ]),
    ),
    SizingPolicy: Type.Optional(
      Type.Intersect([
        WatermarkSizingPolicySchema,
        Type.Any({
          description:
            '<p>A value that controls scaling of the watermark: </p> <ul> <li> <p> <b>Fit</b>: Elastic Transcoder scales the watermark so it matches the value that you specified in either <code>MaxWidth</code> or <code>MaxHeight</code> without exceeding the other value.</p> </li> <li> <p> <b>Stretch</b>: Elastic Transcoder stretches the watermark to match the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>. If the relative proportions of the watermark and the values of <code>MaxWidth</code> and <code>MaxHeight</code> are different, the watermark will be distorted.</p> </li> <li> <p> <b>ShrinkToFit</b>: Elastic Transcoder scales the watermark down so that its dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without exceeding either value. If you specify this option, Elastic Transcoder does not scale the watermark up.</p> </li> </ul>',
        }),
      ]),
    ),
    HorizontalAlign: Type.Optional(
      Type.Intersect([
        HorizontalAlignSchema,
        Type.Any({
          description:
            '<p>The horizontal position of the watermark unless you specify a non-zero value for <code>HorizontalOffset</code>: </p> <ul> <li> <p> <b>Left</b>: The left edge of the watermark is aligned with the left border of the video.</p> </li> <li> <p> <b>Right</b>: The right edge of the watermark is aligned with the right border of the video.</p> </li> <li> <p> <b>Center</b>: The watermark is centered between the left and right borders.</p> </li> </ul>',
        }),
      ]),
    ),
    HorizontalOffset: Type.Optional(
      Type.Intersect([
        PixelsOrPercentSchema,
        Type.Any({
          description:
            '<p>The amount by which you want the horizontal position of the watermark to be offset from the position specified by HorizontalAlign: </p> <ul> <li> <p>number of pixels (px): The minimum value is 0 pixels, and the maximum value is the value of MaxWidth.</p> </li> <li> <p>integer percentage (%): The range of valid values is 0 to 100.</p> </li> </ul> <p>For example, if you specify Left for <code>HorizontalAlign</code> and 5px for <code>HorizontalOffset</code>, the left side of the watermark appears 5 pixels from the left border of the output video.</p> <p> <code>HorizontalOffset</code> is only valid when the value of <code>HorizontalAlign</code> is <code>Left</code> or <code>Right</code>. If you specify an offset that causes the watermark to extend beyond the left or right border and Elastic Transcoder has not added black bars, the watermark is cropped. If Elastic Transcoder has added black bars, the watermark extends into the black bars. If the watermark extends beyond the black bars, it is cropped.</p> <p>Use the value of <code>Target</code> to specify whether you want to include the black bars that are added by Elastic Transcoder, if any, in the offset calculation.</p>',
        }),
      ]),
    ),
    VerticalAlign: Type.Optional(
      Type.Intersect([
        VerticalAlignSchema,
        Type.Any({
          description:
            '<p>The vertical position of the watermark unless you specify a non-zero value for <code>VerticalOffset</code>: </p> <ul> <li> <p> <b>Top</b>: The top edge of the watermark is aligned with the top border of the video.</p> </li> <li> <p> <b>Bottom</b>: The bottom edge of the watermark is aligned with the bottom border of the video.</p> </li> <li> <p> <b>Center</b>: The watermark is centered between the top and bottom borders.</p> </li> </ul>',
        }),
      ]),
    ),
    VerticalOffset: Type.Optional(
      Type.Intersect([
        PixelsOrPercentSchema,
        Type.Any({
          description:
            '<p> <code>VerticalOffset</code> </p> <p>The amount by which you want the vertical position of the watermark to be offset from the position specified by VerticalAlign:</p> <ul> <li> <p>number of pixels (px): The minimum value is 0 pixels, and the maximum value is the value of <code>MaxHeight</code>.</p> </li> <li> <p>integer percentage (%): The range of valid values is 0 to 100.</p> </li> </ul> <p>For example, if you specify <code>Top</code> for <code>VerticalAlign</code> and <code>5px</code> for <code>VerticalOffset</code>, the top of the watermark appears 5 pixels from the top border of the output video.</p> <p> <code>VerticalOffset</code> is only valid when the value of VerticalAlign is Top or Bottom.</p> <p>If you specify an offset that causes the watermark to extend beyond the top or bottom border and Elastic Transcoder has not added black bars, the watermark is cropped. If Elastic Transcoder has added black bars, the watermark extends into the black bars. If the watermark extends beyond the black bars, it is cropped.</p> <p>Use the value of <code>Target</code> to specify whether you want Elastic Transcoder to include the black bars that are added by Elastic Transcoder, if any, in the offset calculation.</p>',
        }),
      ]),
    ),
    Opacity: Type.Optional(
      Type.Intersect([
        OpacitySchema,
        Type.Any({
          description:
            "<p>A percentage that indicates how much you want a watermark to obscure the video in the location where it appears. Valid values are 0 (the watermark is invisible) to 100 (the watermark completely obscures the video in the specified location). The datatype of <code>Opacity</code> is float.</p> <p>Elastic Transcoder supports transparent .png graphics. If you use a transparent .png, the transparent portion of the video appears as if you had specified a value of 0 for <code>Opacity</code>. The .jpg file format doesn't support transparency.</p>",
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        TargetSchema,
        Type.Any({
          description:
            '<p>A value that determines how Elastic Transcoder interprets values that you specified for <code>HorizontalOffset</code>, <code>VerticalOffset</code>, <code>MaxWidth</code>, and <code>MaxHeight</code>:</p> <ul> <li> <p> <b>Content</b>: <code>HorizontalOffset</code> and <code>VerticalOffset</code> values are calculated based on the borders of the video excluding black bars added by Elastic Transcoder, if any. In addition, <code>MaxWidth</code> and <code>MaxHeight</code>, if specified as a percentage, are calculated based on the borders of the video excluding black bars added by Elastic Transcoder, if any.</p> </li> <li> <p> <b>Frame</b>: <code>HorizontalOffset</code> and <code>VerticalOffset</code> values are calculated based on the borders of the video including black bars added by Elastic Transcoder, if any. In addition, <code>MaxWidth</code> and <code>MaxHeight</code>, if specified as a percentage, are calculated based on the borders of the video including black bars added by Elastic Transcoder, if any.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PresetWatermark',
    description:
      '<p>Settings for the size, location, and opacity of graphics that you want Elastic Transcoder to overlay over videos that are transcoded using this preset. You can specify settings for up to four watermarks. Watermarks appear in the specified size and location, and with the specified opacity for the duration of the transcoded video.</p> <p>Watermarks can be in .png or .jpg format. If you want to display a watermark that is not rectangular, use the .png format, which supports transparency.</p> <p>When you create a job that uses this preset, you specify the .png or .jpg graphics that you want Elastic Transcoder to include in the transcoded videos. You can specify fewer graphics in the job than you specify watermark settings in the preset, which allows you to use the same preset for up to four watermarks that have different dimensions.</p>',
  },
)

export type PresetWatermark = Static<typeof PresetWatermarkSchema>

export const PresetWatermarksSchema = Type.Array(PresetWatermarkSchema, { ref: 'PresetWatermarks' })

export type PresetWatermarks = Static<typeof PresetWatermarksSchema>

export const VideoParametersSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Intersect([
        VideoCodecSchema,
        Type.Any({
          description:
            'The video codec for the output file. Valid values include <code>gif</code>, <code>H.264</code>, <code>mpeg2</code>, <code>vp8</code>, and <code>vp9</code>. You can only specify <code>vp8</code> and <code>vp9</code> when the container type is <code>webm</code>, <code>gif</code> when the container type is <code>gif</code>, and <code>mpeg2</code> when the container type is <code>mpg</code>.',
        }),
      ]),
    ),
    CodecOptions: Type.Optional(
      Type.Intersect([
        CodecOptionsSchema,
        Type.Any({
          description:
            "<p> <b>Profile (H.264/VP8/VP9 Only)</b> </p> <p>The H.264 profile that you want to use for the output file. Elastic Transcoder supports the following profiles:</p> <ul> <li> <p> <code>baseline</code>: The profile most commonly used for videoconferencing and for mobile applications.</p> </li> <li> <p> <code>main</code>: The profile used for standard-definition digital TV broadcasts.</p> </li> <li> <p> <code>high</code>: The profile used for high-definition digital TV broadcasts and for Blu-ray discs.</p> </li> </ul> <p> <b>Level (H.264 Only)</b> </p> <p>The H.264 level that you want to use for the output file. Elastic Transcoder supports the following levels:</p> <p> <code>1</code>, <code>1b</code>, <code>1.1</code>, <code>1.2</code>, <code>1.3</code>, <code>2</code>, <code>2.1</code>, <code>2.2</code>, <code>3</code>, <code>3.1</code>, <code>3.2</code>, <code>4</code>, <code>4.1</code> </p> <p> <b>MaxReferenceFrames (H.264 Only)</b> </p> <p>Applicable only when the value of Video:Codec is H.264. The maximum number of previously decoded frames to use as a reference for decoding future frames. Valid values are integers 0 through 16, but we recommend that you not use a value greater than the following:</p> <p> <code>Min(Floor(Maximum decoded picture buffer in macroblocks * 256 / (Width in pixels * Height in pixels)), 16)</code> </p> <p>where <i>Width in pixels</i> and <i>Height in pixels</i> represent either MaxWidth and MaxHeight, or Resolution. <i>Maximum decoded picture buffer in macroblocks</i> depends on the value of the <code>Level</code> object. See the list below. (A macroblock is a block of pixels measuring 16x16.) </p> <ul> <li> <p>1 - 396</p> </li> <li> <p>1b - 396</p> </li> <li> <p>1.1 - 900</p> </li> <li> <p>1.2 - 2376</p> </li> <li> <p>1.3 - 2376</p> </li> <li> <p>2 - 2376</p> </li> <li> <p>2.1 - 4752</p> </li> <li> <p>2.2 - 8100</p> </li> <li> <p>3 - 8100</p> </li> <li> <p>3.1 - 18000</p> </li> <li> <p>3.2 - 20480</p> </li> <li> <p>4 - 32768</p> </li> <li> <p>4.1 - 32768</p> </li> </ul> <p> <b>MaxBitRate (Optional, H.264/MPEG2/VP8/VP9 only)</b> </p> <p>The maximum number of bits per second in a video buffer; the size of the buffer is specified by <code>BufferSize</code>. Specify a value between 16 and 62,500. You can reduce the bandwidth required to stream a video by reducing the maximum bit rate, but this also reduces the quality of the video.</p> <p> <b>BufferSize (Optional, H.264/MPEG2/VP8/VP9 only)</b> </p> <p>The maximum number of bits in any x seconds of the output video. This window is commonly 10 seconds, the standard segment duration when you're using FMP4 or MPEG-TS for the container type of the output video. Specify an integer greater than 0. If you specify <code>MaxBitRate</code> and omit <code>BufferSize</code>, Elastic Transcoder sets <code>BufferSize</code> to 10 times the value of <code>MaxBitRate</code>.</p> <p> <b>InterlacedMode (Optional, H.264/MPEG2 Only)</b> </p> <p>The interlace mode for the output video.</p> <p>Interlaced video is used to double the perceived frame rate for a video by interlacing two fields (one field on every other line, the other field on the other lines) so that the human eye registers multiple pictures per frame. Interlacing reduces the bandwidth required for transmitting a video, but can result in blurred images and flickering.</p> <p>Valid values include <code>Progressive</code> (no interlacing, top to bottom), <code>TopFirst</code> (top field first), <code>BottomFirst</code> (bottom field first), and <code>Auto</code>.</p> <p>If <code>InterlaceMode</code> is not specified, Elastic Transcoder uses <code>Progressive</code> for the output. If <code>Auto</code> is specified, Elastic Transcoder interlaces the output.</p> <p> <b>ColorSpaceConversionMode (Optional, H.264/MPEG2 Only)</b> </p> <p>The color space conversion Elastic Transcoder applies to the output video. Color spaces are the algorithms used by the computer to store information about how to render color. <code>Bt.601</code> is the standard for standard definition video, while <code>Bt.709</code> is the standard for high definition video.</p> <p>Valid values include <code>None</code>, <code>Bt709toBt601</code>, <code>Bt601toBt709</code>, and <code>Auto</code>.</p> <p>If you chose <code>Auto</code> for <code>ColorSpaceConversionMode</code> and your output is interlaced, your frame rate is one of <code>23.97</code>, <code>24</code>, <code>25</code>, <code>29.97</code>, <code>50</code>, or <code>60</code>, your <code>SegmentDuration</code> is null, and you are using one of the resolution changes from the list below, Elastic Transcoder applies the following color space conversions:</p> <ul> <li> <p> <i>Standard to HD, 720x480 to 1920x1080</i> - Elastic Transcoder applies <code>Bt601ToBt709</code> </p> </li> <li> <p> <i>Standard to HD, 720x576 to 1920x1080</i> - Elastic Transcoder applies <code>Bt601ToBt709</code> </p> </li> <li> <p> <i>HD to Standard, 1920x1080 to 720x480</i> - Elastic Transcoder applies <code>Bt709ToBt601</code> </p> </li> <li> <p> <i>HD to Standard, 1920x1080 to 720x576</i> - Elastic Transcoder applies <code>Bt709ToBt601</code> </p> </li> </ul> <note> <p>Elastic Transcoder may change the behavior of the <code>ColorspaceConversionMode</code> <code>Auto</code> mode in the future. All outputs in a playlist must use the same <code>ColorSpaceConversionMode</code>.</p> </note> <p>If you do not specify a <code>ColorSpaceConversionMode</code>, Elastic Transcoder does not change the color space of a file. If you are unsure what <code>ColorSpaceConversionMode</code> was applied to your output file, you can check the <code>AppliedColorSpaceConversion</code> parameter included in your job response. If your job does not have an <code>AppliedColorSpaceConversion</code> in its response, no <code>ColorSpaceConversionMode</code> was applied.</p> <p> <b>ChromaSubsampling</b> </p> <p>The sampling pattern for the chroma (color) channels of the output video. Valid values include <code>yuv420p</code> and <code>yuv422p</code>.</p> <p> <code>yuv420p</code> samples the chroma information of every other horizontal and every other vertical line, <code>yuv422p</code> samples the color information of every horizontal line and every other vertical line.</p> <p> <b>LoopCount (Gif Only)</b> </p> <p>The number of times you want the output gif to loop. Valid values include <code>Infinite</code> and integers between <code>0</code> and <code>100</code>, inclusive.</p>",
        }),
      ]),
    ),
    KeyframesMaxDist: Type.Optional(
      Type.Intersect([
        KeyframesMaxDistSchema,
        Type.Any({
          description:
            '<p>Applicable only when the value of Video:Codec is one of <code>H.264</code>, <code>MPEG2</code>, or <code>VP8</code>.</p> <p>The maximum number of frames between key frames. Key frames are fully encoded frames; the frames between key frames are encoded based, in part, on the content of the key frames. The value is an integer formatted as a string; valid values are between 1 (every frame is a key frame) and 100000, inclusive. A higher value results in higher compression but may also discernibly decrease video quality.</p> <p>For <code>Smooth</code> outputs, the <code>FrameRate</code> must have a constant ratio to the <code>KeyframesMaxDist</code>. This allows <code>Smooth</code> playlists to switch between different quality levels while the file is being played.</p> <p>For example, an input file can have a <code>FrameRate</code> of 30 with a <code>KeyframesMaxDist</code> of 90. The output file then needs to have a ratio of 1:3. Valid outputs would have <code>FrameRate</code> of 30, 25, and 10, and <code>KeyframesMaxDist</code> of 90, 75, and 30, respectively.</p> <p>Alternately, this can be achieved by setting <code>FrameRate</code> to auto and having the same values for <code>MaxFrameRate</code> and <code>KeyframesMaxDist</code>.</p>',
        }),
      ]),
    ),
    FixedGOP: Type.Optional(
      Type.Intersect([
        FixedGOPSchema,
        Type.Any({
          description:
            '<p>Applicable only when the value of Video:Codec is one of <code>H.264</code>, <code>MPEG2</code>, or <code>VP8</code>.</p> <p>Whether to use a fixed value for <code>FixedGOP</code>. Valid values are <code>true</code> and <code>false</code>:</p> <ul> <li> <p> <code>true</code>: Elastic Transcoder uses the value of <code>KeyframesMaxDist</code> for the distance between key frames (the number of frames in a group of pictures, or GOP).</p> </li> <li> <p> <code>false</code>: The distance between key frames can vary.</p> </li> </ul> <important> <p> <code>FixedGOP</code> must be set to <code>true</code> for <code>fmp4</code> containers.</p> </important>',
        }),
      ]),
    ),
    BitRate: Type.Optional(
      Type.Intersect([
        VideoBitRateSchema,
        Type.Any({
          description:
            '<p>The bit rate of the video stream in the output file, in kilobits/second. Valid values depend on the values of <code>Level</code> and <code>Profile</code>. If you specify <code>auto</code>, Elastic Transcoder uses the detected bit rate of the input source. If you specify a value other than <code>auto</code>, we recommend that you specify a value less than or equal to the maximum H.264-compliant value listed for your level and profile:</p> <p> <i>Level - Maximum video bit rate in kilobits/second (baseline and main Profile) : maximum video bit rate in kilobits/second (high Profile)</i> </p> <ul> <li> <p>1 - 64 : 80</p> </li> <li> <p>1b - 128 : 160</p> </li> <li> <p>1.1 - 192 : 240</p> </li> <li> <p>1.2 - 384 : 480</p> </li> <li> <p>1.3 - 768 : 960</p> </li> <li> <p>2 - 2000 : 2500</p> </li> <li> <p>3 - 10000 : 12500</p> </li> <li> <p>3.1 - 14000 : 17500</p> </li> <li> <p>3.2 - 20000 : 25000</p> </li> <li> <p>4 - 20000 : 25000</p> </li> <li> <p>4.1 - 50000 : 62500</p> </li> </ul>',
        }),
      ]),
    ),
    FrameRate: Type.Optional(
      Type.Intersect([
        FrameRateSchema,
        Type.Any({
          description:
            '<p>The frames per second for the video stream in the output file. Valid values include:</p> <p> <code>auto</code>, <code>10</code>, <code>15</code>, <code>23.97</code>, <code>24</code>, <code>25</code>, <code>29.97</code>, <code>30</code>, <code>60</code> </p> <p>If you specify <code>auto</code>, Elastic Transcoder uses the detected frame rate of the input source. If you specify a frame rate, we recommend that you perform the following calculation:</p> <p> <code>Frame rate = maximum recommended decoding speed in luma samples/second / (width in pixels * height in pixels)</code> </p> <p>where:</p> <ul> <li> <p> <i>width in pixels</i> and <i>height in pixels</i> represent the Resolution of the output video.</p> </li> <li> <p> <i>maximum recommended decoding speed in Luma samples/second</i> is less than or equal to the maximum value listed in the following table, based on the value that you specified for Level.</p> </li> </ul> <p>The maximum recommended decoding speed in Luma samples/second for each level is described in the following list (<i>Level - Decoding speed</i>):</p> <ul> <li> <p>1 - 380160</p> </li> <li> <p>1b - 380160</p> </li> <li> <p>1.1 - 76800</p> </li> <li> <p>1.2 - 1536000</p> </li> <li> <p>1.3 - 3041280</p> </li> <li> <p>2 - 3041280</p> </li> <li> <p>2.1 - 5068800</p> </li> <li> <p>2.2 - 5184000</p> </li> <li> <p>3 - 10368000</p> </li> <li> <p>3.1 - 27648000</p> </li> <li> <p>3.2 - 55296000</p> </li> <li> <p>4 - 62914560</p> </li> <li> <p>4.1 - 62914560</p> </li> </ul>',
        }),
      ]),
    ),
    MaxFrameRate: Type.Optional(
      Type.Intersect([
        MaxFrameRateSchema,
        Type.Any({
          description:
            'If you specify <code>auto</code> for <code>FrameRate</code>, Elastic Transcoder uses the frame rate of the input video for the frame rate of the output video. Specify the maximum frame rate that you want Elastic Transcoder to use when the frame rate of the input video is greater than the desired maximum frame rate of the output video. Valid values include: <code>10</code>, <code>15</code>, <code>23.97</code>, <code>24</code>, <code>25</code>, <code>29.97</code>, <code>30</code>, <code>60</code>.',
        }),
      ]),
    ),
    Resolution: Type.Optional(
      Type.Intersect([
        ResolutionSchema,
        Type.Any({
          description:
            '<important> <p>To better control resolution and aspect ratio of output videos, we recommend that you use the values <code>MaxWidth</code>, <code>MaxHeight</code>, <code>SizingPolicy</code>, <code>PaddingPolicy</code>, and <code>DisplayAspectRatio</code> instead of <code>Resolution</code> and <code>AspectRatio</code>. The two groups of settings are mutually exclusive. Do not use them together.</p> </important> <p>The width and height of the video in the output file, in pixels. Valid values are <code>auto</code> and <i>width</i> x <i>height</i>:</p> <ul> <li> <p> <code>auto</code>: Elastic Transcoder attempts to preserve the width and height of the input file, subject to the following rules.</p> </li> <li> <p> <code> <i>width</i> x <i>height</i> </code>: The width and height of the output video in pixels.</p> </li> </ul> <p>Note the following about specifying the width and height:</p> <ul> <li> <p>The width must be an even integer between 128 and 4096, inclusive.</p> </li> <li> <p>The height must be an even integer between 96 and 3072, inclusive.</p> </li> <li> <p>If you specify a resolution that is less than the resolution of the input file, Elastic Transcoder rescales the output file to the lower resolution.</p> </li> <li> <p>If you specify a resolution that is greater than the resolution of the input file, Elastic Transcoder rescales the output to the higher resolution.</p> </li> <li> <p>We recommend that you specify a resolution for which the product of width and height is less than or equal to the applicable value in the following list (<i>List - Max width x height value</i>):</p> <ul> <li> <p>1 - 25344</p> </li> <li> <p>1b - 25344</p> </li> <li> <p>1.1 - 101376</p> </li> <li> <p>1.2 - 101376</p> </li> <li> <p>1.3 - 101376</p> </li> <li> <p>2 - 101376</p> </li> <li> <p>2.1 - 202752</p> </li> <li> <p>2.2 - 404720</p> </li> <li> <p>3 - 404720</p> </li> <li> <p>3.1 - 921600</p> </li> <li> <p>3.2 - 1310720</p> </li> <li> <p>4 - 2097152</p> </li> <li> <p>4.1 - 2097152</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    AspectRatio: Type.Optional(
      Type.Intersect([
        AspectRatioSchema,
        Type.Any({
          description:
            '<important> <p>To better control resolution and aspect ratio of output videos, we recommend that you use the values <code>MaxWidth</code>, <code>MaxHeight</code>, <code>SizingPolicy</code>, <code>PaddingPolicy</code>, and <code>DisplayAspectRatio</code> instead of <code>Resolution</code> and <code>AspectRatio</code>. The two groups of settings are mutually exclusive. Do not use them together.</p> </important> <p>The display aspect ratio of the video in the output file. Valid values include:</p> <p> <code>auto</code>, <code>1:1</code>, <code>4:3</code>, <code>3:2</code>, <code>16:9</code> </p> <p>If you specify <code>auto</code>, Elastic Transcoder tries to preserve the aspect ratio of the input file.</p> <p>If you specify an aspect ratio for the output file that differs from aspect ratio of the input file, Elastic Transcoder adds pillarboxing (black bars on the sides) or letterboxing (black bars on the top and bottom) to maintain the aspect ratio of the active region of the video.</p>',
        }),
      ]),
    ),
    MaxWidth: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            ' The maximum width of the output video in pixels. If you specify <code>auto</code>, Elastic Transcoder uses 1920 (Full HD) as the default value. If you specify a numeric value, enter an even integer between 128 and 4096. ',
        }),
      ]),
    ),
    MaxHeight: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            'The maximum height of the output video in pixels. If you specify <code>auto</code>, Elastic Transcoder uses 1080 (Full HD) as the default value. If you specify a numeric value, enter an even integer between 96 and 3072.',
        }),
      ]),
    ),
    DisplayAspectRatio: Type.Optional(
      Type.Intersect([
        AspectRatioSchema,
        Type.Any({
          description: 'The value that Elastic Transcoder adds to the metadata in the output file.',
        }),
      ]),
    ),
    SizingPolicy: Type.Optional(
      Type.Intersect([
        SizingPolicySchema,
        Type.Any({
          description:
            '<p>Specify one of the following values to control scaling of the output video:</p> <ul> <li> <p> <code>Fit</code>: Elastic Transcoder scales the output video so it matches the value that you specified in either <code>MaxWidth</code> or <code>MaxHeight</code> without exceeding the other value.</p> </li> <li> <p> <code>Fill</code>: Elastic Transcoder scales the output video so it matches the value that you specified in either <code>MaxWidth</code> or <code>MaxHeight</code> and matches or exceeds the other value. Elastic Transcoder centers the output video and then crops it in the dimension (if any) that exceeds the maximum value.</p> </li> <li> <p> <code>Stretch</code>: Elastic Transcoder stretches the output video to match the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>. If the relative proportions of the input video and the output video are different, the output video will be distorted.</p> </li> <li> <p> <code>Keep</code>: Elastic Transcoder does not scale the output video. If either dimension of the input video exceeds the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>, Elastic Transcoder crops the output video.</p> </li> <li> <p> <code>ShrinkToFit</code>: Elastic Transcoder scales the output video down so that its dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without exceeding either value. If you specify this option, Elastic Transcoder does not scale the video up.</p> </li> <li> <p> <code>ShrinkToFill</code>: Elastic Transcoder scales the output video down so that its dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without dropping below either value. If you specify this option, Elastic Transcoder does not scale the video up.</p> </li> </ul>',
        }),
      ]),
    ),
    PaddingPolicy: Type.Optional(
      Type.Intersect([
        PaddingPolicySchema,
        Type.Any({
          description:
            'When you set <code>PaddingPolicy</code> to <code>Pad</code>, Elastic Transcoder may add black bars to the top and bottom and/or left and right sides of the output video to make the total size of the output video match the values that you specified for <code>MaxWidth</code> and <code>MaxHeight</code>.',
        }),
      ]),
    ),
    Watermarks: Type.Optional(
      Type.Intersect([
        PresetWatermarksSchema,
        Type.Any({
          description:
            '<p>Settings for the size, location, and opacity of graphics that you want Elastic Transcoder to overlay over videos that are transcoded using this preset. You can specify settings for up to four watermarks. Watermarks appear in the specified size and location, and with the specified opacity for the duration of the transcoded video.</p> <p>Watermarks can be in .png or .jpg format. If you want to display a watermark that is not rectangular, use the .png format, which supports transparency.</p> <p>When you create a job that uses this preset, you specify the .png or .jpg graphics that you want Elastic Transcoder to include in the transcoded videos. You can specify fewer graphics in the job than you specify watermark settings in the preset, which allows you to use the same preset for up to four watermarks that have different dimensions.</p>',
        }),
      ]),
    ),
  },
  { ref: 'VideoParameters', description: 'The <code>VideoParameters</code> structure.' },
)

export type VideoParameters = Static<typeof VideoParametersSchema>

export const DigitsSchema = Type.String({ ref: 'Digits', pattern: '^\\d{1,5}$' })

export type Digits = Static<typeof DigitsSchema>

export const ThumbnailResolutionSchema = Type.String({
  ref: 'ThumbnailResolution',
  pattern: '^\\d{1,5}x\\d{1,5}$',
})

export type ThumbnailResolution = Static<typeof ThumbnailResolutionSchema>

export const ThumbnailsSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        JpgOrPngSchema,
        Type.Any({
          description:
            '<p>The format of thumbnails, if any. Valid values are <code>jpg</code> and <code>png</code>. </p> <p>You specify whether you want Elastic Transcoder to create thumbnails when you create a job.</p>',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        DigitsSchema,
        Type.Any({
          description:
            'The approximate number of seconds between thumbnails. Specify an integer value.',
        }),
      ]),
    ),
    Resolution: Type.Optional(
      Type.Intersect([
        ThumbnailResolutionSchema,
        Type.Any({
          description:
            '<important> <p>To better control resolution and aspect ratio of thumbnails, we recommend that you use the values <code>MaxWidth</code>, <code>MaxHeight</code>, <code>SizingPolicy</code>, and <code>PaddingPolicy</code> instead of <code>Resolution</code> and <code>AspectRatio</code>. The two groups of settings are mutually exclusive. Do not use them together.</p> </important> <p>The width and height of thumbnail files in pixels. Specify a value in the format <code> <i>width</i> </code> x <code> <i>height</i> </code> where both values are even integers. The values cannot exceed the width and height that you specified in the <code>Video:Resolution</code> object.</p>',
        }),
      ]),
    ),
    AspectRatio: Type.Optional(
      Type.Intersect([
        AspectRatioSchema,
        Type.Any({
          description:
            '<important> <p>To better control resolution and aspect ratio of thumbnails, we recommend that you use the values <code>MaxWidth</code>, <code>MaxHeight</code>, <code>SizingPolicy</code>, and <code>PaddingPolicy</code> instead of <code>Resolution</code> and <code>AspectRatio</code>. The two groups of settings are mutually exclusive. Do not use them together.</p> </important> <p>The aspect ratio of thumbnails. Valid values include:</p> <p> <code>auto</code>, <code>1:1</code>, <code>4:3</code>, <code>3:2</code>, <code>16:9</code> </p> <p>If you specify <code>auto</code>, Elastic Transcoder tries to preserve the aspect ratio of the video in the output file.</p>',
        }),
      ]),
    ),
    MaxWidth: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            'The maximum width of thumbnails in pixels. If you specify auto, Elastic Transcoder uses 1920 (Full HD) as the default value. If you specify a numeric value, enter an even integer between 32 and 4096.',
        }),
      ]),
    ),
    MaxHeight: Type.Optional(
      Type.Intersect([
        DigitsOrAutoSchema,
        Type.Any({
          description:
            'The maximum height of thumbnails in pixels. If you specify auto, Elastic Transcoder uses 1080 (Full HD) as the default value. If you specify a numeric value, enter an even integer between 32 and 3072.',
        }),
      ]),
    ),
    SizingPolicy: Type.Optional(
      Type.Intersect([
        SizingPolicySchema,
        Type.Any({
          description:
            '<p>Specify one of the following values to control scaling of thumbnails:</p> <ul> <li> <p> <code>Fit</code>: Elastic Transcoder scales thumbnails so they match the value that you specified in thumbnail MaxWidth or MaxHeight settings without exceeding the other value. </p> </li> <li> <p> <code>Fill</code>: Elastic Transcoder scales thumbnails so they match the value that you specified in thumbnail <code>MaxWidth</code> or <code>MaxHeight</code> settings and matches or exceeds the other value. Elastic Transcoder centers the image in thumbnails and then crops in the dimension (if any) that exceeds the maximum value.</p> </li> <li> <p> <code>Stretch</code>: Elastic Transcoder stretches thumbnails to match the values that you specified for thumbnail <code>MaxWidth</code> and <code>MaxHeight</code> settings. If the relative proportions of the input video and thumbnails are different, the thumbnails will be distorted.</p> </li> <li> <p> <code>Keep</code>: Elastic Transcoder does not scale thumbnails. If either dimension of the input video exceeds the values that you specified for thumbnail <code>MaxWidth</code> and <code>MaxHeight</code> settings, Elastic Transcoder crops the thumbnails.</p> </li> <li> <p> <code>ShrinkToFit</code>: Elastic Transcoder scales thumbnails down so that their dimensions match the values that you specified for at least one of thumbnail <code>MaxWidth</code> and <code>MaxHeight</code> without exceeding either value. If you specify this option, Elastic Transcoder does not scale thumbnails up.</p> </li> <li> <p> <code>ShrinkToFill</code>: Elastic Transcoder scales thumbnails down so that their dimensions match the values that you specified for at least one of <code>MaxWidth</code> and <code>MaxHeight</code> without dropping below either value. If you specify this option, Elastic Transcoder does not scale thumbnails up.</p> </li> </ul>',
        }),
      ]),
    ),
    PaddingPolicy: Type.Optional(
      Type.Intersect([
        PaddingPolicySchema,
        Type.Any({
          description:
            'When you set <code>PaddingPolicy</code> to <code>Pad</code>, Elastic Transcoder may add black bars to the top and bottom and/or left and right sides of thumbnails to make the total size of the thumbnails match the values that you specified for thumbnail <code>MaxWidth</code> and <code>MaxHeight</code> settings.',
        }),
      ]),
    ),
  },
  { ref: 'Thumbnails', description: 'Thumbnails for videos.' },
)

export type Thumbnails = Static<typeof ThumbnailsSchema>

export const PresetTypeSchema = Type.String({ ref: 'PresetType', pattern: '(^System$)|(^Custom$)' })

export type PresetType = Static<typeof PresetTypeSchema>

export const PresetSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'Identifier for the new preset. You use this value to get settings for the preset or to delete it.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the preset.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the preset.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the preset.' }),
      ]),
    ),
    Container: Type.Optional(
      Type.Intersect([
        PresetContainerSchema,
        Type.Any({
          description:
            'The container type for the output file. Valid values include <code>flac</code>, <code>flv</code>, <code>fmp4</code>, <code>gif</code>, <code>mp3</code>, <code>mp4</code>, <code>mpg</code>, <code>mxf</code>, <code>oga</code>, <code>ogg</code>, <code>ts</code>, and <code>webm</code>.',
        }),
      ]),
    ),
    Audio: Type.Optional(
      Type.Intersect([
        AudioParametersSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the audio preset values.',
        }),
      ]),
    ),
    Video: Type.Optional(
      Type.Intersect([
        VideoParametersSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the video preset values.',
        }),
      ]),
    ),
    Thumbnails: Type.Optional(
      Type.Intersect([
        ThumbnailsSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the thumbnail preset values, if any.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        PresetTypeSchema,
        Type.Any({
          description:
            'Whether the preset is a default preset provided by Elastic Transcoder (<code>System</code>) or a preset that you have defined (<code>Custom</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'Preset',
    description:
      "Presets are templates that contain most of the settings for transcoding media files from one format to another. Elastic Transcoder includes some default presets for common formats, for example, several iPod and iPhone versions. You can also create your own presets for formats that aren't included among the default presets. You specify which preset you want to use when you create a job.",
  },
)

export type Preset = Static<typeof PresetSchema>

export const CreatePresetResponseSchema = Type.Object(
  {
    Preset: Type.Optional(
      Type.Intersect([
        PresetSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the preset that is created.',
        }),
      ]),
    ),
    Warning: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If the preset settings don't comply with the standards for the video codec but Elastic Transcoder created the preset, this message explains the reason the preset settings don't meet the standard. Elastic Transcoder created the preset because the settings might produce acceptable output.",
        }),
      ]),
    ),
  },
  { ref: 'CreatePresetResponse', description: 'The <code>CreatePresetResponse</code> structure.' },
)

export type CreatePresetResponse = Static<typeof CreatePresetResponseSchema>

export const DeletePipelineResponseSchema = Type.Object(
  {},
  {
    ref: 'DeletePipelineResponse',
    description: 'The <code>DeletePipelineResponse</code> structure.',
  },
)

export type DeletePipelineResponse = Static<typeof DeletePipelineResponseSchema>

export const DeletePresetResponseSchema = Type.Object(
  {},
  { ref: 'DeletePresetResponse', description: 'The <code>DeletePresetResponse</code> structure.' },
)

export type DeletePresetResponse = Static<typeof DeletePresetResponseSchema>

export const JobsSchema = Type.Array(JobSchema, { ref: 'Jobs' })

export type Jobs = Static<typeof JobsSchema>

export const ListJobsByPipelineResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([
        JobsSchema,
        Type.Any({
          description: 'An array of <code>Job</code> objects that are in the specified pipeline.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            " A value that you use to access the second and subsequent pages of results, if any. When the jobs in the specified pipeline fit on one page or when you've reached the last page of results, the value of <code>NextPageToken</code> is <code>null</code>. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsByPipelineResponse',
    description: 'The <code>ListJobsByPipelineResponse</code> structure.',
  },
)

export type ListJobsByPipelineResponse = Static<typeof ListJobsByPipelineResponseSchema>

export const ListJobsByStatusResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([
        JobsSchema,
        Type.Any({
          description: 'An array of <code>Job</code> objects that have the specified status.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            " A value that you use to access the second and subsequent pages of results, if any. When the jobs in the specified pipeline fit on one page or when you've reached the last page of results, the value of <code>NextPageToken</code> is <code>null</code>. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsByStatusResponse',
    description: ' The <code>ListJobsByStatusResponse</code> structure. ',
  },
)

export type ListJobsByStatusResponse = Static<typeof ListJobsByStatusResponseSchema>

export const PipelinesSchema = Type.Array(PipelineSchema, { ref: 'Pipelines' })

export type Pipelines = Static<typeof PipelinesSchema>

export const ListPipelinesResponseSchema = Type.Object(
  {
    Pipelines: Type.Optional(
      Type.Intersect([
        PipelinesSchema,
        Type.Any({ description: 'An array of <code>Pipeline</code> objects.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "A value that you use to access the second and subsequent pages of results, if any. When the pipelines fit on one page or when you've reached the last page of results, the value of <code>NextPageToken</code> is <code>null</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'ListPipelinesResponse',
    description: 'A list of the pipelines associated with the current AWS account.',
  },
)

export type ListPipelinesResponse = Static<typeof ListPipelinesResponseSchema>

export const PresetsSchema = Type.Array(PresetSchema, { ref: 'Presets' })

export type Presets = Static<typeof PresetsSchema>

export const ListPresetsResponseSchema = Type.Object(
  {
    Presets: Type.Optional(
      Type.Intersect([
        PresetsSchema,
        Type.Any({ description: 'An array of <code>Preset</code> objects.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "A value that you use to access the second and subsequent pages of results, if any. When the presets fit on one page or when you've reached the last page of results, the value of <code>NextPageToken</code> is <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListPresetsResponse', description: 'The <code>ListPresetsResponse</code> structure.' },
)

export type ListPresetsResponse = Static<typeof ListPresetsResponseSchema>

export const ReadJobResponseSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({
          description: 'A section of the response body that provides information about the job.',
        }),
      ]),
    ),
  },
  { ref: 'ReadJobResponse', description: 'The <code>ReadJobResponse</code> structure.' },
)

export type ReadJobResponse = Static<typeof ReadJobResponseSchema>

export const ReadPipelineResponseSchema = Type.Object(
  {
    Pipeline: Type.Optional(
      Type.Intersect([
        PipelineSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the pipeline.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description:
            '<p>Elastic Transcoder returns a warning if the resources used by your pipeline are not in the same region as the pipeline.</p> <p>Using resources in the same region, such as your Amazon S3 buckets, Amazon SNS notification topics, and AWS KMS key, reduces processing time and prevents cross-regional charges.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ReadPipelineResponse', description: 'The <code>ReadPipelineResponse</code> structure.' },
)

export type ReadPipelineResponse = Static<typeof ReadPipelineResponseSchema>

export const ReadPresetResponseSchema = Type.Object(
  {
    Preset: Type.Optional(
      Type.Intersect([
        PresetSchema,
        Type.Any({
          description: 'A section of the response body that provides information about the preset.',
        }),
      ]),
    ),
  },
  { ref: 'ReadPresetResponse', description: 'The <code>ReadPresetResponse</code> structure.' },
)

export type ReadPresetResponse = Static<typeof ReadPresetResponseSchema>

export const SuccessSchema = Type.String({ ref: 'Success', pattern: '(^true$)|(^false$)' })

export type Success = Static<typeof SuccessSchema>

export const ExceptionMessagesSchema = Type.Array(StringSchema, { ref: 'ExceptionMessages' })

export type ExceptionMessages = Static<typeof ExceptionMessagesSchema>

export const TestRoleResponseSchema = Type.Object(
  {
    Success: Type.Optional(
      Type.Intersect([
        SuccessSchema,
        Type.Any({
          description:
            'If the operation is successful, this value is <code>true</code>; otherwise, the value is <code>false</code>.',
        }),
      ]),
    ),
    Messages: Type.Optional(
      Type.Intersect([
        ExceptionMessagesSchema,
        Type.Any({
          description:
            'If the <code>Success</code> element contains <code>false</code>, this value is an array of one or more error messages that were generated during the test process.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestRoleResponse',
    description: 'The <code>TestRoleResponse</code> structure.',
    deprecated: true,
  },
)

export type TestRoleResponse = Static<typeof TestRoleResponseSchema>

export const UpdatePipelineResponseSchema = Type.Object(
  {
    Pipeline: Type.Optional(
      Type.Intersect([
        PipelineSchema,
        Type.Any({
          description: 'The pipeline updated by this <code>UpdatePipelineResponse</code> call.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({
          description:
            '<p>Elastic Transcoder returns a warning if the resources used by your pipeline are not in the same region as the pipeline.</p> <p>Using resources in the same region, such as your Amazon S3 buckets, Amazon SNS notification topics, and AWS KMS key, reduces processing time and prevents cross-regional charges.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePipelineResponse',
    description:
      'When you update a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export type UpdatePipelineResponse = Static<typeof UpdatePipelineResponseSchema>

export const UpdatePipelineNotificationsResponseSchema = Type.Object(
  {
    Pipeline: Type.Optional(
      Type.Intersect([
        PipelineSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the pipeline associated with this notification.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePipelineNotificationsResponse',
    description: 'The <code>UpdatePipelineNotificationsResponse</code> structure.',
  },
)

export type UpdatePipelineNotificationsResponse = Static<
  typeof UpdatePipelineNotificationsResponseSchema
>

export const UpdatePipelineStatusResponseSchema = Type.Object(
  {
    Pipeline: Type.Optional(
      Type.Intersect([
        PipelineSchema,
        Type.Any({
          description:
            'A section of the response body that provides information about the pipeline.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePipelineStatusResponse',
    description:
      'When you update status for a pipeline, Elastic Transcoder returns the values that you specified in the request.',
  },
)

export type UpdatePipelineStatusResponse = Static<typeof UpdatePipelineStatusResponseSchema>

export const AscendingSchema = Type.String({ ref: 'Ascending', pattern: '(^true$)|(^false$)' })

export type Ascending = Static<typeof AscendingSchema>

export const CancelJobRequestSchema = Type.Object(
  {},
  { ref: 'CancelJobRequest', description: 'The <code>CancelJobRequest</code> structure.' },
)

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const CreateJobOutputsSchema = Type.Array(CreateJobOutputSchema, {
  ref: 'CreateJobOutputs',
  maxItems: 30,
})

export type CreateJobOutputs = Static<typeof CreateJobOutputsSchema>

export const CreateJobPlaylistsSchema = Type.Array(CreateJobPlaylistSchema, {
  ref: 'CreateJobPlaylists',
  maxItems: 30,
})

export type CreateJobPlaylists = Static<typeof CreateJobPlaylistsSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    PipelineId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The <code>Id</code> of the pipeline that you want Elastic Transcoder to use for transcoding. The pipeline determines several settings, including the Amazon S3 bucket from which Elastic Transcoder gets the files to transcode and the bucket into which Elastic Transcoder puts the transcoded files.',
      }),
    ]),
    Input: Type.Optional(
      Type.Intersect([
        JobInputSchema,
        Type.Any({
          description:
            'A section of the request body that provides information about the file that is being transcoded.',
        }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        JobInputsSchema,
        Type.Any({
          description:
            'A section of the request body that provides information about the files that are being transcoded.',
        }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        CreateJobOutputSchema,
        Type.Any({
          description:
            ' A section of the request body that provides information about the transcoded (target) file. We strongly recommend that you use the <code>Outputs</code> syntax instead of the <code>Output</code> syntax. ',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        CreateJobOutputsSchema,
        Type.Any({
          description:
            ' A section of the request body that provides information about the transcoded (target) files. We recommend that you use the <code>Outputs</code> syntax instead of the <code>Output</code> syntax. ',
        }),
      ]),
    ),
    OutputKeyPrefix: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            'The value, if any, that you want Elastic Transcoder to prepend to the names of all files that this job creates, including output files, thumbnails, and playlists.',
        }),
      ]),
    ),
    Playlists: Type.Optional(
      Type.Intersect([
        CreateJobPlaylistsSchema,
        Type.Any({
          description:
            '<p>If you specify a preset in <code>PresetId</code> for which the value of <code>Container</code> is fmp4 (Fragmented MP4) or ts (MPEG-TS), Playlists contains information about the master playlists that you want Elastic Transcoder to create.</p> <p>The maximum number of master playlists in a job is 30.</p>',
        }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        UserMetadataSchema,
        Type.Any({
          description:
            'User-defined metadata that you want to associate with an Elastic Transcoder job. You specify metadata in <code>key/value</code> pairs, and you can add up to 10 <code>key/value</code> pairs per job. Elastic Transcoder does not guarantee that <code>key/value</code> pairs are returned in the same order in which you specify them.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest', description: 'The <code>CreateJobRequest</code> structure.' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreatePipelineRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters.</p>',
      }),
    ]),
    InputBucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket in which you saved the media files that you want to transcode.',
      }),
    ]),
    OutputBucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 bucket in which you want Elastic Transcoder to save the transcoded files. (Use this, or use ContentConfig:Bucket plus ThumbnailConfig:Bucket.)</p> <p>Specify this value when all of the following are true:</p> <ul> <li> <p>You want to save transcoded files, thumbnails (if any), and playlists (if any) together in one bucket.</p> </li> <li> <p>You do not want to specify the users or groups who have access to the transcoded files, thumbnails, and playlists.</p> </li> <li> <p>You do not want to specify the permissions that Elastic Transcoder grants to the files. </p> <important> <p>When Elastic Transcoder saves files in <code>OutputBucket</code>, it grants full control over the files only to the AWS account that owns the role that is specified by <code>Role</code>.</p> </important> </li> <li> <p>You want to associate the transcoded files and thumbnails with the Amazon S3 Standard storage class.</p> </li> </ul> <p>If you want to save transcoded files and playlists in one bucket and thumbnails in another bucket, specify which users can access the transcoded files or the permissions the users have, or change the Amazon S3 storage class, omit <code>OutputBucket</code> and specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code> instead.</p>',
        }),
      ]),
    ),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to create the pipeline.',
      }),
    ]),
    AwsKmsKeyArn: Type.Optional(
      Type.Intersect([
        KeyArnSchema,
        Type.Any({
          description:
            "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
        }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        NotificationsSchema,
        Type.Any({
          description:
            '<p>The Amazon Simple Notification Service (Amazon SNS) topic that you want to notify to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important> <ul> <li> <p> <b>Progressing</b>: The topic ARN for the Amazon Simple Notification Service (Amazon SNS) topic that you want to notify when Elastic Transcoder has started to process a job in this pipeline. This is the ARN that Amazon SNS returned when you created the topic. For more information, see Create a Topic in the Amazon Simple Notification Service Developer Guide.</p> </li> <li> <p> <b>Complete</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder has finished processing a job in this pipeline. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Warning</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters a warning condition while processing a job in this pipeline. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Error</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters an error condition while processing a job in this pipeline. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> </ul>',
        }),
      ]),
    ),
    ContentConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            '<p>The optional <code>ContentConfig</code> object specifies information about the Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists: which bucket to use, which users you want to have access to the files, the type of access you want users to have, and the storage class that you want to assign to the files.</p> <p>If you specify values for <code>ContentConfig</code>, you must also specify values for <code>ThumbnailConfig</code>.</p> <p>If you specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code>, omit the <code>OutputBucket</code> object.</p> <ul> <li> <p> <b>Bucket</b>: The Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists.</p> </li> <li> <p> <b>Permissions</b> (Optional): The Permissions object specifies which users you want to have access to transcoded files and the type of access you want them to have. You can grant permissions to a maximum of 30 users and/or predefined Amazon S3 groups.</p> </li> <li> <p> <b>Grantee Type</b>: Specify the type of value that appears in the <code>Grantee</code> object: </p> <ul> <li> <p> <b>Canonical</b>: The value in the <code>Grantee</code> object is either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution. For more information about canonical user IDs, see Access Control List (ACL) Overview in the Amazon Simple Storage Service Developer Guide. For more information about using CloudFront origin access identities to require that users use CloudFront URLs instead of Amazon S3 URLs, see Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <b>Email</b>: The value in the <code>Grantee</code> object is the registered email address of an AWS account.</p> </li> <li> <p> <b>Group</b>: The value in the <code>Grantee</code> object is one of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <b>Grantee</b>: The AWS user or group that you want to have access to transcoded files and playlists. To identify the user or group, you can specify the canonical user ID for an AWS account, an origin access identity for a CloudFront distribution, the registered email address of an AWS account, or a predefined Amazon S3 group </p> </li> <li> <p> <b>Access</b>: The permission that you want to give to the AWS user that you specified in <code>Grantee</code>. Permissions are granted on the files that Elastic Transcoder adds to the bucket, including playlists and video files. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the objects and metadata for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has <code>READ</code>, <code>READ_ACP</code>, and <code>WRITE_ACP</code> permissions for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul> </li> <li> <p> <b>StorageClass</b>: The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the video files and playlists that it stores in your Amazon S3 bucket.</p> </li> </ul>',
        }),
      ]),
    ),
    ThumbnailConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            "<p>The <code>ThumbnailConfig</code> object specifies several values, including the Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files, which users you want to have access to the files, the type of access you want users to have, and the storage class that you want to assign to the files.</p> <p>If you specify values for <code>ContentConfig</code>, you must also specify values for <code>ThumbnailConfig</code> even if you don't want to create thumbnails.</p> <p>If you specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code>, omit the <code>OutputBucket</code> object.</p> <ul> <li> <p> <b>Bucket</b>: The Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files.</p> </li> <li> <p> <b>Permissions</b> (Optional): The <code>Permissions</code> object specifies which users and/or predefined Amazon S3 groups you want to have access to thumbnail files, and the type of access you want them to have. You can grant permissions to a maximum of 30 users and/or predefined Amazon S3 groups.</p> </li> <li> <p> <b>GranteeType</b>: Specify the type of value that appears in the Grantee object: </p> <ul> <li> <p> <b>Canonical</b>: The value in the <code>Grantee</code> object is either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <b>Email</b>: The value in the <code>Grantee</code> object is the registered email address of an AWS account. </p> </li> <li> <p> <b>Group</b>: The value in the <code>Grantee</code> object is one of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <b>Grantee</b>: The AWS user or group that you want to have access to thumbnail files. To identify the user or group, you can specify the canonical user ID for an AWS account, an origin access identity for a CloudFront distribution, the registered email address of an AWS account, or a predefined Amazon S3 group. </p> </li> <li> <p> <b>Access</b>: The permission that you want to give to the AWS user that you specified in <code>Grantee</code>. Permissions are granted on the thumbnail files that Elastic Transcoder adds to the bucket. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the thumbnails and metadata for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has <code>READ</code>, <code>READ_ACP</code>, and <code>WRITE_ACP</code> permissions for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul> </li> <li> <p> <b>StorageClass</b>: The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the thumbnails that it stores in your Amazon S3 bucket.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'CreatePipelineRequest',
    description: 'The <code>CreatePipelineRequest</code> structure.',
  },
)

export type CreatePipelineRequest = Static<typeof CreatePipelineRequestSchema>

export const CreatePresetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the preset. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the preset.' }),
      ]),
    ),
    Container: Type.Intersect([
      PresetContainerSchema,
      Type.Any({
        description:
          'The container type for the output file. Valid values include <code>flac</code>, <code>flv</code>, <code>fmp4</code>, <code>gif</code>, <code>mp3</code>, <code>mp4</code>, <code>mpg</code>, <code>mxf</code>, <code>oga</code>, <code>ogg</code>, <code>ts</code>, and <code>webm</code>.',
      }),
    ]),
    Video: Type.Optional(
      Type.Intersect([
        VideoParametersSchema,
        Type.Any({
          description: 'A section of the request body that specifies the video parameters.',
        }),
      ]),
    ),
    Audio: Type.Optional(
      Type.Intersect([
        AudioParametersSchema,
        Type.Any({
          description: 'A section of the request body that specifies the audio parameters.',
        }),
      ]),
    ),
    Thumbnails: Type.Optional(
      Type.Intersect([
        ThumbnailsSchema,
        Type.Any({
          description:
            'A section of the request body that specifies the thumbnail parameters, if any.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePresetRequest', description: 'The <code>CreatePresetRequest</code> structure.' },
)

export type CreatePresetRequest = Static<typeof CreatePresetRequestSchema>

export const DeletePipelineRequestSchema = Type.Object(
  {},
  {
    ref: 'DeletePipelineRequest',
    description: 'The <code>DeletePipelineRequest</code> structure.',
  },
)

export type DeletePipelineRequest = Static<typeof DeletePipelineRequestSchema>

export const DeletePresetRequestSchema = Type.Object(
  {},
  { ref: 'DeletePresetRequest', description: 'The <code>DeletePresetRequest</code> structure.' },
)

export type DeletePresetRequest = Static<typeof DeletePresetRequestSchema>

export const ListJobsByPipelineRequestSchema = Type.Object(
  {},
  {
    ref: 'ListJobsByPipelineRequest',
    description: 'The <code>ListJobsByPipelineRequest</code> structure.',
  },
)

export type ListJobsByPipelineRequest = Static<typeof ListJobsByPipelineRequestSchema>

export const ListJobsByStatusRequestSchema = Type.Object(
  {},
  {
    ref: 'ListJobsByStatusRequest',
    description: 'The <code>ListJobsByStatusRequest</code> structure.',
  },
)

export type ListJobsByStatusRequest = Static<typeof ListJobsByStatusRequestSchema>

export const ListPipelinesRequestSchema = Type.Object(
  {},
  { ref: 'ListPipelinesRequest', description: 'The <code>ListPipelineRequest</code> structure.' },
)

export type ListPipelinesRequest = Static<typeof ListPipelinesRequestSchema>

export const ListPresetsRequestSchema = Type.Object(
  {},
  { ref: 'ListPresetsRequest', description: 'The <code>ListPresetsRequest</code> structure.' },
)

export type ListPresetsRequest = Static<typeof ListPresetsRequestSchema>

export const ReadJobRequestSchema = Type.Object(
  {},
  { ref: 'ReadJobRequest', description: 'The <code>ReadJobRequest</code> structure.' },
)

export type ReadJobRequest = Static<typeof ReadJobRequestSchema>

export const ReadPipelineRequestSchema = Type.Object(
  {},
  { ref: 'ReadPipelineRequest', description: 'The <code>ReadPipelineRequest</code> structure.' },
)

export type ReadPipelineRequest = Static<typeof ReadPipelineRequestSchema>

export const ReadPresetRequestSchema = Type.Object(
  {},
  { ref: 'ReadPresetRequest', description: 'The <code>ReadPresetRequest</code> structure.' },
)

export type ReadPresetRequest = Static<typeof ReadPresetRequestSchema>

export const SnsTopicsSchema = Type.Array(SnsTopicSchema, { ref: 'SnsTopics', maxItems: 30 })

export type SnsTopics = Static<typeof SnsTopicsSchema>

export const TestRoleRequestSchema = Type.Object(
  {
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to test.',
      }),
    ]),
    InputBucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket that contains media files to be transcoded. The action attempts to read from this bucket.',
      }),
    ]),
    OutputBucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket that Elastic Transcoder writes transcoded media files to. The action attempts to read from this bucket.',
      }),
    ]),
    Topics: Type.Intersect([
      SnsTopicsSchema,
      Type.Any({
        description:
          'The ARNs of one or more Amazon Simple Notification Service (Amazon SNS) topics that you want the action to send a test notification to.',
      }),
    ]),
  },
  {
    ref: 'TestRoleRequest',
    description: ' The <code>TestRoleRequest</code> structure. ',
    deprecated: true,
  },
)

export type TestRoleRequest = Static<typeof TestRoleRequestSchema>

export const UpdatePipelineNotificationsRequestSchema = Type.Object(
  {
    Notifications: Type.Intersect([
      NotificationsSchema,
      Type.Any({
        description:
          '<p>The topic ARN for the Amazon Simple Notification Service (Amazon SNS) topic that you want to notify to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important> <ul> <li> <p> <b>Progressing</b>: The topic ARN for the Amazon Simple Notification Service (Amazon SNS) topic that you want to notify when Elastic Transcoder has started to process jobs that are added to this pipeline. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Complete</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder has finished processing a job. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Warning</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters a warning condition. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Error</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters an error condition. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'UpdatePipelineNotificationsRequest',
    description: 'The <code>UpdatePipelineNotificationsRequest</code> structure.',
  },
)

export type UpdatePipelineNotificationsRequest = Static<
  typeof UpdatePipelineNotificationsRequestSchema
>

export const UpdatePipelineRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The name of the pipeline. We recommend that the name be unique within the AWS account, but uniqueness is not enforced.</p> <p>Constraints: Maximum 40 characters</p>',
        }),
      ]),
    ),
    InputBucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket in which you saved the media files that you want to transcode and the graphics that you want to use as watermarks.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The IAM Amazon Resource Name (ARN) for the role that you want Elastic Transcoder to use to transcode jobs for this pipeline.',
        }),
      ]),
    ),
    AwsKmsKeyArn: Type.Optional(
      Type.Intersect([
        KeyArnSchema,
        Type.Any({
          description:
            "<p>The AWS Key Management Service (AWS KMS) key that you want to use with this pipeline.</p> <p>If you use either <code>s3</code> or <code>s3-aws-kms</code> as your <code>Encryption:Mode</code>, you don't need to provide a key with your job because a default key, known as an AWS-KMS key, is created for you automatically. You need to provide an AWS-KMS key only if you want to use a non-default AWS-KMS key, or if you are using an <code>Encryption:Mode</code> of <code>aes-cbc-pkcs7</code>, <code>aes-ctr</code>, or <code>aes-gcm</code>.</p>",
        }),
      ]),
    ),
    Notifications: Type.Optional(
      Type.Intersect([
        NotificationsSchema,
        Type.Any({
          description:
            '<p>The topic ARN for the Amazon Simple Notification Service (Amazon SNS) topic that you want to notify to report job status.</p> <important> <p>To receive notifications, you must also subscribe to the new topic in the Amazon SNS console.</p> </important> <ul> <li> <p> <b>Progressing</b>: The topic ARN for the Amazon Simple Notification Service (Amazon SNS) topic that you want to notify when Elastic Transcoder has started to process jobs that are added to this pipeline. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Complete</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder has finished processing a job. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Warning</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters a warning condition. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> <li> <p> <b>Error</b>: The topic ARN for the Amazon SNS topic that you want to notify when Elastic Transcoder encounters an error condition. This is the ARN that Amazon SNS returned when you created the topic.</p> </li> </ul>',
        }),
      ]),
    ),
    ContentConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            '<p>The optional <code>ContentConfig</code> object specifies information about the Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists: which bucket to use, which users you want to have access to the files, the type of access you want users to have, and the storage class that you want to assign to the files.</p> <p>If you specify values for <code>ContentConfig</code>, you must also specify values for <code>ThumbnailConfig</code>.</p> <p>If you specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code>, omit the <code>OutputBucket</code> object.</p> <ul> <li> <p> <b>Bucket</b>: The Amazon S3 bucket in which you want Elastic Transcoder to save transcoded files and playlists.</p> </li> <li> <p> <b>Permissions</b> (Optional): The Permissions object specifies which users you want to have access to transcoded files and the type of access you want them to have. You can grant permissions to a maximum of 30 users and/or predefined Amazon S3 groups.</p> </li> <li> <p> <b>Grantee Type</b>: Specify the type of value that appears in the <code>Grantee</code> object:</p> <ul> <li> <p> <b>Canonical</b>: The value in the <code>Grantee</code> object is either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution. For more information about canonical user IDs, see Access Control List (ACL) Overview in the Amazon Simple Storage Service Developer Guide. For more information about using CloudFront origin access identities to require that users use CloudFront URLs instead of Amazon S3 URLs, see Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <b>Email</b>: The value in the <code>Grantee</code> object is the registered email address of an AWS account.</p> </li> <li> <p> <b>Group</b>: The value in the <code>Grantee</code> object is one of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <b>Grantee</b>: The AWS user or group that you want to have access to transcoded files and playlists. To identify the user or group, you can specify the canonical user ID for an AWS account, an origin access identity for a CloudFront distribution, the registered email address of an AWS account, or a predefined Amazon S3 group </p> </li> <li> <p> <b>Access</b>: The permission that you want to give to the AWS user that you specified in <code>Grantee</code>. Permissions are granted on the files that Elastic Transcoder adds to the bucket, including playlists and video files. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the objects and metadata for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for objects that Elastic Transcoder adds to the Amazon S3 bucket. </p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has <code>READ</code>, <code>READ_ACP</code>, and <code>WRITE_ACP</code> permissions for the objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> </ul> </li> <li> <p> <b>StorageClass</b>: The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the video files and playlists that it stores in your Amazon S3 bucket.</p> </li> </ul>',
        }),
      ]),
    ),
    ThumbnailConfig: Type.Optional(
      Type.Intersect([
        PipelineOutputConfigSchema,
        Type.Any({
          description:
            "<p>The <code>ThumbnailConfig</code> object specifies several values, including the Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files, which users you want to have access to the files, the type of access you want users to have, and the storage class that you want to assign to the files.</p> <p>If you specify values for <code>ContentConfig</code>, you must also specify values for <code>ThumbnailConfig</code> even if you don't want to create thumbnails.</p> <p>If you specify values for <code>ContentConfig</code> and <code>ThumbnailConfig</code>, omit the <code>OutputBucket</code> object.</p> <ul> <li> <p> <b>Bucket</b>: The Amazon S3 bucket in which you want Elastic Transcoder to save thumbnail files.</p> </li> <li> <p> <b>Permissions</b> (Optional): The <code>Permissions</code> object specifies which users and/or predefined Amazon S3 groups you want to have access to thumbnail files, and the type of access you want them to have. You can grant permissions to a maximum of 30 users and/or predefined Amazon S3 groups.</p> </li> <li> <p> <b>GranteeType</b>: Specify the type of value that appears in the Grantee object:</p> <ul> <li> <p> <b>Canonical</b>: The value in the <code>Grantee</code> object is either the canonical user ID for an AWS account or an origin access identity for an Amazon CloudFront distribution.</p> <important> <p>A canonical user ID is not the same as an AWS account number.</p> </important> </li> <li> <p> <b>Email</b>: The value in the <code>Grantee</code> object is the registered email address of an AWS account.</p> </li> <li> <p> <b>Group</b>: The value in the <code>Grantee</code> object is one of the following predefined Amazon S3 groups: <code>AllUsers</code>, <code>AuthenticatedUsers</code>, or <code>LogDelivery</code>.</p> </li> </ul> </li> <li> <p> <b>Grantee</b>: The AWS user or group that you want to have access to thumbnail files. To identify the user or group, you can specify the canonical user ID for an AWS account, an origin access identity for a CloudFront distribution, the registered email address of an AWS account, or a predefined Amazon S3 group. </p> </li> <li> <p> <b>Access</b>: The permission that you want to give to the AWS user that you specified in <code>Grantee</code>. Permissions are granted on the thumbnail files that Elastic Transcoder adds to the bucket. Valid values include: </p> <ul> <li> <p> <code>READ</code>: The grantee can read the thumbnails and metadata for objects that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>READ_ACP</code>: The grantee can read the object ACL for thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>WRITE_ACP</code>: The grantee can write the ACL for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket.</p> </li> <li> <p> <code>FULL_CONTROL</code>: The grantee has <code>READ</code>, <code>READ_ACP</code>, and <code>WRITE_ACP</code> permissions for the thumbnails that Elastic Transcoder adds to the Amazon S3 bucket. </p> </li> </ul> </li> <li> <p> <b>StorageClass</b>: The Amazon S3 storage class, <code>Standard</code> or <code>ReducedRedundancy</code>, that you want Elastic Transcoder to assign to the thumbnails that it stores in your Amazon S3 bucket.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePipelineRequest',
    description: 'The <code>UpdatePipelineRequest</code> structure.',
  },
)

export type UpdatePipelineRequest = Static<typeof UpdatePipelineRequestSchema>

export const UpdatePipelineStatusRequestSchema = Type.Object(
  {
    Status: Type.Intersect([
      PipelineStatusSchema,
      Type.Any({
        description:
          '<p>The desired status of the pipeline:</p> <ul> <li> <p> <code>Active</code>: The pipeline is processing jobs.</p> </li> <li> <p> <code>Paused</code>: The pipeline is not currently processing jobs.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'UpdatePipelineStatusRequest',
    description: 'The <code>UpdatePipelineStatusRequest</code> structure.',
  },
)

export type UpdatePipelineStatusRequest = Static<typeof UpdatePipelineStatusRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
