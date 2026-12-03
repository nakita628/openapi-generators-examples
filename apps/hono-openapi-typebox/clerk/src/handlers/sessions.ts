import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  SessionListResponse,
  SessionResponse,
  PaymentRequiredResponse,
  SessionRefreshResponse,
  ReverificationResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    describeRoute({
      operationId: 'GetSessionList',
      tags: ['Sessions'],
      summary: 'List all sessions',
      description:
        'Returns a list of sessions matching the provided criteria.\nThe sessions are returned sorted by creation date, with the newest sessions appearing first.\n\nNote: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.\n\n**Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however\nmoving forward at least one of `client_id` or `user_id` parameters should be provided.',
      responses: {
        '200': SessionListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('abandoned'),
              Type.Literal('active'),
              Type.Literal('ended'),
              Type.Literal('expired'),
              Type.Literal('removed'),
              Type.Literal('replaced'),
              Type.Literal('revoked'),
            ]),
          ),
          paginated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    describeRoute({
      operationId: 'createSession',
      tags: ['Sessions'],
      summary: 'Create a new active session',
      description:
        'Create a new active session for the provided user ID.\n\n**This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,\nwe recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({ description: 'The ID representing the user' }),
          active_organization_id: Type.Optional(
            Type.String({
              description: 'The ID of the organization to set as active for this session',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    describeRoute({
      operationId: 'GetSession',
      tags: ['Sessions'],
      summary: 'Retrieve a session',
      description: 'Retrieve the details of a session',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    describeRoute({
      operationId: 'UpdateSession',
      tags: ['Sessions'],
      summary: 'Update a session',
      description:
        "Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.\n\n`expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.\n\nOnly active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.\n\nTake the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.\n\nRequires a plan that includes custom session duration.",
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            expire_at: Type.String({
              format: 'date-time',
              description:
                'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    describeRoute({
      operationId: 'RefreshSession',
      tags: ['Sessions'],
      summary: 'Refresh a session',
      description:
        'Refreshes a session by creating a new session token. A 401 is returned when there\nare validation errors, which signals the SDKs to fall back to the handshake flow.',
      responses: {
        '200': SessionRefreshResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            expired_token: Type.String({
              description:
                'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
            }),
            refresh_token: Type.String({
              description:
                "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
            }),
            request_origin: Type.String({ description: 'The origin of the request.' }),
            request_headers: Type.Optional(
              Type.Union([Type.Any({ description: 'The headers of the request.' }), Type.Null()]),
            ),
            format: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('token'), Type.Literal('cookie')], {
                  description: 'The format of the response.',
                  default: 'token',
                }),
                Type.Null(),
              ]),
            ),
            request_originating_ip: Type.Optional(
              Type.Union([
                Type.String({ description: 'The IP address of the request.' }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    describeRoute({
      operationId: 'GetReverification',
      tags: ['Sessions'],
      summary: 'Retrieve a reverification',
      description:
        "Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).\n",
      responses: {
        '200': ReverificationResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ session_id: Type.String(), reverification_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    describeRoute({
      operationId: 'RevokeSession',
      tags: ['Sessions'],
      summary: 'Revoke a session',
      description:
        'Sets the status of a session as "revoked", which is an unauthenticated state.\nIn multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            reset_device_trust: Type.Optional(
              Type.Boolean({
                description:
                  "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
                default: false,
              }),
            ),
            reset_client_trust: Type.Optional(
              Type.Boolean({
                description:
                  'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
                deprecated: true,
                default: false,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    describeRoute({
      operationId: 'CreateSessionToken',
      tags: ['Sessions'],
      summary: 'Create a session token',
      description: 'Creates a session JSON Web Token (JWT) based on a session.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    object: Type.Optional(Type.Literal('token')),
                    jwt: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          expires_in_seconds: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 30,
                maximum: 315360000,
                description: 'Use this parameter to override the default session token lifetime.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    describeRoute({
      operationId: 'CreateSessionTokenFromTemplate',
      tags: ['Sessions'],
      summary: 'Create a session token from a JWT template',
      description:
        'Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    object: Type.Optional(Type.Literal('token')),
                    jwt: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ session_id: Type.String(), template_name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          expires_in_seconds: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 30,
                maximum: 315360000,
                description: 'Use this parameter to override the JWT lifetime.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
