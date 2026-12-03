import { Hono } from 'hono'
import { getServicesHandler } from '../routes'

export const servicesHandler = new Hono().get(
  '/services',
  getServicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
