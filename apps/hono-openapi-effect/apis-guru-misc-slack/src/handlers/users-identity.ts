import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema } from '../components'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  describeRoute({
    description: "Get a user's identity.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.identity',
    },
    operationId: 'users_identity',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  team: { id: 'T0G9PQBBK' },
                  user: { id: 'U0G9QF9C6', name: 'Sonny Whether' },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({
                  description: 'Schema for successful response from users.identity method',
                }),
              ),
            ),
          },
        },
        description: 'You will receive at a minimum the following information:',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'account_inactive', ok: false } } },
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
                      'account_inactive',
                      'token_revoked',
                      'no_permission',
                      'org_login_required',
                      'user_is_bot',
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
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from users.identity method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['identity.basic'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
