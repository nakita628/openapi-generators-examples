import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const _20Handler = new Hono()
  .get('/2.0/users/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2.0/repositories/:username',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug',
    sValidator('param', v.object({ username: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    sValidator('param', v.object({ username: v.string(), slug: v.string() })),
    sValidator('query', v.partial(v.object({ state: v.picklist(['open', 'merged', 'declined']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    sValidator('param', v.object({ username: v.string(), slug: v.string(), pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    sValidator('param', v.object({ username: v.string(), slug: v.string(), pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
