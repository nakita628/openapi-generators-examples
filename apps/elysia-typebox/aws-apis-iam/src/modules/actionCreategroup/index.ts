import { Elysia, t } from 'elysia'
import { ActionCreategroupModel } from './model'

export const actionCreategroup = new Elysia()
  .get('/#Action=CreateGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreategroupModel.GET_CreateGroupQuery,
    headers: ActionCreategroupModel.GET_CreateGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new group.</p> <p> For information about the number of groups you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_CreateGroup',
    },
  })
  .post('/#Action=CreateGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreategroupModel.POST_CreateGroupQuery,
    headers: ActionCreategroupModel.POST_CreateGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new group.</p> <p> For information about the number of groups you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_CreateGroup',
    },
  })
