import { Elysia, t } from 'elysia'
import { ActionUntaginstanceprofileModel } from './model'

export const actionUntaginstanceprofile = new Elysia()
  .get('/#Action=UntagInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntaginstanceprofileModel.GET_UntagInstanceProfileQuery,
    headers: ActionUntaginstanceprofileModel.GET_UntagInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the IAM instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagInstanceProfile',
    },
  })
  .post('/#Action=UntagInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntaginstanceprofileModel.POST_UntagInstanceProfileQuery,
    headers: ActionUntaginstanceprofileModel.POST_UntagInstanceProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the IAM instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagInstanceProfile',
    },
  })
