import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const profilesHandler = new Hono()
  .get('/profiles/:profileId', sValidator('param', type({ profileId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/profiles/:profileId',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/profiles/:profileId', sValidator('param', type({ profileId: 'string' })), (c) => { throw new Error('Not implemented') })
