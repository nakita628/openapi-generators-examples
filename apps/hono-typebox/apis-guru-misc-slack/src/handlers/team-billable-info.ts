import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamBillableInfoHandler = new Hono().get(
  '/team.billableInfo',
  tbValidator('query', Type.Object({ token: Type.String(), user: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
