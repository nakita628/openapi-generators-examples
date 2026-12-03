import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesCommentsDeleteModel } from './model'

export const filesCommentsDelete = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/files.comments.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesCommentsDeleteModel.files_comments_deleteHeaders,
    body: FilesCommentsDeleteModel.files_comments_deleteBody,
    response: {
      200: FilesCommentsDeleteModel.files_comments_deleteResponse200,
      default: FilesCommentsDeleteModel.files_comments_deleteResponsedefault,
    },
    detail: {
      tags: ['files.comments', 'files'],
      description: 'Deletes an existing comment on a file.',
      operationId: 'files_comments_delete',
      security: [{ slackAuth: ['files:write:user'] }],
    },
  })
