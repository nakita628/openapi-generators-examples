import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const padUsersCountHandler = new Hono()
  .get('/padUsersCount', sValidator('query', v.partial(v.object({ padID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/padUsersCount',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
