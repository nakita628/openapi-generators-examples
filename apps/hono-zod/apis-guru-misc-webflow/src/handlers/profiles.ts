import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const profilesHandler = new Hono()
  .get('/profiles/:profileId', sValidator('param', z.object({ profileId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/profiles/:profileId',
    sValidator('param', z.object({ profileId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profiles/:profileId',
    sValidator('param', z.object({ profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
