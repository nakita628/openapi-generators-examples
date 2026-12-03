import { Elysia } from 'elysia'
import { UvIndexResultSchema } from '../../components/schemas'
import { UvModel } from './model'

export const uv = new Elysia()
  .model({ UvIndexResult: UvIndexResultSchema })
  .get('/uv', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UvModel.getUvQuery,
    headers: UvModel.getUvHeaders,
    response: { 200: 'UvIndexResult' },
    detail: {
      tags: [],
      description:
        'Get real-time UV Index by location. Optional altitude, ozone level and datetime could be provided.',
      operationId: 'getUv',
    },
  })
