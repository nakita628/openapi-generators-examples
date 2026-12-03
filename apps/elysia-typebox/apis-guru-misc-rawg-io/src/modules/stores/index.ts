import { Elysia } from 'elysia'
import { StoreSchema, StoreSingleSchema } from '../../components/schemas'
import { StoresModel } from './model'

export const stores = new Elysia()
  .model({ Store: StoreSchema, StoreSingle: StoreSingleSchema })
  .get('/stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoresModel.stores_listQuery,
    response: { 200: StoresModel.stores_listResponse200 },
    detail: {
      tags: ['stores'],
      summary: 'Get a list of video game storefronts.',
      operationId: 'stores_list',
    },
  })
  .get('/stores/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoresModel.stores_readParams,
    response: { 200: 'StoreSingle' },
    detail: { tags: ['stores'], summary: 'Get details of the store.', operationId: 'stores_read' },
  })
