import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbaasServiceHandler = new Hono()
  .get('/dbaas-service', (c) => { throw new Error('Not implemented') })
  .delete(
    '/dbaas-service/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
