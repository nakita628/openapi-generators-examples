import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    sValidator('query', v.partial(v.object({ nameEquals: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    sValidator('query', v.partial(v.object({ nameEquals: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
