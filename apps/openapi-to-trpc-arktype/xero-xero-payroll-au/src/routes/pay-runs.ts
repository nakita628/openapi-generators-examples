import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(type(PayRunSchema).array())
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(type({ PayRunID: 'string.uuid' }))
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunsPayRunID: t.procedure
    .input(type({ PayRunID: 'string.uuid', body: type(PayRunSchema).array() }))
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
