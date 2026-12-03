import { Elysia, t } from 'elysia'
import { ActionDeauthorizedatashareModel } from './model'

export const actionDeauthorizedatashare = new Elysia()
  .get('/#Action=DeauthorizeDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeauthorizedatashareModel.GET_DeauthorizeDataShareQuery,
    headers: ActionDeauthorizedatashareModel.GET_DeauthorizeDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
      operationId: 'GET_DeauthorizeDataShare',
    },
  })
  .post('/#Action=DeauthorizeDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeauthorizedatashareModel.POST_DeauthorizeDataShareQuery,
    headers: ActionDeauthorizedatashareModel.POST_DeauthorizeDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
      operationId: 'POST_DeauthorizeDataShare',
    },
  })
