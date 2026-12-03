import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TicketSchema)) },
          },
        },
        '401': {
          description: 'OAuth application not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TicketSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
