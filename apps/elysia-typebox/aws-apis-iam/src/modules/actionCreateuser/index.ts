import { Elysia, t } from 'elysia'
import { TagSchema, TagKeyTypeSchema, TagValueTypeSchema } from '../../components/schemas'
import { ActionCreateuserModel } from './model'

export const actionCreateuser = new Elysia()
  .model({ Tag: TagSchema, TagKeyType: TagKeyTypeSchema, TagValueType: TagValueTypeSchema })
  .get('/#Action=CreateUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateuserModel.GET_CreateUserQuery,
    headers: ActionCreateuserModel.GET_CreateUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new IAM user for your Amazon Web Services account.</p> <p> For information about quotas for the number of IAM users you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_CreateUser',
    },
  })
  .post('/#Action=CreateUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateuserModel.POST_CreateUserQuery,
    headers: ActionCreateuserModel.POST_CreateUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new IAM user for your Amazon Web Services account.</p> <p> For information about quotas for the number of IAM users you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_CreateUser',
    },
  })
