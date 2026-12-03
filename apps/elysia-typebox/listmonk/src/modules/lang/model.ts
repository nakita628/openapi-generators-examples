import { t, type UnwrapSchema } from 'elysia'
import { LanguagePackSchema } from '../../components/schemas'

export const LangModel = {
  getI18nLangParams: t.Object({ lang: t.String() }),
  getI18nLangResponse200: t.Object({ data: t.Optional(LanguagePackSchema) }),
} as const

export type LangModel = { [k in keyof typeof LangModel]: UnwrapSchema<(typeof LangModel)[k]> }
