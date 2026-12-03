import { t, type UnwrapSchema } from 'elysia'
import { CountryDefinitionSchema, MetaSchema } from '../../components/schemas'

export const CountriesModel = {
  listCountriesResponse200: t.Object({ data: t.Array(CountryDefinitionSchema), meta: MetaSchema }),
} as const

export type CountriesModel = {
  [k in keyof typeof CountriesModel]: UnwrapSchema<(typeof CountriesModel)[k]>
}
