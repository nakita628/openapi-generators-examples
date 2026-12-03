import { Elysia, t } from 'elysia'
import { ActionListmanagedinsightrulesModel } from './model'

export const actionListmanagedinsightrules = new Elysia()
  .get('/#Action=ListManagedInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmanagedinsightrulesModel.GET_ListManagedInsightRulesQuery,
    headers: ActionListmanagedinsightrulesModel.GET_ListManagedInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
      operationId: 'GET_ListManagedInsightRules',
    },
  })
  .post('/#Action=ListManagedInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmanagedinsightrulesModel.POST_ListManagedInsightRulesQuery,
    headers: ActionListmanagedinsightrulesModel.POST_ListManagedInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
      operationId: 'POST_ListManagedInsightRules',
    },
  })
