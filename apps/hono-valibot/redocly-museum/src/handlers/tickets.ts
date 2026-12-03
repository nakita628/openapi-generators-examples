import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BuyMuseumTicketsSchema } from '../components'

export const ticketsHandler = new Hono()
  .post('/tickets', sValidator('json', BuyMuseumTicketsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tickets/:ticketId/qr',
    sValidator(
      'param',
      v.object({
        ticketId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
