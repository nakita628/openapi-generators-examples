import { t, type UnwrapSchema } from 'elysia'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../../components/schemas'

export const AccidentstatsModel = {
  AccidentStats_GetParams: t.Object({
    year: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AccidentStats_GetResponse200: t.Array(
    TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema,
  ),
} as const

export type AccidentstatsModel = {
  [k in keyof typeof AccidentstatsModel]: UnwrapSchema<(typeof AccidentstatsModel)[k]>
}
