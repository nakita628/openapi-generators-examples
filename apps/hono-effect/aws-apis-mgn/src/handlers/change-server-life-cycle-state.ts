import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lifeCycle: Schema.Struct({
          state: Schema.optionalKey(
            (() => {
              const M0 = ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
              const M1 = Schema.Unknown.annotate({
                description: 'The request to change the source server migration lifecycle state.',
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
        }).annotate({
          description: 'The request to change the source server migration lifecycle state.',
        }),
        sourceServerID: Schema.String.check(
          Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 19, {
            expected: 'a string of 19 characters',
          }),
        ).annotate({
          description:
            'The request to change the source server migration lifecycle state by source server ID.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
