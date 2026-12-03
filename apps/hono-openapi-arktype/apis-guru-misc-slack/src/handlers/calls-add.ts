import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  describeRoute({
    description: 'Registers a new Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.add',
    },
    operationId: 'calls_add',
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
      'created_by?': type('string').describe(
        'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
      ),
      'date_start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Call start time in UTC UNIX timestamp format'),
      'desktop_app_join_url?': type('string').describe(
        'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      ),
      'external_display_id?': type('string').describe(
        'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
      ),
      external_unique_id: type('string').describe(
        'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      ),
      join_url: type('string').describe('The URL required for a client to join the Call.'),
      'title?': type('string').describe('The name of the Call.'),
      'users?': type('string').describe(
        'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
