import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resourcesHandler = new Hono()
  .get('/resources/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/service/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
