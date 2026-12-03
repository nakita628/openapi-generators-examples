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
import { FilesRevokepublicurlModel } from './model'

export const filesRevokepublicurl = new Elysia()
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
  .post('/files.revokePublicURL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesRevokepublicurlModel.files_revokePublicURLHeaders,
    body: FilesRevokepublicurlModel.files_revokePublicURLBody,
    response: {
      200: FilesRevokepublicurlModel.files_revokePublicURLResponse200,
      default: FilesRevokepublicurlModel.files_revokePublicURLResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'Revokes public/external sharing access for a file',
      operationId: 'files_revokePublicURL',
      security: [{ slackAuth: ['files:write:user'] }],
    },
  })
