import { initTRPC, TRPCError } from '@trpc/server'
import { AwayStatusReasonListSchema } from '../components'

const t = initTRPC.create()

export const awayStatusReasonsRouter = t.router({
  getAwayStatusReasons: t.procedure.output(AwayStatusReasonListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
