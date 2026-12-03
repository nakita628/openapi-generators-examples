import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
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
          rootTaskRunId: Schema.optionalKey(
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
    '/task-runs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            jsonSchemaExamples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
          input: Schema.Union([
            Schema.Array(Schema.Unknown).annotate({
              description: 'Positional arguments passed to the task function',
            }),
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Named parameters passed to the task function as keyword arguments',
            }),
          ]).annotate({
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
          idempotencyKey: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
              jsonSchemaExamples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskRunIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({ jsonSchemaExamples: [['trn-1234', 'trn-5678']] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accept: Schema.optionalKey(Schema.Literal('text/event-stream')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/:taskRunId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task-runs/:taskRunId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
