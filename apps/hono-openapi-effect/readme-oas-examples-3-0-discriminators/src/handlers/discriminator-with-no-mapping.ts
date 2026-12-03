import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithNoMappingHandler = new Hono().patch(
  '/discriminator-with-no-mapping',
  describeRoute({
    operationId: 'oneOfWithTopLevelDiscriminatorNoMapping',
    summary: 'oneOf with top-level discriminator (no mapping)',
    description:
      'Polymorphic `oneOf` schema with a top-level discriminator and **no** mapping definition.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Union([
        (() => {
          const M0 = OptionOneNoDiscSchema
          const M1 = Schema.Struct({ discrim: Schema.Literal('OptionOneNoDisc') })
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
        (() => {
          const M0 = OptionTwoNoDiscSchema
          const M1 = Schema.Struct({ discrim: Schema.Literal('OptionTwoNoDisc') })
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
