import { Elysia, t } from 'elysia'
import { ActionUpdateassumerolepolicyModel } from './model'

export const actionUpdateassumerolepolicy = new Elysia()
  .get('/#Action=UpdateAssumeRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateassumerolepolicyModel.GET_UpdateAssumeRolePolicyQuery,
    headers: ActionUpdateassumerolepolicyModel.GET_UpdateAssumeRolePolicyHeaders,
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
        'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
      operationId: 'GET_UpdateAssumeRolePolicy',
    },
  })
  .post('/#Action=UpdateAssumeRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateassumerolepolicyModel.POST_UpdateAssumeRolePolicyQuery,
    headers: ActionUpdateassumerolepolicyModel.POST_UpdateAssumeRolePolicyHeaders,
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
        'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
      operationId: 'POST_UpdateAssumeRolePolicy',
    },
  })
