import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesDeleteModel } from './model'

export const filesDelete = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/files.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesDeleteModel.files_deleteHeaders,
    body: FilesDeleteModel.files_deleteBody,
    response: {
      200: FilesDeleteModel.files_deleteResponse200,
      default: FilesDeleteModel.files_deleteResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'Deletes a file.',
      operationId: 'files_delete',
      security: [{ slackAuth: ['files:write:user'] }],
    },
  })
