import { t, type UnwrapSchema } from 'elysia'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../../components/schemas'

export const ScriptLanguageModel = {
  getScriptLanguagesResponse200: t.Object({
    language_contexts: t.Array(GlobalGetScriptLanguagesLanguageContextSchema),
    types_allowed: t.Array(t.String()),
  }),
} as const

export type ScriptLanguageModel = {
  [k in keyof typeof ScriptLanguageModel]: UnwrapSchema<(typeof ScriptLanguageModel)[k]>
}
