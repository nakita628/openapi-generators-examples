import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  sValidator(
    'json',
    z.strictObject({
      id: z.int().meta({ description: 'The ID of the post to perform the action on' }),
      post_action_type_id: z
        .int()
        .meta({ description: 'The ID of the post action type (e.g., 2 for like)' }),
      flag_topic: z
        .boolean()
        .meta({ description: 'Whether to flag the entire topic' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
