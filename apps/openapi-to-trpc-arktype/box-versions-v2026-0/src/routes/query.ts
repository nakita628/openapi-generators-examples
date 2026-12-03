import { initTRPC, TRPCError } from '@trpc/server'
import { QueryRequestBodySchema, QueryResultsSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(QueryRequestBodySchema)
    .output(QueryResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
