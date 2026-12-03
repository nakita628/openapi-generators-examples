import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  id: Type.Integer({ description: 'Job queue ID' }),
                  jobType: Type.String({
                    description: 'Job type identifier (e.g. backup.create, arr.sync)',
                  }),
                  status: Type.Union(
                    [
                      Type.Literal('queued'),
                      Type.Literal('running'),
                      Type.Literal('success'),
                      Type.Literal('failed'),
                      Type.Literal('cancelled'),
                    ],
                    { description: 'Current state of the job in the queue' },
                  ),
                  source: Type.Union(
                    [Type.Literal('manual'), Type.Literal('schedule'), Type.Literal('system')],
                    { description: 'How the job was triggered' },
                  ),
                  createdAt: Type.String({ description: 'When the job was enqueued' }),
                  startedAt: Type.Union([
                    Type.String({ description: 'When execution started (null if still queued)' }),
                    Type.Null(),
                  ]),
                  finishedAt: Type.Union([
                    Type.String({
                      description: 'When execution finished (null if not yet complete)',
                    }),
                    Type.Null(),
                  ]),
                  result: Type.Union(
                    [
                      Type.Object({
                        status: Type.Union(
                          [
                            Type.Literal('success'),
                            Type.Literal('failure'),
                            Type.Literal('skipped'),
                            Type.Literal('cancelled'),
                          ],
                          { description: 'Outcome of the job execution' },
                        ),
                        output: Type.Union([
                          Type.String({ description: 'Human-readable output from the handler' }),
                          Type.Null(),
                        ]),
                        error: Type.Union([
                          Type.String({ description: 'Error message if the job failed' }),
                          Type.Null(),
                        ]),
                        durationMs: Type.Integer({ description: 'Execution time in milliseconds' }),
                      }),
                      Type.Null(),
                    ],
                    { description: 'Latest run result, or null if the job has not executed yet' },
                  ),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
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
    toStandardSchemaV1(
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
