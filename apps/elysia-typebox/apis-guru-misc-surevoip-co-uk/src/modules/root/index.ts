import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', ({ query }) => { throw new Error('Not implemented') }, {
  query: RootModel.getQuery,
  response: { 200: RootModel.getResponse200 },
  detail: { tags: ['global'], summary: 'List global resources', operationId: 'get' },
})
