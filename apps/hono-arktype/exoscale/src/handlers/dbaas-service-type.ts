import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbaasServiceTypeHandler = new Hono()
  .get('/dbaas-service-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-service-type/:service-type-name',
    sValidator('param', type({ 'service-type-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
