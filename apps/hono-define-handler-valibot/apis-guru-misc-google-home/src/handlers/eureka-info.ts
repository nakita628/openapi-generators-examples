import { Hono } from 'hono'
import { getEurekaInfoHandler } from '../routes'

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  getEurekaInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
