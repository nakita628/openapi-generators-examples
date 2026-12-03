import { Hono } from 'hono'
import { getSubHandler } from '../routes'

export const subHandler = new Hono().get(
  '/sub',
  getSubHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
