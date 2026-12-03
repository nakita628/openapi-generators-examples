import { Elysia, t } from 'elysia'
import {
  AuthUserSchema,
  CredentialsRequestSchema,
  GrantSchema,
  GrantCreatedSchema,
  GrantListSchema,
  LogoutResponseSchema,
  PasswordChangeRequestSchema,
  ScopeSchema,
  ScopeRequestSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthUser: AuthUserSchema,
    CredentialsRequest: CredentialsRequestSchema,
    Grant: GrantSchema,
    GrantCreated: GrantCreatedSchema,
    GrantList: GrantListSchema,
    LogoutResponse: LogoutResponseSchema,
    PasswordChangeRequest: PasswordChangeRequestSchema,
    Scope: ScopeSchema,
    ScopeRequest: ScopeRequestSchema,
  })
  .get('/auth/grants', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.listGrantsQuery,
    response: { 200: 'GrantList', 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'List my grants',
      description:
        "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
      operationId: 'listGrants',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/auth/grants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.revokeGrantParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Revoke one of my grants',
      description:
        "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
      operationId: 'revokeGrant',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LogoutResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Log out',
      description:
        'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
      operationId: 'logout',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CredentialsRequest',
    response: {
      200: 'GrantCreated',
      400: t.Void(),
      401: t.Void(),
      413: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Log in with a password',
      description:
        'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
      operationId: 'login',
    },
  })
  .post('/auth/setup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CredentialsRequest',
    response: {
      201: 'GrantCreated',
      400: t.Void(),
      409: t.Void(),
      413: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Create the first admin',
      description:
        'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
      operationId: 'setupFirstAdmin',
    },
  })
  .post('/auth/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordChangeRequest',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      413: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Change my password',
      description:
        "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
      operationId: 'changePassword',
      security: [{ bearerAuth: [] }],
    },
  })
