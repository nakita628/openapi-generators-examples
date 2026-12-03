import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { FilesRemoteShareModel } from './model'

export const filesRemoteShare = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/files.remote.share', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesRemoteShareModel.files_remote_shareQuery,
    response: {
      200: FilesRemoteShareModel.files_remote_shareResponse200,
      default: FilesRemoteShareModel.files_remote_shareResponsedefault,
    },
    detail: {
      tags: ['files.remote', 'files'],
      description: 'Share a remote file into a channel.',
      operationId: 'files_remote_share',
      security: [{ slackAuth: ['remote_files:share'] }],
    },
  })
