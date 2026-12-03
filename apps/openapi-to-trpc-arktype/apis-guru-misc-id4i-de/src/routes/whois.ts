import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WhoIsResponseSchema } from '../components'

const t = initTRPC.create()

export const whoisRouter = t.router({
  getWhoisId4n: t.procedure
    .input(type({ id4n: 'string' }))
    .output(WhoIsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
