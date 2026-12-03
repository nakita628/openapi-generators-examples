import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    describeRoute({
      summary: 'whether the app behind a custom path admits guests',
      description:
        "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
      operationId: 'getGuestEntryByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'the app is open to guests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GuestEntrySchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ custom_path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get public app by custom path',
      operationId: 'getPublicAppByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = AppWithLastVersionSchema
                    const M1 = Schema.Struct({ workspace_id: Schema.optionalKey(Schema.String) })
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ custom_path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get app embed token by custom path',
      operationId: 'getAppEmbedTokenByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'embed token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmbedTokenResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ custom_path: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sdk_consent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
