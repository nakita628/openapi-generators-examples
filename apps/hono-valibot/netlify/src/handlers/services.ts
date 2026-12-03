import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const servicesHandler = new Hono()
  .get('/services/', sValidator('query', v.partial(v.object({ search: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/services/:addonName', sValidator('param', v.object({ addonName: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:addonName/manifest',
    sValidator('param', v.object({ addonName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
