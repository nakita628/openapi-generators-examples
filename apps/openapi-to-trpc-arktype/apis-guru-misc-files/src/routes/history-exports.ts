import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HistoryExportEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportsRouter = t.router({
  postHistoryExports: t.procedure.output(HistoryExportEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHistoryExportsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(HistoryExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
