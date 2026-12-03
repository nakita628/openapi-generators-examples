import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DocumentsEmptyTrashModel } from './model'

export const documentsEmptyTrash = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/documents.empty_trash', () => { throw new Error('Not implemented') }, {
    response: {
      200: DocumentsEmptyTrashModel.documentsEmptyTrashResponse200,
      401: 'Error',
      403: 'Error',
      429: DocumentsEmptyTrashModel.documentsEmptyTrashResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Empty trash',
      description:
        'Permanently delete all documents in the trash. This action is irreversible. Only available to admin users.',
      operationId: 'documentsEmptyTrash',
    },
  })
