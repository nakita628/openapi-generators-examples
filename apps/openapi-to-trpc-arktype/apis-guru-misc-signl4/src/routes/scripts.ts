import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InventoryScriptInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsInstances: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(type(ScriptInstanceDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstances: t.procedure
    .input(ScriptInstanceDetailsSchema)
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string' }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceId: t.procedure
    .input(
      type({
        instanceId: 'string',
        'config?': 'unknown | null',
        'customScriptDescription?': 'string | null',
        'customScriptName?': 'string | null',
        'enabled?': 'boolean',
        'eventPattern?': 'unknown | null',
        'lastModified?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'runtimeInformation?': ScriptInstanceInfoRuntimeInformationModelSchema,
        'scriptId?': 'string | null',
        'scriptName?': 'string | null',
        'subscriptionId?': 'string | null',
        'teamId?': 'string | null',
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsInstancesInstanceIdData: t.procedure
    .input(
      type({
        instanceId: 'string',
        'customScriptDescription?': 'string | null',
        'customScriptName?': 'string | null',
        'scriptId?': 'string | null',
      }),
    )
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdDisable: t.procedure
    .input(type({ instanceId: 'string' }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsInstancesInstanceIdEnable: t.procedure
    .input(type({ instanceId: 'string' }))
    .output(ScriptInstanceDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventory: t.procedure.output(type(InventoryScriptInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsInventoryParsed: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type(InventoryScriptInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsInventoryParsedScriptId: t.procedure
    .input(type({ scriptId: 'string', 'language?': 'string' }))
    .output(ScriptInstanceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
