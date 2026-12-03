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
import { DocgenTemplateJobsModel } from './model'

export const docgenTemplateJobs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocGenBatchBase: DocGenBatchBaseSchema,
    DocGenJob: DocGenJobSchema,
    DocGenJobBase: DocGenJobBaseSchema,
    DocGenJobs: DocGenJobsSchema,
    FileReference: FileReferenceSchema,
    FileVersionBase: FileVersionBaseSchema,
  })
  .get('/docgen_template_jobs/:template_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenTemplateJobsModel.getDocgenTemplateJobsIdV20250Params,
    query: DocgenTemplateJobsModel.getDocgenTemplateJobsIdV20250Query,
    headers: DocgenTemplateJobsModel.getDocgenTemplateJobsIdV20250Headers,
    response: {
      200: 'DocGenJobs',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'Get list of all Box Doc Gen jobs for template',
      description: 'Lists the users jobs which use this template.',
      operationId: 'get_docgen_template_jobs_id_v2025.0',
    },
  })
