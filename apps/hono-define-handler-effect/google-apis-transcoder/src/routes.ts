import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdBreakSchema = Schema.Struct({
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
    }),
  ),
}).annotate({ description: 'Ad break.' })

export type AdBreak = Schema.Schema.Type<typeof AdBreakSchema>

export const AnimationEndSchema = Schema.Struct({
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to end overlay object, in seconds. Default: 0',
    }),
  ),
}).annotate({
  description:
    'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
})

export type AnimationEnd = Schema.Schema.Type<typeof AnimationEndSchema>

export const NormalizedCoordinateSchema = Schema.Struct({
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'Normalized x coordinate.' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'Normalized y coordinate.' })),
}).annotate({ description: '2D normalized coordinates. Default: `{0.0, 0.0}`' })

export type NormalizedCoordinate = Schema.Schema.Type<typeof NormalizedCoordinateSchema>

export const AnimationFadeSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
    }),
  ),
  fadeType: Schema.optionalKey(
    Schema.Literals(['FADE_TYPE_UNSPECIFIED', 'FADE_IN', 'FADE_OUT']).annotate({
      description: 'Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to start the fade animation, in seconds. Default: 0',
    }),
  ),
  xy: Schema.optionalKey(
    NormalizedCoordinateSchema.annotate({
      description:
        'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
    }),
  ),
}).annotate({ description: 'Display overlay object with fade animation.' })

export type AnimationFade = Schema.Schema.Type<typeof AnimationFadeSchema>

export const AnimationStaticSchema = Schema.Struct({
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to start displaying the overlay object, in seconds. Default: 0',
    }),
  ),
  xy: Schema.optionalKey(
    NormalizedCoordinateSchema.annotate({
      description:
        'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
    }),
  ),
}).annotate({ description: 'Display static overlay object.' })

export type AnimationStatic = Schema.Schema.Type<typeof AnimationStaticSchema>

export const AnimationSchema = Schema.Struct({
  animationEnd: Schema.optionalKey(
    AnimationEndSchema.annotate({ description: 'End previous animation.' }),
  ),
  animationFade: Schema.optionalKey(
    AnimationFadeSchema.annotate({ description: 'Display overlay object with fade animation.' }),
  ),
  animationStatic: Schema.optionalKey(
    AnimationStaticSchema.annotate({ description: 'Display static overlay object.' }),
  ),
}).annotate({ description: 'Animation types.' })

export type Animation = Schema.Schema.Type<typeof AnimationSchema>

export const AudioSchema = Schema.Struct({
  highBoost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
    }),
  ),
  lowBoost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
    }),
  ),
  lufs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
    }),
  ),
}).annotate({ description: 'Audio preprocessing configuration.' })

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const AudioMappingSchema = Schema.Struct({
  atomKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
    }),
  ),
  gainDb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
    }),
  ),
  inputChannel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The zero-based index of the channel in the input audio stream.',
    }),
  ),
  inputKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The `Input.key` that identifies the input file.',
    }),
  ),
  inputTrack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The zero-based index of the track in the input file.',
    }),
  ),
  outputChannel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The zero-based index of the channel in the output audio stream.',
    }),
  ),
}).annotate({
  description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
})

export type AudioMapping = Schema.Schema.Type<typeof AudioMappingSchema>

export const AudioStreamSchema = Schema.Struct({
  bitrateBps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
    }),
  ),
  channelCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of audio channels. Must be between 1 and 6. The default is 2.',
    }),
  ),
  channelLayout: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
    }),
  ),
  codec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
    }),
  ),
  mapping: Schema.optionalKey(
    Schema.Array(AudioMappingSchema).annotate({
      description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
    }),
  ),
  sampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The audio sample rate in Hertz. The default is 48000 Hertz.',
    }),
  ),
}).annotate({ description: 'Audio stream resource.' })

export type AudioStream = Schema.Schema.Type<typeof AudioStreamSchema>

export const BwdifConfigSchema = Schema.Struct({
  deinterlaceAllFrames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
    }),
  ),
  parity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
    }),
  ),
}).annotate({ description: 'Bob Weaver Deinterlacing Filter Configuration.' })

export type BwdifConfig = Schema.Schema.Type<typeof BwdifConfigSchema>

export const ColorSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
    }),
  ),
  contrast: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
    }),
  ),
  saturation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
    }),
  ),
}).annotate({
  description: 'Color preprocessing configuration. **Note:** This configuration is not supported.',
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const CropSchema = Schema.Struct({
  bottomPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to crop from the bottom. The default is 0.',
    }),
  ),
  leftPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to crop from the left. The default is 0.',
    }),
  ),
  rightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to crop from the right. The default is 0.',
    }),
  ),
  topPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to crop from the top. The default is 0.',
    }),
  ),
}).annotate({
  description:
    'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
})

export type Crop = Schema.Schema.Type<typeof CropSchema>

export const DeblockSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable deblocker. The default is `false`.' }),
  ),
  strength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
    }),
  ),
}).annotate({
  description:
    'Deblock preprocessing configuration. **Note:** This configuration is not supported.',
})

export type Deblock = Schema.Schema.Type<typeof DeblockSchema>

export const YadifConfigSchema = Schema.Struct({
  deinterlaceAllFrames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
    }),
  ),
  disableSpatialInterlacing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disable spacial interlacing. The default is `false`.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
    }),
  ),
  parity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
    }),
  ),
}).annotate({ description: 'Yet Another Deinterlacing Filter Configuration.' })

export type YadifConfig = Schema.Schema.Type<typeof YadifConfigSchema>

export const DeinterlaceSchema = Schema.Struct({
  bwdif: Schema.optionalKey(
    BwdifConfigSchema.annotate({
      description: 'Specifies the Bob Weaver Deinterlacing Filter Configuration.',
    }),
  ),
  yadif: Schema.optionalKey(
    YadifConfigSchema.annotate({
      description: 'Specifies the Yet Another Deinterlacing Filter Configuration.',
    }),
  ),
}).annotate({ description: 'Deinterlace configuration for input video.' })

export type Deinterlace = Schema.Schema.Type<typeof DeinterlaceSchema>

export const DenoiseSchema = Schema.Struct({
  strength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
    }),
  ),
  tune: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
    }),
  ),
}).annotate({
  description:
    'Denoise preprocessing configuration. **Note:** This configuration is not supported.',
})

export type Denoise = Schema.Schema.Type<typeof DenoiseSchema>

export const EditAtomSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
    }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique key for this atom. Must be specified when using advanced mapping.',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
    }),
  ),
}).annotate({ description: 'Edit atom.' })

export type EditAtom = Schema.Schema.Type<typeof EditAtomSchema>

export const TextMappingSchema = Schema.Struct({
  atomKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
    }),
  ),
  inputKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The `Input.key` that identifies the input file.',
    }),
  ),
  inputTrack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The zero-based index of the track in the input file.',
    }),
  ),
}).annotate({
  description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
})

export type TextMapping = Schema.Schema.Type<typeof TextMappingSchema>

export const TextStreamSchema = Schema.Struct({
  codec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
    }),
  ),
  mapping: Schema.optionalKey(
    Schema.Array(TextMappingSchema).annotate({
      description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
    }),
  ),
}).annotate({
  description: 'Encoding of a text stream. For example, closed captions or subtitles.',
})

export type TextStream = Schema.Schema.Type<typeof TextStreamSchema>

export const H264CodecSettingsSchema = Schema.Struct({
  allowOpenGop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
    }),
  ),
  aqStrength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
    }),
  ),
  bFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
    }),
  ),
  bPyramid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
    }),
  ),
  bitrateBps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
    }),
  ),
  crfLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
    }),
  ),
  enableTwoPass: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
    }),
  ),
  entropyCoder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
    }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
    }),
  ),
  gopDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
    }),
  ),
  gopFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Select the GOP size based on the specified frame count. Must be greater than zero.',
    }),
  ),
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
  pixelFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
    }),
  ),
  preset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
    }),
  ),
  rateControlMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
    }),
  ),
  tune: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
    }),
  ),
  vbvFullnessBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
    }),
  ),
  vbvSizeBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
}).annotate({ description: 'H264 codec settings.' })

export type H264CodecSettings = Schema.Schema.Type<typeof H264CodecSettingsSchema>

export const H265CodecSettingsSchema = Schema.Struct({
  allowOpenGop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
    }),
  ),
  aqStrength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
    }),
  ),
  bFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
    }),
  ),
  bPyramid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
    }),
  ),
  bitrateBps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
    }),
  ),
  crfLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
    }),
  ),
  enableTwoPass: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
    }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
    }),
  ),
  gopDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
    }),
  ),
  gopFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Select the GOP size based on the specified frame count. Must be greater than zero.',
    }),
  ),
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
  pixelFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
    }),
  ),
  preset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
    }),
  ),
  rateControlMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
    }),
  ),
  tune: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
    }),
  ),
  vbvFullnessBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
    }),
  ),
  vbvSizeBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
}).annotate({ description: 'H265 codec settings.' })

export type H265CodecSettings = Schema.Schema.Type<typeof H265CodecSettingsSchema>

export const Vp9CodecSettingsSchema = Schema.Struct({
  bitrateBps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
    }),
  ),
  crfLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
    }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
    }),
  ),
  gopDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
    }),
  ),
  gopFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Select the GOP size based on the specified frame count. Must be greater than zero.',
    }),
  ),
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
  pixelFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
    }),
  ),
  rateControlMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
}).annotate({ description: 'VP9 codec settings.' })

export type Vp9CodecSettings = Schema.Schema.Type<typeof Vp9CodecSettingsSchema>

export const VideoStreamSchema = Schema.Struct({
  h264: Schema.optionalKey(
    H264CodecSettingsSchema.annotate({ description: 'H264 codec settings.' }),
  ),
  h265: Schema.optionalKey(
    H265CodecSettingsSchema.annotate({ description: 'H265 codec settings.' }),
  ),
  vp9: Schema.optionalKey(Vp9CodecSettingsSchema.annotate({ description: 'VP9 codec settings.' })),
}).annotate({ description: 'Video stream resource.' })

export type VideoStream = Schema.Schema.Type<typeof VideoStreamSchema>

export const ElementaryStreamSchema = Schema.Struct({
  audioStream: Schema.optionalKey(
    AudioStreamSchema.annotate({ description: 'Encoding of an audio stream.' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique key for this elementary stream.' }),
  ),
  textStream: Schema.optionalKey(
    TextStreamSchema.annotate({
      description: 'Encoding of a text stream. For example, closed captions or subtitles.',
    }),
  ),
  videoStream: Schema.optionalKey(
    VideoStreamSchema.annotate({ description: 'Encoding of a video stream.' }),
  ),
}).annotate({
  description:
    'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
})

export type ElementaryStream = Schema.Schema.Type<typeof ElementaryStreamSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ImageSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
    }),
  ),
  resolution: Schema.optionalKey(
    NormalizedCoordinateSchema.annotate({
      description:
        'Normalized image resolution, based on output video resolution. Valid values: `0.0`–`1.0`. To respect the original image aspect ratio, set either `x` or `y` to `0.0`. To use the original image resolution, set both `x` and `y` to `0.0`.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
    }),
  ),
}).annotate({ description: 'Overlaid image.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const PadSchema = Schema.Struct({
  bottomPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to add to the bottom. The default is 0.',
    }),
  ),
  leftPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to add to the left. The default is 0.',
    }),
  ),
  rightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to add to the right. The default is 0.',
    }),
  ),
  topPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of pixels to add to the top. The default is 0.',
    }),
  ),
}).annotate({
  description:
    'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
})

export type Pad = Schema.Schema.Type<typeof PadSchema>

export const PreprocessingConfigSchema = Schema.Struct({
  audio: Schema.optionalKey(
    AudioSchema.annotate({ description: 'Audio preprocessing configuration.' }),
  ),
  color: Schema.optionalKey(
    ColorSchema.annotate({ description: 'Color preprocessing configuration.' }),
  ),
  crop: Schema.optionalKey(
    CropSchema.annotate({ description: 'Specify the video cropping configuration.' }),
  ),
  deblock: Schema.optionalKey(
    DeblockSchema.annotate({ description: 'Deblock preprocessing configuration.' }),
  ),
  deinterlace: Schema.optionalKey(
    DeinterlaceSchema.annotate({ description: 'Specify the video deinterlace configuration.' }),
  ),
  denoise: Schema.optionalKey(
    DenoiseSchema.annotate({ description: 'Denoise preprocessing configuration.' }),
  ),
  pad: Schema.optionalKey(
    PadSchema.annotate({ description: 'Specify the video pad filter configuration.' }),
  ),
}).annotate({ description: 'Preprocessing configurations.' })

export type PreprocessingConfig = Schema.Schema.Type<typeof PreprocessingConfigSchema>

export const InputSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
    }),
  ),
  preprocessingConfig: Schema.optionalKey(
    PreprocessingConfigSchema.annotate({ description: 'Preprocessing configurations.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
    }),
  ),
}).annotate({ description: 'Input asset.' })

export type Input = Schema.Schema.Type<typeof InputSchema>

export const ManifestSchema = Schema.Struct({
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
    }),
  ),
  muxStreams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['MANIFEST_TYPE_UNSPECIFIED', 'HLS', 'DASH']).annotate({
      description: 'Required. Type of the manifest, can be `HLS` or `DASH`.',
    }),
  ),
}).annotate({ description: 'Manifest configuration.' })

export type Manifest = Schema.Schema.Type<typeof ManifestSchema>

export const SegmentSettingsSchema = Schema.Struct({
  individualSegments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Required. Create an individual segment file. The default is `false`.',
    }),
  ),
  segmentDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
    }),
  ),
}).annotate({ description: 'Segment settings for `ts`, `fmp4` and `vtt`.' })

export type SegmentSettings = Schema.Schema.Type<typeof SegmentSettingsSchema>

export const MuxStreamSchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
    }),
  ),
  elementaryStreams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of `ElementaryStream.key`s multiplexed in this stream.',
    }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
    }),
  ),
  segmentSettings: Schema.optionalKey(
    SegmentSettingsSchema.annotate({ description: 'Segment settings for `ts`, `fmp4` and `vtt`.' }),
  ),
}).annotate({ description: 'Multiplexing settings for output stream.' })

export type MuxStream = Schema.Schema.Type<typeof MuxStreamSchema>

export const OutputSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
    }),
  ),
}).annotate({ description: 'Location of output file(s) in a Cloud Storage bucket.' })

export type Output = Schema.Schema.Type<typeof OutputSchema>

export const OverlaySchema = Schema.Struct({
  animations: Schema.optionalKey(
    Schema.Array(AnimationSchema).annotate({
      description:
        'List of Animations. The list should be chronological, without any time overlap.',
    }),
  ),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'Image overlay.' })),
}).annotate({ description: 'Overlay configuration.' })

export type Overlay = Schema.Schema.Type<typeof OverlaySchema>

export const PubsubDestinationSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
    }),
  ),
}).annotate({ description: 'A Pub/Sub destination.' })

export type PubsubDestination = Schema.Schema.Type<typeof PubsubDestinationSchema>

export const SpriteSheetSchema = Schema.Struct({
  columnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
    }),
  ),
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
    }),
  ),
  filePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Format type. The default is `jpeg`. Supported formats: - `jpeg`',
    }),
  ),
  interval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
    }),
  ),
  quality: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
    }),
  ),
  spriteHeightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
  spriteWidthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
    }),
  ),
}).annotate({ description: 'Sprite sheet configuration.' })

export type SpriteSheet = Schema.Schema.Type<typeof SpriteSheetSchema>

export const JobConfigSchema = Schema.Struct({
  adBreaks: Schema.optionalKey(
    Schema.Array(AdBreakSchema).annotate({
      description:
        'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
    }),
  ),
  editList: Schema.optionalKey(
    Schema.Array(EditAtomSchema).annotate({
      description:
        'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
    }),
  ),
  elementaryStreams: Schema.optionalKey(
    Schema.Array(ElementaryStreamSchema).annotate({ description: 'List of elementary streams.' }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(InputSchema).annotate({
      description: 'List of input assets stored in Cloud Storage.',
    }),
  ),
  manifests: Schema.optionalKey(
    Schema.Array(ManifestSchema).annotate({ description: 'List of output manifests.' }),
  ),
  muxStreams: Schema.optionalKey(
    Schema.Array(MuxStreamSchema).annotate({
      description: 'List of multiplexing settings for output streams.',
    }),
  ),
  output: Schema.optionalKey(OutputSchema.annotate({ description: 'Output configuration.' })),
  overlays: Schema.optionalKey(
    Schema.Array(OverlaySchema).annotate({
      description: 'List of overlays on the output video, in descending Z-order.',
    }),
  ),
  pubsubDestination: Schema.optionalKey(
    PubsubDestinationSchema.annotate({ description: 'Destination on Pub/Sub.' }),
  ),
  spriteSheets: Schema.optionalKey(
    Schema.Array(SpriteSheetSchema).annotate({
      description:
        'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
    }),
  ),
}).annotate({ description: 'Job configuration' })

export type JobConfig = Schema.Schema.Type<typeof JobConfigSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const JobSchema = Schema.Struct({
  config: Schema.optionalKey(
    JobConfigSchema.annotate({ description: 'The configuration for this job.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the job was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the transcoding finished.',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'Output only. An error object that describes the reason for the failure. This property is always present when `state` is `FAILED`.',
      readOnly: true,
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this job. You can use these to organize and group your jobs.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals([
      'PROCESSING_MODE_UNSPECIFIED',
      'PROCESSING_MODE_INTERACTIVE',
      'PROCESSING_MODE_BATCH',
    ]).annotate({
      description: 'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the transcoding started.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'PROCESSING_STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
    ]).annotate({ description: 'Output only. The current state of the job.', readOnly: true }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
    }),
  ),
  ttlAfterCompletionDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
    }),
  ),
}).annotate({ description: 'Transcoding job resource.' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const JobTemplateSchema = Schema.Struct({
  config: Schema.optionalKey(
    JobConfigSchema.annotate({ description: 'The configuration for this template.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this job template. You can use these to organize and group your job templates.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
    }),
  ),
}).annotate({ description: 'Transcoding job template resource.' })

export type JobTemplate = Schema.Schema.Type<typeof JobTemplateSchema>

export const ListJobTemplatesResponseSchema = Schema.Struct({
  jobTemplates: Schema.optionalKey(
    Schema.Array(JobTemplateSchema).annotate({
      description: 'List of job templates in the specified region.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of regions that could not be reached.',
    }),
  ),
}).annotate({ description: 'Response message for `TranscoderService.ListJobTemplates`.' })

export type ListJobTemplatesResponse = Schema.Schema.Type<typeof ListJobTemplatesResponseSchema>

export const ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(JobSchema).annotate({ description: 'List of jobs in the specified region.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of regions that could not be reached.',
    }),
  ),
}).annotate({ description: 'Response message for `TranscoderService.ListJobs`.' })

export type ListJobsResponse = Schema.Schema.Type<typeof ListJobsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobTemplateSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowMissing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ParentJobTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobTemplatesResponseSchema),
})

export const postV1ParentJobTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      jobTemplateId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobTemplateSchema),
  response: Schema.toStandardSchemaV1(JobTemplateSchema),
})

export const getV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})
