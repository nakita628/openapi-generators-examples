import { t, type UnwrapSchema } from 'elysia'

export const LanguagesModel = {
  GetLanguagesParams: t.Object({ type: t.UnionEnum(['movies', 'shows'], { default: undefined }) }),
  GetLanguagesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type LanguagesModel = {
  [k in keyof typeof LanguagesModel]: UnwrapSchema<(typeof LanguagesModel)[k]>
}
