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
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsReactionSchema,
  ObjsResponseMetadataSchema,
} from '../../components/schemas'
import { FilesInfoModel } from './model'

export const filesInfo = new Elysia()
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
    ObjsComments: ObjsCommentsSchema,
    ObjsFile: ObjsFileSchema,
    ObjsPaging: ObjsPagingSchema,
    ObjsReaction: ObjsReactionSchema,
    ObjsResponseMetadata: ObjsResponseMetadataSchema,
  })
  .get('/files.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesInfoModel.files_infoQuery,
    response: {
      200: FilesInfoModel.files_infoResponse200,
      default: FilesInfoModel.files_infoResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'Gets information about a file.',
      operationId: 'files_info',
      security: [{ slackAuth: ['files:read'] }],
    },
  })
