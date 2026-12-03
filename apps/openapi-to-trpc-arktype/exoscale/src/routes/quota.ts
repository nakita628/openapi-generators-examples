import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuotaSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  getQuotaEntity: t.procedure
    .input(type({ entity: 'string' }))
    .output(QuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuota: t.procedure.output(type({ 'quotas?': type(QuotaSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
