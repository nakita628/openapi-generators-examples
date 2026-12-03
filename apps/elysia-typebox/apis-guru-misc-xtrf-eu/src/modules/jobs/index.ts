import { Elysia, t } from 'elysia'
import {
  AssignVendorDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    AssignVendorDTO: AssignVendorDTOSchema,
    InstructionsDTO: InstructionsDTOSchema,
    JobDatesDto: JobDatesDtoSchema,
    JobStatusDTO: JobStatusDTOSchema,
  })
  .get('/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobDetailsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Returns job details by jobId.',
      description: 'Returns job details by jobId.',
      operationId: 'getJobDetails',
    },
  })
  .put('/jobs/:jobId/dates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.updateDatesParams,
    body: 'JobDatesDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Updates dates of a given job.',
      description: 'Updates dates of a given job.',
      operationId: 'updateDates',
    },
  })
  .get('/jobs/:jobId/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobFilesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Returns list of input and output files of a job.',
      description: 'Returns list of input and output files of a job.',
      operationId: 'getJobFiles',
    },
  })
  .post('/jobs/:jobId/files/output', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.assignFileToJobOutputParams,
    response: { default: t.Void() },
    detail: { tags: ['Jobs (Classic)'], operationId: 'assignFileToJobOutput' },
  })
  .get('/jobs/:jobId/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobFiles_1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Returns file metadata.',
      description: 'Returns file metadata.',
      operationId: 'getJobFiles_1',
    },
  })
  .put('/jobs/:jobId/instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.updateInstructionsParams,
    body: 'InstructionsDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Updates instructions for a job.',
      description: 'Updates instructions for a job.',
      operationId: 'updateInstructions',
    },
  })
  .put('/jobs/:jobId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.changeStatusParams,
    body: 'JobStatusDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      operationId: 'changeStatus',
    },
  })
  .put('/jobs/:jobId/vendor', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.assignVendorParams,
    body: 'AssignVendorDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Classic)'],
      summary: 'Assigns vendor to a job in a project.',
      description: 'Assigns vendor to a job in a project.',
      operationId: 'assignVendor',
    },
  })
