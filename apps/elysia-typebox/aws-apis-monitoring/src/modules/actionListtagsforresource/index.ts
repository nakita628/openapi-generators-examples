import { Elysia, t } from 'elysia'
import { ActionListtagsforresourceModel } from './model'

export const actionListtagsforresource = new Elysia()
  .get('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.GET_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.GET_ListTagsForResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
      operationId: 'GET_ListTagsForResource',
    },
  })
  .post('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.POST_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.POST_ListTagsForResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
      operationId: 'POST_ListTagsForResource',
    },
  })
