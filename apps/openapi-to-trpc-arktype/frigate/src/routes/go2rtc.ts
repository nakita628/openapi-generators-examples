import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const go2rtcRouter = t.router({
  getGo2rtcStreams: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGo2rtcStreamsStreamName: t.procedure
    .input(type({ stream_name: 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGo2rtcStreamsStreamName: t.procedure
    .input(type({ stream_name: 'string', 'src?': 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGo2rtcStreamsStreamName: t.procedure
    .input(type({ stream_name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGo2rtcStreamsStreamNameBitrate: t.procedure
    .input(type({ stream_name: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
