import { Elysia, t } from 'elysia'
import { ActionListaccesskeysModel } from './model'

export const actionListaccesskeys = new Elysia()
  .get('/#Action=ListAccessKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListaccesskeysModel.GET_ListAccessKeysQuery,
    headers: ActionListaccesskeysModel.GET_ListAccessKeysHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list.</p> <p>Although each user is limited to a small number of keys, you can still paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p> <p>If the <code>UserName</code> is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. If a temporary access key is used, then <code>UserName</code> is required. If a long-term key is assigned to the user, then <code>UserName</code> is not required. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p> <note> <p>To ensure the security of your Amazon Web Services account, the secret access key is accessible only during key and user creation.</p> </note>',
      operationId: 'GET_ListAccessKeys',
    },
  })
  .post('/#Action=ListAccessKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListaccesskeysModel.POST_ListAccessKeysQuery,
    headers: ActionListaccesskeysModel.POST_ListAccessKeysHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list.</p> <p>Although each user is limited to a small number of keys, you can still paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p> <p>If the <code>UserName</code> is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. If a temporary access key is used, then <code>UserName</code> is required. If a long-term key is assigned to the user, then <code>UserName</code> is not required. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p> <note> <p>To ensure the security of your Amazon Web Services account, the secret access key is accessible only during key and user creation.</p> </note>',
      operationId: 'POST_ListAccessKeys',
    },
  })
