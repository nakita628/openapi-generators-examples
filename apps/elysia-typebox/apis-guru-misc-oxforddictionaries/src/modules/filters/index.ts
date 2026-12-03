import { Elysia, t } from 'elysia'
import { FiltersSchema, ArrayofstringsSchema } from '../../components/schemas'
import { FiltersModel } from './model'

export const filters = new Elysia()
  .model({ Filters: FiltersSchema, Arrayofstrings: ArrayofstringsSchema })
  .get('/filters', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: FiltersModel.getFiltersHeaders,
    response: { 200: 'Filters', 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available filters',
      description: 'Returns a list of all the valid filters to construct API calls.\n',
      operationId: 'getFilters',
    },
  })
  .get('/filters/:endpoint', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FiltersModel.getFiltersByEndpointParams,
    headers: FiltersModel.getFiltersByEndpointHeaders,
    response: { 200: 'Filters', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available filters for specific endpoint',
      description:
        'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
      operationId: 'getFiltersByEndpoint',
    },
  })
