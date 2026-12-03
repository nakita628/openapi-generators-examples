import { Elysia, t } from 'elysia'
import { ActionDeletelistenerModel } from './model'

export const actionDeletelistener = new Elysia()
  .get('/#Action=DeleteListener', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelistenerModel.GET_DeleteListenerQuery,
    headers: ActionDeletelistenerModel.GET_DeleteListenerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
      operationId: 'GET_DeleteListener',
    },
  })
  .post('/#Action=DeleteListener', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelistenerModel.POST_DeleteListenerQuery,
    headers: ActionDeletelistenerModel.POST_DeleteListenerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
      operationId: 'POST_DeleteListener',
    },
  })
