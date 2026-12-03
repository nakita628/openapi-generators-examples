import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  DocGenBatchBaseSchema,
  DocGenJobSchema,
  DocGenJobBaseSchema,
  DocGenJobFullSchema,
  DocGenJobsFullSchema,
  EnterpriseReferenceSchema,
  FileReferenceSchema,
  FileVersionBaseSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { DocgenJobsModel } from './model'

export const docgenJobs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocGenBatchBase: DocGenBatchBaseSchema,
    DocGenJob: DocGenJobSchema,
    DocGenJobBase: DocGenJobBaseSchema,
    DocGenJobFull: DocGenJobFullSchema,
    DocGenJobsFull: DocGenJobsFullSchema,
    EnterpriseReference: EnterpriseReferenceSchema,
    FileReference: FileReferenceSchema,
    FileVersionBase: FileVersionBaseSchema,
    UserBase: UserBaseSchema,
  })
  .get('/docgen_jobs/:job_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenJobsModel.getDocgenJobsIdV20250Params,
    headers: DocgenJobsModel.getDocgenJobsIdV20250Headers,
    response: {
      200: 'DocGenJob',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen'],
      summary: 'Get Box Doc Gen job by ID',
      description: 'Get details of the Box Doc Gen job.',
      operationId: 'get_docgen_jobs_id_v2025.0',
    },
  })
  .get('/docgen_jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocgenJobsModel.getDocgenJobsV20250Query,
    headers: DocgenJobsModel.getDocgenJobsV20250Headers,
    response: {
      200: 'DocGenJobsFull',
      400: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen'],
      summary: 'List all Box Doc Gen jobs',
      description: 'Lists all Box Doc Gen jobs for a user.',
      operationId: 'get_docgen_jobs_v2025.0',
    },
  })
