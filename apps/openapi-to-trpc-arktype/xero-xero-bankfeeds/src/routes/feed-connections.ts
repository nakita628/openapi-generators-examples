import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeedConnectionSchema, FeedConnectionsSchema } from '../components'

const t = initTRPC.create()

export const FeedConnectionsRouter = t.router({
  getFeedConnections: t.procedure
    .input(type({ 'page?': 'number.integer', 'pageSize?': 'number.integer' }))
    .output(FeedConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnections: t.procedure
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedConnectionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FeedConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnectionsDeleteRequests: t.procedure
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
