import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
} from '../components'

const t = initTRPC.create()

export const liveStreamsRouter = t.router({
  getLiveStreams: t.procedure
    .input(
      type({
        'streamKey?': 'string',
        'name?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'asc' | 'desc'",
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(LiveStreamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreams: t.procedure
    .input(LiveStreamCreatePayloadSchema)
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveStreamsLiveStreamId: t.procedure
    .input(type({ liveStreamId: 'string' }))
    .output(LiveStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamId: t.procedure
    .input(type({ liveStreamId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLiveStreamsLiveStreamId: t.procedure
    .input(
      type({
        liveStreamId: 'string',
        'name?': type('string').describe('The name you want to use for your live stream.'),
        'playerId?': type('string').describe(
          'The unique ID for the player associated with a live stream that you want to update.',
        ),
        'public?': type('boolean').describe(
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
        ),
        'record?': type('boolean').describe(
          'Use this to indicate whether you want the recording on or off. On is true, off is false.',
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(type({ liveStreamId: 'string' }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(type({ liveStreamId: 'string' }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
