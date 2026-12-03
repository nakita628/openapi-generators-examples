import { Elysia, t } from 'elysia'
import { ActionGetuserModel } from './model'

export const actionGetuser = new Elysia()
  .get('/#Action=GetUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetuserModel.GET_GetUserQuery,
    headers: ActionGetuserModel.GET_GetUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.</p>",
      operationId: 'GET_GetUser',
    },
  })
  .post('/#Action=GetUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetuserModel.POST_GetUserQuery,
    headers: ActionGetuserModel.POST_GetUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.</p>",
      operationId: 'POST_GetUser',
    },
  })
