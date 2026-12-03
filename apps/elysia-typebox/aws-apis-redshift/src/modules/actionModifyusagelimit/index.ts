import { Elysia, t } from 'elysia'
import { ActionModifyusagelimitModel } from './model'

export const actionModifyusagelimit = new Elysia()
  .get('/#Action=ModifyUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyusagelimitModel.GET_ModifyUsageLimitQuery,
    headers: ActionModifyusagelimitModel.GET_ModifyUsageLimitHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      operationId: 'GET_ModifyUsageLimit',
    },
  })
  .post('/#Action=ModifyUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyusagelimitModel.POST_ModifyUsageLimitQuery,
    headers: ActionModifyusagelimitModel.POST_ModifyUsageLimitHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      operationId: 'POST_ModifyUsageLimit',
    },
  })
