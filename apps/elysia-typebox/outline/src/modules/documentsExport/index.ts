import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DocumentsExportModel } from './model'

export const documentsExport = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/documents.export', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsExportModel.documentsExportBody,
    response: {
      200: DocumentsExportModel.documentsExportResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsExportModel.documentsExportResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Export a document.',
      description:
        'Export a document in Markdown, HTML, PDF, or TextBundle format. The response format is determined by the Accept header (`text/markdown`, `text/html`, `application/pdf`, or `application/x-textbundle`). Optionally include child documents in the export as a zip file.',
      operationId: 'documentsExport',
    },
  })
