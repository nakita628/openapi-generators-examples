import { Elysia, t } from 'elysia'
import { ActionEnableinsightrulesModel } from './model'

export const actionEnableinsightrules = new Elysia()
  .get('/#Action=EnableInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableinsightrulesModel.GET_EnableInsightRulesQuery,
    headers: ActionEnableinsightrulesModel.GET_EnableInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
      operationId: 'GET_EnableInsightRules',
    },
  })
  .post('/#Action=EnableInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableinsightrulesModel.POST_EnableInsightRulesQuery,
    headers: ActionEnableinsightrulesModel.POST_EnableInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
      operationId: 'POST_EnableInsightRules',
    },
  })
