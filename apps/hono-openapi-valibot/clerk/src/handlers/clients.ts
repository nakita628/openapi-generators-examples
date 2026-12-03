import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientListResponse,
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  DeprecatedEndpointResponse,
  UnprocessableEntityResponse,
  ClientResponse,
  ResourceNotFoundResponse,
  Client2Response,
} from '../components'

export const clientsHandler = new Hono()
  .get(
    '/clients',
    describeRoute({
      deprecated: true,
      operationId: 'GetClientList',
      tags: ['Clients'],
      summary: 'List all clients',
      description:
        'Returns a list of all clients. The clients are returned sorted by creation date,\nwith the newest clients appearing first.\nWarning: the endpoint is being deprecated and will be removed in future versions.',
      responses: {
        '200': ClientListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '410': DeprecatedEndpointResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients/verify',
    describeRoute({
      operationId: 'VerifyClient',
      tags: ['Clients'],
      summary: 'Verify a client',
      description: 'Verifies the client in the provided token',
      responses: {
        '200': ClientResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator(
      'json',
      v.strictObject({
        token: v.pipe(v.string(), v.description('A JWT that represents the active client.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_id',
    describeRoute({
      operationId: 'GetClient',
      tags: ['Clients'],
      summary: 'Get a client',
      description: 'Returns the details of a client.',
      responses: {
        '200': ClientResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients/:client_id/revoke',
    describeRoute({
      operationId: 'RevokeClient',
      tags: ['Clients'],
      summary: 'Revoke a client',
      description:
        "Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe.\nReturns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration.\nTo sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.",
      responses: {
        '200': Client2Response,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
