import { Hono } from 'hono'
import { getBearerHandler } from '../routes'

export const bearerHandler = new Hono().get(
  '/bearer',
  getBearerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
