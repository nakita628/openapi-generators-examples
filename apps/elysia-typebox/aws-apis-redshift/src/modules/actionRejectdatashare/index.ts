import { Elysia, t } from 'elysia'
import { ActionRejectdatashareModel } from './model'

export const actionRejectdatashare = new Elysia()
  .get('/#Action=RejectDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectdatashareModel.GET_RejectDataShareQuery,
    headers: ActionRejectdatashareModel.GET_RejectDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'From a datashare consumer account, rejects the specified datashare.',
      operationId: 'GET_RejectDataShare',
    },
  })
  .post('/#Action=RejectDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectdatashareModel.POST_RejectDataShareQuery,
    headers: ActionRejectdatashareModel.POST_RejectDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'From a datashare consumer account, rejects the specified datashare.',
      operationId: 'POST_RejectDataShare',
    },
  })
