import { Elysia, t } from 'elysia'
import { ActionDeleteconfigurationseteventdestinationModel } from './model'

export const actionDeleteconfigurationseteventdestination = new Elysia()
  .get('/#Action=DeleteConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeleteconfigurationseteventdestinationModel.GET_DeleteConfigurationSetEventDestinationQuery,
    headers:
      ActionDeleteconfigurationseteventdestinationModel.GET_DeleteConfigurationSetEventDestinationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteConfigurationSetEventDestination',
    },
  })
  .post('/#Action=DeleteConfigurationSetEventDestination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeleteconfigurationseteventdestinationModel.POST_DeleteConfigurationSetEventDestinationQuery,
    headers:
      ActionDeleteconfigurationseteventdestinationModel.POST_DeleteConfigurationSetEventDestinationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteConfigurationSetEventDestination',
    },
  })
