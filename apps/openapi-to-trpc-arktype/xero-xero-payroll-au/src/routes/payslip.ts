import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayslipLinesSchema, PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipRouter = t.router({
  getPayslipPayslipID: t.procedure
    .input(type({ PayslipID: 'string.uuid' }))
    .output(PayslipObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayslipPayslipID: t.procedure
    .input(type({ PayslipID: 'string.uuid', body: type(PayslipLinesSchema).array() }))
    .output(PayslipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
