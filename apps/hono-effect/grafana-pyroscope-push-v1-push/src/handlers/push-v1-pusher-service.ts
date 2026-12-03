import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PushV1PushRequestSchema } from '../components'

export const pushV1PusherServiceHandler = new Hono().post(
  '/push.v1.PusherService/Push',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'connect-protocol-version': Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literal(1)))
          .annotate({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Define the timeout, in ms' }),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PushV1PushRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
