import { t, type UnwrapSchema } from 'elysia'
import { AreaSchema } from '../../components/schemas'

export const AreasModel = {
  AreasCountriesParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  AreasCountriesResponse200: t.Array(AreaSchema),
} as const

export type AreasModel = { [k in keyof typeof AreasModel]: UnwrapSchema<(typeof AreasModel)[k]> }
