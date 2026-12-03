import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  ClientSchema,
  Client2Schema,
  SessionSchema,
  Session2Schema,
  SessionActivityResponseSchema,
  SessionTaskSchema,
} from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Client: ClientSchema,
    Client2: Client2Schema,
    Session: SessionSchema,
    Session2: Session2Schema,
    SessionActivityResponse: SessionActivityResponseSchema,
    SessionTask: SessionTaskSchema,
  })
  .get('/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.GetClientListQuery,
    response: {
      200: ClientsModel.GetClientListResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      410: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Clients'],
      summary: 'List all clients',
      description:
        'Returns a list of all clients. The clients are returned sorted by creation date,\nwith the newest clients appearing first.\nWarning: the endpoint is being deprecated and will be removed in future versions.',
      operationId: 'GetClientList',
    },
  })
  .post('/clients/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClientsModel.VerifyClientBody,
    response: { 200: 'Client', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Clients'],
      summary: 'Verify a client',
      description: 'Verifies the client in the provided token',
      operationId: 'VerifyClient',
    },
  })
  .get('/clients/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.GetClientParams,
    response: { 200: 'Client', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Clients'],
      summary: 'Get a client',
      description: 'Returns the details of a client.',
      operationId: 'GetClient',
    },
  })
  .post('/clients/:client_id/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.RevokeClientParams,
    response: { 200: 'Client2', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Clients'],
      summary: 'Revoke a client',
      description:
        "Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe.\nReturns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration.\nTo sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.",
      operationId: 'RevokeClient',
    },
  })
