import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v4Handler = new Hono()
  .get('/v4/domains', sValidator('query', v.partial(v.object({ teamId: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/domains/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
