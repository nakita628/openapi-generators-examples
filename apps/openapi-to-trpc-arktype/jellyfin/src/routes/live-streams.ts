import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LiveStreamResponseSchema, OpenLiveStreamDtoSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure.input(type({ liveStreamId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveStreamsOpen: t.procedure
    .input(
      type({
        'openToken?': 'string',
        'userId?': 'string.uuid',
        'playSessionId?': 'string',
        'maxStreamingBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'itemId?': 'string.uuid',
        'enableDirectPlay?': 'boolean',
        'enableDirectStream?': 'boolean',
        'alwaysBurnInSubtitleWhenTranscoding?': 'boolean',
        body: OpenLiveStreamDtoSchema.describe('Open live stream dto.'),
      }),
    )
    .output(LiveStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
