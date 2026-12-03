import { t, type UnwrapSchema } from 'elysia'
import { SerieResumeSchema } from '../../components/schemas'

export const SeriesModel = {
  getSeriesResponse200: t.Array(SerieResumeSchema),
  getSeriesBySerieParams: t.Object({ serie: t.String() }),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }
