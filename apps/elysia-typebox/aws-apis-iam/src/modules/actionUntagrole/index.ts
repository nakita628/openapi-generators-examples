import { Elysia, t } from 'elysia'
import { ActionUntagroleModel } from './model'

export const actionUntagrole = new Elysia()
  .get('/#Action=UntagRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagroleModel.GET_UntagRoleQuery,
    headers: ActionUntagroleModel.GET_UntagRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagRole',
    },
  })
  .post('/#Action=UntagRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagroleModel.POST_UntagRoleQuery,
    headers: ActionUntagroleModel.POST_UntagRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagRole',
    },
  })
