import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resourcesHandler = new Hono()
  .get('/resources/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/service/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
