import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

const t = initTRPC.create()

export const ReimbursementsRouter = t.router({
  getReimbursements: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(ReimbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReimbursements: t.procedure
    .input(ReimbursementSchema)
    .output(ReimbursementObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReimbursementsReimbursementID: t.procedure
    .input(type({ ReimbursementID: 'string.uuid' }))
    .output(ReimbursementObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
