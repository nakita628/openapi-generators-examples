import { t, type UnwrapSchema } from 'elysia'
import { CoreGetScriptContextContextSchema } from '../../components/schemas'

export const ScriptContextModel = {
  getScriptContext0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  getScriptContext0Response200: t.Object({ contexts: t.Array(CoreGetScriptContextContextSchema) }),
} as const

export type ScriptContextModel = {
  [k in keyof typeof ScriptContextModel]: UnwrapSchema<(typeof ScriptContextModel)[k]>
}
