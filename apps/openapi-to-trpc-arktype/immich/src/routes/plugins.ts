import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .input(
      type({
        'description?': 'string',
        'enabled?': 'boolean',
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'title?': 'string',
        'version?': 'string',
      }),
    )
    .output(type(PluginResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMethods: t.procedure
    .input(
      type({
        'description?': 'string',
        'enabled?': 'boolean',
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'pluginName?': 'string',
        'pluginVersion?': 'string',
        'title?': 'string',
        'trigger?': WorkflowTriggerSchema,
        'type?': WorkflowTypeSchema,
      }),
    )
    .output(type(PluginMethodResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTemplates: t.procedure
    .output(type(PluginTemplateResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(PluginResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
