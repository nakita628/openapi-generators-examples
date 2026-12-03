import { Elysia, t } from 'elysia'
import { SerieSchema, SerieResumeSchema, SetResumeSchema } from '../../components/schemas'
import { SeriesModel } from './model'

export const series = new Elysia()
  .model({ Serie: SerieSchema, SerieResume: SerieResumeSchema, SetResume: SetResumeSchema })
  .get('/series', () => { throw new Error('Not implemented') }, {
    response: { 200: SeriesModel.getSeriesResponse200 },
    detail: { tags: ['filters'], operationId: 'getSeries' },
  })
  .get('/series/:serie', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesBySerieParams,
    response: { 200: 'Serie', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getSeriesBySerie' },
  })
