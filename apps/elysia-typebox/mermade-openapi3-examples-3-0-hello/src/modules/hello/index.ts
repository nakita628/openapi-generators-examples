import { Elysia } from 'elysia'
import { HelloModel } from './model'

export const hello = new Elysia().get('/hello', ({ query }) => { throw new Error('Not implemented') }, {
  query: HelloModel.getHelloQuery,
  response: { 200: HelloModel.getHelloResponse200 },
  detail: { tags: [], operationId: 'getHello' },
})
