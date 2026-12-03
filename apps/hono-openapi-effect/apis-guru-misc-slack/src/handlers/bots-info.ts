import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
} from '../components'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  describeRoute({
    description: 'Gets information about a bot user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/bots.info',
    },
    operationId: 'bots_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  bot: {
                    app_id: 'A161CLERW',
                    deleted: false,
                    icons: {
                      image_36: 'https://...',
                      image_48: 'https://...',
                      image_72: 'https://...',
                    },
                    id: 'B061F7JD2',
                    name: 'beforebot',
                    updated: 1449272004,
                    user_id: 'U012ABCDEF',
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    bot: Schema.StructWithRest(
                      Schema.Struct({
                        app_id: DefsAppIdSchema,
                        deleted: Schema.Boolean,
                        icons: Schema.StructWithRest(
                          Schema.Struct({
                            image_36: Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ),
                            image_48: Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ),
                            image_72: Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['image_36', 'image_48', 'image_72'].includes(key),
                            ),
                          ),
                        ),
                        id: DefsBotIdSchema,
                        name: Schema.String,
                        updated: Schema.Number.check(Schema.isInt()),
                        user_id: Schema.optionalKey(DefsUserIdSchema),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'app_id',
                            'deleted',
                            'icons',
                            'id',
                            'name',
                            'updated',
                            'user_id',
                          ].includes(key),
                        ),
                      ),
                    ),
                    ok: DefsOkTrueSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['bot', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from bots.info method',
                  }),
              ),
            ),
          },
        },
        description: 'When successful, returns bot info by bot ID.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'bot_not_found', ok: false } } },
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
                      'bot_not_found',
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
                  .annotate({ description: 'Schema for error response from bots.info method' }),
              ),
            ),
          },
        },
        description: 'When no bot can be found, it returns an error.',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['bots'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, bot: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
