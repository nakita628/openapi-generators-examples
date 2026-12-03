import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchExportBodySchema,
  BatchExportResponseSchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(
      type({
        'export_case_id?': 'string | null',
        'cameras?': 'string | null',
        'start_date?': 'number | null',
        'end_date?': 'number | null',
      }),
    )
    .output(type(ExportModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsBatch: t.procedure
    .input(BatchExportBodySchema)
    .output(BatchExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(type({ export_id: 'string' }))
    .output(ExportModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDelete: t.procedure
    .input(ExportBulkDeleteBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsReassign: t.procedure
    .input(ExportBulkReassignBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
