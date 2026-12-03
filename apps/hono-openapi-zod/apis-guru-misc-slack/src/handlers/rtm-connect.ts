import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  self: z.strictObject({ id: DefsUserIdSchema, name: z.string() }),
                  team: z.strictObject({
                    domain: z.string(),
                    id: DefsTeamSchema,
                    name: z.string(),
                  }),
                  url: z.url(),
                })
                .meta({ description: 'Schema for successful response from rtm.connect method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response from rtm.connect method' }),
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
    z.object({
      token: z.string(),
      batch_presence_aware: z.stringbool().exactOptional(),
      presence_sub: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
