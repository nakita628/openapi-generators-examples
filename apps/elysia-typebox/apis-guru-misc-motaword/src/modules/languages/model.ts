import { t, type UnwrapSchema } from 'elysia'
import { LanguageSchema } from '../../components/schemas'

export const LanguagesModel = { getLanguagesResponse200: t.Array(LanguageSchema) } as const

export type LanguagesModel = {
  [k in keyof typeof LanguagesModel]: UnwrapSchema<(typeof LanguagesModel)[k]>
}
