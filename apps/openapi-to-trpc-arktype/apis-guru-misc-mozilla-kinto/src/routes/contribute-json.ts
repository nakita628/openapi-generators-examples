import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contributeJsonRouter = t.router({
  getContributeJson: t.procedure.output(type({ '[string]': 'unknown' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
