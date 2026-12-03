import { Elysia, t } from 'elysia'
import { ActionDescribeexpressionsModel } from './model'

export const actionDescribeexpressions = new Elysia()
  .get('/#Action=DescribeExpressions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexpressionsModel.GET_DescribeExpressionsQuery,
    headers: ActionDescribeexpressionsModel.GET_DescribeExpressionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeExpressions',
    },
  })
  .post('/#Action=DescribeExpressions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexpressionsModel.POST_DescribeExpressionsQuery,
    headers: ActionDescribeexpressionsModel.POST_DescribeExpressionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeExpressions',
    },
  })
