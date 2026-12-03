import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExports: t.procedure
    .input(ExportRequestSchema)
    .output(ExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(type({ exportId: 'string' }))
    .output(ExportStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportIdDownload: t.procedure.input(type({ exportId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
