import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteReceiptFilterRouter = t.router({
  getActionDeleteReceiptFilter: t.procedure
    .input(type({ FilterName: 'string', Action: "'DeleteReceiptFilter'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptFilter: t.procedure
    .input(type({ Action: "'DeleteReceiptFilter'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
