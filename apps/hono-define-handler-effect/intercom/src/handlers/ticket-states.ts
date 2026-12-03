import { Hono } from 'hono'
import { getTicketStatesHandler } from '../routes'

export const ticketStatesHandler = new Hono().get(
  '/ticket_states',
  getTicketStatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
