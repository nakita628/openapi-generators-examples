import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  tbValidator('query', Type.Object({ token: Type.String(), team: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
