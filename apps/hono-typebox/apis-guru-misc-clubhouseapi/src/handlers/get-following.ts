import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getFollowingHandler = new Hono().post(
  '/get_following',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
