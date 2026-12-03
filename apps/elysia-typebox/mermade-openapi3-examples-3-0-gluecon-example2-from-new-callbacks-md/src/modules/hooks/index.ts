import { Elysia, t } from 'elysia'
import { HooksModel } from './model'

export const hooks = new Elysia()
  .post('/hooks', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: [],
      operationId: 'postHooks',
      callbacks: {
        hookEvent: {
          '$request.body#/callback-url': {
            post: {
              requestBody: {
                content: { 'application/json': { example: { message: 'Here is the event' } } },
              },
              responses: { '200': { description: 'Expected responses from callback consumer' } },
            },
          },
        },
      },
    },
  })
  .delete('/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: HooksModel.cancelHookCallbackParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'cancelHookCallback' },
  })
