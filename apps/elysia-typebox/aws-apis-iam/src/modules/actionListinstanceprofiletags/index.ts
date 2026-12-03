import { Elysia, t } from 'elysia'
import { ActionListinstanceprofiletagsModel } from './model'

export const actionListinstanceprofiletags = new Elysia()
  .get('/#Action=ListInstanceProfileTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofiletagsModel.GET_ListInstanceProfileTagsQuery,
    headers: ActionListinstanceprofiletagsModel.GET_ListInstanceProfileTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_ListInstanceProfileTags',
    },
  })
  .post('/#Action=ListInstanceProfileTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListinstanceprofiletagsModel.POST_ListInstanceProfileTagsQuery,
    headers: ActionListinstanceprofiletagsModel.POST_ListInstanceProfileTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_ListInstanceProfileTags',
    },
  })
