import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dbaasServiceTypeHandler = new Hono()
  .get('/dbaas-service-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-service-type/:service-type-name',
    sValidator('param', v.object({ 'service-type-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
