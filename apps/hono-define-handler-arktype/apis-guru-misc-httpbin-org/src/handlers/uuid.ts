import { Hono } from 'hono'
import { getUuidHandler } from '../routes'

export const uuidHandler = new Hono().get(
  '/uuid',
  getUuidHandler(async (c) => { throw new Error('Not implemented') }),
)
