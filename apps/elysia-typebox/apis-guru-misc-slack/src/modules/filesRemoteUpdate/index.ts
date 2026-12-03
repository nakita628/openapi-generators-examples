import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteUpdateModel } from './model'

export const filesRemoteUpdate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/files.remote.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesRemoteUpdateModel.files_remote_updateBody,
    response: {
      200: FilesRemoteUpdateModel.files_remote_updateResponse200,
      default: FilesRemoteUpdateModel.files_remote_updateResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Updates an existing remote file.',
      operationId: 'files_remote_update',
      security: [{ slackAuth: ['remote_files:write'] }],
    },
  })
