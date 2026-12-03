import { Hono } from 'hono'
import { getServicesHandler, getServicesIdHandler, putServicesIdHandler } from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services',
    getServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id',
    getServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id',
    putServicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
