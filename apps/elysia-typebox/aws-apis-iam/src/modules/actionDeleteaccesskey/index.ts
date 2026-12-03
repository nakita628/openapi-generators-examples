import { Elysia, t } from 'elysia'
import { ActionDeleteaccesskeyModel } from './model'

export const actionDeleteaccesskey = new Elysia()
  .get('/#Action=DeleteAccessKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccesskeyModel.GET_DeleteAccessKeyQuery,
    headers: ActionDeleteaccesskeyModel.GET_DeleteAccessKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the access key pair associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>',
      operationId: 'GET_DeleteAccessKey',
    },
  })
  .post('/#Action=DeleteAccessKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteaccesskeyModel.POST_DeleteAccessKeyQuery,
    headers: ActionDeleteaccesskeyModel.POST_DeleteAccessKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the access key pair associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>',
      operationId: 'POST_DeleteAccessKey',
    },
  })
