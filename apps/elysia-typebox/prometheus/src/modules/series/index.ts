import { Elysia } from 'elysia'
import { ErrorSchema, LabelsSchema, SeriesOutputBodySchema } from '../../components/schemas'
import { SeriesModel } from './model'

export const series = new Elysia()
  .model({ Error: ErrorSchema, Labels: LabelsSchema, SeriesOutputBody: SeriesOutputBodySchema })
  .get('/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.seriesQuery,
    response: { 200: 'SeriesOutputBody', default: 'Error' },
    detail: { tags: ['series'], summary: 'Find series by label matchers', operationId: 'series' },
  })
  .post('/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: SeriesModel.seriesPostBody,
    response: { 200: 'SeriesOutputBody', default: 'Error' },
    detail: {
      tags: ['series'],
      summary: 'Find series by label matchers',
      operationId: 'series-post',
    },
  })
