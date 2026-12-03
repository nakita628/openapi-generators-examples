import { Elysia, t } from 'elysia'
import { ActionDeleteinsightrulesModel } from './model'

export const actionDeleteinsightrules = new Elysia()
  .get('/#Action=DeleteInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinsightrulesModel.GET_DeleteInsightRulesQuery,
    headers: ActionDeleteinsightrulesModel.GET_DeleteInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
      operationId: 'GET_DeleteInsightRules',
    },
  })
  .post('/#Action=DeleteInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinsightrulesModel.POST_DeleteInsightRulesQuery,
    headers: ActionDeleteinsightrulesModel.POST_DeleteInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
      operationId: 'POST_DeleteInsightRules',
    },
  })
