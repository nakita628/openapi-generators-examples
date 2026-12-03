import { Hono } from 'hono'
import { getPeopleHandler } from '../routes'

export const peopleHandler = new Hono().get(
  '/people',
  getPeopleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
