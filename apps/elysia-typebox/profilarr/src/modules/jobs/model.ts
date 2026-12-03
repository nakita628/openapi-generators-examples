import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  getJobParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getJobResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'Job queue ID' }),
    jobType: t.String({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
    status: t.UnionEnum(['queued', 'running', 'success', 'failed', 'cancelled'], {
      description: 'Current state of the job in the queue',
      default: undefined,
    }),
    source: t.UnionEnum(['manual', 'schedule', 'system'], {
      description: 'How the job was triggered',
      default: undefined,
    }),
    createdAt: t.String({ description: 'When the job was enqueued' }),
    startedAt: t.Union([
      t.String({ description: 'When execution started (null if still queued)' }),
      t.Null(),
    ]),
    finishedAt: t.Union([
      t.String({ description: 'When execution finished (null if not yet complete)' }),
      t.Null(),
    ]),
    result: t.Union(
      [
        t.Object({
          status: t.UnionEnum(['success', 'failure', 'skipped', 'cancelled'], {
            description: 'Outcome of the job execution',
            default: undefined,
          }),
          output: t.Union([
            t.String({ description: 'Human-readable output from the handler' }),
            t.Null(),
          ]),
          error: t.Union([t.String({ description: 'Error message if the job failed' }), t.Null()]),
          durationMs: t.Integer({
            maximum: 9007199254740991,
            description: 'Execution time in milliseconds',
          }),
        }),
        t.Null(),
      ],
      { description: 'Latest run result, or null if the job has not executed yet' },
    ),
  }),
  getJobResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getJobResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getJobResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getJobResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
