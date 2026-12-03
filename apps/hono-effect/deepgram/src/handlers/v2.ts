import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersPrioritySchema,
  SpeakV2RequestSchema,
} from '../components'

export const v2Handler = new Hono().post(
  '/v2/speak',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        callback: Schema.optionalKey(Schema.String),
        callback_method: Schema.Literals(['POST', 'PUT']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('POST')),
        ),
        mip_opt_out: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        tag: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ]),
        ),
        bit_rate: Schema.Union([
          V2SpeakPostParametersBitRate0Schema,
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(4000),
              Schema.isLessThanOrEqualTo(650000),
            ),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(4000),
              Schema.isLessThanOrEqualTo(192000),
            ),
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(48000))),
        container: V2SpeakPostParametersContainerSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('wav')),
        ),
        encoding: V2SpeakPostParametersEncodingSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('mp3')),
        ),
        expressivity: V2SpeakPostParametersExpressivitySchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed(0)),
        ),
        model: Schema.String,
        normalize_volume: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        sample_rate: V2SpeakPostParametersSampleRateSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed(24000)),
        ),
        speed: Schema.String.check(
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
          .check(
            Schema.isGreaterThanOrEqualTo(0.5),
            Schema.isLessThanOrEqualTo(1.5),
            Schema.isMultipleOf(0.05),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        priority: Schema.optionalKey(V2SpeakPostParametersPrioritySchema),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SpeakV2RequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
