import { Elysia, t } from 'elysia'
import {
  DriverInfoSchema,
  JobDetailsSchema,
  JobStatusSchema,
  JobSubmitRequestSchema,
  JobSubmitResponseSchema,
  JobTypeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    DriverInfo: DriverInfoSchema,
    JobDetails: JobDetailsSchema,
    JobStatus: JobStatusSchema,
    JobSubmitRequest: JobSubmitRequestSchema,
    JobSubmitResponse: JobSubmitResponseSchema,
    JobType: JobTypeSchema,
  })
  .get('/api/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiVersionResponse200 },
    detail: {
      tags: [],
      summary: 'Get Version',
      description: 'Get the Ray Jobs API version and the Ray version running on the cluster.\n',
      operationId: 'getApiVersion',
    },
  })
  .get('/api/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiJobsResponse200 },
    detail: {
      tags: [],
      summary: 'List Jobs',
      description: 'List all submitted jobs in the cluster and their details.\n',
      operationId: 'getApiJobs',
    },
  })
  .post('/api/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobSubmitRequest',
    response: { 200: 'JobSubmitResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Submit Job',
      description: 'Submit a job to the cluster.\n',
      operationId: 'postApiJobs',
    },
  })
  .get('/api/jobs/:submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsBySubmission_idParams,
    response: { 200: 'JobDetails', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Job Details',
      description: 'Get the status and details of a job.\n',
      operationId: 'getApiJobsBySubmission_id',
    },
  })
  .delete('/api/jobs/:submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiJobsBySubmission_idParams,
    response: {
      200: ApiModel.deleteApiJobsBySubmission_idResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Delete Job',
      description: 'Delete a job that is already in a terminal state.\n',
      operationId: 'deleteApiJobsBySubmission_id',
    },
  })
  .post('/api/jobs/:submission_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsBySubmission_idStopParams,
    response: {
      200: ApiModel.postApiJobsBySubmission_idStopResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Stop Job',
      description: 'Stop a job.\n',
      operationId: 'postApiJobsBySubmission_idStop',
    },
  })
  .get('/api/jobs/:submission_id/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsBySubmission_idLogsParams,
    response: {
      200: ApiModel.getApiJobsBySubmission_idLogsResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get Job Logs',
      description: 'Get the logs of a job.\n',
      operationId: 'getApiJobsBySubmission_idLogs',
    },
  })
  .get('/api/jobs/:submission_id/logs/tail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsBySubmission_idLogsTailParams,
    response: { 400: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Tail Job Logs',
      description:
        'WebSocket endpoint for tailing the logs of a job\n(Not documented in OpenAPI, see\nhttps://docs.ray.io/en/latest/_modules/ray/dashboard/modules/job/sdk.html#JobSubmissionClient.tail_job_logs\nfor example usage).\n',
      operationId: 'getApiJobsBySubmission_idLogsTail',
    },
  })
