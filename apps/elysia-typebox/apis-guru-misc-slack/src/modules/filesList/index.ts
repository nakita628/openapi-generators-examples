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
  ObjsPagingSchema,
  ObjsReactionSchema,
} from '../../components/schemas'
import { FilesListModel } from './model'

export const filesList = new Elysia()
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
    ObjsPaging: ObjsPagingSchema,
    ObjsReaction: ObjsReactionSchema,
  })
  .get('/files.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesListModel.files_listQuery,
    response: {
      200: FilesListModel.files_listResponse200,
      default: FilesListModel.files_listResponsedefault,
    },
    detail: {
      tags: ['files'],
      description: 'List for a team, in a channel, or from a user with applied filters.',
      operationId: 'files_list',
      security: [{ slackAuth: ['files:read'] }],
    },
  })
