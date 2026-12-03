import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamsHandler = new Hono()
  .get(
    '/teams/channel',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
