import { Elysia, t } from 'elysia'
import { ActionCancelresizeModel } from './model'

export const actionCancelresize = new Elysia()
  .get('/#Action=CancelResize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelresizeModel.GET_CancelResizeQuery,
    headers: ActionCancelresizeModel.GET_CancelResizeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels a resize operation for a cluster.',
      operationId: 'GET_CancelResize',
    },
  })
  .post('/#Action=CancelResize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelresizeModel.POST_CancelResizeQuery,
    headers: ActionCancelresizeModel.POST_CancelResizeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels a resize operation for a cluster.',
      operationId: 'POST_CancelResize',
    },
  })
