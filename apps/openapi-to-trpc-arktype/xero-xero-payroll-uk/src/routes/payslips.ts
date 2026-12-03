import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipsRouter = t.router({
  getPayslips: t.procedure
    .input(type({ 'page?': 'number.integer', PayRunID: 'string.uuid' }))
    .output(PayslipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayslipsPayslipID: t.procedure
    .input(type({ PayslipID: 'string.uuid' }))
    .output(PayslipObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
