import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbaasServiceTypeHandler = new Hono()
  .get('/dbaas-service-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-service-type/:service-type-name',
    sValidator('param', z.object({ 'service-type-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
