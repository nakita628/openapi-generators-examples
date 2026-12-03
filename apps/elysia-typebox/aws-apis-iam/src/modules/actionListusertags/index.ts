import { Elysia, t } from 'elysia'
import { ActionListusertagsModel } from './model'

export const actionListusertags = new Elysia()
  .get('/#Action=ListUserTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListusertagsModel.GET_ListUserTagsQuery,
    headers: ActionListusertagsModel.GET_ListUserTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_ListUserTags',
    },
  })
  .post('/#Action=ListUserTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListusertagsModel.POST_ListUserTagsQuery,
    headers: ActionListusertagsModel.POST_ListUserTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_ListUserTags',
    },
  })
