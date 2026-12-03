import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  sValidator(
    'json',
    type({ 'flag_topic?': 'boolean', id: 'number.integer', post_action_type_id: 'number.integer' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
