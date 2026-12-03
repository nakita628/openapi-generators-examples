import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DocumentsDeleteModel } from './model'

export const documentsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/documents.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsDeleteModel.documentsDeleteBody,
    response: {
      200: DocumentsDeleteModel.documentsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsDeleteModel.documentsDeleteResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        'Deleting a document moves it to the trash. If not restored within 30 days it is permanently deleted.',
      operationId: 'documentsDelete',
    },
  })
