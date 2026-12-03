import { Elysia, t } from 'elysia'
import { ActionAuthorizedatashareModel } from './model'

export const actionAuthorizedatashare = new Elysia()
  .get('/#Action=AuthorizeDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizedatashareModel.GET_AuthorizeDataShareQuery,
    headers: ActionAuthorizedatashareModel.GET_AuthorizeDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      operationId: 'GET_AuthorizeDataShare',
    },
  })
  .post('/#Action=AuthorizeDataShare', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizedatashareModel.POST_AuthorizeDataShareQuery,
    headers: ActionAuthorizedatashareModel.POST_AuthorizeDataShareHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      operationId: 'POST_AuthorizeDataShare',
    },
  })
