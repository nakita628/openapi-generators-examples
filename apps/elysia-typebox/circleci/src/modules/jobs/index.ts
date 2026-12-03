import { Elysia } from 'elysia'
import { GetJobResponseSchema } from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({ GetJobResponse: GetJobResponseSchema })
  .post('/jobs/:job-id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.cancelJobByJobIDParams,
    response: {
      200: JobsModel.cancelJobByJobIDResponse200,
      400: JobsModel.cancelJobByJobIDResponse400,
      401: JobsModel.cancelJobByJobIDResponse401,
      403: JobsModel.cancelJobByJobIDResponse403,
      404: JobsModel.cancelJobByJobIDResponse404,
      default: JobsModel.cancelJobByJobIDResponsedefault,
    },
    detail: {
      tags: ['Job'],
      summary: 'Cancel job by job ID',
      description: 'Cancel job with a given job ID.',
      operationId: 'cancelJobByJobID',
    },
  })
  .get('/jobs/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobParams,
    response: {
      200: 'GetJobResponse',
      400: JobsModel.getJobResponse400,
      401: JobsModel.getJobResponse401,
      404: JobsModel.getJobResponse404,
      429: JobsModel.getJobResponse429,
      500: JobsModel.getJobResponse500,
    },
    detail: {
      tags: ['Job'],
      summary: 'Get a job',
      description:
        "**CircleCI Server:** This endpoint is not available on CircleCI Server. To get job details on Server, use `GET /project/{project-slug}/job/{job-number}`.\n\nGets a job's metadata by its unique ID, including its name, job number, type, status, and associated resource IDs.",
      operationId: 'getJob',
    },
  })
