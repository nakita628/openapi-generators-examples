import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  DeleteMySessionsCountSchema,
  ErrorGenericSchema,
  SessionSchema,
  SuccessfulNativeLoginSchema,
  EmptyResponseResponse,
  ListMySessionsResponse,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    describeRoute({
      description:
        'This endpoints returns all other active sessions that belong to the logged-in user.\nThe current session can be retrieved by calling the `/sessions/whoami` endpoint.',
      operationId: 'listMySessions',
      responses: {
        '200': ListMySessionsResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Get My Active Sessions',
      tags: ['frontend'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-session-token': Schema.optionalKey(Schema.String),
          cookie: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    describeRoute({
      description:
        'Calling this endpoint invalidates all except the current session that belong to the logged-in user.\nSession data are not deleted.',
      operationId: 'disableMyOtherSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteMySessionsCountSchema)),
            },
          },
          description: 'deleteMySessionsCount',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Disable my other sessions',
      tags: ['frontend'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-session-token': Schema.optionalKey(Schema.String),
          cookie: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/token-exchange',
    describeRoute({
      operationId: 'exchangeSessionToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema)),
            },
          },
          description: 'successfulNativeLogin',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '410': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Exchange Session Token',
      tags: ['frontend'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ init_code: Schema.String, return_to_code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/whoami',
    describeRoute({
      description:
        'Uses the HTTP Headers in the GET request to determine (e.g. by using checking the cookies) who is authenticated.\nReturns a session object in the body or 401 if the credentials are invalid or no credentials were sent.\nWhen the request it successful it adds the user ID to the \'X-Kratos-Authenticated-Identity-Id\' header\nin the response.\n\nIf you call this endpoint from a server-side application, you must forward the HTTP Cookie Header to this endpoint:\n\n```js\npseudo-code example\nrouter.get(\'/protected-endpoint\', async function (req, res) {\nconst session = await client.toSession(undefined, req.header(\'cookie\'))\n\nconsole.log(session)\n})\n```\n\nWhen calling this endpoint from a non-browser application (e.g. mobile app) you must include the session token:\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token")\n\nconsole.log(session)\n```\n\nWhen using a token template, the token is included in the `tokenized` field of the session.\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token", { tokenize_as: "example-jwt-template" })\n\nconsole.log(session.tokenized) // The JWT\n```\n\nDepending on your configuration this endpoint might return a 403 status code if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nThis endpoint is useful for:\n\nAJAX calls. Remember to send credentials and set up CORS correctly!\nReverse proxies and API Gateways\nServer-side calls - use the `X-Session-Token` header!\n\nThis endpoint authenticates users by checking:\n\nif the `Cookie` HTTP header was set containing an Ory Kratos Session Cookie;\nif the `Authorization: bearer <ory-session-token>` HTTP header was set with a valid Ory Kratos Session Token;\nif the `X-Session-Token` HTTP header was set with a valid Ory Kratos Session Token.\n\nIf none of these headers are set or the cookie or token are invalid, the endpoint returns a HTTP 401 status code.\n\nAs explained above, this request may fail due to several reasons. The `error.id` can be one of:\n\n`session_inactive`: No active session was found in the request (e.g. no Ory Session Cookie / Ory Session Token).\n`session_aal2_required`: An active session was found but it does not fulfil the Authenticator Assurance Level, implying that the session must (e.g.) authenticate the second factor.',
      operationId: 'toSession',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
          description: 'session',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Check Who the Current HTTP Session Belongs To',
      tags: ['frontend'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tokenize_as: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-session-token': Schema.optionalKey(Schema.String),
          cookie: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    describeRoute({
      description:
        'Calling this endpoint invalidates the specified session. The current session cannot be revoked.\nSession data are not deleted.',
      operationId: 'disableMySession',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Disable one of my sessions',
      tags: ['frontend'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-session-token': Schema.optionalKey(Schema.String),
          cookie: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
