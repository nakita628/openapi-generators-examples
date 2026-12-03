import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const profilesHandler = new Hono()
  .get('/profiles/:profileId', sValidator('param', v.object({ profileId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/profiles/:profileId',
    sValidator('param', v.object({ profileId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profiles/:profileId',
    sValidator('param', v.object({ profileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
