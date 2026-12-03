import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AppPostSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/apps',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AppPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
