import { Elysia, t } from 'elysia'
import { ConfigurationSetNameSchema } from '../../components/schemas'
import { ActionCreateconfigurationsetModel } from './model'

export const actionCreateconfigurationset = new Elysia()
  .model({ ConfigurationSetName: ConfigurationSetNameSchema })
  .get('/#Action=CreateConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateconfigurationsetModel.GET_CreateConfigurationSetQuery,
    headers: ActionCreateconfigurationsetModel.GET_CreateConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateConfigurationSet',
    },
  })
  .post('/#Action=CreateConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateconfigurationsetModel.POST_CreateConfigurationSetQuery,
    headers: ActionCreateconfigurationsetModel.POST_CreateConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateConfigurationSet',
    },
  })
