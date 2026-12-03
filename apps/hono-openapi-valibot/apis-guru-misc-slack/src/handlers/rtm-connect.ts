import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  self: v.strictObject({ id: DefsUserIdSchema, name: v.string() }),
                  team: v.strictObject({
                    domain: v.string(),
                    id: DefsTeamSchema,
                    name: v.string(),
                  }),
                  url: v.pipe(v.string(), v.url()),
                }),
                v.description('Schema for successful response from rtm.connect method'),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from rtm.connect method'),
              ),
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
    v.object({
      token: v.string(),
      batch_presence_aware: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      presence_sub: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
