import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  sValidator(
    'json',
    type({
      id: type('number.integer').describe('The ID of the post to perform the action on'),
      post_action_type_id: type('number.integer').describe(
        'The ID of the post action type (e.g., 2 for like)',
      ),
      'flag_topic?': type('boolean').describe('Whether to flag the entire topic'),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
