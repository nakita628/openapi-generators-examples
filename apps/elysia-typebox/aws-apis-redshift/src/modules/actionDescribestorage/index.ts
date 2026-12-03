import { Elysia, t } from 'elysia'
import { ActionDescribestorageModel } from './model'

export const actionDescribestorage = new Elysia()
  .get('/#Action=DescribeStorage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestorageModel.GET_DescribeStorageQuery,
    headers: ActionDescribestorageModel.GET_DescribeStorageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns account level backups storage size and provisional storage.',
      operationId: 'GET_DescribeStorage',
    },
  })
  .post('/#Action=DescribeStorage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestorageModel.POST_DescribeStorageQuery,
    headers: ActionDescribestorageModel.POST_DescribeStorageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns account level backups storage size and provisional storage.',
      operationId: 'POST_DescribeStorage',
    },
  })
