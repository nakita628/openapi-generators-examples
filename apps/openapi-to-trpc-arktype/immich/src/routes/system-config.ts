import { initTRPC, TRPCError } from '@trpc/server'
import { AdminConfigDtoSchema, SystemConfigTemplateStorageOptionDtoSchema } from '../components'

const t = initTRPC.create()

export const systemConfigRouter = t.router({
  getSystemConfig: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemConfig: t.procedure
    .input(AdminConfigDtoSchema)
    .output(AdminConfigDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigDefaults: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemConfigStorageTemplateOptions: t.procedure
    .output(SystemConfigTemplateStorageOptionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
