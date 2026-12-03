import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGraphsResponseSchema } from '../components'

const t = initTRPC.create()

export const graphsRouter = t.router({
  postGraphsList: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGraphsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
