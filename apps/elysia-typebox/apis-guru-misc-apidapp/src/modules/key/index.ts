import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { KeyModel } from './model'

export const key = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/key', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeyModel.getKeyQuery,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'getKey' },
  })
  .post('/key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'postKey' },
  })
  .options('/key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsKey' },
  })
  .delete('/key/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.deleteKeyByKeyParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'deleteKeyByKey' },
  })
  .options('/key/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyModel.optionsKeyByKeyParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsKeyByKey' },
  })
