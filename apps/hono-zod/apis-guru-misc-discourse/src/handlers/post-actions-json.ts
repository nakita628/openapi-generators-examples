import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  sValidator(
    'json',
    z.object({
      flag_topic: z.boolean().exactOptional(),
      id: z.int(),
      post_action_type_id: z.int(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
