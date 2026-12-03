import { Elysia, t } from 'elysia'
import { ActionDisableloggingModel } from './model'

export const actionDisablelogging = new Elysia()
  .get('/#Action=DisableLogging', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableloggingModel.GET_DisableLoggingQuery,
    headers: ActionDisableloggingModel.GET_DisableLoggingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      operationId: 'GET_DisableLogging',
    },
  })
  .post('/#Action=DisableLogging', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableloggingModel.POST_DisableLoggingQuery,
    headers: ActionDisableloggingModel.POST_DisableLoggingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      operationId: 'POST_DisableLogging',
    },
  })
