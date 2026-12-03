import { Elysia, t } from 'elysia'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .get('/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.getJobsQuery,
    response: { 200: JobsModel.getJobsResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'List jobs',
      description: 'List all the available jobs',
      operationId: 'getJobs',
    },
  })
  .get('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobsByIdParams,
    response: { 200: JobsModel.getJobsByIdResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'Get job',
      description:
        'Retrieve detailed information about the job whose identifier is provided in the URL: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      operationId: 'getJobsById',
    },
  })
  .post('/jobs/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.postJobsByIdCancelParams,
    response: { 200: JobsModel.postJobsByIdCancelResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'Cancel job',
      description:
        'Cancel the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      operationId: 'postJobsByIdCancel',
    },
  })
  .post('/jobs/:id/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.postJobsByIdPauseParams,
    response: { 200: JobsModel.postJobsByIdPauseResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'Pause job',
      description:
        'Pause the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      operationId: 'postJobsByIdPause',
    },
  })
  .post('/jobs/:id/resubmit', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.postJobsByIdResubmitParams,
    response: { 200: JobsModel.postJobsByIdResubmitResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'Resubmit job',
      description:
        'Resubmit the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      operationId: 'postJobsByIdResubmit',
    },
  })
  .post('/jobs/:id/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.postJobsByIdResumeParams,
    response: { 200: JobsModel.postJobsByIdResumeResponse200 },
    detail: {
      tags: ['Jobs'],
      summary: 'Resume job',
      description:
        'Resume the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      operationId: 'postJobsByIdResume',
    },
  })
  .get('/jobs/:id/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobsByIdByKeyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Get job output',
      description:
        'Retrieve some output produced by a job. As of Orthanc 1.8.2, only the jobs that generate a DICOMDIR media or a ZIP archive provide such an output (with `key` equals to `archive`).',
      operationId: 'getJobsByIdByKey',
    },
  })
