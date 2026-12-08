import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hostFactoriesRouter = t.router({
  postHostFactoriesHosts: t.procedure
    .output(
      type({
        created_at: 'string',
        id: 'string',
        owner: 'string',
        permissions: 'string[]',
        annotations: 'string[]',
        api_key: 'string',
      }).describe('Contains information about a created host'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
