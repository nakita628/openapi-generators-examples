import { Elysia } from 'elysia'
import {
  DefsChannelSchema,
  DefsChannelIdSchema,
  DefsDmIdSchema,
  DefsFileIdSchema,
  DefsGroupIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsPinnedInfoSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsFileSchema,
  ObjsReactionSchema,
} from '../../components/schemas'
import { FilesUploadModel } from './model'

export const filesUpload = new Elysia()
  .model({
    DefsChannel: DefsChannelSchema,
    DefsChannelId: DefsChannelIdSchema,
    DefsDmId: DefsDmIdSchema,
    DefsFileId: DefsFileIdSchema,
    DefsGroupId: DefsGroupIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsPinnedInfo: DefsPinnedInfoSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsFile: ObjsFileSchema,
    ObjsReaction: ObjsReactionSchema,
  })
  .post('/files.upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesUploadModel.files_uploadBody,
    response: {
      200: FilesUploadModel.files_uploadResponse200,
      default: FilesUploadModel.files_uploadResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'Uploads or creates a file.',
      operationId: 'files_upload',
      security: [{ slackAuth: ['files:write:user'] }],
    },
  })
