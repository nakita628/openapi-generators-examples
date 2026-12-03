import { Elysia } from 'elysia'
import { SeriesSchema } from '../../components/schemas'
import { SeriesModel } from './model'

export const series = new Elysia()
  .model({ Series: SeriesSchema })
  .get('/:format/series', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.SeriesParams,
    response: { 200: SeriesModel.SeriesResponse200 },
    detail: { tags: [], summary: 'Series', operationId: 'Series' },
  })
