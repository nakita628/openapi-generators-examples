import { Hono } from 'hono'
import { getServicesActiveHandler, getServicesAllHandler } from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    getServicesActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/all',
    getServicesAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
