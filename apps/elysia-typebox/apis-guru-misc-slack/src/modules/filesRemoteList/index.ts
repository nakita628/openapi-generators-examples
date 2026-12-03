import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteListModel } from './model'

export const filesRemoteList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/files.remote.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesRemoteListModel.files_remote_listQuery,
    response: {
      200: FilesRemoteListModel.files_remote_listResponse200,
      default: FilesRemoteListModel.files_remote_listResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Retrieve information about a remote file added to Slack',
      operationId: 'files_remote_list',
      security: [{ slackAuth: ['remote_files:read'] }],
    },
  })
