import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateExporterRequestSchema, ExporterListSchema, ExporterSchema } from '../components'

const t = initTRPC.create()

export const otelRouter = t.router({
  getOtelExporters: t.procedure
    .input(type({ 'org-id': 'string.uuid' }))
    .output(ExporterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtelExporters: t.procedure
    .input(CreateExporterRequestSchema)
    .output(ExporterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOtelExportersOtelExporterId: t.procedure
    .input(type({ otel_exporter_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
