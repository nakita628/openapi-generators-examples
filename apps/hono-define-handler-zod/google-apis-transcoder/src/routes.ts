import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdBreakSchema = z
  .object({
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Ad break.' })

export type AdBreak = z.infer<typeof AdBreakSchema>

export const AnimationEndSchema = z
  .object({
    startTimeOffset: z
      .string()
      .meta({ description: 'The time to end overlay object, in seconds. Default: 0' })
      .exactOptional(),
  })
  .meta({
    description:
      'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
  })

export type AnimationEnd = z.infer<typeof AnimationEndSchema>

export const NormalizedCoordinateSchema = z
  .object({
    x: z.number().meta({ description: 'Normalized x coordinate.' }).exactOptional(),
    y: z.number().meta({ description: 'Normalized y coordinate.' }).exactOptional(),
  })
  .meta({ description: '2D normalized coordinates. Default: `{0.0, 0.0}`' })

export type NormalizedCoordinate = z.infer<typeof NormalizedCoordinateSchema>

export const AnimationFadeSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
      })
      .exactOptional(),
    fadeType: z
      .enum(['FADE_TYPE_UNSPECIFIED', 'FADE_IN', 'FADE_OUT'])
      .meta({ description: 'Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.' })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({ description: 'The time to start the fade animation, in seconds. Default: 0' })
      .exactOptional(),
    xy: NormalizedCoordinateSchema.meta({
      description:
        'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
    }).exactOptional(),
  })
  .meta({ description: 'Display overlay object with fade animation.' })

export type AnimationFade = z.infer<typeof AnimationFadeSchema>

export const AnimationStaticSchema = z
  .object({
    startTimeOffset: z
      .string()
      .meta({
        description: 'The time to start displaying the overlay object, in seconds. Default: 0',
      })
      .exactOptional(),
    xy: NormalizedCoordinateSchema.meta({
      description:
        'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
    }).exactOptional(),
  })
  .meta({ description: 'Display static overlay object.' })

export type AnimationStatic = z.infer<typeof AnimationStaticSchema>

export const AnimationSchema = z
  .object({
    animationEnd: AnimationEndSchema.meta({
      description: 'End previous animation.',
    }).exactOptional(),
    animationFade: AnimationFadeSchema.meta({
      description: 'Display overlay object with fade animation.',
    }).exactOptional(),
    animationStatic: AnimationStaticSchema.meta({
      description: 'Display static overlay object.',
    }).exactOptional(),
  })
  .meta({ description: 'Animation types.' })

export type Animation = z.infer<typeof AnimationSchema>

export const AudioSchema = z
  .object({
    highBoost: z
      .boolean()
      .meta({
        description:
          'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
      })
      .exactOptional(),
    lowBoost: z
      .boolean()
      .meta({
        description:
          'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
      })
      .exactOptional(),
    lufs: z
      .number()
      .meta({
        description:
          'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
      })
      .exactOptional(),
  })
  .meta({ description: 'Audio preprocessing configuration.' })

export type Audio = z.infer<typeof AudioSchema>

export const AudioMappingSchema = z
  .object({
    atomKey: z
      .string()
      .meta({
        description:
          'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
      })
      .exactOptional(),
    gainDb: z
      .number()
      .meta({
        description:
          'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
      })
      .exactOptional(),
    inputChannel: z
      .int32()
      .meta({
        description: 'Required. The zero-based index of the channel in the input audio stream.',
      })
      .exactOptional(),
    inputKey: z
      .string()
      .meta({ description: 'Required. The `Input.key` that identifies the input file.' })
      .exactOptional(),
    inputTrack: z
      .int32()
      .meta({ description: 'Required. The zero-based index of the track in the input file.' })
      .exactOptional(),
    outputChannel: z
      .int32()
      .meta({
        description: 'Required. The zero-based index of the channel in the output audio stream.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.' })

export type AudioMapping = z.infer<typeof AudioMappingSchema>

export const AudioStreamSchema = z
  .object({
    bitrateBps: z
      .int32()
      .meta({
        description:
          'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
      })
      .exactOptional(),
    channelCount: z
      .int32()
      .meta({ description: 'Number of audio channels. Must be between 1 and 6. The default is 2.' })
      .exactOptional(),
    channelLayout: z
      .array(z.string())
      .meta({
        description:
          'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
      })
      .exactOptional(),
    codec: z
      .string()
      .meta({
        description:
          'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      })
      .exactOptional(),
    mapping: z
      .array(AudioMappingSchema)
      .meta({
        description: 'The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.',
      })
      .exactOptional(),
    sampleRateHertz: z
      .int32()
      .meta({ description: 'The audio sample rate in Hertz. The default is 48000 Hertz.' })
      .exactOptional(),
  })
  .meta({ description: 'Audio stream resource.' })

export type AudioStream = z.infer<typeof AudioStreamSchema>

export const BwdifConfigSchema = z
  .object({
    deinterlaceAllFrames: z
      .boolean()
      .meta({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      })
      .exactOptional(),
    parity: z
      .string()
      .meta({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      })
      .exactOptional(),
  })
  .meta({ description: 'Bob Weaver Deinterlacing Filter Configuration.' })

export type BwdifConfig = z.infer<typeof BwdifConfigSchema>

export const ColorSchema = z
  .object({
    brightness: z
      .number()
      .meta({
        description:
          'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
      })
      .exactOptional(),
    contrast: z
      .number()
      .meta({
        description:
          'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
      })
      .exactOptional(),
    saturation: z
      .number()
      .meta({
        description:
          'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Color preprocessing configuration. **Note:** This configuration is not supported.',
  })

export type Color = z.infer<typeof ColorSchema>

export const CropSchema = z
  .object({
    bottomPixels: z
      .int32()
      .meta({ description: 'The number of pixels to crop from the bottom. The default is 0.' })
      .exactOptional(),
    leftPixels: z
      .int32()
      .meta({ description: 'The number of pixels to crop from the left. The default is 0.' })
      .exactOptional(),
    rightPixels: z
      .int32()
      .meta({ description: 'The number of pixels to crop from the right. The default is 0.' })
      .exactOptional(),
    topPixels: z
      .int32()
      .meta({ description: 'The number of pixels to crop from the top. The default is 0.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
  })

export type Crop = z.infer<typeof CropSchema>

export const DeblockSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Enable deblocker. The default is `false`.' })
      .exactOptional(),
    strength: z
      .number()
      .meta({
        description:
          'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deblock preprocessing configuration. **Note:** This configuration is not supported.',
  })

export type Deblock = z.infer<typeof DeblockSchema>

export const YadifConfigSchema = z
  .object({
    deinterlaceAllFrames: z
      .boolean()
      .meta({
        description:
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
      })
      .exactOptional(),
    disableSpatialInterlacing: z
      .boolean()
      .meta({ description: 'Disable spacial interlacing. The default is `false`.' })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description:
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
      })
      .exactOptional(),
    parity: z
      .string()
      .meta({
        description:
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
      })
      .exactOptional(),
  })
  .meta({ description: 'Yet Another Deinterlacing Filter Configuration.' })

export type YadifConfig = z.infer<typeof YadifConfigSchema>

export const DeinterlaceSchema = z
  .object({
    bwdif: BwdifConfigSchema.meta({
      description: 'Specifies the Bob Weaver Deinterlacing Filter Configuration.',
    }).exactOptional(),
    yadif: YadifConfigSchema.meta({
      description: 'Specifies the Yet Another Deinterlacing Filter Configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Deinterlace configuration for input video.' })

export type Deinterlace = z.infer<typeof DeinterlaceSchema>

export const DenoiseSchema = z
  .object({
    strength: z
      .number()
      .meta({
        description:
          'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
      })
      .exactOptional(),
    tune: z
      .string()
      .meta({
        description:
          'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Denoise preprocessing configuration. **Note:** This configuration is not supported.',
  })

export type Denoise = z.infer<typeof DenoiseSchema>

export const EditAtomSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
      })
      .exactOptional(),
    inputs: z
      .array(z.string())
      .meta({
        description:
          'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description: 'A unique key for this atom. Must be specified when using advanced mapping.',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Edit atom.' })

export type EditAtom = z.infer<typeof EditAtomSchema>

export const TextMappingSchema = z
  .object({
    atomKey: z
      .string()
      .meta({
        description:
          'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
      })
      .exactOptional(),
    inputKey: z
      .string()
      .meta({ description: 'Required. The `Input.key` that identifies the input file.' })
      .exactOptional(),
    inputTrack: z
      .int32()
      .meta({ description: 'Required. The zero-based index of the track in the input file.' })
      .exactOptional(),
  })
  .meta({ description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.' })

export type TextMapping = z.infer<typeof TextMappingSchema>

export const TextStreamSchema = z
  .object({
    codec: z
      .string()
      .meta({
        description:
          'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
      })
      .exactOptional(),
    mapping: z
      .array(TextMappingSchema)
      .meta({
        description: 'The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encoding of a text stream. For example, closed captions or subtitles.' })

export type TextStream = z.infer<typeof TextStreamSchema>

export const H264CodecSettingsSchema = z
  .object({
    allowOpenGop: z
      .boolean()
      .meta({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      })
      .exactOptional(),
    aqStrength: z
      .number()
      .meta({
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      })
      .exactOptional(),
    bFrameCount: z
      .int32()
      .meta({
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      })
      .exactOptional(),
    bPyramid: z
      .boolean()
      .meta({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      })
      .exactOptional(),
    bitrateBps: z
      .int32()
      .meta({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      })
      .exactOptional(),
    crfLevel: z
      .int32()
      .meta({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      })
      .exactOptional(),
    enableTwoPass: z
      .boolean()
      .meta({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      })
      .exactOptional(),
    entropyCoder: z
      .string()
      .meta({
        description:
          'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
      })
      .exactOptional(),
    frameRate: z
      .number()
      .meta({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      })
      .exactOptional(),
    gopDuration: z
      .string()
      .meta({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      })
      .exactOptional(),
    gopFrameCount: z
      .int32()
      .meta({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      })
      .exactOptional(),
    heightPixels: z
      .int32()
      .meta({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
    pixelFormat: z
      .string()
      .meta({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      })
      .exactOptional(),
    preset: z
      .string()
      .meta({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      })
      .exactOptional(),
    profile: z
      .string()
      .meta({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      })
      .exactOptional(),
    rateControlMode: z
      .string()
      .meta({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      })
      .exactOptional(),
    tune: z
      .string()
      .meta({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
      })
      .exactOptional(),
    vbvFullnessBits: z
      .int32()
      .meta({
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      })
      .exactOptional(),
    vbvSizeBits: z
      .int32()
      .meta({
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      })
      .exactOptional(),
    widthPixels: z
      .int32()
      .meta({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
  })
  .meta({ description: 'H264 codec settings.' })

export type H264CodecSettings = z.infer<typeof H264CodecSettingsSchema>

export const H265CodecSettingsSchema = z
  .object({
    allowOpenGop: z
      .boolean()
      .meta({
        description:
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
      })
      .exactOptional(),
    aqStrength: z
      .number()
      .meta({
        description:
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
      })
      .exactOptional(),
    bFrameCount: z
      .int32()
      .meta({
        description:
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
      })
      .exactOptional(),
    bPyramid: z
      .boolean()
      .meta({
        description:
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
      })
      .exactOptional(),
    bitrateBps: z
      .int32()
      .meta({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
      })
      .exactOptional(),
    crfLevel: z
      .int32()
      .meta({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
      })
      .exactOptional(),
    enableTwoPass: z
      .boolean()
      .meta({
        description:
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
      })
      .exactOptional(),
    frameRate: z
      .number()
      .meta({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      })
      .exactOptional(),
    gopDuration: z
      .string()
      .meta({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      })
      .exactOptional(),
    gopFrameCount: z
      .int32()
      .meta({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      })
      .exactOptional(),
    heightPixels: z
      .int32()
      .meta({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
    pixelFormat: z
      .string()
      .meta({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      })
      .exactOptional(),
    preset: z
      .string()
      .meta({
        description:
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      })
      .exactOptional(),
    profile: z
      .string()
      .meta({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      })
      .exactOptional(),
    rateControlMode: z
      .string()
      .meta({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
      })
      .exactOptional(),
    tune: z
      .string()
      .meta({
        description:
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
      })
      .exactOptional(),
    vbvFullnessBits: z
      .int32()
      .meta({
        description:
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
      })
      .exactOptional(),
    vbvSizeBits: z
      .int32()
      .meta({
        description:
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
      })
      .exactOptional(),
    widthPixels: z
      .int32()
      .meta({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
  })
  .meta({ description: 'H265 codec settings.' })

export type H265CodecSettings = z.infer<typeof H265CodecSettingsSchema>

export const Vp9CodecSettingsSchema = z
  .object({
    bitrateBps: z
      .int32()
      .meta({
        description:
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
      })
      .exactOptional(),
    crfLevel: z
      .int32()
      .meta({
        description:
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
      })
      .exactOptional(),
    frameRate: z
      .number()
      .meta({
        description:
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
      })
      .exactOptional(),
    gopDuration: z
      .string()
      .meta({
        description:
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
      })
      .exactOptional(),
    gopFrameCount: z
      .int32()
      .meta({
        description:
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
      })
      .exactOptional(),
    heightPixels: z
      .int32()
      .meta({
        description:
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
    pixelFormat: z
      .string()
      .meta({
        description:
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
      })
      .exactOptional(),
    profile: z
      .string()
      .meta({
        description:
          'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
      })
      .exactOptional(),
    rateControlMode: z
      .string()
      .meta({
        description:
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
      })
      .exactOptional(),
    widthPixels: z
      .int32()
      .meta({
        description:
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
  })
  .meta({ description: 'VP9 codec settings.' })

export type Vp9CodecSettings = z.infer<typeof Vp9CodecSettingsSchema>

export const VideoStreamSchema = z
  .object({
    h264: H264CodecSettingsSchema.meta({ description: 'H264 codec settings.' }).exactOptional(),
    h265: H265CodecSettingsSchema.meta({ description: 'H265 codec settings.' }).exactOptional(),
    vp9: Vp9CodecSettingsSchema.meta({ description: 'VP9 codec settings.' }).exactOptional(),
  })
  .meta({ description: 'Video stream resource.' })

export type VideoStream = z.infer<typeof VideoStreamSchema>

export const ElementaryStreamSchema = z
  .object({
    audioStream: AudioStreamSchema.meta({
      description: 'Encoding of an audio stream.',
    }).exactOptional(),
    key: z
      .string()
      .meta({ description: 'A unique key for this elementary stream.' })
      .exactOptional(),
    textStream: TextStreamSchema.meta({
      description: 'Encoding of a text stream. For example, closed captions or subtitles.',
    }).exactOptional(),
    videoStream: VideoStreamSchema.meta({
      description: 'Encoding of a video stream.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
  })

export type ElementaryStream = z.infer<typeof ElementaryStreamSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ImageSchema = z
  .object({
    alpha: z
      .number()
      .meta({
        description:
          'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
      })
      .exactOptional(),
    resolution: NormalizedCoordinateSchema.meta({
      description:
        'Normalized image resolution, based on output video resolution. Valid values: `0.0`–`1.0`. To respect the original image aspect ratio, set either `x` or `y` to `0.0`. To use the original image resolution, set both `x` and `y` to `0.0`.',
    }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Overlaid image.' })

export type Image = z.infer<typeof ImageSchema>

export const PadSchema = z
  .object({
    bottomPixels: z
      .int32()
      .meta({ description: 'The number of pixels to add to the bottom. The default is 0.' })
      .exactOptional(),
    leftPixels: z
      .int32()
      .meta({ description: 'The number of pixels to add to the left. The default is 0.' })
      .exactOptional(),
    rightPixels: z
      .int32()
      .meta({ description: 'The number of pixels to add to the right. The default is 0.' })
      .exactOptional(),
    topPixels: z
      .int32()
      .meta({ description: 'The number of pixels to add to the top. The default is 0.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
  })

export type Pad = z.infer<typeof PadSchema>

export const PreprocessingConfigSchema = z
  .object({
    audio: AudioSchema.meta({ description: 'Audio preprocessing configuration.' }).exactOptional(),
    color: ColorSchema.meta({ description: 'Color preprocessing configuration.' }).exactOptional(),
    crop: CropSchema.meta({
      description: 'Specify the video cropping configuration.',
    }).exactOptional(),
    deblock: DeblockSchema.meta({
      description: 'Deblock preprocessing configuration.',
    }).exactOptional(),
    deinterlace: DeinterlaceSchema.meta({
      description: 'Specify the video deinterlace configuration.',
    }).exactOptional(),
    denoise: DenoiseSchema.meta({
      description: 'Denoise preprocessing configuration.',
    }).exactOptional(),
    pad: PadSchema.meta({
      description: 'Specify the video pad filter configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Preprocessing configurations.' })

export type PreprocessingConfig = z.infer<typeof PreprocessingConfigSchema>

export const InputSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
      })
      .exactOptional(),
    preprocessingConfig: PreprocessingConfigSchema.meta({
      description: 'Preprocessing configurations.',
    }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input asset.' })

export type Input = z.infer<typeof InputSchema>

export const ManifestSchema = z
  .object({
    fileName: z
      .string()
      .meta({
        description:
          'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
      })
      .exactOptional(),
    muxStreams: z
      .array(z.string())
      .meta({
        description:
          'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
      })
      .exactOptional(),
    type: z
      .enum(['MANIFEST_TYPE_UNSPECIFIED', 'HLS', 'DASH'])
      .meta({ description: 'Required. Type of the manifest, can be `HLS` or `DASH`.' })
      .exactOptional(),
  })
  .meta({ description: 'Manifest configuration.' })

export type Manifest = z.infer<typeof ManifestSchema>

export const SegmentSettingsSchema = z
  .object({
    individualSegments: z
      .boolean()
      .meta({ description: 'Required. Create an individual segment file. The default is `false`.' })
      .exactOptional(),
    segmentDuration: z
      .string()
      .meta({
        description:
          'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Segment settings for `ts`, `fmp4` and `vtt`.' })

export type SegmentSettings = z.infer<typeof SegmentSettingsSchema>

export const MuxStreamSchema = z
  .object({
    container: z
      .string()
      .meta({
        description:
          'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
      })
      .exactOptional(),
    elementaryStreams: z
      .array(z.string())
      .meta({ description: 'List of `ElementaryStream.key`s multiplexed in this stream.' })
      .exactOptional(),
    fileName: z
      .string()
      .meta({
        description:
          'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
      })
      .exactOptional(),
    segmentSettings: SegmentSettingsSchema.meta({
      description: 'Segment settings for `ts`, `fmp4` and `vtt`.',
    }).exactOptional(),
  })
  .meta({ description: 'Multiplexing settings for output stream.' })

export type MuxStream = z.infer<typeof MuxStreamSchema>

export const OutputSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of output file(s) in a Cloud Storage bucket.' })

export type Output = z.infer<typeof OutputSchema>

export const OverlaySchema = z
  .object({
    animations: z
      .array(AnimationSchema)
      .meta({
        description:
          'List of Animations. The list should be chronological, without any time overlap.',
      })
      .exactOptional(),
    image: ImageSchema.meta({ description: 'Image overlay.' }).exactOptional(),
  })
  .meta({ description: 'Overlay configuration.' })

export type Overlay = z.infer<typeof OverlaySchema>

export const PubsubDestinationSchema = z
  .object({
    topic: z
      .string()
      .meta({
        description:
          'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Pub/Sub destination.' })

export type PubsubDestination = z.infer<typeof PubsubDestinationSchema>

export const SpriteSheetSchema = z
  .object({
    columnCount: z
      .int32()
      .meta({
        description:
          'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
      })
      .exactOptional(),
    endTimeOffset: z
      .string()
      .meta({
        description:
          'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
      })
      .exactOptional(),
    filePrefix: z
      .string()
      .meta({
        description:
          'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({ description: 'Format type. The default is `jpeg`. Supported formats: - `jpeg`' })
      .exactOptional(),
    interval: z
      .string()
      .meta({
        description:
          'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
      })
      .exactOptional(),
    quality: z
      .int32()
      .meta({
        description:
          'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
      })
      .exactOptional(),
    spriteHeightPixels: z
      .int32()
      .meta({
        description:
          'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
    spriteWidthPixels: z
      .int32()
      .meta({
        description:
          'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
      })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({
        description:
          'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Sprite sheet configuration.' })

export type SpriteSheet = z.infer<typeof SpriteSheetSchema>

export const JobConfigSchema = z
  .object({
    adBreaks: z
      .array(AdBreakSchema)
      .meta({
        description:
          'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
      })
      .exactOptional(),
    editList: z
      .array(EditAtomSchema)
      .meta({
        description:
          'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
      })
      .exactOptional(),
    elementaryStreams: z
      .array(ElementaryStreamSchema)
      .meta({ description: 'List of elementary streams.' })
      .exactOptional(),
    inputs: z
      .array(InputSchema)
      .meta({ description: 'List of input assets stored in Cloud Storage.' })
      .exactOptional(),
    manifests: z
      .array(ManifestSchema)
      .meta({ description: 'List of output manifests.' })
      .exactOptional(),
    muxStreams: z
      .array(MuxStreamSchema)
      .meta({ description: 'List of multiplexing settings for output streams.' })
      .exactOptional(),
    output: OutputSchema.meta({ description: 'Output configuration.' }).exactOptional(),
    overlays: z
      .array(OverlaySchema)
      .meta({ description: 'List of overlays on the output video, in descending Z-order.' })
      .exactOptional(),
    pubsubDestination: PubsubDestinationSchema.meta({
      description: 'Destination on Pub/Sub.',
    }).exactOptional(),
    spriteSheets: z
      .array(SpriteSheetSchema)
      .meta({
        description:
          'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Job configuration' })

export type JobConfig = z.infer<typeof JobConfigSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const JobSchema = z
  .object({
    config: JobConfigSchema.meta({
      description: 'The configuration for this job.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the job was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time the transcoding finished.', readOnly: true })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        'Output only. An error object that describes the reason for the failure. This property is always present when `state` is `FAILED`.',
      readOnly: true,
    }).exactOptional(),
    inputUri: z
      .string()
      .meta({
        description:
          'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels associated with this job. You can use these to organize and group your jobs.',
      })
      .exactOptional(),
    mode: z
      .enum(['PROCESSING_MODE_UNSPECIFIED', 'PROCESSING_MODE_INTERACTIVE', 'PROCESSING_MODE_BATCH'])
      .meta({
        description:
          'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({
        description:
          'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The time the transcoding started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'Output only. The current state of the job.', readOnly: true })
      .exactOptional(),
    templateId: z
      .string()
      .meta({
        description:
          'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
      })
      .exactOptional(),
    ttlAfterCompletionDays: z
      .int32()
      .meta({
        description:
          'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transcoding job resource.' })

export type Job = z.infer<typeof JobSchema>

export const JobTemplateSchema = z
  .object({
    config: JobConfigSchema.meta({
      description: 'The configuration for this template.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels associated with this job template. You can use these to organize and group your job templates.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transcoding job template resource.' })

export type JobTemplate = z.infer<typeof JobTemplateSchema>

export const ListJobTemplatesResponseSchema = z
  .object({
    jobTemplates: z
      .array(JobTemplateSchema)
      .meta({ description: 'List of job templates in the specified region.' })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'List of regions that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TranscoderService.ListJobTemplates`.' })

export type ListJobTemplatesResponse = z.infer<typeof ListJobTemplatesResponseSchema>

export const ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(JobSchema)
      .meta({ description: 'List of jobs in the specified region.' })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'List of regions that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TranscoderService.ListJobs`.' })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: JobTemplateSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1ParentJobTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobTemplatesResponseSchema,
})

export const postV1ParentJobTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    jobTemplateId: z.string().exactOptional(),
  }),
  json: JobTemplateSchema,
  response: JobTemplateSchema,
})

export const getV1ParentJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1ParentJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})
