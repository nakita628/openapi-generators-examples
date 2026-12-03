import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema } from '../components'

export const profilesHandler = new Hono()
  .get(
    '/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
