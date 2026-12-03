import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dndEndSnoozeHandler = new Hono().post(
  '/dnd.endSnooze',
  describeRoute({
    description: "Ends the current user's snooze mode immediately.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.endSnooze',
    },
    operationId: 'dnd_endSnooze',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    dnd_enabled: Schema.Boolean,
                    next_dnd_end_ts: Schema.Number.check(Schema.isInt()),
                    next_dnd_start_ts: Schema.Number.check(Schema.isInt()),
                    ok: DefsOkTrueSchema,
                    snooze_enabled: Schema.Boolean,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'dnd_enabled',
                          'next_dnd_end_ts',
                          'next_dnd_start_ts',
                          'ok',
                          'snooze_enabled',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from dnd.endSnooze method',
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
                      'snooze_not_active',
                      'snooze_end_failed',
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
                  .annotate({ description: 'Schema for error response from dnd.endSnooze method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['dnd:write'] }],
    tags: ['dnd'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
