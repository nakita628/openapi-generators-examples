import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BuyMuseumTicketsSchema } from '../components'

export const ticketsHandler = new Hono()
  .post('/tickets', sValidator('json', BuyMuseumTicketsSchema), (c) => { throw new Error('Not implemented') })
  .get('/tickets/:ticketId/qr', sValidator('param', type({ ticketId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
