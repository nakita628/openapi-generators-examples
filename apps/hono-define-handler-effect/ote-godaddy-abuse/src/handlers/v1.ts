import { Hono } from 'hono'
import {
  getV1AbuseTicketsHandler,
  postV1AbuseTicketsHandler,
  getV1AbuseTicketsTicketIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    getV1AbuseTicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/abuse/tickets',
    postV1AbuseTicketsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/abuse/tickets/:ticketId',
    getV1AbuseTicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
