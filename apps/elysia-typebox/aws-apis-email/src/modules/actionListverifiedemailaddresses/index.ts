import { Elysia, t } from 'elysia'
import { ActionListverifiedemailaddressesModel } from './model'

export const actionListverifiedemailaddresses = new Elysia()
  .get('/#Action=ListVerifiedEmailAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListverifiedemailaddressesModel.GET_ListVerifiedEmailAddressesQuery,
    headers: ActionListverifiedemailaddressesModel.GET_ListVerifiedEmailAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      operationId: 'GET_ListVerifiedEmailAddresses',
    },
  })
  .post('/#Action=ListVerifiedEmailAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListverifiedemailaddressesModel.POST_ListVerifiedEmailAddressesQuery,
    headers: ActionListverifiedemailaddressesModel.POST_ListVerifiedEmailAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      operationId: 'POST_ListVerifiedEmailAddresses',
    },
  })
