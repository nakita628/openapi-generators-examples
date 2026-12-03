import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  sValidator(
    'json',
    v.object({
      flag_topic: v.optional(v.boolean()),
      id: v.pipe(v.number(), v.integer()),
      post_action_type_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
