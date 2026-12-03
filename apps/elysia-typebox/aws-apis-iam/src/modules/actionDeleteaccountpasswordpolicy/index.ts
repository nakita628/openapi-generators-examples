import { Elysia, t } from 'elysia'
import { ActionDeleteaccountpasswordpolicyModel } from './model'

export const actionDeleteaccountpasswordpolicy = new Elysia()
  .get('/#Action=DeleteAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccountpasswordpolicyModel.GET_DeleteAccountPasswordPolicyQuery,
    headers: ActionDeleteaccountpasswordpolicyModel.GET_DeleteAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
      operationId: 'GET_DeleteAccountPasswordPolicy',
    },
  })
  .post('/#Action=DeleteAccountPasswordPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccountpasswordpolicyModel.POST_DeleteAccountPasswordPolicyQuery,
    headers: ActionDeleteaccountpasswordpolicyModel.POST_DeleteAccountPasswordPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
      operationId: 'POST_DeleteAccountPasswordPolicy',
    },
  })
