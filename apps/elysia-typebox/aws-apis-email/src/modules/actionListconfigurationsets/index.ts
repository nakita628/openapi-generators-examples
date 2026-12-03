import { Elysia, t } from 'elysia'
import { ActionListconfigurationsetsModel } from './model'

export const actionListconfigurationsets = new Elysia()
  .get('/#Action=ListConfigurationSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListconfigurationsetsModel.GET_ListConfigurationSetsQuery,
    headers: ActionListconfigurationsetsModel.GET_ListConfigurationSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of the configuration sets associated with your Amazon SES account in the current AWS Region. For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second. This operation will return up to 1,000 configuration sets each time it is run. If your Amazon SES account has more than 1,000 configuration sets, this operation will also return a NextToken element. You can then execute the <code>ListConfigurationSets</code> operation again, passing the <code>NextToken</code> parameter and the value of the NextToken element to retrieve additional results.</p>',
      operationId: 'GET_ListConfigurationSets',
    },
  })
  .post('/#Action=ListConfigurationSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListconfigurationsetsModel.POST_ListConfigurationSetsQuery,
    headers: ActionListconfigurationsetsModel.POST_ListConfigurationSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of the configuration sets associated with your Amazon SES account in the current AWS Region. For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <p>You can execute this operation no more than once per second. This operation will return up to 1,000 configuration sets each time it is run. If your Amazon SES account has more than 1,000 configuration sets, this operation will also return a NextToken element. You can then execute the <code>ListConfigurationSets</code> operation again, passing the <code>NextToken</code> parameter and the value of the NextToken element to retrieve additional results.</p>',
      operationId: 'POST_ListConfigurationSets',
    },
  })
