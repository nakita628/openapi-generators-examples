import { Elysia, t } from 'elysia'
import { ActionDisableinsightrulesModel } from './model'

export const actionDisableinsightrules = new Elysia()
  .get('/#Action=DisableInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableinsightrulesModel.GET_DisableInsightRulesQuery,
    headers: ActionDisableinsightrulesModel.GET_DisableInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
      operationId: 'GET_DisableInsightRules',
    },
  })
  .post('/#Action=DisableInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableinsightrulesModel.POST_DisableInsightRulesQuery,
    headers: ActionDisableinsightrulesModel.POST_DisableInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
      operationId: 'POST_DisableInsightRules',
    },
  })
