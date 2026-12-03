import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
