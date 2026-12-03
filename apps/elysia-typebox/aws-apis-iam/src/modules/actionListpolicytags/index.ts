import { Elysia, t } from 'elysia'
import { ActionListpolicytagsModel } from './model'

export const actionListpolicytags = new Elysia()
  .get('/#Action=ListPolicyTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListpolicytagsModel.GET_ListPolicyTagsQuery,
    headers: ActionListpolicytagsModel.GET_ListPolicyTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_ListPolicyTags',
    },
  })
  .post('/#Action=ListPolicyTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListpolicytagsModel.POST_ListPolicyTagsQuery,
    headers: ActionListpolicytagsModel.POST_ListPolicyTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_ListPolicyTags',
    },
  })
