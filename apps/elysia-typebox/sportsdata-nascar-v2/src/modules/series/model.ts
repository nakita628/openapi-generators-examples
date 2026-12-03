import { t, type UnwrapSchema } from 'elysia'
import { SeriesSchema } from '../../components/schemas'

export const SeriesModel = {
  SeriesParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  SeriesResponse200: t.Array(SeriesSchema),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }
