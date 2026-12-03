import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  tbValidator(
    'query',
    Type.Object({ token: Type.String(), visibility: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
