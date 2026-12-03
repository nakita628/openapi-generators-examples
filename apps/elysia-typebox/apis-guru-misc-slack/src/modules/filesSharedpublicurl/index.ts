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
import { FilesSharedpublicurlModel } from './model'

export const filesSharedpublicurl = new Elysia()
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
  .post('/files.sharedPublicURL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesSharedpublicurlModel.files_sharedPublicURLHeaders,
    body: FilesSharedpublicurlModel.files_sharedPublicURLBody,
    response: {
      200: FilesSharedpublicurlModel.files_sharedPublicURLResponse200,
      default: FilesSharedpublicurlModel.files_sharedPublicURLResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'Enables a file for public/external sharing.',
      operationId: 'files_sharedPublicURL',
      security: [{ slackAuth: ['files:write:user'] }],
    },
  })
