import { Hono } from 'hono'
import { getSecdefHandler } from '../routes'

export const secdefHandler = new Hono().get(
  '/secdef',
  getSecdefHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
