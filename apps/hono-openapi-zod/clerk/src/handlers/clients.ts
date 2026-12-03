import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.strictObject({
        token: z.string().meta({ description: 'A JWT that represents the active client.' }),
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
    validator('param', z.object({ client_id: z.string() })),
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
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
