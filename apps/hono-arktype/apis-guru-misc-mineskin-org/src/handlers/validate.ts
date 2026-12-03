import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    sValidator('param', type({ uuid: 'string' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
