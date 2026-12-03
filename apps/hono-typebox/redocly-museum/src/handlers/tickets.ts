import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BuyMuseumTicketsSchema } from '../components'

export const ticketsHandler = new Hono()
  .post('/tickets', tbValidator('json', BuyMuseumTicketsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tickets/:ticketId/qr',
    tbValidator(
      'param',
      Type.Object({
        ticketId: Type.String({
          format: 'uuid',
          examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
