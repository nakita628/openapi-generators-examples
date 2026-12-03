import { initTRPC, TRPCError } from '@trpc/server'
import { JournalExpressionDataTableSchema } from '../components'

const t = initTRPC.create()

export const ReferenceDataRouter = t.router({
  getReferenceDataJournalExpressionDataTable: t.procedure
    .output(JournalExpressionDataTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
