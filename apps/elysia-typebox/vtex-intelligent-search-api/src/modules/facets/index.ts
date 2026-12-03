import { Elysia } from 'elysia'
import { FacetsSchema } from '../../components/schemas'
import { FacetsModel } from './model'

export const facets = new Elysia()
  .model({ Facets: FacetsSchema })
  .get('/facets/:facets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FacetsModel.getFacetsByFacetsParams,
    query: FacetsModel.getFacetsByFacetsQuery,
    response: { 200: 'Facets' },
    detail: {
      tags: ['Product List Page'],
      summary: 'Get list of the possible facets for a given query',
      description: 'Lists the possible facets for a given query',
      operationId: 'getFacetsByFacets',
    },
  })
