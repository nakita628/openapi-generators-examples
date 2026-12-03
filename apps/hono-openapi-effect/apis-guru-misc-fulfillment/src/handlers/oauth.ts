import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  describeRoute({
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    externalDocs: {
      description: 'More Information on Refresh Tokens',
      url: '#section/Getting-Started/Perpetuating-Access',
    },
    operationId: 'post-oauth-access_token',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  access_token: Schema.optionalKey(Schema.String),
                  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  refresh_token: Schema.optionalKey(Schema.String),
                  token_type: Schema.String.pipe(
                    Schema.withDecodingDefault(Effect.succeed('Bearer')),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Authorized',
      },
      '401': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'Generate an Access Token',
    tags: ['Auth'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Struct({
          ...Schema.Struct({
            password: Schema.String.annotate({ description: '' }),
            username: Schema.String.annotate({ description: '' }),
          }).fields,
          ...Schema.Struct({
            client_id: Schema.String.annotate({ description: 'Id and secret provided by FDC' }),
            client_secret: Schema.String,
            grant_type: Schema.Literals(['password', 'refresh_token']).annotate({
              description: "Indicates how you're authenticating your request",
            }),
            scope: Schema.Literal('oms')
              .pipe(Schema.withDecodingDefault(Effect.succeed('oms')))
              .annotate({ description: 'Currently limited to Order Management System' }),
          }).fields,
        }),
        (() => {
          const M0 = Schema.Struct({
            refresh_token: Schema.String.annotate({
              description:
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            }),
          })
          const M1 = Schema.suspend(
            () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
          )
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
