import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ client_id: z.string() })),
    validator('json', z.object({ message: z.string().exactOptional() })),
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
    validator('param', z.object({ ticket_id: z.string() })),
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
    validator('param', z.object({ ticket_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
