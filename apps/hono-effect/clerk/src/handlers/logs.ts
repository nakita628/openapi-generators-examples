import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['user_2abcDEF'] }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ana@example.com'] }),
          ),
          trace_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
              jsonSchemaExamples: ['1234567890abcdef1234567890abcdef'],
            }),
          ),
          type: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['sess_2abcDEF'] }),
          ),
          impersonator_user_id: Schema.optionalKey(Schema.String),
          ip_address: Schema.optionalKey(Schema.String),
          payload_filter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          payload_fields: Schema.optionalKey(Schema.String),
          filter_match: Schema.Literals(['all', 'any']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          event_time_after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1705315800000] }),
          ),
          event_time_before: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1705319400000] }),
          ),
          end_user_facing_only: Schema.optionalKey(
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
          view: Schema.Literals(['flat', 'grouped']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('grouped')),
          ),
          group_type: Schema.optionalKey(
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
          ),
          status: Schema.optionalKey(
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/schemas',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String.annotate({ jsonSchemaExamples: ['sign_in.*'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/groups/:group_id/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          started_at: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_time_and_id: Schema.String.annotate({
            jsonSchemaExamples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
