import { t, type UnwrapSchema } from 'elysia'

export const LanguagesModel = {
  getLanguagesHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type LanguagesModel = {
  [k in keyof typeof LanguagesModel]: UnwrapSchema<(typeof LanguagesModel)[k]>
}
