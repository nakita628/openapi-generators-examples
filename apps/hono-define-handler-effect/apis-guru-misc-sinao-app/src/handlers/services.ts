import { Hono } from 'hono'
import { postServicesCollectorHandler, getServicesViesSirenHandler } from '../routes'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    postServicesCollectorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/vies/:siren',
    getServicesViesSirenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
