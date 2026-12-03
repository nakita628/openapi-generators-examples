import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
