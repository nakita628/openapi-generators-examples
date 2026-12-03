import { t, type UnwrapSchema } from 'elysia'
import { CoreGetScriptLanguagesLanguageContextSchema } from '../../components/schemas'

export const ScriptLanguageModel = {
  getScriptLanguages0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  getScriptLanguages0Response200: t.Object({
    language_contexts: t.Array(CoreGetScriptLanguagesLanguageContextSchema),
    types_allowed: t.Array(t.String()),
  }),
} as const

export type ScriptLanguageModel = {
  [k in keyof typeof ScriptLanguageModel]: UnwrapSchema<(typeof ScriptLanguageModel)[k]>
}
