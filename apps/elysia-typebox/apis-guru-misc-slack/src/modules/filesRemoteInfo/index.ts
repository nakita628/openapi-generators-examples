import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteInfoModel } from './model'

export const filesRemoteInfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/files.remote.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesRemoteInfoModel.files_remote_infoQuery,
    response: {
      200: FilesRemoteInfoModel.files_remote_infoResponse200,
      default: FilesRemoteInfoModel.files_remote_infoResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Retrieve information about a remote file added to Slack',
      operationId: 'files_remote_info',
      security: [{ slackAuth: ['remote_files:read'] }],
    },
  })
