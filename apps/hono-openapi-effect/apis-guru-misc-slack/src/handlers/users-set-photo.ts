import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  describeRoute({
    description: 'Set the user profile photo',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.setPhoto',
    },
    operationId: 'users_setPhoto',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    ok: DefsOkTrueSchema,
                    profile: Schema.StructWithRest(
                      Schema.Struct({
                        avatar_hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{12}$/)),
                        image_1024: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_192: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_24: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_32: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_48: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_512: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_72: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                        image_original: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'avatar_hash',
                            'image_1024',
                            'image_192',
                            'image_24',
                            'image_32',
                            'image_48',
                            'image_512',
                            'image_72',
                            'image_original',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from users.setPhoto method',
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
                    debug_step: Schema.optionalKey(
                      Schema.String.annotate({ description: 'possibly DEV/QA only' }),
                    ),
                    dims: Schema.optionalKey(
                      Schema.String.annotate({ description: 'possibly DEV/QA only' }),
                    ),
                    error: Schema.Literals([
                      'bad_image',
                      'too_large',
                      'too_many_frames',
                      'not_found',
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
                    time_ident: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'possibly DEV/QA only',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['callstack', 'debug_step', 'dims', 'error', 'ok', 'time_ident'].includes(
                          key,
                        ),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from users.setPhoto method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:write'] }],
    tags: ['users'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        crop_w: Schema.optionalKey(
          Schema.String.annotate({ description: 'Width/height of crop box (always square)' }),
        ),
        crop_x: Schema.optionalKey(
          Schema.String.annotate({ description: 'X coordinate of top-left corner of crop box' }),
        ),
        crop_y: Schema.optionalKey(
          Schema.String.annotate({ description: 'Y coordinate of top-left corner of crop box' }),
        ),
        image: Schema.optionalKey(
          Schema.String.annotate({ description: 'File contents via `multipart/form-data`.' }),
        ),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `users.profile:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
