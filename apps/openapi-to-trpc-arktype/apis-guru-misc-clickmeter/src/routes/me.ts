import { initTRPC, TRPCError } from '@trpc/server'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(ApiCoreDtoAccountingUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMePlan: t.procedure.output(ApiCoreDtoAccountingPlanSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
