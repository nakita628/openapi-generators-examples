import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LimitsSchema, SystemInfoSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemInfo: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemLimits: t.procedure.output(Schema.toStandardSchemaV1(LimitsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
