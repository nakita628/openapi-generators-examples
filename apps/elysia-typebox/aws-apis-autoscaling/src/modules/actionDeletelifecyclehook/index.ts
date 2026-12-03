import { Elysia, t } from 'elysia'
import { ActionDeletelifecyclehookModel } from './model'

export const actionDeletelifecyclehook = new Elysia()
  .get('/#Action=DeleteLifecycleHook', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelifecyclehookModel.GET_DeleteLifecycleHookQuery,
    headers: ActionDeletelifecyclehookModel.GET_DeleteLifecycleHookHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
      operationId: 'GET_DeleteLifecycleHook',
    },
  })
  .post('/#Action=DeleteLifecycleHook', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelifecyclehookModel.POST_DeleteLifecycleHookQuery,
    headers: ActionDeletelifecyclehookModel.POST_DeleteLifecycleHookHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
      operationId: 'POST_DeleteLifecycleHook',
    },
  })
