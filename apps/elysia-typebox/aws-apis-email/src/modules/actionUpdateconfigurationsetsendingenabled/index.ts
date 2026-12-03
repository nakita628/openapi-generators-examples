import { Elysia, t } from 'elysia'
import { ActionUpdateconfigurationsetsendingenabledModel } from './model'

export const actionUpdateconfigurationsetsendingenabled = new Elysia()
  .get('/#Action=UpdateConfigurationSetSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsetsendingenabledModel.GET_UpdateConfigurationSetSendingEnabledQuery,
    headers:
      ActionUpdateconfigurationsetsendingenabledModel.GET_UpdateConfigurationSetSendingEnabledHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateConfigurationSetSendingEnabled',
    },
  })
  .post('/#Action=UpdateConfigurationSetSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdateconfigurationsetsendingenabledModel.POST_UpdateConfigurationSetSendingEnabledQuery,
    headers:
      ActionUpdateconfigurationsetsendingenabledModel.POST_UpdateConfigurationSetSendingEnabledHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateConfigurationSetSendingEnabled',
    },
  })
