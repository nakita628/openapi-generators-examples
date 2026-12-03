import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        id: type('number.integer').describe('Job queue ID'),
        jobType: type('string').describe('Job type identifier (e.g. backup.create, arr.sync)'),
        status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
          'Current state of the job in the queue',
        ),
        source: type("'manual' | 'schedule' | 'system'").describe('How the job was triggered'),
        createdAt: type('string').describe('When the job was enqueued'),
        startedAt: type('string | null').describe('When execution started (null if still queued)'),
        finishedAt: type('string | null').describe(
          'When execution finished (null if not yet complete)',
        ),
        result: type(
          type({
            status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
              'Outcome of the job execution',
            ),
            output: type('string | null').describe('Human-readable output from the handler'),
            error: type('string | null').describe('Error message if the job failed'),
            durationMs: type('number.integer').describe('Execution time in milliseconds'),
          }),
        )
          .or('null')
          .describe('Latest run result, or null if the job has not executed yet'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
