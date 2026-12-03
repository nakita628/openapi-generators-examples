import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayRunObjectSchema, PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(type({ 'page?': 'number.integer', 'status?': "'Draft' | 'Posted'" }))
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(PayRunSchema)
    .output(PayRunObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(type({ PayRunID: 'string.uuid' }))
    .output(PayRunObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
