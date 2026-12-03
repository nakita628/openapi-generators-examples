import { Elysia, t } from 'elysia'
import { CreditsModel } from './model'

export const credits = new Elysia()
  .get('/credits', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreditsModel.getCreditsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Credit'],
      summary: 'Get a list of credits',
      operationId: 'getCredits',
      security: [{ api_key: [] }],
    },
  })
  .get('/credits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditsModel.getCreditsByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Credit'],
      summary: 'Get a specific credit',
      operationId: 'getCreditsById',
      security: [{ api_key: [] }],
    },
  })
