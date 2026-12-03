import { Elysia, t } from 'elysia'
import { ActionListtagsforresourceModel } from './model'

export const actionListtagsforresource = new Elysia()
  .get('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.GET_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.GET_ListTagsForResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      operationId: 'GET_ListTagsForResource',
    },
  })
  .post('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.POST_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.POST_ListTagsForResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      operationId: 'POST_ListTagsForResource',
    },
  })
