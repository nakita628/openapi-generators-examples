import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UserBaseSchema, JsonSuccessBaseSchema } from '../components'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  describeRoute({
    operationId: 'jwt-fetch-api-key',
    summary: 'Fetch an API key (JWT)',
    tags: ['authentication'],
    description:
      'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = JsonSuccessBaseSchema
                  const M1 = Schema.StructWithRest(
                    Schema.Struct({
                      result: Schema.optionalKey(Schema.Unknown),
                      msg: Schema.optionalKey(Schema.Unknown),
                      ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                      api_key: Schema.String.annotate({
                        description:
                          'The API key that can be used to authenticate as the requested user.\n',
                      }),
                      email: Schema.String.annotate({
                        description: 'The email address of the user who owns the API key.\n',
                      }),
                      user: Schema.optionalKey(
                        (() => {
                          const M0 = UserBaseSchema
                          const M1 = Schema.StructWithRest(
                            Schema.Struct({
                              user_id: Schema.optionalKey(Schema.Unknown),
                              delivery_email: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              email: Schema.optionalKey(Schema.Unknown),
                              full_name: Schema.optionalKey(Schema.Unknown),
                              date_joined: Schema.optionalKey(Schema.Unknown),
                              is_active: Schema.optionalKey(Schema.Unknown),
                              is_owner: Schema.optionalKey(Schema.Unknown),
                              is_admin: Schema.optionalKey(Schema.Unknown),
                              is_guest: Schema.optionalKey(Schema.Unknown),
                              is_bot: Schema.optionalKey(Schema.Unknown),
                              bot_type: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              bot_owner_id: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              role: Schema.optionalKey(Schema.Unknown),
                              timezone: Schema.optionalKey(Schema.Unknown),
                              avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              avatar_version: Schema.optionalKey(Schema.Unknown),
                              is_imported_stub: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'user_id',
                                  'delivery_email',
                                  'email',
                                  'full_name',
                                  'date_joined',
                                  'is_active',
                                  'is_owner',
                                  'is_admin',
                                  'is_guest',
                                  'is_bot',
                                  'bot_type',
                                  'bot_owner_id',
                                  'role',
                                  'timezone',
                                  'avatar_url',
                                  'avatar_version',
                                  'is_imported_stub',
                                ].includes(key),
                              ),
                            ),
                          )
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })().annotate({
                          description:
                            'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'result',
                            'msg',
                            'ignored_parameters_unsupported',
                            'api_key',
                            'email',
                            'user',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      jsonSchemaExamples: [
                        {
                          api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
                          email: 'hamlet@zulip.com',
                          msg: '',
                          result: 'success',
                        },
                      ],
                    })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String.annotate({
          description:
            'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
          jsonSchemaExamples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
        include_profile: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
            jsonSchemaExamples: [false],
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
