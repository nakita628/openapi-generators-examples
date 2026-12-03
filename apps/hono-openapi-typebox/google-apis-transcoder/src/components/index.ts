import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AdBreakSchema = Type.Object(
  {
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
      }),
    ),
  },
  { ref: 'AdBreak', description: 'Ad break.' },
)

export type AdBreak = Static<typeof AdBreakSchema>

export const AnimationEndSchema = Type.Object(
  {
    startTimeOffset: Type.Optional(
      Type.String({ description: 'The time to end overlay object, in seconds. Default: 0' }),
    ),
  },
  {
    ref: 'AnimationEnd',
    description:
      'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
  },
)

export type AnimationEnd = Static<typeof AnimationEndSchema>

export const NormalizedCoordinateSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'Normalized x coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Normalized y coordinate.' })),
  },
  { ref: 'NormalizedCoordinate', description: '2D normalized coordinates. Default: `{0.0, 0.0}`' },
)

export type NormalizedCoordinate = Static<typeof NormalizedCoordinateSchema>

export const AnimationFadeSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
      }),
    ),
    fadeType: Type.Optional(
      Type.Union(
        [Type.Literal('FADE_TYPE_UNSPECIFIED'), Type.Literal('FADE_IN'), Type.Literal('FADE_OUT')],
        { description: 'Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.' },
      ),
    ),
    startTimeOffset: Type.Optional(
      Type.String({ description: 'The time to start the fade animation, in seconds. Default: 0' }),
    ),
    xy: Type.Optional(NormalizedCoordinateSchema),
  },
  { ref: 'AnimationFade', description: 'Display overlay object with fade animation.' },
)

export type AnimationFade = Static<typeof AnimationFadeSchema>

export const AnimationStaticSchema = Type.Object(
  {
    startTimeOffset: Type.Optional(
      Type.String({
        description: 'The time to start displaying the overlay object, in seconds. Default: 0',
      }),
    ),
    xy: Type.Optional(NormalizedCoordinateSchema),
  },
  { ref: 'AnimationStatic', description: 'Display static overlay object.' },
)

export type AnimationStatic = Static<typeof AnimationStaticSchema>

export const AnimationSchema = Type.Object(
  {
    animationEnd: Type.Optional(AnimationEndSchema),
    animationFade: Type.Optional(AnimationFadeSchema),
    animationStatic: Type.Optional(AnimationStaticSchema),
  },
  { ref: 'Animation', description: 'Animation types.' },
)

export type Animation = Static<typeof AnimationSchema>

export const AudioSchema = Type.Object(
  {
    highBoost: Type.Optional(
      Type.Boolean({
        description:
          'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
      }),
    ),
    lowBoost: Type.Optional(
      Type.Boolean({
        description:
          'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
      }),
    ),
    lufs: Type.Optional(
      Type.Number({
        description:
          'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
      }),
    ),
  },
  { ref: 'Audio', description: 'Audio preprocessing configuration.' },
)

export type Audio = Static<typeof AudioSchema>

export const AudioMappingSchema = Type.Object(
  {
    atomKey: Type.Optional(
      Type.String({
        description:
          'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
      }),
    ),
    gainDb: Type.Optional(
      Type.Number({
        description:
          'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
      }),
    ),
    inputChannel: Type.Optional(
      Type.Integer({
        description: 'Required. The zero-based index of the channel in the input audio stream.',
      }),
    ),
    inputKey: Type.Optional(
      Type.String({ description: 'Required. The `Input.key` that identifies the input file.' }),
    ),
    inputTrack: Type.Optional(
      Type.Integer({
        description: 'Required. The zero-based index of the track in the input file.',
      }),
    ),
    outputChannel: Type.Optional(
      Type.Integer({
        description: 'Required. The zero-based index of the channel in the output audio stream.',
      }),
    ),
  },
  {
    ref: 'AudioMapping',
    description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
  },
)

export type AudioMapping = Static<typeof AudioMappingSchema>

export const AudioStreamSchema = Type.Object(
  {
    bitrateBps: Type.Optional(
      Type.Integer({
        description:
          'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
      }),
    ),
    channelCount: Type.Optional(
      Type.Integer({
        description: 'Number of audio channels. Must be between 1 and 6. The default is 2.',
      }),
    ),
    channelLayout: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
      }),
    ),
    codec: Type.Optional(
      Type.String({
        description:
          'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      }),
    ),
    mapping: Type.Optional(
      Type.Array(AudioMappingSchema, {
        description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
      }),
    ),
    sampleRateHertz: Type.Optional(
      Type.Integer({ description: 'The audio sample rate in Hertz. The default is 48000 Hertz.' }),
    ),
  },
  { ref: 'AudioStream', description: 'Audio stream resource.' },
)

export type AudioStream = Static<typeof AudioStreamSchema>

export const BwdifConfigSchema = Type.Object(
  {
    deinterlaceAllFrames: Type.Optional(
      Type.Boolean({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      }),
    ),
    mode: Type.Optional(
      Type.String({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      }),
    ),
    parity: Type.Optional(
      Type.String({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      }),
    ),
  },
  { ref: 'BwdifConfig', description: 'Bob Weaver Deinterlacing Filter Configuration.' },
)

export type BwdifConfig = Static<typeof BwdifConfigSchema>

export const ColorSchema = Type.Object(
  {
    brightness: Type.Optional(
      Type.Number({
        description:
          'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
      }),
    ),
    contrast: Type.Optional(
      Type.Number({
        description:
          'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
      }),
    ),
    saturation: Type.Optional(
      Type.Number({
        description:
          'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      'Color preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export type Color = Static<typeof ColorSchema>

export const CropSchema = Type.Object(
  {
    bottomPixels: Type.Optional(
      Type.Integer({
        description: 'The number of pixels to crop from the bottom. The default is 0.',
      }),
    ),
    leftPixels: Type.Optional(
      Type.Integer({
        description: 'The number of pixels to crop from the left. The default is 0.',
      }),
    ),
    rightPixels: Type.Optional(
      Type.Integer({
        description: 'The number of pixels to crop from the right. The default is 0.',
      }),
    ),
    topPixels: Type.Optional(
      Type.Integer({ description: 'The number of pixels to crop from the top. The default is 0.' }),
    ),
  },
  {
    ref: 'Crop',
    description:
      'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
  },
)

export type Crop = Static<typeof CropSchema>

export const DeblockSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enable deblocker. The default is `false`.' }),
    ),
    strength: Type.Optional(
      Type.Number({
        description:
          'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
      }),
    ),
  },
  {
    ref: 'Deblock',
    description:
      'Deblock preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export type Deblock = Static<typeof DeblockSchema>

export const YadifConfigSchema = Type.Object(
  {
    deinterlaceAllFrames: Type.Optional(
      Type.Boolean({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      }),
    ),
    disableSpatialInterlacing: Type.Optional(
      Type.Boolean({ description: 'Disable spacial interlacing. The default is `false`.' }),
    ),
    mode: Type.Optional(
      Type.String({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      }),
    ),
    parity: Type.Optional(
      Type.String({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      }),
    ),
  },
  { ref: 'YadifConfig', description: 'Yet Another Deinterlacing Filter Configuration.' },
)

export type YadifConfig = Static<typeof YadifConfigSchema>

export const DeinterlaceSchema = Type.Object(
  { bwdif: Type.Optional(BwdifConfigSchema), yadif: Type.Optional(YadifConfigSchema) },
  { ref: 'Deinterlace', description: 'Deinterlace configuration for input video.' },
)

export type Deinterlace = Static<typeof DeinterlaceSchema>

export const DenoiseSchema = Type.Object(
  {
    strength: Type.Optional(
      Type.Number({
        description:
          'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
      }),
    ),
    tune: Type.Optional(
      Type.String({
        description:
          'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
      }),
    ),
  },
  {
    ref: 'Denoise',
    description:
      'Denoise preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export type Denoise = Static<typeof DenoiseSchema>

export const EditAtomSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
      }),
    ),
    inputs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'A unique key for this atom. Must be specified when using advanced mapping.',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
      }),
    ),
  },
  { ref: 'EditAtom', description: 'Edit atom.' },
)

export type EditAtom = Static<typeof EditAtomSchema>

export const TextMappingSchema = Type.Object(
  {
    atomKey: Type.Optional(
      Type.String({
        description:
          'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
      }),
    ),
    inputKey: Type.Optional(
      Type.String({ description: 'Required. The `Input.key` that identifies the input file.' }),
    ),
    inputTrack: Type.Optional(
      Type.Integer({
        description: 'Required. The zero-based index of the track in the input file.',
      }),
    ),
  },
  {
    ref: 'TextMapping',
    description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
  },
)

export type TextMapping = Static<typeof TextMappingSchema>

export const TextStreamSchema = Type.Object(
  {
    codec: Type.Optional(
      Type.String({
        description:
          'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      }),
    ),
    mapping: Type.Optional(
      Type.Array(TextMappingSchema, {
        description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
      }),
    ),
  },
  {
    ref: 'TextStream',
    description: 'Encoding of a text stream. For example, closed captions or subtitles.',
  },
)

export type TextStream = Static<typeof TextStreamSchema>

export const H264CodecSettingsSchema = Type.Object(
  {
    allowOpenGop: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      }),
    ),
    aqStrength: Type.Optional(
      Type.Number({
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      }),
    ),
    bFrameCount: Type.Optional(
      Type.Integer({
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      }),
    ),
    bPyramid: Type.Optional(
      Type.Boolean({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      }),
    ),
    bitrateBps: Type.Optional(
      Type.Integer({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      }),
    ),
    crfLevel: Type.Optional(
      Type.Integer({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      }),
    ),
    enableTwoPass: Type.Optional(
      Type.Boolean({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      }),
    ),
    entropyCoder: Type.Optional(
      Type.String({
        description:
          'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
      }),
    ),
    frameRate: Type.Optional(
      Type.Number({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: Type.Optional(
      Type.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: Type.Optional(
      Type.Integer({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: Type.Optional(
      Type.Integer({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: Type.Optional(
      Type.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    preset: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    rateControlMode: Type.Optional(
      Type.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      }),
    ),
    tune: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    vbvFullnessBits: Type.Optional(
      Type.Integer({
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      }),
    ),
    vbvSizeBits: Type.Optional(
      Type.Integer({
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { ref: 'H264CodecSettings', description: 'H264 codec settings.' },
)

export type H264CodecSettings = Static<typeof H264CodecSettingsSchema>

export const H265CodecSettingsSchema = Type.Object(
  {
    allowOpenGop: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      }),
    ),
    aqStrength: Type.Optional(
      Type.Number({
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      }),
    ),
    bFrameCount: Type.Optional(
      Type.Integer({
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      }),
    ),
    bPyramid: Type.Optional(
      Type.Boolean({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      }),
    ),
    bitrateBps: Type.Optional(
      Type.Integer({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      }),
    ),
    crfLevel: Type.Optional(
      Type.Integer({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      }),
    ),
    enableTwoPass: Type.Optional(
      Type.Boolean({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      }),
    ),
    frameRate: Type.Optional(
      Type.Number({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: Type.Optional(
      Type.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: Type.Optional(
      Type.Integer({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: Type.Optional(
      Type.Integer({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: Type.Optional(
      Type.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    preset: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    rateControlMode: Type.Optional(
      Type.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      }),
    ),
    tune: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    vbvFullnessBits: Type.Optional(
      Type.Integer({
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      }),
    ),
    vbvSizeBits: Type.Optional(
      Type.Integer({
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { ref: 'H265CodecSettings', description: 'H265 codec settings.' },
)

export type H265CodecSettings = Static<typeof H265CodecSettingsSchema>

export const Vp9CodecSettingsSchema = Type.Object(
  {
    bitrateBps: Type.Optional(
      Type.Integer({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
      }),
    ),
    crfLevel: Type.Optional(
      Type.Integer({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
      }),
    ),
    frameRate: Type.Optional(
      Type.Number({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: Type.Optional(
      Type.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: Type.Optional(
      Type.Integer({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: Type.Optional(
      Type.Integer({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: Type.Optional(
      Type.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
      }),
    ),
    rateControlMode: Type.Optional(
      Type.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
      }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { ref: 'Vp9CodecSettings', description: 'VP9 codec settings.' },
)

export type Vp9CodecSettings = Static<typeof Vp9CodecSettingsSchema>

export const VideoStreamSchema = Type.Object(
  {
    h264: Type.Optional(H264CodecSettingsSchema),
    h265: Type.Optional(H265CodecSettingsSchema),
    vp9: Type.Optional(Vp9CodecSettingsSchema),
  },
  { ref: 'VideoStream', description: 'Video stream resource.' },
)

export type VideoStream = Static<typeof VideoStreamSchema>

export const ElementaryStreamSchema = Type.Object(
  {
    audioStream: Type.Optional(AudioStreamSchema),
    key: Type.Optional(Type.String({ description: 'A unique key for this elementary stream.' })),
    textStream: Type.Optional(TextStreamSchema),
    videoStream: Type.Optional(VideoStreamSchema),
  },
  {
    ref: 'ElementaryStream',
    description:
      'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
  },
)

export type ElementaryStream = Static<typeof ElementaryStreamSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ImageSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
      }),
    ),
    resolution: Type.Optional(NormalizedCoordinateSchema),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
      }),
    ),
  },
  { ref: 'Image', description: 'Overlaid image.' },
)

export type Image = Static<typeof ImageSchema>

export const PadSchema = Type.Object(
  {
    bottomPixels: Type.Optional(
      Type.Integer({ description: 'The number of pixels to add to the bottom. The default is 0.' }),
    ),
    leftPixels: Type.Optional(
      Type.Integer({ description: 'The number of pixels to add to the left. The default is 0.' }),
    ),
    rightPixels: Type.Optional(
      Type.Integer({ description: 'The number of pixels to add to the right. The default is 0.' }),
    ),
    topPixels: Type.Optional(
      Type.Integer({ description: 'The number of pixels to add to the top. The default is 0.' }),
    ),
  },
  {
    ref: 'Pad',
    description:
      'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
  },
)

export type Pad = Static<typeof PadSchema>

export const PreprocessingConfigSchema = Type.Object(
  {
    audio: Type.Optional(AudioSchema),
    color: Type.Optional(ColorSchema),
    crop: Type.Optional(CropSchema),
    deblock: Type.Optional(DeblockSchema),
    deinterlace: Type.Optional(DeinterlaceSchema),
    denoise: Type.Optional(DenoiseSchema),
    pad: Type.Optional(PadSchema),
  },
  { ref: 'PreprocessingConfig', description: 'Preprocessing configurations.' },
)

export type PreprocessingConfig = Static<typeof PreprocessingConfigSchema>

export const InputSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
      }),
    ),
    preprocessingConfig: Type.Optional(PreprocessingConfigSchema),
    uri: Type.Optional(
      Type.String({
        description:
          'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
  },
  { ref: 'Input', description: 'Input asset.' },
)

export type Input = Static<typeof InputSchema>

export const ManifestSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.String({
        description:
          'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
      }),
    ),
    muxStreams: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('MANIFEST_TYPE_UNSPECIFIED'), Type.Literal('HLS'), Type.Literal('DASH')],
        { description: 'Required. Type of the manifest, can be `HLS` or `DASH`.' },
      ),
    ),
  },
  { ref: 'Manifest', description: 'Manifest configuration.' },
)

export type Manifest = Static<typeof ManifestSchema>

export const SegmentSettingsSchema = Type.Object(
  {
    individualSegments: Type.Optional(
      Type.Boolean({
        description: 'Required. Create an individual segment file. The default is `false`.',
      }),
    ),
    segmentDuration: Type.Optional(
      Type.String({
        description:
          'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
      }),
    ),
  },
  { ref: 'SegmentSettings', description: 'Segment settings for `ts`, `fmp4` and `vtt`.' },
)

export type SegmentSettings = Static<typeof SegmentSettingsSchema>

export const MuxStreamSchema = Type.Object(
  {
    container: Type.Optional(
      Type.String({
        description:
          'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
      }),
    ),
    elementaryStreams: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of `ElementaryStream.key`s multiplexed in this stream.',
      }),
    ),
    fileName: Type.Optional(
      Type.String({
        description:
          'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
      }),
    ),
    segmentSettings: Type.Optional(SegmentSettingsSchema),
  },
  { ref: 'MuxStream', description: 'Multiplexing settings for output stream.' },
)

export type MuxStream = Static<typeof MuxStreamSchema>

export const OutputSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
  },
  { ref: 'Output', description: 'Location of output file(s) in a Cloud Storage bucket.' },
)

export type Output = Static<typeof OutputSchema>

export const OverlaySchema = Type.Object(
  {
    animations: Type.Optional(
      Type.Array(AnimationSchema, {
        description:
          'List of Animations. The list should be chronological, without any time overlap.',
      }),
    ),
    image: Type.Optional(ImageSchema),
  },
  { ref: 'Overlay', description: 'Overlay configuration.' },
)

export type Overlay = Static<typeof OverlaySchema>

export const PubsubDestinationSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({
        description:
          'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { ref: 'PubsubDestination', description: 'A Pub/Sub destination.' },
)

export type PubsubDestination = Static<typeof PubsubDestinationSchema>

export const SpriteSheetSchema = Type.Object(
  {
    columnCount: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
      }),
    ),
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
      }),
    ),
    filePrefix: Type.Optional(
      Type.String({
        description:
          'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description: 'Format type. The default is `jpeg`. Supported formats: - `jpeg`',
      }),
    ),
    interval: Type.Optional(
      Type.String({
        description:
          'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
      }),
    ),
    quality: Type.Optional(
      Type.Integer({
        description:
          'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
      }),
    ),
    spriteHeightPixels: Type.Optional(
      Type.Integer({
        description:
          'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    spriteWidthPixels: Type.Optional(
      Type.Integer({
        description:
          'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
      }),
    ),
    totalCount: Type.Optional(
      Type.Integer({
        description:
          'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
      }),
    ),
  },
  { ref: 'SpriteSheet', description: 'Sprite sheet configuration.' },
)

export type SpriteSheet = Static<typeof SpriteSheetSchema>

export const JobConfigSchema = Type.Object(
  {
    adBreaks: Type.Optional(
      Type.Array(AdBreakSchema, {
        description:
          'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
      }),
    ),
    editList: Type.Optional(
      Type.Array(EditAtomSchema, {
        description:
          'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
      }),
    ),
    elementaryStreams: Type.Optional(
      Type.Array(ElementaryStreamSchema, { description: 'List of elementary streams.' }),
    ),
    inputs: Type.Optional(
      Type.Array(InputSchema, { description: 'List of input assets stored in Cloud Storage.' }),
    ),
    manifests: Type.Optional(
      Type.Array(ManifestSchema, { description: 'List of output manifests.' }),
    ),
    muxStreams: Type.Optional(
      Type.Array(MuxStreamSchema, {
        description: 'List of multiplexing settings for output streams.',
      }),
    ),
    output: Type.Optional(OutputSchema),
    overlays: Type.Optional(
      Type.Array(OverlaySchema, {
        description: 'List of overlays on the output video, in descending Z-order.',
      }),
    ),
    pubsubDestination: Type.Optional(PubsubDestinationSchema),
    spriteSheets: Type.Optional(
      Type.Array(SpriteSheetSchema, {
        description:
          'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
      }),
    ),
  },
  { ref: 'JobConfig', description: 'Job configuration' },
)

export type JobConfig = Static<typeof JobConfigSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const JobSchema = Type.Object(
  {
    config: Type.Optional(JobConfigSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time the job was created.', readOnly: true }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the transcoding finished.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(StatusSchema),
    inputUri: Type.Optional(
      Type.String({
        description:
          'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this job. You can use these to organize and group your jobs.',
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_MODE_UNSPECIFIED'),
          Type.Literal('PROCESSING_MODE_INTERACTIVE'),
          Type.Literal('PROCESSING_MODE_BATCH'),
        ],
        {
          description:
            'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({
        description:
          'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the transcoding started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current state of the job.', readOnly: true },
      ),
    ),
    templateId: Type.Optional(
      Type.String({
        description:
          'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
      }),
    ),
    ttlAfterCompletionDays: Type.Optional(
      Type.Integer({
        description:
          'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
      }),
    ),
  },
  { ref: 'Job', description: 'Transcoding job resource.' },
)

export type Job = Static<typeof JobSchema>

export const JobTemplateSchema = Type.Object(
  {
    config: Type.Optional(JobConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this job template. You can use these to organize and group your job templates.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
      }),
    ),
  },
  { ref: 'JobTemplate', description: 'Transcoding job template resource.' },
)

export type JobTemplate = Static<typeof JobTemplateSchema>

export const ListJobTemplatesResponseSchema = Type.Object(
  {
    jobTemplates: Type.Optional(
      Type.Array(JobTemplateSchema, {
        description: 'List of job templates in the specified region.',
      }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'List of regions that could not be reached.' }),
    ),
  },
  {
    ref: 'ListJobTemplatesResponse',
    description: 'Response message for `TranscoderService.ListJobTemplates`.',
  },
)

export type ListJobTemplatesResponse = Static<typeof ListJobTemplatesResponseSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(JobSchema, { description: 'List of jobs in the specified region.' }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'List of regions that could not be reached.' }),
    ),
  },
  { ref: 'ListJobsResponse', description: 'Response message for `TranscoderService.ListJobs`.' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
