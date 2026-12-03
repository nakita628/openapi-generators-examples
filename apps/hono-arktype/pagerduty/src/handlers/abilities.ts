import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const abilitiesHandler = new Hono()
  .get(
    '/abilities',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/abilities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
