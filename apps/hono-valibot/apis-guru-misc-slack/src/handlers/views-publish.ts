import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  sValidator(
    'query',
    v.object({ user_id: v.string(), view: v.string(), hash: v.optional(v.string()) }),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
