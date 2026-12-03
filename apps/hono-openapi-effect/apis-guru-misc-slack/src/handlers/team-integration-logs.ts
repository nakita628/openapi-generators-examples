import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  describeRoute({
    description: 'Gets the integration logs for the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.integrationLogs',
    },
    operationId: 'team_integrationLogs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    logs: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          admin_app_id: Schema.optionalKey(DefsAppIdSchema),
                          app_id: DefsAppIdSchema,
                          app_type: Schema.String,
                          change_type: Schema.String,
                          channel: Schema.optionalKey(DefsChannelSchema),
                          date: Schema.String,
                          scope: Schema.String,
                          service_id: Schema.optionalKey(Schema.String),
                          service_type: Schema.optionalKey(Schema.String),
                          user_id: DefsUserIdSchema,
                          user_name: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'admin_app_id',
                              'app_id',
                              'app_type',
                              'change_type',
                              'channel',
                              'date',
                              'scope',
                              'service_id',
                              'service_type',
                              'user_id',
                              'user_name',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ).check(Schema.isMinLength(1), Schema.isUnique()),
                    ok: DefsOkTrueSchema,
                    paging: ObjsPagingSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['logs', 'ok', 'paging'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from team.integrationLogs method',
                  }),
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
                    description: 'Schema for error response from team.integrationLogs method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin'] }],
    tags: ['team'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        app_id: Schema.optionalKey(Schema.String),
        change_type: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
        service_id: Schema.optionalKey(Schema.String),
        user: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
