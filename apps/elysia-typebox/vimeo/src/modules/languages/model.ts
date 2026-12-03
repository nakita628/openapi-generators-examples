import { t, type UnwrapSchema } from 'elysia'

export const LanguagesModel = {
  get_languagesQuery: t.Object({ filter: t.Optional(t.Literal('texttracks')) }),
} as const

export type LanguagesModel = {
  [k in keyof typeof LanguagesModel]: UnwrapSchema<(typeof LanguagesModel)[k]>
}
