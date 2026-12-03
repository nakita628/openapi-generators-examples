import { Hono } from 'hono'
import {
  postOauthTicketsHandler,
  getOauthTicketsTicketIdHandler,
  postOauthTicketsTicketIdExchangeHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    postOauthTicketsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/tickets/:ticket_id',
    getOauthTicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    postOauthTicketsTicketIdExchangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
