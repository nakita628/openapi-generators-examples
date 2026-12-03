import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DocumentsRemoveGroupModel } from './model'

export const documentsRemoveGroup = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/documents.remove_group', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsRemoveGroupModel.documentsRemoveGroupBody,
    response: {
      200: DocumentsRemoveGroupModel.documentsRemoveGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsRemoveGroupModel.documentsRemoveGroupResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Remove a group from a document',
      description: 'This method allows you to revoke all members in a group access to a document.',
      operationId: 'documentsRemoveGroup',
    },
  })
