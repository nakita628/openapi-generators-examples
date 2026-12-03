import { Elysia, t } from 'elysia'
import {
  ErrorSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ErrorSchema: ErrorSchemaSchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserSchema' },
    detail: {
      tags: ['user'],
      summary: 'Fetch the latest user account information.',
      operationId: 'getUser',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .put('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.putUserBody,
    response: { 200: 'UserSchema', 400: 'ErrorSchema', 429: UserModel.putUserResponse429 },
    detail: {
      tags: ['user'],
      summary: 'Update certain properties of the current user account.',
      operationId: 'putUser',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .get('/user/identities/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserIdentitiesAuthorizeQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['user'],
      summary:
        'Links an OAuth identity to an existing user. Redirects to an external OAuth provider.',
      operationId: 'getUserIdentitiesAuthorize',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .delete('/user/identities/:identityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserIdentitiesByIdentityIdParams,
    response: {
      200: UserModel.deleteUserIdentitiesByIdentityIdResponse200,
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
      422: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: 'Unlinks an identity from the current user.',
      operationId: 'deleteUserIdentitiesByIdentityId',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .get('/user/oauth/grants', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserModel.getUserOauthGrantsResponse200,
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['user', 'oauth-server'],
      summary: 'List OAuth grants',
      description:
        'Retrieves a list of all OAuth grants that the authenticated user has authorized. Only available when OAuth server is enabled.\n',
      operationId: 'getUserOauthGrants',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .delete('/user/oauth/grants', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.deleteUserOauthGrantsQuery,
    response: {
      204: t.Void(),
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['user', 'oauth-server'],
      summary: 'Revoke OAuth grant',
      description:
        "Revokes the user's OAuth grant for a specific client. This will: - Mark the consent as revoked - Delete all active sessions associated with this OAuth client - Invalidate all refresh tokens for those sessions\nOnly available when OAuth server is enabled.\n",
      operationId: 'deleteUserOauthGrants',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
