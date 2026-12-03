import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  DocGenBatchBaseSchema,
  DocGenJobSchema,
  DocGenJobBaseSchema,
  DocGenJobsSchema,
  FileReferenceSchema,
  FileVersionBaseSchema,
} from '../../components/schemas'
import { DocgenBatchJobsModel } from './model'

export const docgenBatchJobs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocGenBatchBase: DocGenBatchBaseSchema,
    DocGenJob: DocGenJobSchema,
    DocGenJobBase: DocGenJobBaseSchema,
    DocGenJobs: DocGenJobsSchema,
    FileReference: FileReferenceSchema,
    FileVersionBase: FileVersionBaseSchema,
  })
  .get('/docgen_batch_jobs/:batch_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenBatchJobsModel.getDocgenBatchJobsIdV20250Params,
    query: DocgenBatchJobsModel.getDocgenBatchJobsIdV20250Query,
    headers: DocgenBatchJobsModel.getDocgenBatchJobsIdV20250Headers,
    response: {
      200: 'DocGenJobs',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen'],
      summary: 'Get Box Doc Gen jobs by batch ID',
      description: 'Lists Box Doc Gen jobs in a batch.',
      operationId: 'get_docgen_batch_jobs_id_v2025.0',
    },
  })
