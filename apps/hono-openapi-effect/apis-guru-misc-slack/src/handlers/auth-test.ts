import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    bot_id: Schema.optionalKey(DefsBotIdSchema),
                    is_enterprise_install: Schema.optionalKey(Schema.Boolean),
                    ok: DefsOkTrueSchema,
                    team: Schema.String,
                    team_id: DefsTeamSchema,
                    url: Schema.String,
                    user: Schema.String,
                    user_id: DefsUserIdSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'bot_id',
                          'is_enterprise_install',
                          'ok',
                          'team',
                          'team_id',
                          'url',
                          'user',
                          'user_id',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'Schema for successful response auth.test method' }),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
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
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({ description: 'Schema for error response auth.test method' }),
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
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
