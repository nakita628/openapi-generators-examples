import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  describeRoute({
    description: 'Updates information about a Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.update',
    },
    operationId: 'calls_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['calls:write'] }],
    tags: ['calls'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      'desktop_app_join_url?': type('string').describe(
        'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      ),
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      'join_url?': type('string').describe('The URL required for a client to join the Call.'),
      'title?': type('string').describe('The name of the Call.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
