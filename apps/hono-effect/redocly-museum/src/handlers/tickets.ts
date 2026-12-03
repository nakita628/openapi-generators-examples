import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BuyMuseumTicketsSchema } from '../components'

export const ticketsHandler = new Hono()
  .post(
    '/tickets',
    sValidator('json', Schema.toStandardSchemaV1(BuyMuseumTicketsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticketId/qr',
    sValidator(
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
