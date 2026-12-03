import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v4Handler = new Hono()
  .get(
    '/v4/domains',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
