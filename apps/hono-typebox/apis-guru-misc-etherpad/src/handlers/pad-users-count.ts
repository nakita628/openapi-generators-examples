import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const padUsersCountHandler = new Hono()
  .get(
    '/padUsersCount',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/padUsersCount',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
