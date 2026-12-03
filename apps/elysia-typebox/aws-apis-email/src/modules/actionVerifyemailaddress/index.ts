import { Elysia, t } from 'elysia'
import { ActionVerifyemailaddressModel } from './model'

export const actionVerifyemailaddress = new Elysia()
  .get('/#Action=VerifyEmailAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifyemailaddressModel.GET_VerifyEmailAddressQuery,
    headers: ActionVerifyemailaddressModel.GET_VerifyEmailAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      operationId: 'GET_VerifyEmailAddress',
    },
  })
  .post('/#Action=VerifyEmailAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionVerifyemailaddressModel.POST_VerifyEmailAddressQuery,
    headers: ActionVerifyemailaddressModel.POST_VerifyEmailAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      operationId: 'POST_VerifyEmailAddress',
    },
  })
