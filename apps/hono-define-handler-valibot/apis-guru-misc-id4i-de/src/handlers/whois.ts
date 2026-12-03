import { Hono } from 'hono'
import { getWhoisId4nHandler } from '../routes'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  getWhoisId4nHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
