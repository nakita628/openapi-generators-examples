import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const listConnectorsRouter = t.router({
  postListConnectors: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
