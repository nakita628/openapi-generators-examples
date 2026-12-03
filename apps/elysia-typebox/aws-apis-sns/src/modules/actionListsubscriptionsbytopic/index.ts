import { Elysia, t } from 'elysia'
import { ActionListsubscriptionsbytopicModel } from './model'

export const actionListsubscriptionsbytopic = new Elysia()
  .get('/#Action=ListSubscriptionsByTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsubscriptionsbytopicModel.GET_ListSubscriptionsByTopicQuery,
    headers: ActionListsubscriptionsbytopicModel.GET_ListSubscriptionsByTopicHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      operationId: 'GET_ListSubscriptionsByTopic',
    },
  })
  .post('/#Action=ListSubscriptionsByTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsubscriptionsbytopicModel.POST_ListSubscriptionsByTopicQuery,
    headers: ActionListsubscriptionsbytopicModel.POST_ListSubscriptionsByTopicHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      operationId: 'POST_ListSubscriptionsByTopic',
    },
  })
