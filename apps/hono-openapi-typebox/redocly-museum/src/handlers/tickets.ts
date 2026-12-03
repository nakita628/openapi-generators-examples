import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BuyMuseumTicketsSchema,
  MuseumTicketsConfirmationSchema,
  TicketCodeImageSchema,
  BadRequestResponse,
  NotFoundResponse,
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
              schema: resolver(toStandardSchemaV1(MuseumTicketsConfirmationSchema)),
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
    validator('json', toStandardSchemaV1(BuyMuseumTicketsSchema)),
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
          content: { 'image/png': { schema: resolver(toStandardSchemaV1(TicketCodeImageSchema)) } },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ticketId: Type.String({
            format: 'uuid',
            examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
