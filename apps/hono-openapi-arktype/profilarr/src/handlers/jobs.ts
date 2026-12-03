import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                id: type('number.integer').describe('Job queue ID'),
                jobType: type('string').describe(
                  'Job type identifier (e.g. backup.create, arr.sync)',
                ),
                status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
                  'Current state of the job in the queue',
                ),
                source: type("'manual' | 'schedule' | 'system'").describe(
                  'How the job was triggered',
                ),
                createdAt: type('string').describe('When the job was enqueued'),
                startedAt: type('string | null').describe(
                  'When execution started (null if still queued)',
                ),
                finishedAt: type('string | null').describe(
                  'When execution finished (null if not yet complete)',
                ),
                result: type(
                  type({
                    status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
                      'Outcome of the job execution',
                    ),
                    output: type('string | null').describe(
                      'Human-readable output from the handler',
                    ),
                    error: type('string | null').describe('Error message if the job failed'),
                    durationMs: type('number.integer').describe('Execution time in milliseconds'),
                  }),
                )
                  .or('null')
                  .describe('Latest run result, or null if the job has not executed yet'),
              }),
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
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'Invalid job ID' },
          },
        },
      },
      '401': {
        description: 'Not authenticated',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'Unauthorized' },
          },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'API key does not have read access to Jobs' },
          },
        },
      },
      '404': {
        description: 'Job not found',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'Job not found' },
          },
        },
      },
    },
  }),
  validator(
    'param',
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
