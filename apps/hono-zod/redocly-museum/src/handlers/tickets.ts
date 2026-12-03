import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BuyMuseumTicketsSchema } from '../components'

export const ticketsHandler = new Hono()
  .post('/tickets', sValidator('json', BuyMuseumTicketsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tickets/:ticketId/qr',
    sValidator(
      'param',
      z.object({ ticketId: z.uuid().meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
