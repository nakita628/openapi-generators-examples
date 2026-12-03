import { Hono } from 'hono'
import { postTicketsHandler, getTicketsTicketIdQrHandler } from '../routes'

export const ticketsHandler = new Hono()
  .post(
    '/tickets',
    postTicketsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tickets/:ticketId/qr',
    getTicketsTicketIdQrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
