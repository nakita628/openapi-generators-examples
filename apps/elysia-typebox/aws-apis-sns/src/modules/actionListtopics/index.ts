import { Elysia, t } from 'elysia'
import { ActionListtopicsModel } from './model'

export const actionListtopics = new Elysia()
  .get('/#Action=ListTopics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtopicsModel.GET_ListTopicsQuery,
    headers: ActionListtopicsModel.GET_ListTopicsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListTopics</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      operationId: 'GET_ListTopics',
    },
  })
  .post('/#Action=ListTopics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtopicsModel.POST_ListTopicsQuery,
    headers: ActionListtopicsModel.POST_ListTopicsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListTopics</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>",
      operationId: 'POST_ListTopics',
    },
  })
