import { Hono } from 'hono'
import { getServicePlansHandler, getServicePlansIdHandler } from '../routes'

export const servicePlansHandler = new Hono()
  .get(
    '/service_plans',
    getServicePlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_plans/:id',
    getServicePlansIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
