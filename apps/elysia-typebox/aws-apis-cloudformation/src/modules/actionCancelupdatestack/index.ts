import { Elysia, t } from 'elysia'
import { ActionCancelupdatestackModel } from './model'

export const actionCancelupdatestack = new Elysia()
  .get('/#Action=CancelUpdateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelupdatestackModel.GET_CancelUpdateStackQuery,
    headers: ActionCancelupdatestackModel.GET_CancelUpdateStackHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      operationId: 'GET_CancelUpdateStack',
    },
  })
  .post('/#Action=CancelUpdateStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelupdatestackModel.POST_CancelUpdateStackQuery,
    headers: ActionCancelupdatestackModel.POST_CancelUpdateStackHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      operationId: 'POST_CancelUpdateStack',
    },
  })
