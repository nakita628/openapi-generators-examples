import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { FileoperationsDeleteModel } from './model'

export const fileoperationsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/fileOperations.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileoperationsDeleteModel.fileOperationsDeleteBody,
    response: {
      200: FileoperationsDeleteModel.fileOperationsDeleteResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: FileoperationsDeleteModel.fileOperationsDeleteResponse429,
    },
    detail: {
      tags: ['FileOperations'],
      summary: 'Delete a file operation',
      description:
        'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
      operationId: 'fileOperationsDelete',
    },
  })
