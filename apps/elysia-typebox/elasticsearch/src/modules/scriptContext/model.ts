import { t, type UnwrapSchema } from 'elysia'
import { GlobalGetScriptContextContextSchema } from '../../components/schemas'

export const ScriptContextModel = {
  getScriptContextResponse200: t.Object({ contexts: t.Array(GlobalGetScriptContextContextSchema) }),
} as const

export type ScriptContextModel = {
  [k in keyof typeof ScriptContextModel]: UnwrapSchema<(typeof ScriptContextModel)[k]>
}
