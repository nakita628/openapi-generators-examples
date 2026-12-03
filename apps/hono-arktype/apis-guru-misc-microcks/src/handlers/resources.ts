import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resourcesHandler = new Hono()
  .get(
    '/resources/service/:serviceId',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
