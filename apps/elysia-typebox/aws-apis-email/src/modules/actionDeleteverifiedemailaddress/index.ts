import { Elysia, t } from 'elysia'
import { ActionDeleteverifiedemailaddressModel } from './model'

export const actionDeleteverifiedemailaddress = new Elysia()
  .get('/#Action=DeleteVerifiedEmailAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedemailaddressModel.GET_DeleteVerifiedEmailAddressQuery,
    headers: ActionDeleteverifiedemailaddressModel.GET_DeleteVerifiedEmailAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      operationId: 'GET_DeleteVerifiedEmailAddress',
    },
  })
  .post('/#Action=DeleteVerifiedEmailAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedemailaddressModel.POST_DeleteVerifiedEmailAddressQuery,
    headers: ActionDeleteverifiedemailaddressModel.POST_DeleteVerifiedEmailAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      operationId: 'POST_DeleteVerifiedEmailAddress',
    },
  })
