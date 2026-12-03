import { Elysia, t } from 'elysia'
import { ActionEnableawsnetworkperformancemetricsubscriptionModel } from './model'

export const actionEnableawsnetworkperformancemetricsubscription = new Elysia()
  .get('/#Action=EnableAwsNetworkPerformanceMetricSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableawsnetworkperformancemetricsubscriptionModel.GET_EnableAwsNetworkPerformanceMetricSubscriptionQuery,
    headers:
      ActionEnableawsnetworkperformancemetricsubscriptionModel.GET_EnableAwsNetworkPerformanceMetricSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Enables Infrastructure Performance subscriptions.',
      operationId: 'GET_EnableAwsNetworkPerformanceMetricSubscription',
    },
  })
  .post('/#Action=EnableAwsNetworkPerformanceMetricSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableawsnetworkperformancemetricsubscriptionModel.POST_EnableAwsNetworkPerformanceMetricSubscriptionQuery,
    headers:
      ActionEnableawsnetworkperformancemetricsubscriptionModel.POST_EnableAwsNetworkPerformanceMetricSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Enables Infrastructure Performance subscriptions.',
      operationId: 'POST_EnableAwsNetworkPerformanceMetricSubscription',
    },
  })
