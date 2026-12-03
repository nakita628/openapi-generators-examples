import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const quittungHandler = new Hono()
  .post(
    '/quittung/commit',
    sValidator('json', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/create',
    sValidator('json', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/prepare',
    sValidator('json', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tse',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsedata',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsesignature',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quittung/zugferd',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
