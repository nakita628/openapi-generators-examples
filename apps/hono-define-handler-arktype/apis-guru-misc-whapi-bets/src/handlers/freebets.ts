import { Hono } from 'hono'
import { getFreebetsHandler } from '../routes'

export const freebetsHandler = new Hono().get(
  '/freebets',
  getFreebetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
