import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  describeRoute({
    summary: 'Create multiple invites',
    tags: ['Invites'],
    operationId: 'createMultipleInvites',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'num_successfully_created_invitations?': 'number.integer',
                'num_failed_invitations?': 'number.integer',
                'failed_invitations?': 'unknown[]',
                'successful_invitations?': 'unknown[]',
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  validator(
    'json',
    type({
      'email?': type('string').describe(
        'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
      ),
      'skip_email?': 'boolean',
      'custom_message?': type('string').describe('optional, for email invites'),
      'max_redemptions_allowed?': type('number.integer').describe('optional, for link invites'),
      'topic_id?': 'number.integer',
      'group_ids?': type('string').describe(
        'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
      ),
      'group_names?': type('string').describe(
        'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
      ),
      'expires_at?': type('string').describe(
        'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
