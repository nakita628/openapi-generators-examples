import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    operationId: 'createInvite',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'created_at?': 'string',
                'custom_message?': 'string | null',
                'email?': 'string',
                'emailed?': 'boolean',
                'expired?': 'boolean',
                'expires_at?': 'string',
                'groups?': 'unknown[]',
                'id?': 'number.integer',
                'link?': 'string',
                'topics?': 'unknown[]',
                'updated_at?': 'string',
              }),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Create an invite',
    tags: ['Invites'],
  }),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  validator(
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
