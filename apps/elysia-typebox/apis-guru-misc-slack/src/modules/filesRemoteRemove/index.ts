import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteRemoveModel } from './model'

export const filesRemoteRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/files.remote.remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesRemoteRemoveModel.files_remote_removeBody,
    response: {
      200: FilesRemoteRemoveModel.files_remote_removeResponse200,
      default: FilesRemoteRemoveModel.files_remote_removeResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Remove a remote file.',
      operationId: 'files_remote_remove',
      security: [{ slackAuth: ['remote_files:write'] }],
    },
  })
