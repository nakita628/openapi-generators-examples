import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CrsReportDetailSchema, CrsReportSchema } from '../components'

const t = initTRPC.create()

export const crsreportRouter = t.router({
  getCrsreport: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CrsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrsreportReportNumber: t.procedure
    .input(type({ reportNumber: 'string', 'format?': "'xml' | 'json'" }))
    .output(CrsReportDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
