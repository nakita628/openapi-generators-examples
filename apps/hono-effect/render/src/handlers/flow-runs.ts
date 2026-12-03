import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          flowId: Schema.optionalKey(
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
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'pending',
                    'running',
                    'succeeded',
                    'failed',
                    'canceled',
                    'paused',
                    'suspended',
                    'sleeping',
                  ]).annotate({ description: 'The status of a flow run.' }),
                ),
              ),
            ),
          ),
          ownerId: Schema.optionalKey(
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
  .post(
    '/flow-runs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description:
              'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            jsonSchemaExamples: ['my-workflow-slug/my-flow'],
          }),
          input: Schema.Union([
            Schema.Array(Schema.Unknown).annotate({
              description: 'Positional arguments passed to the flow function',
            }),
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Named parameters passed to the flow function as keyword arguments',
            }),
          ]).annotate({
            description:
              'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
          idempotencyKey: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flow-runs/:flowRunId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelName: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9 ._-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepSeq: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepKey: Schema.optionalKey(Schema.String),
          includeAttempts: Schema.optionalKey(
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
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attempt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(4294967295n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
