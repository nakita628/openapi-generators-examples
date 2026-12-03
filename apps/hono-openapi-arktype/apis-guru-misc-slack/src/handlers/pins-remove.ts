import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  describeRoute({
    description: 'Un-pins an item from a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/pins.remove',
    },
    operationId: 'pins_remove',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response from pins.remove method',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'no_pin', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'bad_timestamp',
                  'file_not_found',
                  'file_comment_not_found',
                  'message_not_found',
                  'no_item_specified',
                  'not_pinned',
                  'permission_denied',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'no_permission',
                  'invalid_arg_name',
                  'invalid_array_arg',
                  'invalid_charset',
                  'invalid_form_data',
                  'invalid_post_typ',
                  'missing_post_typ',
                  'team_added_to_org',
                  'invalid_json',
                  'json_not_object',
                  'request_timeou',
                  'upgrade_required',
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from pins.remove method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['pins:write'] }],
    tags: ['pins'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      channel: type('string').describe('Channel where the item is pinned to.'),
      'timestamp?': type('string').describe('Timestamp of the message to un-pin.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
