import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../components'

export const authTestHandler = new Hono().get(
  '/auth.test',
  describeRoute({
    description: 'Checks authentication & identity.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/auth.test',
    },
    operationId: 'auth_test',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  team: 'Subarachnoid Workspace',
                  team_id: 'T12345678',
                  url: 'https://subarachnoid.slack.com/',
                  user: 'grace',
                  user_id: 'W12345678',
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  bot_id: v.optional(DefsBotIdSchema),
                  is_enterprise_install: v.optional(v.boolean()),
                  ok: DefsOkTrueSchema,
                  team: v.string(),
                  team_id: DefsTeamSchema,
                  url: v.string(),
                  user: v.string(),
                  user_id: DefsUserIdSchema,
                }),
                v.description('Schema for successful response auth.test method'),
              ),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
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
                    'token_revoked',
                    'account_inactive',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response auth.test method'),
              ),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['auth'],
  }),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
