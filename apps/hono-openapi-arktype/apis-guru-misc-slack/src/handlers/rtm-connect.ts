import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../components'

export const rtmConnectHandler = new Hono().get(
  '/rtm.connect',
  describeRoute({
    description: 'Starts a Real Time Messaging session.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/rtm.connect',
    },
    operationId: 'rtm_connect',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  self: { id: 'U4X318ZMZ', name: 'robotoverlord' },
                  team: { domain: 'slackdemo', id: 'T2U81E2FP', name: 'SlackDemo' },
                  url: 'wss://...',
                },
              },
            },
            schema: resolver(
              type({
                ok: DefsOkTrueSchema,
                self: type({ id: DefsUserIdSchema, name: 'string', '+': 'reject' }),
                team: type({ domain: 'string', id: DefsTeamSchema, name: 'string', '+': 'reject' }),
                url: 'string.url',
                '+': 'reject',
              }).describe('Schema for successful response from rtm.connect method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'token_revoked',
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
                  'fatal_error',
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from rtm.connect method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['rtm:stream'] }],
    tags: ['rtm'],
  }),
  validator(
    'query',
    type({
      token: 'string',
      'batch_presence_aware?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'presence_sub?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
