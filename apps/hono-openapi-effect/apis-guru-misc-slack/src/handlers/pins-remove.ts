import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  describeRoute({
    description: 'Un-pins an item from a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/pins.remove',
    },
    operationId: 'pins_remove',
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
                    description: 'Schema for successful response from pins.remove method',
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
            examples: { response: { value: { error: 'no_pin', ok: false } } },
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
                      'file_not_found',
                      'file_comment_not_found',
                      'message_not_found',
                      'no_item_specified',
                      'not_pinned',
                      'permission_denied',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'no_permission',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_typ',
                      'missing_post_typ',
                      'team_added_to_org',
                      'invalid_json',
                      'json_not_object',
                      'request_timeou',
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
                  .annotate({ description: 'Schema for error response from pins.remove method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['pins:write'] }],
    tags: ['pins'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({ description: 'Channel where the item is pinned to.' }),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ description: 'Timestamp of the message to un-pin.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
