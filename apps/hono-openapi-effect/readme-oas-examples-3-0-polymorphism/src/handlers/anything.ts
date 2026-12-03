import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  DogSchema,
  CatSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    describeRoute({
      summary: 'allOf with listed objects',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }).fields,
          ...Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    describeRoute({ summary: 'anyOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    describeRoute({ summary: 'anyOf primitive', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    describeRoute({ summary: 'oneOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            a: Schema.optionalKey(Schema.String),
            b: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            c: Schema.optionalKey(Schema.String),
            d: Schema.optionalKey(Schema.String),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    describeRoute({ summary: 'oneOf primitive', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    describeRoute({
      summary: 'oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([Object1Schema, Object2Schema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    describeRoute({
      summary: 'nested oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(Schema.Union([Object1Schema, Object2Schema])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(Schema.Union([String1Schema, String2Schema])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(
              Schema.Union([
                Object1Schema,
                Object2Schema,
                Schema.Union([
                  (() => {
                    const M0 = CatSchema
                    const M1 = Schema.Struct({ pet_type: Schema.Literal('Cat') })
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
                  (() => {
                    const M0 = DogSchema
                    const M1 = Schema.Struct({ pet_type: Schema.Literal('Dog') })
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
                ]),
              ]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
