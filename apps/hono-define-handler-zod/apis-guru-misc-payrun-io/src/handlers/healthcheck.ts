import { Hono } from 'hono'
import { getHealthcheckHandler } from '../routes'

export const healthcheckHandler = new Hono().get(
  '/Healthcheck',
  getHealthcheckHandler(async (c) => { throw new Error('Not implemented') }),
)
