import { Elysia, t } from 'elysia'
import { ActionDeleteusagelimitModel } from './model'

export const actionDeleteusagelimit = new Elysia()
  .get('/#Action=DeleteUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteusagelimitModel.GET_DeleteUsageLimitQuery,
    headers: ActionDeleteusagelimitModel.GET_DeleteUsageLimitHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a usage limit from a cluster.',
      operationId: 'GET_DeleteUsageLimit',
    },
  })
  .post('/#Action=DeleteUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteusagelimitModel.POST_DeleteUsageLimitQuery,
    headers: ActionDeleteusagelimitModel.POST_DeleteUsageLimitHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a usage limit from a cluster.',
      operationId: 'POST_DeleteUsageLimit',
    },
  })
