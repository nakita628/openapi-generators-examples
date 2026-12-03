import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AppPostSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/apps',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', AppPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
