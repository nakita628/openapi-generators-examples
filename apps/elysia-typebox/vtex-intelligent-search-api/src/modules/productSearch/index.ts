import { Elysia } from 'elysia'
import { ProductSearchSchema } from '../../components/schemas'
import { ProductSearchModel } from './model'

export const productSearch = new Elysia()
  .model({ ProductSearch: ProductSearchSchema })
  .get('/product_search/:facets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductSearchModel.getProduct_searchByFacetsParams,
    query: ProductSearchModel.getProduct_searchByFacetsQuery,
    response: { 200: 'ProductSearch' },
    detail: {
      tags: ['Product List Page'],
      summary: 'Get list of products for a query',
      description: 'Lists the products for a given query.',
      operationId: 'getProduct_searchByFacets',
    },
  })
