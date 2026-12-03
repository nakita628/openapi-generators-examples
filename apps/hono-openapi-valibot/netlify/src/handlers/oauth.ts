import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TicketSchema, AccessTokenSchema, ErrorSchema, ErrorResponse } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    describeRoute({
      operationId: 'createTicket',
      summary: 'Create an OAuth ticket',
      tags: ['ticket'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(TicketSchema) } },
        },
        '401': {
          description: 'OAuth application not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '422': {
          description: 'Validation error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', v.object({ client_id: v.string() })),
    validator('json', v.partial(v.object({ message: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    describeRoute({
      operationId: 'showTicket',
      summary: 'Get an OAuth ticket',
      tags: ['ticket'],
      responses: {
        '200': {
          description: 'ok',
          content: { 'application/json': { schema: resolver(TicketSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ ticket_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    describeRoute({
      operationId: 'exchangeTicket',
      summary: 'Exchange an OAuth ticket for an access token',
      tags: ['accessToken'],
      responses: {
        '201': {
          description: 'ok',
          content: { 'application/json': { schema: resolver(AccessTokenSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ ticket_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
