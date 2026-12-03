import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  deleteVideosActiveEncodings: t.procedure
    .input(
      type({
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosMergeVersions: t.procedure
    .input(
      type({
        ids: type('string.uuid[]').describe('Item id list. This allows multiple, comma delimited.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item the subtitle belongs to.'),
        Data: type('string').describe('Gets or sets the subtitle data.'),
        Format: type('string').describe('Gets or sets the subtitle format.'),
        IsForced: type('boolean').describe(
          'Gets or sets a value indicating whether the subtitle is forced.',
        ),
        Language: type('string').describe('Gets or sets the subtitle language.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The index of the subtitle file.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdStreamM3u8: t.procedure
    .input(
      type({
        itemId: type('string').describe('The video id.'),
        playlistId: type('string').describe('The playlist id.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer: t.procedure
    .input(
      type({
        itemId: type('string').describe('The item id.'),
        playlistId: type('string').describe('The playlist id.'),
        segmentId: type('string').describe('The segment id.'),
        segmentContainer: type('string').describe('The segment container.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHls1PlaylistIdSegmentIdContainer: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        playlistId: type('string').describe('The playlist id.'),
        segmentId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The segment id.',
        ),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment lenght.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdLiveM3u8: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe('The audio container.'),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment lenght.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max width.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max height.'),
        'enableSubtitlesInManifest?': type('boolean | null').describe(
          'Optional. Whether to enable subtitles in the manifest.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMainM3u8: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment length.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMasterM3u8: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment length.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        mediaSourceId: type('string').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
        'enableAdaptiveBitrateStreaming?': type('boolean').describe(
          'Enable adaptive bitrate streaming.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdMasterM3u8: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment length.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        mediaSourceId: type('string').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
        'enableAdaptiveBitrateStreaming?': type('boolean').describe(
          'Enable adaptive bitrate streaming.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment length.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStream: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment length.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamorphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        mediaSourceId: type('string').describe('The media source id.'),
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The subtitle stream index.',
        ),
        format: type('string').describe('The format of the returned subtitle.'),
        'endPositionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The end position of the subtitle in ticks.'),
        'copyTimestamps?': type('boolean').describe('Optional. Whether to copy the timestamps.'),
        'addVttTimeMap?': type('boolean').describe('Optional. Whether to add a VTT time map.'),
        'startPositionTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Optional. The start position of the subtitle in ticks.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The subtitle stream index.',
        ),
        mediaSourceId: type('string').describe('The media source id.'),
        segmentLength: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The subtitle segment length.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        mediaSourceId: type('string').describe('The media source id.'),
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The subtitle stream index.',
        ),
        startPositionTicks: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Optional. The start position of the subtitle in ticks.'),
        format: type('string').describe('The format of the returned subtitle.'),
        'endPositionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The end position of the subtitle in ticks.'),
        'copyTimestamps?': type('boolean').describe('Optional. Whether to copy the timestamps.'),
        'addVttTimeMap?': type('boolean').describe('Optional. Whether to add a VTT time map.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStreamContainer: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment lenght.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamporphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
        stream: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStreamContainer: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('boolean | null').describe(
          'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The segment lenght.'),
        'minSegments?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The minimum number of segments.'),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the video stream url.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether or not to allow copying of the audio stream url.',
        ),
        'breakOnNonKeyFrames?': type('boolean | null').describe(
          'Optional. Whether to break on non key frames.',
        ),
        'audioSampleRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        'maxAudioBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum audio bit depth.'),
        'audioBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
        ),
        'audioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a specific number of audio channels to encode to, e.g. 2.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'maxFramerate?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe(
            'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          ),
        'copyTimestamps?': type('boolean | null').describe(
          'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
        ),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed horizontal resolution of the encoded video.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The fixed vertical resolution of the encoded video.'),
        'videoBitRate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
        ),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional.'),
        'maxVideoBitDepth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum video bit depth.'),
        'requireAvc?': type('boolean | null').describe('Optional. Whether to require avc.'),
        'deInterlace?': type('boolean | null').describe(
          'Optional. Whether to deinterlace the video.',
        ),
        'requireNonAnamorphic?': type('boolean | null').describe(
          'Optional. Whether to require a non anamporphic stream.',
        ),
        'transcodingMaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of audio channels to transcode.'),
        'cpuCoreLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit of how many cpu cores to use.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('boolean | null').describe(
          'Optional. Whether to enable the MpegtsM2Ts mode.',
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
        ),
        'videoStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Optional. The streaming options.'),
        stream: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      type({
        videoId: type('string.uuid').describe('Video ID.'),
        mediaSourceId: type('string').describe('Media Source ID.'),
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Attachment Index.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
