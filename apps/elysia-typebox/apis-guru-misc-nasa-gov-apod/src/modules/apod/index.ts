import { Elysia, t } from 'elysia'
import { ApodModel } from './model'

export const apod = new Elysia().get('/apod', ({ query }) => { throw new Error('Not implemented') }, {
  query: ApodModel.getApodQuery,
  response: { 200: ApodModel.getApodResponse200, 400: t.Void() },
  detail: {
    tags: ['request tag'],
    summary: 'Returns images',
    description: 'Returns the picture of the day',
    operationId: 'getApod',
    security: [{ api_key: [] }],
  },
})
