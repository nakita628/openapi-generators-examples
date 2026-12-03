import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExportJobModelSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsExport: t.procedure.output(type(ExportJobModelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsExportExportId: t.procedure
    .input(type({ export_id: 'string' }))
    .output(ExportJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
