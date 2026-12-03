import { Elysia, t } from 'elysia'
import {
  BatchJobInstructionSchema,
  CisJobInstructionBaseSchema,
  DpsJobInstructionSchema,
  ErrorModelSchema,
  JobInfoSchema,
  LinkSchema,
  LinkCollectionSchema,
  PayRunJobInstructionSchema,
  RtiJobInstructionSchema,
  ThirdPartyJobInstructionSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    BatchJobInstruction: BatchJobInstructionSchema,
    CisJobInstructionBase: CisJobInstructionBaseSchema,
    DpsJobInstruction: DpsJobInstructionSchema,
    ErrorModel: ErrorModelSchema,
    JobInfo: JobInfoSchema,
    Link: LinkSchema,
    LinkCollection: LinkCollectionSchema,
    PayRunJobInstruction: PayRunJobInstructionSchema,
    RtiJobInstruction: RtiJobInstructionSchema,
    ThirdPartyJobInstruction: ThirdPartyJobInstructionSchema,
  })
  .get('/Jobs/Batch', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetBatchJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all Batch jobs',
      description: 'Gets all the Batch jobs',
      operationId: 'GetBatchJobs',
    },
  })
  .post('/Jobs/Batch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewBatchJobHeaders,
    body: 'BatchJobInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new Batch job',
      description: 'Adds a new Batch job to the queue and returns the job info',
      operationId: 'PostNewBatchJob',
    },
  })
  .delete('/Jobs/Batch/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteBatchJobParams,
    headers: JobsModel.DeleteBatchJobHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the Batch job',
      description: 'Deletes the the Batch job',
      operationId: 'DeleteBatchJob',
    },
  })
  .get('/Jobs/Batch/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetBatchJobInfoParams,
    headers: JobsModel.GetBatchJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Batch job information',
      description: 'Return the the Batch job information',
      operationId: 'GetBatchJobInfo',
    },
  })
  .get('/Jobs/Batch/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetBatchJobProgressParams,
    headers: JobsModel.GetBatchJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Batch job progress',
      description: 'Return the the Batch job progress',
      operationId: 'GetBatchJobProgress',
    },
  })
  .get('/Jobs/Batch/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetBatchJobStatusParams,
    headers: JobsModel.GetBatchJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Batch job status',
      description: 'Return the the Batch job status',
      operationId: 'GetBatchJobStatus',
    },
  })
  .get('/Jobs/Cis', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetCisJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all CIS jobs',
      description: 'Gets all the CIS jobs',
      operationId: 'GetCisJobs',
    },
  })
  .post('/Jobs/Cis', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewCisJobHeaders,
    body: 'CisJobInstructionBase',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new CIS job',
      description: 'Adds a new CIS job to the queue and returns the job info',
      operationId: 'PostNewCisJob',
    },
  })
  .delete('/Jobs/Cis/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteCisJobParams,
    headers: JobsModel.DeleteCisJobHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the CIS job',
      description: 'Deletes the the CIS job',
      operationId: 'DeleteCisJob',
    },
  })
  .get('/Jobs/Cis/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetCisJobInfoParams,
    headers: JobsModel.GetCisJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the CIS job information',
      description: 'Return the the CIS job information',
      operationId: 'GetCisJobInfo',
    },
  })
  .get('/Jobs/Cis/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetCisJobProgressParams,
    headers: JobsModel.GetCisJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the CIS job progress',
      description: 'Return the the CIS job progress',
      operationId: 'GetCisJobProgress',
    },
  })
  .get('/Jobs/Cis/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetCisJobStatusParams,
    headers: JobsModel.GetCisJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the CIS job status',
      description: 'Return the the CIS job status',
      operationId: 'GetCisJobStatus',
    },
  })
  .get('/Jobs/Dps', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetDpsJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all DPS jobs',
      description: 'Gets all the DPS jobs',
      operationId: 'GetDpsJobs',
    },
  })
  .post('/Jobs/Dps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewDpsJobHeaders,
    body: 'DpsJobInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new DPS job',
      description: 'Creates the new DPS job to the queue and returns the job info',
      operationId: 'PostNewDpsJob',
    },
  })
  .delete('/Jobs/Dps/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteDpsJobParams,
    headers: JobsModel.DeleteDpsJobHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the DPS job',
      description: 'Deletes the the DPS job',
      operationId: 'DeleteDpsJob',
    },
  })
  .get('/Jobs/Dps/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetDpsJobInfoParams,
    headers: JobsModel.GetDpsJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the DPS job information',
      description: 'Return the the DPS job information',
      operationId: 'GetDpsJobInfo',
    },
  })
  .get('/Jobs/Dps/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetDpsJobProgressParams,
    headers: JobsModel.GetDpsJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the DPS job progress',
      description: 'Return the the DPS job progress',
      operationId: 'GetDpsJobProgress',
    },
  })
  .get('/Jobs/Dps/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetDpsJobStatusParams,
    headers: JobsModel.GetDpsJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the DPS job status',
      description: 'Return the the DPS job status',
      operationId: 'GetDpsJobStatus',
    },
  })
  .get('/Jobs/Employer/:EmployerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetEmployerJobsParams,
    headers: JobsModel.GetEmployerJobsHeaders,
    response: {
      200: JobsModel.GetEmployerJobsResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Gets all jobs relating to the employer.',
      description: 'Returns all job information objects for the specified employer.',
      operationId: 'GetEmployerJobs',
    },
  })
  .get('/Jobs/PayRuns', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetPayRunJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all PayRun jobs',
      description: 'Gets all the pay run jobs',
      operationId: 'GetPayRunJobs',
    },
  })
  .post('/Jobs/PayRuns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewPayRunJobHeaders,
    body: 'PayRunJobInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new PayRun job',
      description: 'Creates the new pay run job to the queue and returns the job info',
      operationId: 'PostNewPayRunJob',
    },
  })
  .delete('/Jobs/PayRuns/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeletePayRunJobParams,
    headers: JobsModel.DeletePayRunJobHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the pay run job',
      description: 'Deletes the the payrun job',
      operationId: 'DeletePayRunJob',
    },
  })
  .get('/Jobs/PayRuns/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetPayRunJobInfoParams,
    headers: JobsModel.GetPayRunJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the pay run job information',
      description: 'Return the the payrun job information',
      operationId: 'GetPayRunJobInfo',
    },
  })
  .get('/Jobs/PayRuns/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetPayRunJobProgressParams,
    headers: JobsModel.GetPayRunJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the pay run job progress',
      description: 'Return the the payrun job progress',
      operationId: 'GetPayRunJobProgress',
    },
  })
  .get('/Jobs/PayRuns/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetPayRunJobStatusParams,
    headers: JobsModel.GetPayRunJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the pay run job status',
      description: 'Return the the payrun job status',
      operationId: 'GetPayRunJobStatus',
    },
  })
  .get('/Jobs/Rti', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetRtiJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all RTI jobs',
      description: 'Gets all the RTI jobs',
      operationId: 'GetRtiJobs',
    },
  })
  .post('/Jobs/Rti', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewRtiJobHeaders,
    body: 'RtiJobInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new RTI job',
      description: 'Creates the new RTI job to the queue and returns the job info',
      operationId: 'PostNewRtiJob',
    },
  })
  .delete('/Jobs/Rti/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteRtiJobParams,
    headers: JobsModel.DeleteRtiJobHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the RTI job',
      description: 'Deletes the the RTI job',
      operationId: 'DeleteRtiJob',
    },
  })
  .get('/Jobs/Rti/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetRtiJobInfoParams,
    headers: JobsModel.GetRtiJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the RTI job information',
      description: 'Return the the RTI job information',
      operationId: 'GetRtiJobInfo',
    },
  })
  .get('/Jobs/Rti/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetRtiJobProgressParams,
    headers: JobsModel.GetRtiJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the RTI job progress',
      description: 'Return the the RTI job progress',
      operationId: 'GetRtiJobProgress',
    },
  })
  .get('/Jobs/Rti/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetRtiJobStatusParams,
    headers: JobsModel.GetRtiJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the RTI job status',
      description: 'Return the the RTI job status',
      operationId: 'GetRtiJobStatus',
    },
  })
  .get('/Jobs/ThirdParty', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.GetThirdPartyJobsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get all Third Party jobs',
      description: 'Gets all the Third Party jobs',
      operationId: 'GetThirdPartyJobs',
    },
  })
  .post('/Jobs/ThirdParty', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: JobsModel.PostNewThirdPartyJobHeaders,
    body: 'ThirdPartyJobInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Create new Third Party job',
      description: 'Adds a new Third Party job to the queue and returns the job info',
      operationId: 'PostNewThirdPartyJob',
    },
  })
  .delete('/Jobs/ThirdParty/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteThirdPartyJobParams,
    headers: JobsModel.DeleteThirdPartyJobHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete the Third Party job',
      description: 'Deletes the the Third Party job',
      operationId: 'DeleteThirdPartyJob',
    },
  })
  .get('/Jobs/ThirdParty/:JobId/Info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetThirdPartyJobInfoParams,
    headers: JobsModel.GetThirdPartyJobInfoHeaders,
    response: {
      200: 'JobInfo',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Third Party job information',
      description: 'Return the the Third Party job information',
      operationId: 'GetThirdPartyJobInfo',
    },
  })
  .get('/Jobs/ThirdParty/:JobId/Progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetThirdPartyJobProgressParams,
    headers: JobsModel.GetThirdPartyJobProgressHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Third Party job progress',
      description: 'Return the the Third Party job progress',
      operationId: 'GetThirdPartyJobProgress',
    },
  })
  .get('/Jobs/ThirdParty/:JobId/Status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetThirdPartyJobStatusParams,
    headers: JobsModel.GetThirdPartyJobStatusHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get the Third Party job status',
      description: 'Return the the Third Party job status',
      operationId: 'GetThirdPartyJobStatus',
    },
  })
