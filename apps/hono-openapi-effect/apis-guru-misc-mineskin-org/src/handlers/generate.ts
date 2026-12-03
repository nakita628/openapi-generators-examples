import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GenerateOptionsSchema,
  ErrorResponseResponse,
  GeneratedSkinResponse,
  RateLimitResponseResponse,
} from '../components'

export const generateHandler = new Hono()
  .post(
    '/generate/upload',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            model: Schema.Literals(['steve', 'slim'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('steve')))
              .annotate({ jsonSchemaDeprecated: true }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ),
            ),
            variant: Schema.optionalKey(
              Schema.Literals(['classic', 'slim']).annotate({
                description:
                  'Skin variant - automatically determined based on the image if not specified',
              }),
            ),
            visibility: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description: 'Visibility of the generated skin. 0 for public, 1 for private',
              }),
          }).fields,
          ...Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/url',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GenerateOptionsSchema
          const M1 = Schema.Struct({ url: Schema.optionalKey(Schema.String) })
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/user',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GenerateOptionsSchema
          const M1 = Schema.Struct({
            uuid: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 32, {
                  expected: 'a string of at least 32 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 36, {
                  expected: 'a string of at most 36 characters',
                }),
              ),
            ),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
