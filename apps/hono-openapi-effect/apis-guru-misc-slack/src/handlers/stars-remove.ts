import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  describeRoute({
    description: 'Removes a star from an item.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/stars.remove',
    },
    operationId: 'stars_remove',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ])
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from stars.remove method',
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
                      'bad_timestamp',
                      'message_not_found',
                      'file_not_found',
                      'file_comment_not_found',
                      'channel_not_found',
                      'no_item_specified',
                      'not_starred',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'token_revoked',
                      'no_permission',
                      'org_login_required',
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
                  .annotate({ description: 'Schema for error response from stars.remove method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['stars:write'] }],
    tags: ['stars'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
          }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'File to remove star from.' }),
        ),
        file_comment: Schema.optionalKey(
          Schema.String.annotate({ description: 'File comment to remove star from.' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to remove star from.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
