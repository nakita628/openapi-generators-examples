import { Elysia, t } from 'elysia'
import { ActionDeleteconfigurationsetModel } from './model'

export const actionDeleteconfigurationset = new Elysia()
  .get('/#Action=DeleteConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteconfigurationsetModel.GET_DeleteConfigurationSetQuery,
    headers: ActionDeleteconfigurationsetModel.GET_DeleteConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteConfigurationSet',
    },
  })
  .post('/#Action=DeleteConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteconfigurationsetModel.POST_DeleteConfigurationSetQuery,
    headers: ActionDeleteconfigurationsetModel.POST_DeleteConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteConfigurationSet',
    },
  })
