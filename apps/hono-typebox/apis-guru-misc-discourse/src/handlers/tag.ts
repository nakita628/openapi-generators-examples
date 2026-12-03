import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  tbValidator('param', Type.Object({ name: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
