import { Elysia, t } from 'elysia'
import { CronJobRunSchema, ErrorSchema } from '../../components/schemas'
import { CronJobsModel } from './model'

export const cronJobs = new Elysia()
  .model({ CronJobRun: CronJobRunSchema, Error: ErrorSchema })
  .post('/cron-jobs/:cronJobId/runs', ({ params }) => { throw new Error('Not implemented') }, {
    params: CronJobsModel.runCronJobParams,
    response: {
      200: 'CronJobRun',
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Services - Cron Jobs'],
      summary: 'Trigger cron job run',
      description: 'Trigger a run for a cron job and cancel any active runs.',
      operationId: 'run-cron-job',
    },
  })
  .delete('/cron-jobs/:cronJobId/runs', ({ params }) => { throw new Error('Not implemented') }, {
    params: CronJobsModel.cancelCronJobRunParams,
    response: {
      204: t.Void(),
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Services - Cron Jobs'],
      summary: 'Cancel running cron job',
      description: 'Cancel a currently running cron job.',
      operationId: 'cancel-cron-job-run',
    },
  })
