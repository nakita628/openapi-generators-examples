import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersUseridParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Management'],
      summary: 'Unlink User',
      description:
        'Deletes a User and all of their data permanently, and invalidates any associated sessions, authorization codes, and access/refresh tokens',
      operationId: 'deleteUsersUserid',
      security: [{ ClientAccessToken: [] }],
    },
  })
  .delete('/users/:userId/authorization', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersUseridAuthorizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Management'],
      summary: 'Deauthorize User',
      description:
        "Deletes the User's stored vendor authorizations and credentials, invalidates any associated sessions, authorization codes, and access/refresh tokens.\n\nAll other User data is retained, and if the User is sent through the Link User flow in the future their account will be just as they left it.\n\nNo webhook events will be generated for a deauthorized user.",
      operationId: 'deleteUsersUseridAuthorization',
      security: [{ ClientAccessToken: [] }],
    },
  })
  .post('/users/:userId/link', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersUseridLinkParams,
    body: UsersModel.postUsersUseridLinkBody,
    response: { 200: UsersModel.postUsersUseridLinkResponse200 },
    detail: {
      tags: ['User Management'],
      summary: 'Link User',
      description:
        'Creates an Enode Link session attached to the provided User ID. If this User does not exist, it will be created. The returned `linkState` gives the user short-lived access to Enode Link.',
      operationId: 'postUsersUseridLink',
      security: [{ ClientAccessToken: [] }],
    },
  })
