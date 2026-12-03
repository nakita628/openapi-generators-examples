import { Elysia, t } from 'elysia'
import { ActionDescribeinsightrulesModel } from './model'

export const actionDescribeinsightrules = new Elysia()
  .get('/#Action=DescribeInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinsightrulesModel.GET_DescribeInsightRulesQuery,
    headers: ActionDescribeinsightrulesModel.GET_DescribeInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>',
      operationId: 'GET_DescribeInsightRules',
    },
  })
  .post('/#Action=DescribeInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinsightrulesModel.POST_DescribeInsightRulesQuery,
    headers: ActionDescribeinsightrulesModel.POST_DescribeInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>',
      operationId: 'POST_DescribeInsightRules',
    },
  })
