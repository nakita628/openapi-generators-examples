import { Elysia, t } from 'elysia'
import { ActionUpdateaccountpasswordpolicyModel } from './model'

export const actionUpdateaccountpasswordpolicy = new Elysia()
  .get('/#Action=UpdateAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateaccountpasswordpolicyModel.GET_UpdateAccountPasswordPolicyQuery,
    headers: ActionUpdateaccountpasswordpolicyModel.GET_UpdateAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the password policy settings for the Amazon Web Services account.</p> <note> <p>This operation does not support partial updates. No parameters are required, but if you do not specify a parameter, that parameter\'s value reverts to its default value. See the <b>Request Parameters</b> section for each parameter\'s default value. Also note that some parameters do not allow the default parameter to be explicitly set. Instead, to invoke the default value, do not include that parameter when you invoke the operation.</p> </note> <p> For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_UpdateAccountPasswordPolicy',
    },
  })
  .post('/#Action=UpdateAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateaccountpasswordpolicyModel.POST_UpdateAccountPasswordPolicyQuery,
    headers: ActionUpdateaccountpasswordpolicyModel.POST_UpdateAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the password policy settings for the Amazon Web Services account.</p> <note> <p>This operation does not support partial updates. No parameters are required, but if you do not specify a parameter, that parameter\'s value reverts to its default value. See the <b>Request Parameters</b> section for each parameter\'s default value. Also note that some parameters do not allow the default parameter to be explicitly set. Instead, to invoke the default value, do not include that parameter when you invoke the operation.</p> </note> <p> For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_UpdateAccountPasswordPolicy',
    },
  })
