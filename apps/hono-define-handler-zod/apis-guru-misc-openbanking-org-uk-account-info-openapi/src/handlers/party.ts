import { Hono } from 'hono'
import { getPartyHandler } from '../routes'

export const partyHandler = new Hono().get(
  '/party',
  getPartyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
