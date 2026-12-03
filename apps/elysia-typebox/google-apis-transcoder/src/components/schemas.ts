import { t } from 'elysia'

export const AdBreakSchema = t.Object(
  {
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
      }),
    ),
  },
  { description: 'Ad break.' },
)

export const AnimationEndSchema = t.Object(
  {
    startTimeOffset: t.Optional(
      t.String({ description: 'The time to end overlay object, in seconds. Default: 0' }),
    ),
  },
  {
    description:
      'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
  },
)

export const NormalizedCoordinateSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'double', description: 'Normalized x coordinate.' })),
    y: t.Optional(t.Number({ format: 'double', description: 'Normalized y coordinate.' })),
  },
  { description: '2D normalized coordinates. Default: `{0.0, 0.0}`' },
)

export const AnimationFadeSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
      }),
    ),
    fadeType: t.Optional(
      t.UnionEnum(['FADE_TYPE_UNSPECIFIED', 'FADE_IN', 'FADE_OUT'], {
        description: 'Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.',
        default: undefined,
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({ description: 'The time to start the fade animation, in seconds. Default: 0' }),
    ),
    xy: t.Optional(NormalizedCoordinateSchema),
  },
  { description: 'Display overlay object with fade animation.' },
)

export const AnimationStaticSchema = t.Object(
  {
    startTimeOffset: t.Optional(
      t.String({
        description: 'The time to start displaying the overlay object, in seconds. Default: 0',
      }),
    ),
    xy: t.Optional(NormalizedCoordinateSchema),
  },
  { description: 'Display static overlay object.' },
)

export const AnimationSchema = t.Object(
  {
    animationEnd: t.Optional(AnimationEndSchema),
    animationFade: t.Optional(AnimationFadeSchema),
    animationStatic: t.Optional(AnimationStaticSchema),
  },
  { description: 'Animation types.' },
)

export const AudioSchema = t.Object(
  {
    highBoost: t.Optional(
      t.Boolean({
        description:
          'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
      }),
    ),
    lowBoost: t.Optional(
      t.Boolean({
        description:
          'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
      }),
    ),
    lufs: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
      }),
    ),
  },
  { description: 'Audio preprocessing configuration.' },
)

export const AudioMappingSchema = t.Object(
  {
    atomKey: t.Optional(
      t.String({
        description:
          'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
      }),
    ),
    gainDb: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
      }),
    ),
    inputChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The zero-based index of the channel in the input audio stream.',
      }),
    ),
    inputKey: t.Optional(
      t.String({ description: 'Required. The `Input.key` that identifies the input file.' }),
    ),
    inputTrack: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The zero-based index of the track in the input file.',
      }),
    ),
    outputChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The zero-based index of the channel in the output audio stream.',
      }),
    ),
  },
  { description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.' },
)

export const AudioStreamSchema = t.Object(
  {
    bitrateBps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
      }),
    ),
    channelCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of audio channels. Must be between 1 and 6. The default is 2.',
      }),
    ),
    channelLayout: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
      }),
    ),
    codec: t.Optional(
      t.String({
        description:
          'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      }),
    ),
    mapping: t.Optional(
      t.Array(AudioMappingSchema, {
        description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
      }),
    ),
    sampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The audio sample rate in Hertz. The default is 48000 Hertz.',
      }),
    ),
  },
  { description: 'Audio stream resource.' },
)

export const BwdifConfigSchema = t.Object(
  {
    deinterlaceAllFrames: t.Optional(
      t.Boolean({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      }),
    ),
    mode: t.Optional(
      t.String({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      }),
    ),
    parity: t.Optional(
      t.String({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      }),
    ),
  },
  { description: 'Bob Weaver Deinterlacing Filter Configuration.' },
)

export const ColorSchema = t.Object(
  {
    brightness: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
      }),
    ),
    contrast: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
      }),
    ),
    saturation: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
      }),
    ),
  },
  {
    description:
      'Color preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export const CropSchema = t.Object(
  {
    bottomPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to crop from the bottom. The default is 0.',
      }),
    ),
    leftPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to crop from the left. The default is 0.',
      }),
    ),
    rightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to crop from the right. The default is 0.',
      }),
    ),
    topPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to crop from the top. The default is 0.',
      }),
    ),
  },
  {
    description:
      'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
  },
)

export const DeblockSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Enable deblocker. The default is `false`.' })),
    strength: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
      }),
    ),
  },
  {
    description:
      'Deblock preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export const YadifConfigSchema = t.Object(
  {
    deinterlaceAllFrames: t.Optional(
      t.Boolean({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      }),
    ),
    disableSpatialInterlacing: t.Optional(
      t.Boolean({ description: 'Disable spacial interlacing. The default is `false`.' }),
    ),
    mode: t.Optional(
      t.String({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      }),
    ),
    parity: t.Optional(
      t.String({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      }),
    ),
  },
  { description: 'Yet Another Deinterlacing Filter Configuration.' },
)

export const DeinterlaceSchema = t.Object(
  { bwdif: t.Optional(BwdifConfigSchema), yadif: t.Optional(YadifConfigSchema) },
  { description: 'Deinterlace configuration for input video.' },
)

export const DenoiseSchema = t.Object(
  {
    strength: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
      }),
    ),
    tune: t.Optional(
      t.String({
        description:
          'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
      }),
    ),
  },
  {
    description:
      'Denoise preprocessing configuration. **Note:** This configuration is not supported.',
  },
)

export const EditAtomSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
      }),
    ),
    inputs: t.Optional(
      t.Array(t.String(), {
        description:
          'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
      }),
    ),
    key: t.Optional(
      t.String({
        description: 'A unique key for this atom. Must be specified when using advanced mapping.',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
      }),
    ),
  },
  { description: 'Edit atom.' },
)

export const TextMappingSchema = t.Object(
  {
    atomKey: t.Optional(
      t.String({
        description:
          'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
      }),
    ),
    inputKey: t.Optional(
      t.String({ description: 'Required. The `Input.key` that identifies the input file.' }),
    ),
    inputTrack: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The zero-based index of the track in the input file.',
      }),
    ),
  },
  { description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.' },
)

export const TextStreamSchema = t.Object(
  {
    codec: t.Optional(
      t.String({
        description:
          'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      }),
    ),
    mapping: t.Optional(
      t.Array(TextMappingSchema, {
        description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
      }),
    ),
  },
  { description: 'Encoding of a text stream. For example, closed captions or subtitles.' },
)

export const H264CodecSettingsSchema = t.Object(
  {
    allowOpenGop: t.Optional(
      t.Boolean({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      }),
    ),
    aqStrength: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      }),
    ),
    bFrameCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      }),
    ),
    bPyramid: t.Optional(
      t.Boolean({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      }),
    ),
    bitrateBps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      }),
    ),
    crfLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      }),
    ),
    enableTwoPass: t.Optional(
      t.Boolean({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      }),
    ),
    entropyCoder: t.Optional(
      t.String({
        description:
          'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
      }),
    ),
    frameRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: t.Optional(
      t.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: t.Optional(
      t.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    preset: t.Optional(
      t.String({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    profile: t.Optional(
      t.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    rateControlMode: t.Optional(
      t.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      }),
    ),
    tune: t.Optional(
      t.String({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      }),
    ),
    vbvFullnessBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      }),
    ),
    vbvSizeBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { description: 'H264 codec settings.' },
)

export const H265CodecSettingsSchema = t.Object(
  {
    allowOpenGop: t.Optional(
      t.Boolean({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      }),
    ),
    aqStrength: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      }),
    ),
    bFrameCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      }),
    ),
    bPyramid: t.Optional(
      t.Boolean({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      }),
    ),
    bitrateBps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      }),
    ),
    crfLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      }),
    ),
    enableTwoPass: t.Optional(
      t.Boolean({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      }),
    ),
    frameRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: t.Optional(
      t.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: t.Optional(
      t.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    preset: t.Optional(
      t.String({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    profile: t.Optional(
      t.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    rateControlMode: t.Optional(
      t.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      }),
    ),
    tune: t.Optional(
      t.String({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      }),
    ),
    vbvFullnessBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      }),
    ),
    vbvSizeBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { description: 'H265 codec settings.' },
)

export const Vp9CodecSettingsSchema = t.Object(
  {
    bitrateBps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
      }),
    ),
    crfLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
      }),
    ),
    frameRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      }),
    ),
    gopDuration: t.Optional(
      t.String({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      }),
    ),
    gopFrameCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      }),
    ),
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    pixelFormat: t.Optional(
      t.String({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      }),
    ),
    profile: t.Optional(
      t.String({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
      }),
    ),
    rateControlMode: t.Optional(
      t.String({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
  },
  { description: 'VP9 codec settings.' },
)

export const VideoStreamSchema = t.Object(
  {
    h264: t.Optional(H264CodecSettingsSchema),
    h265: t.Optional(H265CodecSettingsSchema),
    vp9: t.Optional(Vp9CodecSettingsSchema),
  },
  { description: 'Video stream resource.' },
)

export const ElementaryStreamSchema = t.Object(
  {
    audioStream: t.Optional(AudioStreamSchema),
    key: t.Optional(t.String({ description: 'A unique key for this elementary stream.' })),
    textStream: t.Optional(TextStreamSchema),
    videoStream: t.Optional(VideoStreamSchema),
  },
  {
    description:
      'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ImageSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
      }),
    ),
    resolution: t.Optional(NormalizedCoordinateSchema),
    uri: t.Optional(
      t.String({
        description:
          'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
      }),
    ),
  },
  { description: 'Overlaid image.' },
)

export const PadSchema = t.Object(
  {
    bottomPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to add to the bottom. The default is 0.',
      }),
    ),
    leftPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to add to the left. The default is 0.',
      }),
    ),
    rightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to add to the right. The default is 0.',
      }),
    ),
    topPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of pixels to add to the top. The default is 0.',
      }),
    ),
  },
  {
    description:
      'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
  },
)

export const PreprocessingConfigSchema = t.Object(
  {
    audio: t.Optional(AudioSchema),
    color: t.Optional(ColorSchema),
    crop: t.Optional(CropSchema),
    deblock: t.Optional(DeblockSchema),
    deinterlace: t.Optional(DeinterlaceSchema),
    denoise: t.Optional(DenoiseSchema),
    pad: t.Optional(PadSchema),
  },
  { description: 'Preprocessing configurations.' },
)

export const InputSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
      }),
    ),
    preprocessingConfig: t.Optional(PreprocessingConfigSchema),
    uri: t.Optional(
      t.String({
        description:
          'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
  },
  { description: 'Input asset.' },
)

export const ManifestSchema = t.Object(
  {
    fileName: t.Optional(
      t.String({
        description:
          'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
      }),
    ),
    muxStreams: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['MANIFEST_TYPE_UNSPECIFIED', 'HLS', 'DASH'], {
        description: 'Required. Type of the manifest, can be `HLS` or `DASH`.',
        default: undefined,
      }),
    ),
  },
  { description: 'Manifest configuration.' },
)

export const SegmentSettingsSchema = t.Object(
  {
    individualSegments: t.Optional(
      t.Boolean({
        description: 'Required. Create an individual segment file. The default is `false`.',
      }),
    ),
    segmentDuration: t.Optional(
      t.String({
        description:
          'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
      }),
    ),
  },
  { description: 'Segment settings for `ts`, `fmp4` and `vtt`.' },
)

export const MuxStreamSchema = t.Object(
  {
    container: t.Optional(
      t.String({
        description:
          'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
      }),
    ),
    elementaryStreams: t.Optional(
      t.Array(t.String(), {
        description: 'List of `ElementaryStream.key`s multiplexed in this stream.',
      }),
    ),
    fileName: t.Optional(
      t.String({
        description:
          'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
      }),
    ),
    segmentSettings: t.Optional(SegmentSettingsSchema),
  },
  { description: 'Multiplexing settings for output stream.' },
)

export const OutputSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
  },
  { description: 'Location of output file(s) in a Cloud Storage bucket.' },
)

export const OverlaySchema = t.Object(
  {
    animations: t.Optional(
      t.Array(AnimationSchema, {
        description:
          'List of Animations. The list should be chronological, without any time overlap.',
      }),
    ),
    image: t.Optional(ImageSchema),
  },
  { description: 'Overlay configuration.' },
)

export const PubsubDestinationSchema = t.Object(
  {
    topic: t.Optional(
      t.String({
        description:
          'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { description: 'A Pub/Sub destination.' },
)

export const SpriteSheetSchema = t.Object(
  {
    columnCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
      }),
    ),
    endTimeOffset: t.Optional(
      t.String({
        description:
          'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
      }),
    ),
    filePrefix: t.Optional(
      t.String({
        description:
          'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
      }),
    ),
    format: t.Optional(
      t.String({ description: 'Format type. The default is `jpeg`. Supported formats: - `jpeg`' }),
    ),
    interval: t.Optional(
      t.String({
        description:
          'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
      }),
    ),
    quality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
      }),
    ),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
      }),
    ),
    spriteHeightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    spriteWidthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
      }),
    ),
  },
  { description: 'Sprite sheet configuration.' },
)

export const JobConfigSchema = t.Object(
  {
    adBreaks: t.Optional(
      t.Array(AdBreakSchema, {
        description:
          'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
      }),
    ),
    editList: t.Optional(
      t.Array(EditAtomSchema, {
        description:
          'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
      }),
    ),
    elementaryStreams: t.Optional(
      t.Array(ElementaryStreamSchema, { description: 'List of elementary streams.' }),
    ),
    inputs: t.Optional(
      t.Array(InputSchema, { description: 'List of input assets stored in Cloud Storage.' }),
    ),
    manifests: t.Optional(t.Array(ManifestSchema, { description: 'List of output manifests.' })),
    muxStreams: t.Optional(
      t.Array(MuxStreamSchema, {
        description: 'List of multiplexing settings for output streams.',
      }),
    ),
    output: t.Optional(OutputSchema),
    overlays: t.Optional(
      t.Array(OverlaySchema, {
        description: 'List of overlays on the output video, in descending Z-order.',
      }),
    ),
    pubsubDestination: t.Optional(PubsubDestinationSchema),
    spriteSheets: t.Optional(
      t.Array(SpriteSheetSchema, {
        description:
          'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
      }),
    ),
  },
  { description: 'Job configuration' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const JobSchema = t.Object(
  {
    config: t.Optional(JobConfigSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the job was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the transcoding finished.', readOnly: true }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    inputUri: t.Optional(
      t.String({
        description:
          'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The labels associated with this job. You can use these to organize and group your jobs.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(
        ['PROCESSING_MODE_UNSPECIFIED', 'PROCESSING_MODE_INTERACTIVE', 'PROCESSING_MODE_BATCH'],
        {
          description:
            'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
      }),
    ),
    outputUri: t.Optional(
      t.String({
        description:
          'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the transcoding started.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED'], {
        description: 'Output only. The current state of the job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    templateId: t.Optional(
      t.String({
        description:
          'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
      }),
    ),
    ttlAfterCompletionDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
      }),
    ),
  },
  { description: 'Transcoding job resource.' },
)

export const JobTemplateSchema = t.Object(
  {
    config: t.Optional(JobConfigSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The labels associated with this job template. You can use these to organize and group your job templates.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
      }),
    ),
  },
  { description: 'Transcoding job template resource.' },
)

export const ListJobTemplatesResponseSchema = t.Object(
  {
    jobTemplates: t.Optional(
      t.Array(JobTemplateSchema, { description: 'List of job templates in the specified region.' }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The pagination token.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'List of regions that could not be reached.' }),
    ),
  },
  { description: 'Response message for `TranscoderService.ListJobTemplates`.' },
)

export const ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(t.Array(JobSchema, { description: 'List of jobs in the specified region.' })),
    nextPageToken: t.Optional(t.String({ description: 'The pagination token.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'List of regions that could not be reached.' }),
    ),
  },
  { description: 'Response message for `TranscoderService.ListJobs`.' },
)
