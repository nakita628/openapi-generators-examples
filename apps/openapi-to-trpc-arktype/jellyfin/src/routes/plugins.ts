import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BasePluginConfigurationSchema, PluginInfoSchema } from '../components'

const t = initTRPC.create()

export const PluginsRouter = t.router({
  getPlugins: t.procedure.output(type(PluginInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePluginsPluginId: t.procedure.input(type({ pluginId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePluginsPluginIdVersion: t.procedure
    .input(type({ pluginId: 'string.uuid', version: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionDisable: t.procedure
    .input(type({ pluginId: 'string.uuid', version: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdVersionEnable: t.procedure
    .input(type({ pluginId: 'string.uuid', version: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdVersionImage: t.procedure
    .input(type({ pluginId: 'string.uuid', version: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsPluginIdConfiguration: t.procedure
    .input(type({ pluginId: 'string.uuid' }))
    .output(BasePluginConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdConfiguration: t.procedure
    .input(type({ pluginId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPluginIdManifest: t.procedure.input(type({ pluginId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
