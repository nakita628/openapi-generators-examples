import { Elysia, t } from 'elysia'
import { SeasonsModel } from './model'

export const seasons = new Elysia()
  .get('/seasons', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeasonsModel.getSeasonsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Season'],
      summary: 'Get a list of seasons',
      description:
        'When retrieving a list of seasons, the result is automatically filtered depending on the\nprivileges the used credential holds. If there are no specific privileges to a series or network,\nonly active seasons for active series are included.\n',
      operationId: 'getSeasons',
      security: [{ api_key: [] }],
    },
  })
  .get('/seasons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeasonsModel.getSeasonsByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Season'],
      summary: 'Get a specific season',
      operationId: 'getSeasonsById',
      security: [{ api_key: [] }],
    },
  })
