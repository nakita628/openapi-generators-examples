import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbaasServiceTypeHandler = new Hono()
  .get('/dbaas-service-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-service-type/:service-type-name',
    tbValidator('param', Type.Object({ 'service-type-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
