import { t, type UnwrapSchema } from 'elysia'

export const CountriesModel = {
  GetCountriesParams: t.Object({ type: t.UnionEnum(['movies', 'shows'], { default: undefined }) }),
  GetCountriesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type CountriesModel = {
  [k in keyof typeof CountriesModel]: UnwrapSchema<(typeof CountriesModel)[k]>
}
