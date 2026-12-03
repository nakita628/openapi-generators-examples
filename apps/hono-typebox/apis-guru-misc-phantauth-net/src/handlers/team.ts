import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  tbValidator('param', Type.Object({ teamname: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
