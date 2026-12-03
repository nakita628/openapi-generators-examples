import { Elysia, t } from 'elysia'
import { ActionListsubscriptionsModel } from './model'

export const actionListsubscriptions = new Elysia()
  .get('/#Action=ListSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsubscriptionsModel.GET_ListSubscriptionsQuery,
    headers: ActionListsubscriptionsModel.GET_ListSubscriptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptions</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      operationId: 'GET_ListSubscriptions',
    },
  })
  .post('/#Action=ListSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsubscriptionsModel.POST_ListSubscriptionsQuery,
    headers: ActionListsubscriptionsModel.POST_ListSubscriptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptions</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      operationId: 'POST_ListSubscriptions',
    },
  })
