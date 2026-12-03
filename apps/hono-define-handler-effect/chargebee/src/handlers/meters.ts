import { Hono } from 'hono'
import { getMetersHandler } from '../routes'

export const metersHandler = new Hono().get(
  '/meters',
  getMetersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
