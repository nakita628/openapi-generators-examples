import { Hono } from 'hono'
import { getSwaggerHandler } from '../routes'

export const swaggerHandler = new Hono().get(
  '/swagger',
  getSwaggerHandler(async (c) => { throw new Error('Not implemented') }),
)
