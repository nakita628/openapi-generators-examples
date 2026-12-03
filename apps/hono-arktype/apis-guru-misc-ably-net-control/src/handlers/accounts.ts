import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AppPostSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts/:account_id/apps', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account_id/apps',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AppPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
