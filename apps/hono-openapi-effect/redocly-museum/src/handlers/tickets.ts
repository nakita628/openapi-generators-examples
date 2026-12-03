import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BuyMuseumTicketsSchema,
  MuseumTicketsConfirmationSchema,
  TicketCodeImageSchema,
  BadRequestResponse,
  NotFoundResponse,
} from '../components'

export const ticketsHandler = new Hono()
  .post(
    '/tickets',
    describeRoute({
      summary: 'Buy museum tickets',
      description: 'Purchase museum tickets for general entry or special events.',
      operationId: 'buyMuseumTickets',
      tags: ['Tickets'],
      responses: {
        '201': {
          description: 'Created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MuseumTicketsConfirmationSchema)),
              examples: {
                general_entry: { $ref: '#/components/examples/BuyGeneralTicketsResponseExample' },
                event_entry: { $ref: '#/components/examples/BuyEventTicketsResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BuyMuseumTicketsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticketId/qr',
    describeRoute({
      summary: 'Get ticket QR code',
      description: 'Return an image of your ticket with scannable QR code. Used for event entry.',
      operationId: 'getTicketCode',
      tags: ['Tickets'],
      responses: {
        '200': {
          description: 'Scannable event ticket in image format.',
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(TicketCodeImageSchema)) },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticketId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
