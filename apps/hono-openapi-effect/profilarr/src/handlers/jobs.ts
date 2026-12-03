import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const jobsHandler = new Hono().get(
  '/jobs/:id',
  describeRoute({
    operationId: 'getJob',
    summary: 'Get Job Status',
    description:
      'Returns the current status of a job queue entry.\n\n**Use cases:**\n- Polling for completion after creating a backup\n- Checking if a scheduled job has run\n- Inspecting job errors after failure\n\n**Behavior:**\n- Returns the job queue record with its current status\n- If the job has executed, `result` includes the latest run history\n- If the job is still queued or running, `result` is null\n',
    tags: ['Jobs'],
    responses: {
      '200': {
        description: 'Job found',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Job queue ID' }),
                  jobType: Schema.String.annotate({
                    description: 'Job type identifier (e.g. backup.create, arr.sync)',
                  }),
                  status: Schema.Literals([
                    'queued',
                    'running',
                    'success',
                    'failed',
                    'cancelled',
                  ]).annotate({ description: 'Current state of the job in the queue' }),
                  source: Schema.Literals(['manual', 'schedule', 'system']).annotate({
                    description: 'How the job was triggered',
                  }),
                  createdAt: Schema.String.annotate({ description: 'When the job was enqueued' }),
                  startedAt: Schema.NullOr(Schema.String).annotate({
                    description: 'When execution started (null if still queued)',
                  }),
                  finishedAt: Schema.NullOr(Schema.String).annotate({
                    description: 'When execution finished (null if not yet complete)',
                  }),
                  result: Schema.Union([
                    Schema.Struct({
                      status: Schema.Literals([
                        'success',
                        'failure',
                        'skipped',
                        'cancelled',
                      ]).annotate({ description: 'Outcome of the job execution' }),
                      output: Schema.NullOr(Schema.String).annotate({
                        description: 'Human-readable output from the handler',
                      }),
                      error: Schema.NullOr(Schema.String).annotate({
                        description: 'Error message if the job failed',
                      }),
                      durationMs: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Execution time in milliseconds',
                      }),
                    }),
                    Schema.Null,
                  ]).annotate({
                    description: 'Latest run result, or null if the job has not executed yet',
                  }),
                }),
              ),
            ),
            example: {
              id: 42,
              jobType: 'backup.create',
              status: 'success',
              source: 'manual',
              createdAt: '2026-03-15T10:00:00.000Z',
              startedAt: '2026-03-15T10:00:01.000Z',
              finishedAt: '2026-03-15T10:00:05.000Z',
              result: {
                status: 'success',
                output: 'Backup created: backup-2026-03-15-100005.tar.gz (12.34 MB)',
                error: null,
                durationMs: 4000,
              },
            },
          },
        },
      },
      '400': {
        description: 'Invalid job ID (non-numeric or less than 1)',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'Invalid job ID' },
          },
        },
      },
      '401': {
        description: 'Not authenticated',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'Unauthorized' },
          },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'API key does not have read access to Jobs' },
          },
        },
      },
      '404': {
        description: 'Job not found',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'Job not found' },
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
