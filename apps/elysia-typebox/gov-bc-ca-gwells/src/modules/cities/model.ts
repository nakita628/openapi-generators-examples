import { t, type UnwrapSchema } from 'elysia'
import { CityListSchema } from '../../components/schemas'

export const CitiesModel = {
  cities_drillers_listResponse200: t.Array(CityListSchema),
  cities_installers_listResponse200: t.Array(CityListSchema),
} as const

export type CitiesModel = { [k in keyof typeof CitiesModel]: UnwrapSchema<(typeof CitiesModel)[k]> }
