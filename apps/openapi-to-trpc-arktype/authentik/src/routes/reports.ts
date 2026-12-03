import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataExportSchema, PaginatedDataExportListSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsExports: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedDataExportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsExportsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DataExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsExportsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
