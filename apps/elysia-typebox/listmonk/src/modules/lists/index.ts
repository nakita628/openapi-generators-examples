import { Elysia } from 'elysia'
import { ListSchema, NewListSchema } from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
  .model({ List: ListSchema, NewList: NewListSchema })
  .get('/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsModel.getListsQuery,
    response: { 200: ListsModel.getListsResponse200 },
    detail: {
      tags: ['Lists'],
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getLists',
    },
  })
  .post('/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewList',
    response: { 200: ListsModel.createListResponse200 },
    detail: { tags: ['Lists'], description: 'handles list creation', operationId: 'createList' },
  })
  .get('/lists/:list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListByIdParams,
    response: { 200: ListsModel.getListByIdResponse200 },
    detail: {
      tags: ['Lists'],
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getListById',
    },
  })
  .put('/lists/:list_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListByIdParams,
    body: 'List',
    response: { 200: ListsModel.updateListByIdResponse200 },
    detail: {
      tags: ['Lists'],
      description: 'handles list modification',
      operationId: 'updateListById',
    },
  })
  .delete('/lists/:list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.deleteListByIdParams,
    response: { 200: ListsModel.deleteListByIdResponse200 },
    detail: {
      tags: ['Lists'],
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteListById',
    },
  })
