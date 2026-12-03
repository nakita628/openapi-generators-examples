import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getProfileHandler = new Hono().post(
  '/get_profile',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
