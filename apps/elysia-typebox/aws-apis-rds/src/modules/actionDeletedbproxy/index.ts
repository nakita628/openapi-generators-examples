import { Elysia, t } from 'elysia'
import { ActionDeletedbproxyModel } from './model'

export const actionDeletedbproxy = new Elysia()
  .get('/#Action=DeleteDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbproxyModel.GET_DeleteDBProxyQuery,
    headers: ActionDeletedbproxyModel.GET_DeleteDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an existing DB proxy.',
      operationId: 'GET_DeleteDBProxy',
    },
  })
  .post('/#Action=DeleteDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbproxyModel.POST_DeleteDBProxyQuery,
    headers: ActionDeletedbproxyModel.POST_DeleteDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an existing DB proxy.',
      operationId: 'POST_DeleteDBProxy',
    },
  })
