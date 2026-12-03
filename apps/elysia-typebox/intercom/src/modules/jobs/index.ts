import { Elysia } from 'elysia'
import { ErrorSchema, JobsSchema } from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({ Error: ErrorSchema, Jobs: JobsSchema })
  .get('/jobs/status/:job_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.jobsStatusParams,
    headers: JobsModel.jobsStatusHeaders,
    response: { 200: 'Jobs', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Jobs'],
      summary: 'Retrieve job status',
      description:
        'Retrieve the status of job execution.\n\n`resource_id` and `resource_url` are returned only once `status` is `success`. While the job is `pending` or `failed` both keys are left out of the response rather than returned as `null`.\n\nRequires the `read_jobs` OAuth scope.\n',
      operationId: 'jobsStatus',
    },
  })
