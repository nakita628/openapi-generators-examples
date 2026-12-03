import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteAddModel } from './model'

export const filesRemoteAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/files.remote.add', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesRemoteAddModel.files_remote_addBody,
    response: {
      200: FilesRemoteAddModel.files_remote_addResponse200,
      default: FilesRemoteAddModel.files_remote_addResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Adds a file from a remote service',
      operationId: 'files_remote_add',
      security: [{ slackAuth: ['remote_files:write'] }],
    },
  })
