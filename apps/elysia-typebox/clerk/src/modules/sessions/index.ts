import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  CookiesSchema,
  ReverificationSchema,
  SessionSchema,
  SessionActivityResponseSchema,
  SessionRefreshSchema,
  SessionTaskSchema,
  TokenSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Cookies: CookiesSchema,
    Reverification: ReverificationSchema,
    Session: SessionSchema,
    SessionActivityResponse: SessionActivityResponseSchema,
    SessionRefresh: SessionRefreshSchema,
    SessionTask: SessionTaskSchema,
    Token: TokenSchema,
  })
  .get('/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.GetSessionListQuery,
    response: {
      200: SessionsModel.GetSessionListResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'List all sessions',
      description:
        'Returns a list of sessions matching the provided criteria.\nThe sessions are returned sorted by creation date, with the newest sessions appearing first.\n\nNote: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.\n\n**Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however\nmoving forward at least one of `client_id` or `user_id` parameters should be provided.',
      operationId: 'GetSessionList',
    },
  })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: SessionsModel.createSessionBody,
    response: {
      200: 'Session',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Create a new active session',
      description:
        'Create a new active session for the provided user ID.\n\n**This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,\nwe recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.',
      operationId: 'createSession',
    },
  })
  .get('/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.GetSessionParams,
    response: { 200: 'Session', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Sessions'],
      summary: 'Retrieve a session',
      description: 'Retrieve the details of a session',
      operationId: 'GetSession',
    },
  })
  .patch('/sessions/:session_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.UpdateSessionParams,
    body: SessionsModel.UpdateSessionBody,
    response: {
      200: 'Session',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Update a session',
      description:
        "Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.\n\n`expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.\n\nOnly active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.\n\nTake the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.\n\nRequires a plan that includes custom session duration.",
      operationId: 'UpdateSession',
    },
  })
  .post('/sessions/:session_id/refresh', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.RefreshSessionParams,
    body: SessionsModel.RefreshSessionBody,
    response: { 200: 'SessionRefresh', 400: 'ClerkErrors', 401: 'ClerkErrors', 403: 'ClerkErrors' },
    detail: {
      tags: ['Sessions'],
      summary: 'Refresh a session',
      description:
        'Refreshes a session by creating a new session token. A 401 is returned when there\nare validation errors, which signals the SDKs to fall back to the handshake flow.',
      operationId: 'RefreshSession',
    },
  })
  .get('/sessions/:session_id/reverifications/:reverification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.GetReverificationParams,
    response: { 200: 'Reverification', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Sessions'],
      summary: 'Retrieve a reverification',
      description:
        "Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).\n",
      operationId: 'GetReverification',
    },
  })
  .post('/sessions/:session_id/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.RevokeSessionParams,
    body: SessionsModel.RevokeSessionBody,
    response: {
      200: 'Session',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Revoke a session',
      description:
        'Sets the status of a session as "revoked", which is an unauthenticated state.\nIn multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.',
      operationId: 'RevokeSession',
    },
  })
  .post('/sessions/:session_id/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.CreateSessionTokenParams,
    body: SessionsModel.CreateSessionTokenBody,
    response: {
      200: SessionsModel.CreateSessionTokenResponse200,
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Create a session token',
      description: 'Creates a session JSON Web Token (JWT) based on a session.',
      operationId: 'CreateSessionToken',
    },
  })
  .post('/sessions/:session_id/tokens/:template_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.CreateSessionTokenFromTemplateParams,
    body: SessionsModel.CreateSessionTokenFromTemplateBody,
    response: {
      200: SessionsModel.CreateSessionTokenFromTemplateResponse200,
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Create a session token from a JWT template',
      description:
        'Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance',
      operationId: 'CreateSessionTokenFromTemplate',
    },
  })
