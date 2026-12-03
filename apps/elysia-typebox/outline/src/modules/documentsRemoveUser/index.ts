import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DocumentsRemoveUserModel } from './model'

export const documentsRemoveUser = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/documents.remove_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsRemoveUserModel.documentsRemoveUserBody,
    response: {
      200: DocumentsRemoveUserModel.documentsRemoveUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsRemoveUserModel.documentsRemoveUserResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Remove a document user',
      description:
        'This method allows you to remove a user membership from the specified document.',
      operationId: 'documentsRemoveUser',
    },
  })
