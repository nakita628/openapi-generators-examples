import { Elysia, t } from 'elysia'
import { ActionUntagresourceModel } from './model'

export const actionUntagresource = new Elysia()
  .get('/#Action=UntagResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagresourceModel.GET_UntagResourceQuery,
    headers: ActionUntagresourceModel.GET_UntagResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      operationId: 'GET_UntagResource',
    },
  })
  .post('/#Action=UntagResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagresourceModel.POST_UntagResourceQuery,
    headers: ActionUntagresourceModel.POST_UntagResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      operationId: 'POST_UntagResource',
    },
  })
