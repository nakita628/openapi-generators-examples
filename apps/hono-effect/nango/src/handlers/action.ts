import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          'x-async': Schema.optionalKey(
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
          'x-max-retries': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_name: Schema.String.annotate({
            description: 'The name of the action to trigger.',
          }),
          input: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The necessary input for your action's 'exec' function.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
