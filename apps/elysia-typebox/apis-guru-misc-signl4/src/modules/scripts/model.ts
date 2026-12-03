import { t, type UnwrapSchema } from 'elysia'
import { InventoryScriptInfoSchema, ScriptInstanceDetailsSchema } from '../../components/schemas'

export const ScriptsModel = {
  getScriptsInstancesQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getScriptsInstancesResponse200: t.Array(ScriptInstanceDetailsSchema),
  getScriptsInstancesByInstanceIdParams: t.Object({ instanceId: t.String() }),
  putScriptsInstancesByInstanceIdParams: t.Object({ instanceId: t.String() }),
  deleteScriptsInstancesByInstanceIdParams: t.Object({ instanceId: t.String() }),
  putScriptsInstancesByInstanceIdDataParams: t.Object({ instanceId: t.String() }),
  postScriptsInstancesByInstanceIdDisableParams: t.Object({ instanceId: t.String() }),
  postScriptsInstancesByInstanceIdEnableParams: t.Object({ instanceId: t.String() }),
  getScriptsInventoryResponse200: t.Array(InventoryScriptInfoSchema),
  getScriptsInventoryParsedQuery: t.Object({ language: t.Optional(t.String()) }),
  getScriptsInventoryParsedResponse200: t.Array(InventoryScriptInfoSchema),
  getScriptsInventoryParsedByScriptIdParams: t.Object({ scriptId: t.String() }),
  getScriptsInventoryParsedByScriptIdQuery: t.Object({ language: t.Optional(t.String()) }),
} as const

export type ScriptsModel = {
  [k in keyof typeof ScriptsModel]: UnwrapSchema<(typeof ScriptsModel)[k]>
}
