import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AppPostSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/apps',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AppPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
