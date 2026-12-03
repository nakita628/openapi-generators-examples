import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
  UploadSubtitleDtoSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        mediaSourceId: 'string',
        segmentLength: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        body: UploadSubtitleDtoSchema.describe('Upload subtitles dto.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat:
    t.procedure
      .input(
        type({
          routeItemId: 'string.uuid',
          routeMediaSourceId: 'string',
          routeIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          routeStartPositionTicks: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          routeFormat: 'string',
          'itemId?': 'string.uuid',
          'mediaSourceId?': 'string',
          'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'startPositionTicks?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'format?': 'string',
          'endPositionTicks?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'copyTimestamps?': 'boolean',
          'addVttTimeMap?': 'boolean',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat: t.procedure
    .input(
      type({
        routeItemId: 'string.uuid',
        routeMediaSourceId: 'string',
        routeIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        routeFormat: 'string',
        'itemId?': 'string.uuid',
        'mediaSourceId?': 'string',
        'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'format?': 'string',
        'endPositionTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'copyTimestamps?': 'boolean',
        'addVttTimeMap?': 'boolean',
        'startPositionTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthIndexJpg: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string.uuid',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthTilesM3u8: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string.uuid',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      type({
        videoId: 'string.uuid',
        mediaSourceId: 'string',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(type({ itemId: 'string.uuid', 'userId?': 'string.uuid' }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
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
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  headVideosItemIdStream: t.procedure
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
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  getVideosItemIdStreamContainer: t.procedure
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
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  headVideosItemIdStreamContainer: t.procedure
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
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  postVideosMergeVersions: t.procedure.input(type({ ids: 'string.uuid[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
