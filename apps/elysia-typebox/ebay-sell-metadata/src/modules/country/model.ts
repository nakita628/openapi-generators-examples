import { t, type UnwrapSchema } from 'elysia'

export const CountryModel = {
  getSalesTaxJurisdictionsParams: t.Object({ countryCode: t.String() }),
} as const

export type CountryModel = {
  [k in keyof typeof CountryModel]: UnwrapSchema<(typeof CountryModel)[k]>
}
