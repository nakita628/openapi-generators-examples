import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListReceiptFiltersRouter = t.router({
  getActionListReceiptFilters: t.procedure
    .input(type({ Action: "'ListReceiptFilters'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListReceiptFilters: t.procedure
    .input(type({ Action: "'ListReceiptFilters'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
