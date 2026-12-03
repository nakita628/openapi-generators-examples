import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorResponseSchema, RestoreJobListSchema, RestoreJobModelSchema } from '../components'

export const restoreJobsHandler = new Hono()
  .get(
    '/restore-jobs',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'List restore jobs',
      description: 'List all restore jobs for a project.',
      operationId: 'list_restore_jobs',
      responses: {
        '200': {
          description:
            'This operation returns a list of all the restore jobs that you have previously created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestoreJobListSchema)),
              examples: {
                'paginated-restore-jobs': {
                  summary: 'A list containing restore jobs.',
                  value: {
                    data: [
                      {
                        backup_id: '670e8400-e29b-41d4-a716-446655440000',
                        completed_at: '2024-03-15T10:35:00Z',
                        created_at: '2024-03-15T10:30:00Z',
                        percent_complete: 100,
                        restore_job_id: '670e8400-e29b-41d4-a716-446655440001',
                        status: 'Completed',
                        target_index_id: 'idx_456',
                        target_index_name: 'my-index',
                      },
                    ],
                    pagination: { next: 'dXNlcl9pZD11c2VyXzE=' },
                  },
                },
                'non-paginated-restore-jobs': {
                  summary: 'A list containing restore jobs.',
                  value: {
                    data: [
                      {
                        backup_id: '670e8400-e29b-41d4-a716-446655440000',
                        completed_at: '2024-03-15T10:35:00Z',
                        created_at: '2024-03-15T10:30:00Z',
                        percent_complete: 100,
                        restore_job_id: '670e8400-e29b-41d4-a716-446655440001',
                        status: 'Completed',
                        target_index_id: 'idx_456',
                        target_index_name: 'my-index',
                      },
                    ],
                    pagination: null,
                  },
                },
                'no-restore-jobs': {
                  summary: 'An empty list.',
                  value: { data: [], pagination: null },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          paginationToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restore-jobs/:job_id',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Describe a restore job',
      description: 'Get a description of a restore job.',
      operationId: 'describe_restore_job',
      responses: {
        '200': {
          description: 'Configuration information and deployment status of the restore job.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestoreJobModelSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Restore job not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'restore-job-not-found': {
                  summary: 'Restore job not found',
                  value: {
                    error: {
                      code: 'NOT_FOUND',
                      message: 'Restore job 670e8400-e29b-41d4-a716-446655440002 not found.',
                    },
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
