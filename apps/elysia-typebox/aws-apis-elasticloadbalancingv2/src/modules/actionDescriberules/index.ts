import { Elysia, t } from 'elysia'
import { ActionDescriberulesModel } from './model'

export const actionDescriberules = new Elysia()
  .get('/#Action=DescribeRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberulesModel.GET_DescribeRulesQuery,
    headers: ActionDescriberulesModel.GET_DescribeRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
      operationId: 'GET_DescribeRules',
    },
  })
  .post('/#Action=DescribeRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberulesModel.POST_DescribeRulesQuery,
    headers: ActionDescriberulesModel.POST_DescribeRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
      operationId: 'POST_DescribeRules',
    },
  })
