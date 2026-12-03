import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/:addonName', sValidator('param', z.object({ addonName: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:addonName/manifest',
    sValidator('param', z.object({ addonName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
