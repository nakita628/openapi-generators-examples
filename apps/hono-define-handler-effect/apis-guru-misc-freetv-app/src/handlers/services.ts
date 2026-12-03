import { Hono } from 'hono'
import { getServicesHandler } from '../routes'

export const servicesHandler = new Hono().get(
  '/services',
  getServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
