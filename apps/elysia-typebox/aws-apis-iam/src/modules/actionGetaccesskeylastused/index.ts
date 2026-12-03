import { Elysia, t } from 'elysia'
import { ActionGetaccesskeylastusedModel } from './model'

export const actionGetaccesskeylastused = new Elysia()
  .get('/#Action=GetAccessKeyLastUsed', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccesskeylastusedModel.GET_GetAccessKeyLastUsedQuery,
    headers: ActionGetaccesskeylastusedModel.GET_GetAccessKeyLastUsedHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      operationId: 'GET_GetAccessKeyLastUsed',
    },
  })
  .post('/#Action=GetAccessKeyLastUsed', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccesskeylastusedModel.POST_GetAccessKeyLastUsedQuery,
    headers: ActionGetaccesskeylastusedModel.POST_GetAccessKeyLastUsedHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      operationId: 'POST_GetAccessKeyLastUsed',
    },
  })
