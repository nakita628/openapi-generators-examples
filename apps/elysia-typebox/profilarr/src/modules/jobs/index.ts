import { Elysia } from 'elysia'
import { JobsModel } from './model'

export const jobs = new Elysia().get('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
  params: JobsModel.getJobParams,
  response: {
    200: JobsModel.getJobResponse200,
    400: JobsModel.getJobResponse400,
    401: JobsModel.getJobResponse401,
    403: JobsModel.getJobResponse403,
    404: JobsModel.getJobResponse404,
  },
  detail: {
    tags: ['Jobs'],
    summary: 'Get Job Status',
    description:
      'Returns the current status of a job queue entry.\n\n**Use cases:**\n- Polling for completion after creating a backup\n- Checking if a scheduled job has run\n- Inspecting job errors after failure\n\n**Behavior:**\n- Returns the job queue record with its current status\n- If the job has executed, `result` includes the latest run history\n- If the job is still queued or running, `result` is null\n',
    operationId: 'getJob',
  },
})
