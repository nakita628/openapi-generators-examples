import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  DocGenBatchBaseSchema,
  DocGenBatchCreateRequestSchema,
  DocGenDocumentGenerationDataSchema,
  FileReferenceSchema,
  FileVersionBaseSchema,
} from '../../components/schemas'
import { DocgenBatchesModel } from './model'

export const docgenBatches = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocGenBatchBase: DocGenBatchBaseSchema,
    DocGenBatchCreateRequest: DocGenBatchCreateRequestSchema,
    DocGenDocumentGenerationData: DocGenDocumentGenerationDataSchema,
    FileReference: FileReferenceSchema,
    FileVersionBase: FileVersionBaseSchema,
  })
  .post('/docgen_batches', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocgenBatchesModel.postDocgenBatchesV20250Headers,
    body: 'DocGenBatchCreateRequest',
    response: {
      202: 'DocGenBatchBase',
      403: 'ClientError',
      413: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen'],
      summary: 'Generate document using Box Doc Gen template',
      description: 'Generates a document using a Box Doc Gen template.',
      operationId: 'post_docgen_batches_v2025.0',
    },
  })
