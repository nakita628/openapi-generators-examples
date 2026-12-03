import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  sValidator(
    'json',
    type({
      'custom_message?': type('string').describe('optional, for email invites'),
      'email?': type('string').describe('required for email invites only'),
      'expires_at?': type('string').describe(
        'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      ),
      'group_id?': type('number.integer').describe('optional, either this or `group_names`'),
      'group_names?': type('string').describe('optional, either this or `group_id`'),
      'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
      'skip_email?': 'boolean',
      'topic_id?': 'number.integer',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
