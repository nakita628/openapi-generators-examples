import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  tbValidator('query', Type.Object({ userdata: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
