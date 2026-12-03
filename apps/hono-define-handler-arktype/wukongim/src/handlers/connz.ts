import { Hono } from 'hono'
import { getConnzHandler } from '../routes'

export const connzHandler = new Hono().get(
  '/connz',
  getConnzHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
