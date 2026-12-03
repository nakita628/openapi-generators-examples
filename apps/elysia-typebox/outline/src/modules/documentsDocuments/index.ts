import { Elysia } from 'elysia'
import { ErrorSchema, NavigationNodeSchema } from '../../components/schemas'
import { DocumentsDocumentsModel } from './model'

export const documentsDocuments = new Elysia()
  .model({ Error: ErrorSchema, NavigationNode: NavigationNodeSchema })
  .post('/documents.documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsDocumentsModel.documentsDocumentsBody,
    response: {
      200: DocumentsDocumentsModel.documentsDocumentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsDocumentsModel.documentsDocumentsResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: "Retrieve a document's child structure",
      description:
        'This method returns the nested document structure (tree) for the children of the specified document.',
      operationId: 'documentsDocuments',
    },
  })
