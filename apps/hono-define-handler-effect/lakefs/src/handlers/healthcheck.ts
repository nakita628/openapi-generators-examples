import { Hono } from 'hono'
import { getHealthcheckHandler } from '../routes'

export const healthcheckHandler = new Hono().get(
  '/healthcheck',
  getHealthcheckHandler(async (c) => { throw new Error('Not implemented') }),
)
