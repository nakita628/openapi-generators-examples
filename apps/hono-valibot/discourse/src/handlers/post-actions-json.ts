import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  sValidator(
    'json',
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the post to perform the action on'),
      ),
      post_action_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the post action type (e.g., 2 for like)'),
      ),
      flag_topic: v.optional(
        v.pipe(v.boolean(), v.description('Whether to flag the entire topic')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
