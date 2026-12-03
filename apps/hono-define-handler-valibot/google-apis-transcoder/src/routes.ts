import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdBreakSchema = v.pipe(
  v.partial(
    v.object({
      startTimeOffset: v.pipe(
        v.string(),
        v.description(
          'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
        ),
      ),
    }),
  ),
  v.description('Ad break.'),
)

export type AdBreak = v.InferOutput<typeof AdBreakSchema>

export const AnimationEndSchema = v.pipe(
  v.partial(
    v.object({
      startTimeOffset: v.pipe(
        v.string(),
        v.description('The time to end overlay object, in seconds. Default: 0'),
      ),
    }),
  ),
  v.description(
    'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
  ),
)

export type AnimationEnd = v.InferOutput<typeof AnimationEndSchema>

export const NormalizedCoordinateSchema = v.pipe(
  v.partial(
    v.object({
      x: v.pipe(v.number(), v.description('Normalized x coordinate.')),
      y: v.pipe(v.number(), v.description('Normalized y coordinate.')),
    }),
  ),
  v.description('2D normalized coordinates. Default: `{0.0, 0.0}`'),
)

export type NormalizedCoordinate = v.InferOutput<typeof NormalizedCoordinateSchema>

export const AnimationFadeSchema = v.pipe(
  v.partial(
    v.object({
      endTimeOffset: v.pipe(
        v.string(),
        v.description(
          'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
        ),
      ),
      fadeType: v.pipe(
        v.picklist(['FADE_TYPE_UNSPECIFIED', 'FADE_IN', 'FADE_OUT']),
        v.description('Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.'),
      ),
      startTimeOffset: v.pipe(
        v.string(),
        v.description('The time to start the fade animation, in seconds. Default: 0'),
      ),
      xy: v.pipe(
        NormalizedCoordinateSchema,
        v.description(
          'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
        ),
      ),
    }),
  ),
  v.description('Display overlay object with fade animation.'),
)

export type AnimationFade = v.InferOutput<typeof AnimationFadeSchema>

export const AnimationStaticSchema = v.pipe(
  v.partial(
    v.object({
      startTimeOffset: v.pipe(
        v.string(),
        v.description('The time to start displaying the overlay object, in seconds. Default: 0'),
      ),
      xy: v.pipe(
        NormalizedCoordinateSchema,
        v.description(
          'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
        ),
      ),
    }),
  ),
  v.description('Display static overlay object.'),
)

export type AnimationStatic = v.InferOutput<typeof AnimationStaticSchema>

export const AnimationSchema = v.pipe(
  v.partial(
    v.object({
      animationEnd: v.pipe(AnimationEndSchema, v.description('End previous animation.')),
      animationFade: v.pipe(
        AnimationFadeSchema,
        v.description('Display overlay object with fade animation.'),
      ),
      animationStatic: v.pipe(
        AnimationStaticSchema,
        v.description('Display static overlay object.'),
      ),
    }),
  ),
  v.description('Animation types.'),
)

export type Animation = v.InferOutput<typeof AnimationSchema>

export const AudioSchema = v.pipe(
  v.partial(
    v.object({
      highBoost: v.pipe(
        v.boolean(),
        v.description(
          'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
        ),
      ),
      lowBoost: v.pipe(
        v.boolean(),
        v.description(
          'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
        ),
      ),
      lufs: v.pipe(
        v.number(),
        v.description(
          'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
        ),
      ),
    }),
  ),
  v.description('Audio preprocessing configuration.'),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const AudioMappingSchema = v.pipe(
  v.partial(
    v.object({
      atomKey: v.pipe(
        v.string(),
        v.description(
          'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
        ),
      ),
      gainDb: v.pipe(
        v.number(),
        v.description(
          'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
        ),
      ),
      inputChannel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The zero-based index of the channel in the input audio stream.'),
      ),
      inputKey: v.pipe(
        v.string(),
        v.description('Required. The `Input.key` that identifies the input file.'),
      ),
      inputTrack: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The zero-based index of the track in the input file.'),
      ),
      outputChannel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The zero-based index of the channel in the output audio stream.'),
      ),
    }),
  ),
  v.description('The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.'),
)

export type AudioMapping = v.InferOutput<typeof AudioMappingSchema>

export const AudioStreamSchema = v.pipe(
  v.partial(
    v.object({
      bitrateBps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
        ),
      ),
      channelCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of audio channels. Must be between 1 and 6. The default is 2.'),
      ),
      channelLayout: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
        ),
      ),
      codec: v.pipe(
        v.string(),
        v.description(
          'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
        ),
      ),
      mapping: v.pipe(
        v.array(AudioMappingSchema),
        v.description('The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.'),
      ),
      sampleRateHertz: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The audio sample rate in Hertz. The default is 48000 Hertz.'),
      ),
    }),
  ),
  v.description('Audio stream resource.'),
)

export type AudioStream = v.InferOutput<typeof AudioStreamSchema>

export const BwdifConfigSchema = v.pipe(
  v.partial(
    v.object({
      deinterlaceAllFrames: v.pipe(
        v.boolean(),
        v.description(
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
        ),
      ),
      mode: v.pipe(
        v.string(),
        v.description(
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
        ),
      ),
      parity: v.pipe(
        v.string(),
        v.description(
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
        ),
      ),
    }),
  ),
  v.description('Bob Weaver Deinterlacing Filter Configuration.'),
)

export type BwdifConfig = v.InferOutput<typeof BwdifConfigSchema>

export const ColorSchema = v.pipe(
  v.partial(
    v.object({
      brightness: v.pipe(
        v.number(),
        v.description(
          'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
        ),
      ),
      contrast: v.pipe(
        v.number(),
        v.description(
          'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
        ),
      ),
      saturation: v.pipe(
        v.number(),
        v.description(
          'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
        ),
      ),
    }),
  ),
  v.description(
    'Color preprocessing configuration. **Note:** This configuration is not supported.',
  ),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const CropSchema = v.pipe(
  v.partial(
    v.object({
      bottomPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to crop from the bottom. The default is 0.'),
      ),
      leftPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to crop from the left. The default is 0.'),
      ),
      rightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to crop from the right. The default is 0.'),
      ),
      topPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to crop from the top. The default is 0.'),
      ),
    }),
  ),
  v.description(
    'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
  ),
)

export type Crop = v.InferOutput<typeof CropSchema>

export const DeblockSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Enable deblocker. The default is `false`.')),
      strength: v.pipe(
        v.number(),
        v.description(
          'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
        ),
      ),
    }),
  ),
  v.description(
    'Deblock preprocessing configuration. **Note:** This configuration is not supported.',
  ),
)

export type Deblock = v.InferOutput<typeof DeblockSchema>

export const YadifConfigSchema = v.pipe(
  v.partial(
    v.object({
      deinterlaceAllFrames: v.pipe(
        v.boolean(),
        v.description(
          'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
        ),
      ),
      disableSpatialInterlacing: v.pipe(
        v.boolean(),
        v.description('Disable spacial interlacing. The default is `false`.'),
      ),
      mode: v.pipe(
        v.string(),
        v.description(
          'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
        ),
      ),
      parity: v.pipe(
        v.string(),
        v.description(
          'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
        ),
      ),
    }),
  ),
  v.description('Yet Another Deinterlacing Filter Configuration.'),
)

export type YadifConfig = v.InferOutput<typeof YadifConfigSchema>

export const DeinterlaceSchema = v.pipe(
  v.partial(
    v.object({
      bwdif: v.pipe(
        BwdifConfigSchema,
        v.description('Specifies the Bob Weaver Deinterlacing Filter Configuration.'),
      ),
      yadif: v.pipe(
        YadifConfigSchema,
        v.description('Specifies the Yet Another Deinterlacing Filter Configuration.'),
      ),
    }),
  ),
  v.description('Deinterlace configuration for input video.'),
)

export type Deinterlace = v.InferOutput<typeof DeinterlaceSchema>

export const DenoiseSchema = v.pipe(
  v.partial(
    v.object({
      strength: v.pipe(
        v.number(),
        v.description(
          'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
        ),
      ),
      tune: v.pipe(
        v.string(),
        v.description(
          'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
        ),
      ),
    }),
  ),
  v.description(
    'Denoise preprocessing configuration. **Note:** This configuration is not supported.',
  ),
)

export type Denoise = v.InferOutput<typeof DenoiseSchema>

export const EditAtomSchema = v.pipe(
  v.partial(
    v.object({
      endTimeOffset: v.pipe(
        v.string(),
        v.description(
          'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
        ),
      ),
      inputs: v.pipe(
        v.array(v.string()),
        v.description(
          'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description('A unique key for this atom. Must be specified when using advanced mapping.'),
      ),
      startTimeOffset: v.pipe(
        v.string(),
        v.description(
          'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
        ),
      ),
    }),
  ),
  v.description('Edit atom.'),
)

export type EditAtom = v.InferOutput<typeof EditAtomSchema>

export const TextMappingSchema = v.pipe(
  v.partial(
    v.object({
      atomKey: v.pipe(
        v.string(),
        v.description(
          'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
        ),
      ),
      inputKey: v.pipe(
        v.string(),
        v.description('Required. The `Input.key` that identifies the input file.'),
      ),
      inputTrack: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The zero-based index of the track in the input file.'),
      ),
    }),
  ),
  v.description('The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.'),
)

export type TextMapping = v.InferOutput<typeof TextMappingSchema>

export const TextStreamSchema = v.pipe(
  v.partial(
    v.object({
      codec: v.pipe(
        v.string(),
        v.description(
          'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
        ),
      ),
      mapping: v.pipe(
        v.array(TextMappingSchema),
        v.description('The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.'),
      ),
    }),
  ),
  v.description('Encoding of a text stream. For example, closed captions or subtitles.'),
)

export type TextStream = v.InferOutput<typeof TextStreamSchema>

export const H264CodecSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowOpenGop: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
        ),
      ),
      aqStrength: v.pipe(
        v.number(),
        v.description(
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
        ),
      ),
      bFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
        ),
      ),
      bPyramid: v.pipe(
        v.boolean(),
        v.description(
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
        ),
      ),
      bitrateBps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
        ),
      ),
      crfLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
        ),
      ),
      enableTwoPass: v.pipe(
        v.boolean(),
        v.description(
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
        ),
      ),
      entropyCoder: v.pipe(
        v.string(),
        v.description(
          'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
        ),
      ),
      frameRate: v.pipe(
        v.number(),
        v.description(
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
        ),
      ),
      gopDuration: v.pipe(
        v.string(),
        v.description(
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
        ),
      ),
      gopFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
        ),
      ),
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
      pixelFormat: v.pipe(
        v.string(),
        v.description(
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
        ),
      ),
      preset: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
        ),
      ),
      profile: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
        ),
      ),
      rateControlMode: v.pipe(
        v.string(),
        v.description(
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
        ),
      ),
      tune: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
        ),
      ),
      vbvFullnessBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
        ),
      ),
      vbvSizeBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
        ),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
    }),
  ),
  v.description('H264 codec settings.'),
)

export type H264CodecSettings = v.InferOutput<typeof H264CodecSettingsSchema>

export const H265CodecSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowOpenGop: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
        ),
      ),
      aqStrength: v.pipe(
        v.number(),
        v.description(
          'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
        ),
      ),
      bFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
        ),
      ),
      bPyramid: v.pipe(
        v.boolean(),
        v.description(
          'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
        ),
      ),
      bitrateBps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
        ),
      ),
      crfLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
        ),
      ),
      enableTwoPass: v.pipe(
        v.boolean(),
        v.description(
          'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
        ),
      ),
      frameRate: v.pipe(
        v.number(),
        v.description(
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
        ),
      ),
      gopDuration: v.pipe(
        v.string(),
        v.description(
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
        ),
      ),
      gopFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
        ),
      ),
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
      pixelFormat: v.pipe(
        v.string(),
        v.description(
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
        ),
      ),
      preset: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
        ),
      ),
      profile: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
        ),
      ),
      rateControlMode: v.pipe(
        v.string(),
        v.description(
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
        ),
      ),
      tune: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
        ),
      ),
      vbvFullnessBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
        ),
      ),
      vbvSizeBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
        ),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
    }),
  ),
  v.description('H265 codec settings.'),
)

export type H265CodecSettings = v.InferOutput<typeof H265CodecSettingsSchema>

export const Vp9CodecSettingsSchema = v.pipe(
  v.partial(
    v.object({
      bitrateBps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
        ),
      ),
      crfLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
        ),
      ),
      frameRate: v.pipe(
        v.number(),
        v.description(
          'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
        ),
      ),
      gopDuration: v.pipe(
        v.string(),
        v.description(
          'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
        ),
      ),
      gopFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Select the GOP size based on the specified frame count. Must be greater than zero.',
        ),
      ),
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
      pixelFormat: v.pipe(
        v.string(),
        v.description(
          'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
        ),
      ),
      profile: v.pipe(
        v.string(),
        v.description(
          'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
        ),
      ),
      rateControlMode: v.pipe(
        v.string(),
        v.description(
          'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
        ),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
    }),
  ),
  v.description('VP9 codec settings.'),
)

export type Vp9CodecSettings = v.InferOutput<typeof Vp9CodecSettingsSchema>

export const VideoStreamSchema = v.pipe(
  v.partial(
    v.object({
      h264: v.pipe(H264CodecSettingsSchema, v.description('H264 codec settings.')),
      h265: v.pipe(H265CodecSettingsSchema, v.description('H265 codec settings.')),
      vp9: v.pipe(Vp9CodecSettingsSchema, v.description('VP9 codec settings.')),
    }),
  ),
  v.description('Video stream resource.'),
)

export type VideoStream = v.InferOutput<typeof VideoStreamSchema>

export const ElementaryStreamSchema = v.pipe(
  v.partial(
    v.object({
      audioStream: v.pipe(AudioStreamSchema, v.description('Encoding of an audio stream.')),
      key: v.pipe(v.string(), v.description('A unique key for this elementary stream.')),
      textStream: v.pipe(
        TextStreamSchema,
        v.description('Encoding of a text stream. For example, closed captions or subtitles.'),
      ),
      videoStream: v.pipe(VideoStreamSchema, v.description('Encoding of a video stream.')),
    }),
  ),
  v.description(
    'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
  ),
)

export type ElementaryStream = v.InferOutput<typeof ElementaryStreamSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      alpha: v.pipe(
        v.number(),
        v.description(
          'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
        ),
      ),
      resolution: v.pipe(
        NormalizedCoordinateSchema,
        v.description(
          'Normalized image resolution, based on output video resolution. Valid values: `0.0`–`1.0`. To respect the original image aspect ratio, set either `x` or `y` to `0.0`. To use the original image resolution, set both `x` and `y` to `0.0`.',
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
        ),
      ),
    }),
  ),
  v.description('Overlaid image.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const PadSchema = v.pipe(
  v.partial(
    v.object({
      bottomPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to add to the bottom. The default is 0.'),
      ),
      leftPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to add to the left. The default is 0.'),
      ),
      rightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to add to the right. The default is 0.'),
      ),
      topPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of pixels to add to the top. The default is 0.'),
      ),
    }),
  ),
  v.description(
    'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
  ),
)

export type Pad = v.InferOutput<typeof PadSchema>

export const PreprocessingConfigSchema = v.pipe(
  v.partial(
    v.object({
      audio: v.pipe(AudioSchema, v.description('Audio preprocessing configuration.')),
      color: v.pipe(ColorSchema, v.description('Color preprocessing configuration.')),
      crop: v.pipe(CropSchema, v.description('Specify the video cropping configuration.')),
      deblock: v.pipe(DeblockSchema, v.description('Deblock preprocessing configuration.')),
      deinterlace: v.pipe(
        DeinterlaceSchema,
        v.description('Specify the video deinterlace configuration.'),
      ),
      denoise: v.pipe(DenoiseSchema, v.description('Denoise preprocessing configuration.')),
      pad: v.pipe(PadSchema, v.description('Specify the video pad filter configuration.')),
    }),
  ),
  v.description('Preprocessing configurations.'),
)

export type PreprocessingConfig = v.InferOutput<typeof PreprocessingConfigSchema>

export const InputSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
        ),
      ),
      preprocessingConfig: v.pipe(
        PreprocessingConfigSchema,
        v.description('Preprocessing configurations.'),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
        ),
      ),
    }),
  ),
  v.description('Input asset.'),
)

export type Input = v.InferOutput<typeof InputSchema>

export const ManifestSchema = v.pipe(
  v.partial(
    v.object({
      fileName: v.pipe(
        v.string(),
        v.description(
          'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
        ),
      ),
      muxStreams: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
        ),
      ),
      type: v.pipe(
        v.picklist(['MANIFEST_TYPE_UNSPECIFIED', 'HLS', 'DASH']),
        v.description('Required. Type of the manifest, can be `HLS` or `DASH`.'),
      ),
    }),
  ),
  v.description('Manifest configuration.'),
)

export type Manifest = v.InferOutput<typeof ManifestSchema>

export const SegmentSettingsSchema = v.pipe(
  v.partial(
    v.object({
      individualSegments: v.pipe(
        v.boolean(),
        v.description('Required. Create an individual segment file. The default is `false`.'),
      ),
      segmentDuration: v.pipe(
        v.string(),
        v.description(
          'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
        ),
      ),
    }),
  ),
  v.description('Segment settings for `ts`, `fmp4` and `vtt`.'),
)

export type SegmentSettings = v.InferOutput<typeof SegmentSettingsSchema>

export const MuxStreamSchema = v.pipe(
  v.partial(
    v.object({
      container: v.pipe(
        v.string(),
        v.description(
          'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
        ),
      ),
      elementaryStreams: v.pipe(
        v.array(v.string()),
        v.description('List of `ElementaryStream.key`s multiplexed in this stream.'),
      ),
      fileName: v.pipe(
        v.string(),
        v.description(
          'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
        ),
      ),
      segmentSettings: v.pipe(
        SegmentSettingsSchema,
        v.description('Segment settings for `ts`, `fmp4` and `vtt`.'),
      ),
    }),
  ),
  v.description('Multiplexing settings for output stream.'),
)

export type MuxStream = v.InferOutput<typeof MuxStreamSchema>

export const OutputSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
        ),
      ),
    }),
  ),
  v.description('Location of output file(s) in a Cloud Storage bucket.'),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const OverlaySchema = v.pipe(
  v.partial(
    v.object({
      animations: v.pipe(
        v.array(AnimationSchema),
        v.description(
          'List of Animations. The list should be chronological, without any time overlap.',
        ),
      ),
      image: v.pipe(ImageSchema, v.description('Image overlay.')),
    }),
  ),
  v.description('Overlay configuration.'),
)

export type Overlay = v.InferOutput<typeof OverlaySchema>

export const PubsubDestinationSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(
        v.string(),
        v.description(
          'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
        ),
      ),
    }),
  ),
  v.description('A Pub/Sub destination.'),
)

export type PubsubDestination = v.InferOutput<typeof PubsubDestinationSchema>

export const SpriteSheetSchema = v.pipe(
  v.partial(
    v.object({
      columnCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
        ),
      ),
      endTimeOffset: v.pipe(
        v.string(),
        v.description(
          'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
        ),
      ),
      filePrefix: v.pipe(
        v.string(),
        v.description(
          'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
        ),
      ),
      format: v.pipe(
        v.string(),
        v.description('Format type. The default is `jpeg`. Supported formats: - `jpeg`'),
      ),
      interval: v.pipe(
        v.string(),
        v.description(
          'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
        ),
      ),
      quality: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
        ),
      ),
      spriteHeightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
      spriteWidthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
        ),
      ),
      startTimeOffset: v.pipe(
        v.string(),
        v.description(
          'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
        ),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
        ),
      ),
    }),
  ),
  v.description('Sprite sheet configuration.'),
)

export type SpriteSheet = v.InferOutput<typeof SpriteSheetSchema>

export const JobConfigSchema = v.pipe(
  v.partial(
    v.object({
      adBreaks: v.pipe(
        v.array(AdBreakSchema),
        v.description(
          'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
        ),
      ),
      editList: v.pipe(
        v.array(EditAtomSchema),
        v.description(
          'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
        ),
      ),
      elementaryStreams: v.pipe(
        v.array(ElementaryStreamSchema),
        v.description('List of elementary streams.'),
      ),
      inputs: v.pipe(
        v.array(InputSchema),
        v.description('List of input assets stored in Cloud Storage.'),
      ),
      manifests: v.pipe(v.array(ManifestSchema), v.description('List of output manifests.')),
      muxStreams: v.pipe(
        v.array(MuxStreamSchema),
        v.description('List of multiplexing settings for output streams.'),
      ),
      output: v.pipe(OutputSchema, v.description('Output configuration.')),
      overlays: v.pipe(
        v.array(OverlaySchema),
        v.description('List of overlays on the output video, in descending Z-order.'),
      ),
      pubsubDestination: v.pipe(PubsubDestinationSchema, v.description('Destination on Pub/Sub.')),
      spriteSheets: v.pipe(
        v.array(SpriteSheetSchema),
        v.description(
          'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
        ),
      ),
    }),
  ),
  v.description('Job configuration'),
)

export type JobConfig = v.InferOutput<typeof JobConfigSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(JobConfigSchema, v.description('The configuration for this job.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the job was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the transcoding finished.'),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. An error object that describes the reason for the failure. This property is always present when `state` is `FAILED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inputUri: v.pipe(
        v.string(),
        v.description(
          'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The labels associated with this job. You can use these to organize and group your jobs.',
        ),
      ),
      mode: v.pipe(
        v.picklist([
          'PROCESSING_MODE_UNSPECIFIED',
          'PROCESSING_MODE_INTERACTIVE',
          'PROCESSING_MODE_BATCH',
        ]),
        v.description(
          'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
        ),
      ),
      outputUri: v.pipe(
        v.string(),
        v.description(
          'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The time the transcoding started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED']),
        v.description('Output only. The current state of the job.'),
        v.metadata({ readOnly: true }),
      ),
      templateId: v.pipe(
        v.string(),
        v.description(
          'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
        ),
      ),
      ttlAfterCompletionDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
        ),
      ),
    }),
  ),
  v.description('Transcoding job resource.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobTemplateSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(JobConfigSchema, v.description('The configuration for this template.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The labels associated with this job template. You can use these to organize and group your job templates.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
        ),
      ),
    }),
  ),
  v.description('Transcoding job template resource.'),
)

export type JobTemplate = v.InferOutput<typeof JobTemplateSchema>

export const ListJobTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobTemplates: v.pipe(
        v.array(JobTemplateSchema),
        v.description('List of job templates in the specified region.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The pagination token.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('List of regions that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for `TranscoderService.ListJobTemplates`.'),
)

export type ListJobTemplatesResponse = v.InferOutput<typeof ListJobTemplatesResponseSchema>

export const ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.pipe(v.array(JobSchema), v.description('List of jobs in the specified region.')),
      nextPageToken: v.pipe(v.string(), v.description('The pagination token.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('List of regions that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for `TranscoderService.ListJobs`.'),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: JobTemplateSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmptySchema,
})

export const getV1ParentJobTemplatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListJobTemplatesResponseSchema,
})

export const postV1ParentJobTemplatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      jobTemplateId: v.string(),
    }),
  ),
  json: JobTemplateSchema,
  response: JobTemplateSchema,
})

export const getV1ParentJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postV1ParentJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})
