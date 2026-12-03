import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
