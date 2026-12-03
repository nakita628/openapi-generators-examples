import { Elysia, t } from 'elysia'
import { ActionDisableawsnetworkperformancemetricsubscriptionModel } from './model'

export const actionDisableawsnetworkperformancemetricsubscription = new Elysia()
  .get('/#Action=DisableAwsNetworkPerformanceMetricSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableawsnetworkperformancemetricsubscriptionModel.GET_DisableAwsNetworkPerformanceMetricSubscriptionQuery,
    headers:
      ActionDisableawsnetworkperformancemetricsubscriptionModel.GET_DisableAwsNetworkPerformanceMetricSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Disables Infrastructure Performance metric subscriptions.',
      operationId: 'GET_DisableAwsNetworkPerformanceMetricSubscription',
    },
  })
  .post('/#Action=DisableAwsNetworkPerformanceMetricSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableawsnetworkperformancemetricsubscriptionModel.POST_DisableAwsNetworkPerformanceMetricSubscriptionQuery,
    headers:
      ActionDisableawsnetworkperformancemetricsubscriptionModel.POST_DisableAwsNetworkPerformanceMetricSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Disables Infrastructure Performance metric subscriptions.',
      operationId: 'POST_DisableAwsNetworkPerformanceMetricSubscription',
    },
  })
