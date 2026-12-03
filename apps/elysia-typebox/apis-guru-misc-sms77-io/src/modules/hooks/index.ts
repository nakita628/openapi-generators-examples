import { Elysia } from 'elysia'
import { HooksModel } from './model'

export const hooks = new Elysia()
  .get('/hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: HooksModel.HooksGetQuery,
    response: { 200: HooksModel.HooksGetResponse200 },
    detail: { tags: ['hooks'], operationId: 'HooksGet' },
  })
  .post('/hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: HooksModel.HooksPOSTQuery,
    response: { 200: HooksModel.HooksPOSTResponse200 },
    detail: { tags: ['hooks'], operationId: 'HooksPOST' },
  })
