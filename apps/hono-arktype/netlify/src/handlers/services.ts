import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const servicesHandler = new Hono()
  .get('/services/', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/services/:addonName', sValidator('param', type({ addonName: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:addonName/manifest',
    sValidator('param', type({ addonName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
