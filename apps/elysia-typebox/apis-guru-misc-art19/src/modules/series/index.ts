import { Elysia, t } from 'elysia'
import { SeriesModel } from './model'

export const series = new Elysia()
  .get('/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.getSeriesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Series'],
      summary: 'Get a list of series',
      description:
        'When retrieving a list of series, the result is automatically filtered depending on the\nprivileges the used credential holds. All credentials will have access to active series\nwith a public page enabled (on ART19). Utilizing a filter to limit the result to series\nassociated with your account is recommended.\n',
      operationId: 'getSeries',
      security: [{ api_key: [] }],
    },
  })
  .get('/series/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Series'],
      summary: 'Get a specific series',
      operationId: 'getSeriesById',
      security: [{ api_key: [] }],
    },
  })
