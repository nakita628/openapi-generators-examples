import { Elysia, t } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  PoolSchema,
  PoolCollectionSchema,
} from '../../components/schemas'
import { PoolsModel } from './model'

export const pools = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    Pool: PoolSchema,
    PoolCollection: PoolCollectionSchema,
  })
  .get('/pools', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoolsModel.get_poolsQuery,
    response: { 200: 'PoolCollection', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Pool'], summary: 'List pools', operationId: 'get_pools' },
  })
  .post('/pools', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pool',
    response: { 200: 'Pool', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Pool'], summary: 'Create a pool', operationId: 'post_pool' },
  })
  .get('/pools/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.get_poolParams,
    response: { 200: 'Pool', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['Pool'], summary: 'Get a pool', operationId: 'get_pool' },
  })
  .delete('/pools/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.delete_poolParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['Pool'], summary: 'Delete a pool', operationId: 'delete_pool' },
  })
  .patch('/pools/:pool_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PoolsModel.patch_poolParams,
    query: PoolsModel.patch_poolQuery,
    body: 'Pool',
    response: { 200: 'Pool', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error', 409: 'Error' },
    detail: { tags: ['Pool'], summary: 'Update a pool', operationId: 'patch_pool' },
  })
