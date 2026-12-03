import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                id: z.int().meta({ description: 'Job queue ID' }),
                jobType: z
                  .string()
                  .meta({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
                status: z
                  .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
                  .meta({ description: 'Current state of the job in the queue' }),
                source: z
                  .enum(['manual', 'schedule', 'system'])
                  .meta({ description: 'How the job was triggered' }),
                createdAt: z.string().meta({ description: 'When the job was enqueued' }),
                startedAt: z
                  .string()
                  .nullable()
                  .meta({ description: 'When execution started (null if still queued)' }),
                finishedAt: z
                  .string()
                  .nullable()
                  .meta({ description: 'When execution finished (null if not yet complete)' }),
                result: z
                  .xor([
                    z.object({
                      status: z
                        .enum(['success', 'failure', 'skipped', 'cancelled'])
                        .meta({ description: 'Outcome of the job execution' }),
                      output: z
                        .string()
                        .nullable()
                        .meta({ description: 'Human-readable output from the handler' }),
                      error: z
                        .string()
                        .nullable()
                        .meta({ description: 'Error message if the job failed' }),
                      durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
                    }),
                    z.null(),
                  ])
                  .meta({
                    description: 'Latest run result, or null if the job has not executed yet',
                  }),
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
            schema: resolver(
              z.object({
                error: z
                  .string()
                  .meta({ description: 'Error message', examples: ['Unauthorized'] }),
              }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'Error message', examples: ['Unauthorized'] }),
              }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'Error message', examples: ['Unauthorized'] }),
              }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'Error message', examples: ['Unauthorized'] }),
              }),
            ),
            example: { error: 'Job not found' },
          },
        },
      },
    },
  }),
  validator(
    'param',
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
