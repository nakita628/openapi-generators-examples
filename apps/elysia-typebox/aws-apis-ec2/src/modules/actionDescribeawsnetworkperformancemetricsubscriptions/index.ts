import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeawsnetworkperformancemetricsubscriptionsModel } from './model'

export const actionDescribeawsnetworkperformancemetricsubscriptions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeawsnetworkperformancemetricsubscriptionsModel.GET_DescribeAwsNetworkPerformanceMetricSubscriptionsQuery,
    headers:
      ActionDescribeawsnetworkperformancemetricsubscriptionsModel.GET_DescribeAwsNetworkPerformanceMetricSubscriptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the current Infrastructure Performance metric subscriptions.',
      operationId: 'GET_DescribeAwsNetworkPerformanceMetricSubscriptions',
    },
  })
  .post('/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeawsnetworkperformancemetricsubscriptionsModel.POST_DescribeAwsNetworkPerformanceMetricSubscriptionsQuery,
    headers:
      ActionDescribeawsnetworkperformancemetricsubscriptionsModel.POST_DescribeAwsNetworkPerformanceMetricSubscriptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the current Infrastructure Performance metric subscriptions.',
      operationId: 'POST_DescribeAwsNetworkPerformanceMetricSubscriptions',
    },
  })
