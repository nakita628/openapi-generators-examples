import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  tbValidator(
    'query',
    Type.Object({ token: Type.Optional(Type.String()), users: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
