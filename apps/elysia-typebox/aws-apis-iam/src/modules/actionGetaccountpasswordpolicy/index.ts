import { Elysia, t } from 'elysia'
import { ActionGetaccountpasswordpolicyModel } from './model'

export const actionGetaccountpasswordpolicy = new Elysia()
  .get('/#Action=GetAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountpasswordpolicyModel.GET_GetAccountPasswordPolicyQuery,
    headers: ActionGetaccountpasswordpolicyModel.GET_GetAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a>.',
      operationId: 'GET_GetAccountPasswordPolicy',
    },
  })
  .post('/#Action=GetAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountpasswordpolicyModel.POST_GetAccountPasswordPolicyQuery,
    headers: ActionGetaccountpasswordpolicyModel.POST_GetAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a>.',
      operationId: 'POST_GetAccountPasswordPolicy',
    },
  })
