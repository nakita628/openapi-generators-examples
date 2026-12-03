import { Elysia, t } from 'elysia'
import { ActionUpdateconfigurationsetreputationmetricsenabledModel } from './model'

export const actionUpdateconfigurationsetreputationmetricsenabled = new Elysia()
  .get('/#Action=UpdateConfigurationSetReputationMetricsEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsetreputationmetricsenabledModel.GET_UpdateConfigurationSetReputationMetricsEnabledQuery,
    headers:
      ActionUpdateconfigurationsetreputationmetricsenabledModel.GET_UpdateConfigurationSetReputationMetricsEnabledHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateConfigurationSetReputationMetricsEnabled',
    },
  })
  .post('/#Action=UpdateConfigurationSetReputationMetricsEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsetreputationmetricsenabledModel.POST_UpdateConfigurationSetReputationMetricsEnabledQuery,
    headers:
      ActionUpdateconfigurationsetreputationmetricsenabledModel.POST_UpdateConfigurationSetReputationMetricsEnabledHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateConfigurationSetReputationMetricsEnabled',
    },
  })
