import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdBreakSchema = type({
  'startTimeOffset?': type('string').describe(
    'Start time in seconds for the ad break, relative to the output file timeline. The default is `0s`.',
  ),
}).describe('Ad break.')

export type AdBreak = typeof AdBreakSchema.infer

export const AnimationEndSchema = type({
  'startTimeOffset?': type('string').describe(
    'The time to end overlay object, in seconds. Default: 0',
  ),
}).describe(
  'End previous overlay animation from the video. Without AnimationEnd, the overlay object will keep the state of previous animation until the end of the video.',
)

export type AnimationEnd = typeof AnimationEndSchema.infer

export const NormalizedCoordinateSchema = type({
  'x?': type('number').describe('Normalized x coordinate.'),
  'y?': type('number').describe('Normalized y coordinate.'),
}).describe('2D normalized coordinates. Default: `{0.0, 0.0}`')

export type NormalizedCoordinate = typeof NormalizedCoordinateSchema.infer

export const AnimationFadeSchema = type({
  'endTimeOffset?': type('string').describe(
    'The time to end the fade animation, in seconds. Default: `start_time_offset` + 1s',
  ),
  'fadeType?': type("'FADE_TYPE_UNSPECIFIED' | 'FADE_IN' | 'FADE_OUT'").describe(
    'Required. Type of fade animation: `FADE_IN` or `FADE_OUT`.',
  ),
  'startTimeOffset?': type('string').describe(
    'The time to start the fade animation, in seconds. Default: 0',
  ),
  'xy?': NormalizedCoordinateSchema.describe(
    'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
  ),
}).describe('Display overlay object with fade animation.')

export type AnimationFade = typeof AnimationFadeSchema.infer

export const AnimationStaticSchema = type({
  'startTimeOffset?': type('string').describe(
    'The time to start displaying the overlay object, in seconds. Default: 0',
  ),
  'xy?': NormalizedCoordinateSchema.describe(
    'Normalized coordinates based on output video resolution. Valid values: `0.0`–`1.0`. `xy` is the upper-left coordinate of the overlay object. For example, use the x and y coordinates {0,0} to position the top-left corner of the overlay animation in the top-left corner of the output video.',
  ),
}).describe('Display static overlay object.')

export type AnimationStatic = typeof AnimationStaticSchema.infer

export const AnimationSchema = type({
  'animationEnd?': AnimationEndSchema.describe('End previous animation.'),
  'animationFade?': AnimationFadeSchema.describe('Display overlay object with fade animation.'),
  'animationStatic?': AnimationStaticSchema.describe('Display static overlay object.'),
}).describe('Animation types.')

export type Animation = typeof AnimationSchema.infer

export const AudioSchema = type({
  'highBoost?': type('boolean').describe(
    'Enable boosting high frequency components. The default is `false`. **Note:** This field is not supported.',
  ),
  'lowBoost?': type('boolean').describe(
    'Enable boosting low frequency components. The default is `false`. **Note:** This field is not supported.',
  ),
  'lufs?': type('number').describe(
    'Specify audio loudness normalization in loudness units relative to full scale (LUFS). Enter a value between -24 and 0 (the default), where: * -24 is the Advanced Television Systems Committee (ATSC A/85) standard * -23 is the EU R128 broadcast standard * -19 is the prior standard for online mono audio * -18 is the ReplayGain standard * -16 is the prior standard for stereo audio * -14 is the new online audio standard recommended by Spotify, as well as Amazon Echo * 0 disables normalization',
  ),
}).describe('Audio preprocessing configuration.')

export type Audio = typeof AudioSchema.infer

export const AudioMappingSchema = type({
  'atomKey?': type('string').describe(
    'Required. The `EditAtom.key` that references the atom with audio inputs in the `Job.edit_list`.',
  ),
  'gainDb?': type('number').describe(
    'Audio volume control in dB. Negative values decrease volume, positive values increase. The default is 0.',
  ),
  'inputChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The zero-based index of the channel in the input audio stream.',
  ),
  'inputKey?': type('string').describe('Required. The `Input.key` that identifies the input file.'),
  'inputTrack?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The zero-based index of the track in the input file.',
  ),
  'outputChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The zero-based index of the channel in the output audio stream.',
  ),
}).describe('The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.')

export type AudioMapping = typeof AudioMappingSchema.infer

export const AudioStreamSchema = type({
  'bitrateBps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Audio bitrate in bits per second. Must be between 1 and 10,000,000.',
  ),
  'channelCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of audio channels. Must be between 1 and 6. The default is 2.',
  ),
  'channelLayout?': type('string[]').describe(
    'A list of channel names specifying layout of the audio channels. This only affects the metadata embedded in the container headers, if supported by the specified format. The default is `["fl", "fr"]`. Supported channel names: - `fl` - Front left channel - `fr` - Front right channel - `sl` - Side left channel - `sr` - Side right channel - `fc` - Front center channel - `lfe` - Low frequency',
  ),
  'codec?': type('string').describe(
    'The codec for this audio stream. The default is `aac`. Supported audio codecs: - `aac` - `aac-he` - `aac-he-v2` - `mp3` - `ac3` - `eac3`',
  ),
  'displayName?': type('string').describe(
    'The name for this particular audio stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
  ),
  'mapping?': type(AudioMappingSchema)
    .array()
    .describe('The mapping for the `Job.edit_list` atoms with audio `EditAtom.inputs`.'),
  'sampleRateHertz?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The audio sample rate in Hertz. The default is 48000 Hertz.',
  ),
}).describe('Audio stream resource.')

export type AudioStream = typeof AudioStreamSchema.infer

export const BwdifConfigSchema = type({
  'deinterlaceAllFrames?': type('boolean').describe(
    'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
  ),
  'mode?': type('string').describe(
    'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
  ),
  'parity?': type('string').describe(
    'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
  ),
}).describe('Bob Weaver Deinterlacing Filter Configuration.')

export type BwdifConfig = typeof BwdifConfigSchema.infer

export const ColorSchema = type({
  'brightness?': type('number').describe(
    'Control brightness of the video. Enter a value between -1 and 1, where -1 is minimum brightness and 1 is maximum brightness. 0 is no change. The default is 0.',
  ),
  'contrast?': type('number').describe(
    'Control black and white contrast of the video. Enter a value between -1 and 1, where -1 is minimum contrast and 1 is maximum contrast. 0 is no change. The default is 0.',
  ),
  'saturation?': type('number').describe(
    'Control color saturation of the video. Enter a value between -1 and 1, where -1 is fully desaturated and 1 is maximum saturation. 0 is no change. The default is 0.',
  ),
}).describe('Color preprocessing configuration. **Note:** This configuration is not supported.')

export type Color = typeof ColorSchema.infer

export const CropSchema = type({
  'bottomPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to crop from the bottom. The default is 0.',
  ),
  'leftPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to crop from the left. The default is 0.',
  ),
  'rightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to crop from the right. The default is 0.',
  ),
  'topPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to crop from the top. The default is 0.',
  ),
}).describe(
  'Video cropping configuration for the input video. The cropped input video is scaled to match the output resolution.',
)

export type Crop = typeof CropSchema.infer

export const DeblockSchema = type({
  'enabled?': type('boolean').describe('Enable deblocker. The default is `false`.'),
  'strength?': type('number').describe(
    'Set strength of the deblocker. Enter a value between 0 and 1. The higher the value, the stronger the block removal. 0 is no deblocking. The default is 0.',
  ),
}).describe('Deblock preprocessing configuration. **Note:** This configuration is not supported.')

export type Deblock = typeof DeblockSchema.infer

export const YadifConfigSchema = type({
  'deinterlaceAllFrames?': type('boolean').describe(
    'Deinterlace all frames rather than just the frames identified as interlaced. The default is `false`.',
  ),
  'disableSpatialInterlacing?': type('boolean').describe(
    'Disable spacial interlacing. The default is `false`.',
  ),
  'mode?': type('string').describe(
    'Specifies the deinterlacing mode to adopt. The default is `send_frame`. Supported values: - `send_frame`: Output one frame for each frame - `send_field`: Output one frame for each field',
  ),
  'parity?': type('string').describe(
    'The picture field parity assumed for the input interlaced video. The default is `auto`. Supported values: - `tff`: Assume the top field is first - `bff`: Assume the bottom field is first - `auto`: Enable automatic detection of field parity',
  ),
}).describe('Yet Another Deinterlacing Filter Configuration.')

export type YadifConfig = typeof YadifConfigSchema.infer

export const DeinterlaceSchema = type({
  'bwdif?': BwdifConfigSchema.describe(
    'Specifies the Bob Weaver Deinterlacing Filter Configuration.',
  ),
  'yadif?': YadifConfigSchema.describe(
    'Specifies the Yet Another Deinterlacing Filter Configuration.',
  ),
}).describe('Deinterlace configuration for input video.')

export type Deinterlace = typeof DeinterlaceSchema.infer

export const DenoiseSchema = type({
  'strength?': type('number').describe(
    'Set strength of the denoise. Enter a value between 0 and 1. The higher the value, the smoother the image. 0 is no denoising. The default is 0.',
  ),
  'tune?': type('string').describe(
    'Set the denoiser mode. The default is `standard`. Supported denoiser modes: - `standard` - `grain`',
  ),
}).describe('Denoise preprocessing configuration. **Note:** This configuration is not supported.')

export type Denoise = typeof DenoiseSchema.infer

export const EditAtomSchema = type({
  'endTimeOffset?': type('string').describe(
    'End time in seconds for the atom, relative to the input file timeline. When `end_time_offset` is not specified, the `inputs` are used until the end of the atom.',
  ),
  'inputs?': type('string[]').describe(
    'List of `Input.key`s identifying files that should be used in this atom. The listed `inputs` must have the same timeline.',
  ),
  'key?': type('string').describe(
    'A unique key for this atom. Must be specified when using advanced mapping.',
  ),
  'startTimeOffset?': type('string').describe(
    'Start time in seconds for the atom, relative to the input file timeline. The default is `0s`.',
  ),
}).describe('Edit atom.')

export type EditAtom = typeof EditAtomSchema.infer

export const TextMappingSchema = type({
  'atomKey?': type('string').describe(
    'Required. The `EditAtom.key` that references atom with text inputs in the `Job.edit_list`.',
  ),
  'inputKey?': type('string').describe('Required. The `Input.key` that identifies the input file.'),
  'inputTrack?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The zero-based index of the track in the input file.',
  ),
}).describe('The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.')

export type TextMapping = typeof TextMappingSchema.infer

export const TextStreamSchema = type({
  'codec?': type('string').describe(
    'The codec for this text stream. The default is `webvtt`. Supported text codecs: - `srt` - `ttml` - `cea608` - `cea708` - `webvtt`',
  ),
  'displayName?': type('string').describe(
    'The name for this particular text stream that will be added to the HLS/DASH manifest. Not supported in MP4 files.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier. Not supported in MP4 files.',
  ),
  'mapping?': type(TextMappingSchema)
    .array()
    .describe('The mapping for the `Job.edit_list` atoms with text `EditAtom.inputs`.'),
}).describe('Encoding of a text stream. For example, closed captions or subtitles.')

export type TextStream = typeof TextStreamSchema.infer

export const H264CodecSettingsSchema = type({
  'allowOpenGop?': type('boolean').describe(
    'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
  ),
  'aqStrength?': type('number').describe(
    'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
  ),
  'bFrameCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
  ),
  'bPyramid?': type('boolean').describe(
    'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
  ),
  'bitrateBps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
  ),
  'crfLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
  ),
  'enableTwoPass?': type('boolean').describe(
    'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
  ),
  'entropyCoder?': type('string').describe(
    'The entropy coder to use. The default is `cabac`. Supported entropy coders: - `cavlc` - `cabac`',
  ),
  'frameRate?': type('number').describe(
    'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
  ),
  'gopDuration?': type('string').describe(
    'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
  ),
  'gopFrameCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Select the GOP size based on the specified frame count. Must be greater than zero.',
  ),
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
  'pixelFormat?': type('string').describe(
    'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
  ),
  'preset?': type('string').describe(
    'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Preset). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
  ),
  'profile?': type('string').describe(
    'Enforces the specified codec profile. The following profiles are supported: * `baseline` * `main` * `high` (default) The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
  ),
  'rateControlMode?': type('string').describe(
    'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
  ),
  'tune?': type('string').describe(
    'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.264#Tune). Note that certain values for this field may cause the transcoder to override other fields you set in the `H264CodecSettings` message.',
  ),
  'vbvFullnessBits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
  ),
  'vbvSizeBits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
}).describe('H264 codec settings.')

export type H264CodecSettings = typeof H264CodecSettingsSchema.infer

export const H265CodecSettingsSchema = type({
  'allowOpenGop?': type('boolean').describe(
    'Specifies whether an open Group of Pictures (GOP) structure should be allowed or not. The default is `false`.',
  ),
  'aqStrength?': type('number').describe(
    'Specify the intensity of the adaptive quantizer (AQ). Must be between 0 and 1, where 0 disables the quantizer and 1 maximizes the quantizer. A higher value equals a lower bitrate but smoother image. The default is 0.',
  ),
  'bFrameCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of consecutive B-frames. Must be greater than or equal to zero. Must be less than `VideoStream.gop_frame_count` if set. The default is 0.',
  ),
  'bPyramid?': type('boolean').describe(
    'Allow B-pyramid for reference frame selection. This may not be supported on all decoders. The default is `false`.',
  ),
  'bitrateBps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 800,000,000.',
  ),
  'crfLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21.',
  ),
  'enableTwoPass?': type('boolean').describe(
    'Use two-pass encoding strategy to achieve better video quality. `VideoStream.rate_control_mode` must be `vbr`. The default is `false`.',
  ),
  'frameRate?': type('number').describe(
    'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
  ),
  'gopDuration?': type('string').describe(
    'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
  ),
  'gopFrameCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Select the GOP size based on the specified frame count. Must be greater than zero.',
  ),
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
  'pixelFormat?': type('string').describe(
    'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
  ),
  'preset?': type('string').describe(
    'Enforces the specified codec preset. The default is `veryfast`. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
  ),
  'profile?': type('string').describe(
    'Enforces the specified codec profile. The following profiles are supported: * 8-bit profiles * `main` (default) * `main-intra` * `mainstillpicture` * 10-bit profiles * `main10` (default) * `main10-intra` * `main422-10` * `main422-10-intra` * `main444-10` * `main444-10-intra` * 12-bit profiles * `main12` (default) * `main12-intra` * `main422-12` * `main422-12-intra` * `main444-12` * `main444-12-intra` The available options are [FFmpeg-compatible](https://x265.readthedocs.io/). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
  ),
  'rateControlMode?': type('string').describe(
    'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate - `crf` - constant rate factor',
  ),
  'tune?': type('string').describe(
    'Enforces the specified codec tune. The available options are [FFmpeg-compatible](https://trac.ffmpeg.org/wiki/Encode/H.265). Note that certain values for this field may cause the transcoder to override other fields you set in the `H265CodecSettings` message.',
  ),
  'vbvFullnessBits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Initial fullness of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to 90% of `VideoStream.vbv_size_bits`.',
  ),
  'vbvSizeBits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of the Video Buffering Verifier (VBV) buffer in bits. Must be greater than zero. The default is equal to `VideoStream.bitrate_bps`.',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
}).describe('H265 codec settings.')

export type H265CodecSettings = typeof H265CodecSettingsSchema.infer

export const Vp9CodecSettingsSchema = type({
  'bitrateBps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The video bitrate in bits per second. The minimum value is 1,000. The maximum value is 480,000,000.',
  ),
  'crfLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Target CRF level. Must be between 10 and 36, where 10 is the highest quality and 36 is the most efficient compression. The default is 21. **Note:** This field is not supported.',
  ),
  'frameRate?': type('number').describe(
    'Required. The target video frame rate in frames per second (FPS). Must be less than or equal to 120. Will default to the input frame rate if larger than the input frame rate. The API will generate an output FPS that is divisible by the input FPS, and smaller or equal to the target FPS. See [Calculating frame rate](https://cloud.google.com/transcoder/docs/concepts/frame-rate) for more information.',
  ),
  'gopDuration?': type('string').describe(
    'Select the GOP size based on the specified duration. The default is `3s`. Note that `gopDuration` must be less than or equal to [`segmentDuration`](#SegmentSettings), and [`segmentDuration`](#SegmentSettings) must be divisible by `gopDuration`.',
  ),
  'gopFrameCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Select the GOP size based on the specified frame count. Must be greater than zero.',
  ),
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video in pixels. Must be an even integer. When not specified, the height is adjusted to match the specified width and input aspect ratio. If both are omitted, the input height is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
  'pixelFormat?': type('string').describe(
    'Pixel format to use. The default is `yuv420p`. Supported pixel formats: - `yuv420p` pixel format - `yuv422p` pixel format - `yuv444p` pixel format - `yuv420p10` 10-bit HDR pixel format - `yuv422p10` 10-bit HDR pixel format - `yuv444p10` 10-bit HDR pixel format - `yuv420p12` 12-bit HDR pixel format - `yuv422p12` 12-bit HDR pixel format - `yuv444p12` 12-bit HDR pixel format',
  ),
  'profile?': type('string').describe(
    'Enforces the specified codec profile. The following profiles are supported: * `profile0` (default) * `profile1` * `profile2` * `profile3` The available options are [WebM-compatible](https://www.webmproject.org/vp9/profiles/). Note that certain values for this field may cause the transcoder to override other fields you set in the `Vp9CodecSettings` message.',
  ),
  'rateControlMode?': type('string').describe(
    'Specify the `rate_control_mode`. The default is `vbr`. Supported rate control modes: - `vbr` - variable bitrate',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video in pixels. Must be an even integer. When not specified, the width is adjusted to match the specified height and input aspect ratio. If both are omitted, the input width is used. For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
}).describe('VP9 codec settings.')

export type Vp9CodecSettings = typeof Vp9CodecSettingsSchema.infer

export const VideoStreamSchema = type({
  'h264?': H264CodecSettingsSchema.describe('H264 codec settings.'),
  'h265?': H265CodecSettingsSchema.describe('H265 codec settings.'),
  'vp9?': Vp9CodecSettingsSchema.describe('VP9 codec settings.'),
}).describe('Video stream resource.')

export type VideoStream = typeof VideoStreamSchema.infer

export const ElementaryStreamSchema = type({
  'audioStream?': AudioStreamSchema.describe('Encoding of an audio stream.'),
  'key?': type('string').describe('A unique key for this elementary stream.'),
  'textStream?': TextStreamSchema.describe(
    'Encoding of a text stream. For example, closed captions or subtitles.',
  ),
  'videoStream?': VideoStreamSchema.describe('Encoding of a video stream.'),
}).describe(
  'Encoding of an input file such as an audio, video, or text track. Elementary streams must be packaged before mapping and sharing between different output formats.',
)

export type ElementaryStream = typeof ElementaryStreamSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ImageSchema = type({
  'alpha?': type('number').describe(
    'Target image opacity. Valid values are from `1.0` (solid, default) to `0.0` (transparent), exclusive. Set this to a value greater than `0.0`.',
  ),
  'resolution?': NormalizedCoordinateSchema.describe(
    'Normalized image resolution, based on output video resolution. Valid values: `0.0`–`1.0`. To respect the original image aspect ratio, set either `x` or `y` to `0.0`. To use the original image resolution, set both `x` and `y` to `0.0`.',
  ),
  'uri?': type('string').describe(
    'Required. URI of the image in Cloud Storage. For example, `gs://bucket/inputs/image.png`. Only PNG and JPEG images are supported.',
  ),
}).describe('Overlaid image.')

export type Image = typeof ImageSchema.infer

export const PadSchema = type({
  'bottomPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to add to the bottom. The default is 0.',
  ),
  'leftPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to add to the left. The default is 0.',
  ),
  'rightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to add to the right. The default is 0.',
  ),
  'topPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of pixels to add to the top. The default is 0.',
  ),
}).describe(
  'Pad filter configuration for the input video. The padded input video is scaled after padding with black to match the output resolution.',
)

export type Pad = typeof PadSchema.infer

export const PreprocessingConfigSchema = type({
  'audio?': AudioSchema.describe('Audio preprocessing configuration.'),
  'color?': ColorSchema.describe('Color preprocessing configuration.'),
  'crop?': CropSchema.describe('Specify the video cropping configuration.'),
  'deblock?': DeblockSchema.describe('Deblock preprocessing configuration.'),
  'deinterlace?': DeinterlaceSchema.describe('Specify the video deinterlace configuration.'),
  'denoise?': DenoiseSchema.describe('Denoise preprocessing configuration.'),
  'pad?': PadSchema.describe('Specify the video pad filter configuration.'),
}).describe('Preprocessing configurations.')

export type PreprocessingConfig = typeof PreprocessingConfigSchema.infer

export const InputSchema = type({
  'key?': type('string').describe(
    'A unique key for this input. Must be specified when using advanced mapping and edit lists.',
  ),
  'preprocessingConfig?': PreprocessingConfigSchema.describe('Preprocessing configurations.'),
  'uri?': type('string').describe(
    'URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). If empty, the value is populated from `Job.input_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
  ),
}).describe('Input asset.')

export type Input = typeof InputSchema.infer

export const ManifestSchema = type({
  'fileName?': type('string').describe(
    'The name of the generated file. The default is `manifest` with the extension suffix corresponding to the `Manifest.type`.',
  ),
  'muxStreams?': type('string[]').describe(
    'Required. List of user given `MuxStream.key`s that should appear in this manifest. When `Manifest.type` is `HLS`, a media manifest with name `MuxStream.key` and `.m3u8` extension is generated for each element of the `Manifest.mux_streams`.',
  ),
  'type?': type("'MANIFEST_TYPE_UNSPECIFIED' | 'HLS' | 'DASH'").describe(
    'Required. Type of the manifest, can be `HLS` or `DASH`.',
  ),
}).describe('Manifest configuration.')

export type Manifest = typeof ManifestSchema.infer

export const SegmentSettingsSchema = type({
  'individualSegments?': type('boolean').describe(
    'Required. Create an individual segment file. The default is `false`.',
  ),
  'segmentDuration?': type('string').describe(
    'Duration of the segments in seconds. The default is `6.0s`. Note that `segmentDuration` must be greater than or equal to [`gopDuration`](#videostream), and `segmentDuration` must be divisible by [`gopDuration`](#videostream).',
  ),
}).describe('Segment settings for `ts`, `fmp4` and `vtt`.')

export type SegmentSettings = typeof SegmentSettingsSchema.infer

export const MuxStreamSchema = type({
  'container?': type('string').describe(
    'The container format. The default is `mp4` Supported container formats: - `ts` - `fmp4`- the corresponding file extension is `.m4s` - `mp4` - `vtt` See also: [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats)',
  ),
  'elementaryStreams?': type('string[]').describe(
    'List of `ElementaryStream.key`s multiplexed in this stream.',
  ),
  'fileName?': type('string').describe(
    'The name of the generated file. The default is `MuxStream.key` with the extension suffix corresponding to the `MuxStream.container`. Individual segments also have an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `mux_stream0000000123.ts`.',
  ),
  'key?': type('string').describe(
    'A unique key for this multiplexed stream. HLS media manifests will be named `MuxStream.key` with the `.m3u8` extension suffix.',
  ),
  'segmentSettings?': SegmentSettingsSchema.describe(
    'Segment settings for `ts`, `fmp4` and `vtt`.',
  ),
}).describe('Multiplexing settings for output stream.')

export type MuxStream = typeof MuxStreamSchema.infer

export const OutputSchema = type({
  'uri?': type('string').describe(
    'URI for the output file(s). For example, `gs://my-bucket/outputs/`. If empty, the value is populated from `Job.output_uri`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
  ),
}).describe('Location of output file(s) in a Cloud Storage bucket.')

export type Output = typeof OutputSchema.infer

export const OverlaySchema = type({
  'animations?': type(AnimationSchema)
    .array()
    .describe('List of Animations. The list should be chronological, without any time overlap.'),
  'image?': ImageSchema.describe('Image overlay.'),
}).describe('Overlay configuration.')

export type Overlay = typeof OverlaySchema.infer

export const PubsubDestinationSchema = type({
  'topic?': type('string').describe(
    'The name of the Pub/Sub topic to publish job completion notification to. For example: `projects/{project}/topics/{topic}`.',
  ),
}).describe('A Pub/Sub destination.')

export type PubsubDestination = typeof PubsubDestinationSchema.infer

export const SpriteSheetSchema = type({
  'columnCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of sprites per row in a sprite sheet. The default is 0, which indicates no maximum limit.',
  ),
  'endTimeOffset?': type('string').describe(
    'End time in seconds, relative to the output file timeline. When `end_time_offset` is not specified, the sprites are generated until the end of the output file.',
  ),
  'filePrefix?': type('string').describe(
    'Required. File name prefix for the generated sprite sheets. Each sprite sheet has an incremental 10-digit zero-padded suffix starting from 0 before the extension, such as `sprite_sheet0000000123.jpeg`.',
  ),
  'format?': type('string').describe(
    'Format type. The default is `jpeg`. Supported formats: - `jpeg`',
  ),
  'interval?': type('string').describe(
    'Starting from `0s`, create sprites at regular intervals. Specify the interval value in seconds.',
  ),
  'quality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quality of the generated sprite sheet. Enter a value between 1 and 100, where 1 is the lowest quality and 100 is the highest quality. The default is 100. A high quality value corresponds to a low image data compression ratio.',
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of rows per sprite sheet. When the sprite sheet is full, a new sprite sheet is created. The default is 0, which indicates no maximum limit.',
  ),
  'spriteHeightPixels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The height of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_height_pixels field or the SpriteSheet.sprite_width_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the height, in pixels, per the horizontal ASR. The API calculates the width per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
  'spriteWidthPixels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The width of sprite in pixels. Must be an even integer. To preserve the source aspect ratio, set the SpriteSheet.sprite_width_pixels field or the SpriteSheet.sprite_height_pixels field, but not both (the API will automatically calculate the missing field). For portrait videos that contain horizontal ASR and rotation metadata, provide the width, in pixels, per the horizontal ASR. The API calculates the height per the horizontal ASR. The API detects any rotation metadata and swaps the requested height and width for the output.',
  ),
  'startTimeOffset?': type('string').describe(
    'Start time in seconds, relative to the output file timeline. Determines the first sprite to pick. The default is `0s`.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of sprites. Create the specified number of sprites distributed evenly across the timeline of the output media. The default is 100.',
  ),
}).describe('Sprite sheet configuration.')

export type SpriteSheet = typeof SpriteSheetSchema.infer

export const JobConfigSchema = type({
  'adBreaks?': type(AdBreakSchema)
    .array()
    .describe(
      'List of ad breaks. Specifies where to insert ad break tags in the output manifests.',
    ),
  'editList?': type(EditAtomSchema)
    .array()
    .describe(
      'List of `Edit atom`s. Defines the ultimate timeline of the resulting file or manifest.',
    ),
  'elementaryStreams?': type(ElementaryStreamSchema)
    .array()
    .describe('List of elementary streams.'),
  'inputs?': type(InputSchema).array().describe('List of input assets stored in Cloud Storage.'),
  'manifests?': type(ManifestSchema).array().describe('List of output manifests.'),
  'muxStreams?': type(MuxStreamSchema)
    .array()
    .describe('List of multiplexing settings for output streams.'),
  'output?': OutputSchema.describe('Output configuration.'),
  'overlays?': type(OverlaySchema)
    .array()
    .describe('List of overlays on the output video, in descending Z-order.'),
  'pubsubDestination?': PubsubDestinationSchema.describe('Destination on Pub/Sub.'),
  'spriteSheets?': type(SpriteSheetSchema)
    .array()
    .describe(
      'List of output sprite sheets. Spritesheets require at least one VideoStream in the Jobconfig.',
    ),
}).describe('Job configuration')

export type JobConfig = typeof JobConfigSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const JobSchema = type({
  'config?': JobConfigSchema.describe('The configuration for this job.'),
  'createTime?': type('string').describe('Output only. The time the job was created.'),
  'endTime?': type('string').describe('Output only. The time the transcoding finished.'),
  'error?': StatusSchema.describe(
    'Output only. An error object that describes the reason for the failure. This property is always present when `state` is `FAILED`.',
  ),
  'inputUri?': type('string').describe(
    'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this job. You can use these to organize and group your jobs.',
  ),
  'mode?': type(
    "'PROCESSING_MODE_UNSPECIFIED' | 'PROCESSING_MODE_INTERACTIVE' | 'PROCESSING_MODE_BATCH'",
  ).describe('The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.'),
  'name?': type('string').describe(
    'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
  ),
  'outputUri?': type('string').describe(
    'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
  ),
  'startTime?': type('string').describe('Output only. The time the transcoding started.'),
  'state?': type(
    "'PROCESSING_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'",
  ).describe('Output only. The current state of the job.'),
  'templateId?': type('string').describe(
    'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
  ),
  'ttlAfterCompletionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
  ),
}).describe('Transcoding job resource.')

export type Job = typeof JobSchema.infer

export const JobTemplateSchema = type({
  'config?': JobConfigSchema.describe('The configuration for this template.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this job template. You can use these to organize and group your job templates.',
  ),
  'name?': type('string').describe(
    'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
  ),
}).describe('Transcoding job template resource.')

export type JobTemplate = typeof JobTemplateSchema.infer

export const ListJobTemplatesResponseSchema = type({
  'jobTemplates?': type(JobTemplateSchema)
    .array()
    .describe('List of job templates in the specified region.'),
  'nextPageToken?': type('string').describe('The pagination token.'),
  'unreachable?': type('string[]').describe('List of regions that could not be reached.'),
}).describe('Response message for `TranscoderService.ListJobTemplates`.')

export type ListJobTemplatesResponse = typeof ListJobTemplatesResponseSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSchema).array().describe('List of jobs in the specified region.'),
  'nextPageToken?': type('string').describe('The pagination token.'),
  'unreachable?': type('string[]').describe('List of regions that could not be reached.'),
}).describe('Response message for `TranscoderService.ListJobs`.')

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobTemplateSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentJobTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobTemplatesResponseSchema['~standard'] },
})

export const postV1ParentJobTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'jobTemplateId?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobTemplateSchema['~standard'] },
  response: { '~standard': JobTemplateSchema['~standard'] },
})

export const getV1ParentJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1ParentJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})
