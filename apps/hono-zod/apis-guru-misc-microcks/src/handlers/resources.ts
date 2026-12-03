import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resourcesHandler = new Hono()
  .get(
    '/resources/service/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
