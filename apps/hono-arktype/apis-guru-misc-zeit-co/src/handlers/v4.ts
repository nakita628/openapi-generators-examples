import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v4Handler = new Hono()
  .get('/v4/domains', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/domains/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
