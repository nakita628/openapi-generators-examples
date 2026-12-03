import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EncodingContextSchema,
  LyricDtoSchema,
  MediaStreamProtocolSchema,
  RemoteLyricInfoDtoSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const AudioRouter = t.router({
  getAudioItemIdStream: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'container?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': 'boolean',
        'params?': 'string',
        'tag?': 'string',
        'deviceProfileId?': 'string',
        'playSessionId?': 'string',
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSegments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': 'boolean',
        'allowVideoStreamCopy?': 'boolean',
        'allowAudioStreamCopy?': 'boolean',
        'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'profile?': 'string',
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'maxFramerate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'copyTimestamps?': 'boolean',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxVideoBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requireAvc?': 'boolean',
        'deInterlace?': 'boolean',
        'requireNonAnamorphic?': 'boolean',
        'transcodingMaxAudioChannels?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cpuCoreLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'liveStreamId?': 'string',
        'enableMpegtsM2TsMode?': 'boolean',
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': 'string',
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'context?': EncodingContextSchema,
        'streamOptions?': type({ '[string]': 'string | null' }),
        'enableAudioVbrEncoding?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStream: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'container?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': 'boolean',
        'params?': 'string',
        'tag?': 'string',
        'deviceProfileId?': 'string',
        'playSessionId?': 'string',
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSegments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': 'boolean',
        'allowVideoStreamCopy?': 'boolean',
        'allowAudioStreamCopy?': 'boolean',
        'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'profile?': 'string',
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'maxFramerate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'copyTimestamps?': 'boolean',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxVideoBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requireAvc?': 'boolean',
        'deInterlace?': 'boolean',
        'requireNonAnamorphic?': 'boolean',
        'transcodingMaxAudioChannels?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cpuCoreLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'liveStreamId?': 'string',
        'enableMpegtsM2TsMode?': 'boolean',
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': 'string',
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'context?': EncodingContextSchema,
        'streamOptions?': type({ '[string]': 'string | null' }),
        'enableAudioVbrEncoding?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdStreamContainer: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        container: type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': 'boolean',
        'params?': 'string',
        'tag?': 'string',
        'deviceProfileId?': 'string',
        'playSessionId?': 'string',
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSegments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': 'boolean',
        'allowVideoStreamCopy?': 'boolean',
        'allowAudioStreamCopy?': 'boolean',
        'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'profile?': 'string',
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'maxFramerate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'copyTimestamps?': 'boolean',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxVideoBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requireAvc?': 'boolean',
        'deInterlace?': 'boolean',
        'requireNonAnamorphic?': 'boolean',
        'transcodingMaxAudioChannels?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cpuCoreLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'liveStreamId?': 'string',
        'enableMpegtsM2TsMode?': 'boolean',
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': 'string',
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'context?': EncodingContextSchema,
        'streamOptions?': type({ '[string]': 'string | null' }),
        'enableAudioVbrEncoding?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStreamContainer: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        container: type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': 'boolean',
        'params?': 'string',
        'tag?': 'string',
        'deviceProfileId?': 'string',
        'playSessionId?': 'string',
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSegments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': 'boolean',
        'allowVideoStreamCopy?': 'boolean',
        'allowAudioStreamCopy?': 'boolean',
        'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'profile?': 'string',
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'maxFramerate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'copyTimestamps?': 'boolean',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxVideoBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requireAvc?': 'boolean',
        'deInterlace?': 'boolean',
        'requireNonAnamorphic?': 'boolean',
        'transcodingMaxAudioChannels?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cpuCoreLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'liveStreamId?': 'string',
        'enableMpegtsM2TsMode?': 'boolean',
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': 'string',
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'videoStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'context?': EncodingContextSchema,
        'streamOptions?': type({ '[string]': 'string | null' }),
        'enableAudioVbrEncoding?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdLyrics: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdLyrics: t.procedure
    .input(type({ itemId: 'string.uuid', fileName: 'string' }))
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudioItemIdLyrics: t.procedure.input(type({ itemId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAudioItemIdRemoteSearchLyrics: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(type(RemoteLyricInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdRemoteSearchLyricsLyricId: t.procedure
    .input(type({ itemId: 'string.uuid', lyricId: 'string' }))
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdUniversal: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'container?': 'string[]',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'userId?': 'string.uuid',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'transcodingAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxStreamingBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'transcodingContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodingProtocol?': MediaStreamProtocolSchema,
        'maxAudioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableRemoteMedia?': 'boolean',
        'enableAudioVbrEncoding?': 'boolean',
        'enableRedirection?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdUniversal: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'container?': 'string[]',
        'mediaSourceId?': 'string',
        'deviceId?': 'string',
        'userId?': 'string.uuid',
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'transcodingAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxStreamingBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audioBitRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'transcodingContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodingProtocol?': MediaStreamProtocolSchema,
        'maxAudioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableRemoteMedia?': 'boolean',
        'enableAudioVbrEncoding?': 'boolean',
        'enableRedirection?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
