import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SandboxNetworkUpdateConfigSchema,
  NewSandboxSchema,
  ResumedSandboxSchema,
  ConnectSandboxSchema,
  SandboxPausedRetentionRequestSchema,
  SandboxTimeoutRequestSchema,
  SandboxRefreshRequestSchema,
  SandboxSnapshotRequestSchema,
  SandboxPauseRequestSchema,
  SandboxForkRequestSchema,
} from '../components'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ metadata: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sandboxes', sValidator('json', Schema.toStandardSchemaV1(NewSandboxSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandboxes/metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandbox_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMaxLength(100), Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandboxes/:sandboxID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/metrics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          end: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'Unix timestamp for the end of the interval, in seconds, for which the metrics',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/pause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxPauseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/resume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ResumedSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/fork',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxForkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/connect',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/timeout',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxTimeoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/paused-retention',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxPausedRetentionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/network',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxNetworkUpdateConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/refreshes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SandboxRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/snapshots',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SandboxSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
