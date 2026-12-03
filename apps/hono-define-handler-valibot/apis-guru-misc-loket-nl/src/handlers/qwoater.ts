import { Hono } from 'hono'
import { getQwoaterEmployersHandler } from '../routes'

export const qwoaterHandler = new Hono().get(
  '/qwoater/employers',
  getQwoaterEmployersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
