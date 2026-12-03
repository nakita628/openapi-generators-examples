import { Elysia, t } from 'elysia'
import { ClassificationsModel } from './model'

export const classifications = new Elysia()
  .get('/classifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClassificationsModel.getClassificationsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Classification'],
      summary: 'Get a list of classifications',
      operationId: 'getClassifications',
      security: [{ api_key: [] }],
    },
  })
  .get('/classifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationsModel.getClassificationsByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Classification'],
      summary: 'Get a specific classification',
      operationId: 'getClassificationsById',
      security: [{ api_key: [] }],
    },
  })
