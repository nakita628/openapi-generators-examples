import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  describeRoute({
    description: 'Adds a reaction to an item.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reactions.add',
    },
    operationId: 'reactions_add',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response from reactions.add method',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'already_reacted', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'bad_timestamp',
                  'message_not_found',
                  'no_item_specified',
                  'invalid_name',
                  'already_reacted',
                  'too_many_emoji',
                  'too_many_reactions',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'no_permission',
                  'invalid_arg_name',
                  'invalid_array_arg',
                  'invalid_charset',
                  'invalid_form_data',
                  'invalid_post_type',
                  'missing_post_type',
                  'team_added_to_org',
                  'invalid_json',
                  'json_not_object',
                  'request_timeout',
                  'upgrade_required',
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from reactions.add method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['reactions:write'] }],
    tags: ['reactions'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      channel: type('string').describe('Channel where the message to add reaction to was posted.'),
      name: type('string').describe('Reaction (emoji) name.'),
      timestamp: type('string').describe('Timestamp of the message to add reaction to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
