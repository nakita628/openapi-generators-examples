import { Elysia, t } from 'elysia'
import { ActionDeletedbinstanceModel } from './model'

export const actionDeletedbinstance = new Elysia()
  .get('/#Action=DeleteDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbinstanceModel.GET_DeleteDBInstanceQuery,
    headers: ActionDeletedbinstanceModel.GET_DeleteDBInstanceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Deletes a previously provisioned instance.',
      operationId: 'GET_DeleteDBInstance',
    },
  })
  .post('/#Action=DeleteDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbinstanceModel.POST_DeleteDBInstanceQuery,
    headers: ActionDeletedbinstanceModel.POST_DeleteDBInstanceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Deletes a previously provisioned instance.',
      operationId: 'POST_DeleteDBInstance',
    },
  })
