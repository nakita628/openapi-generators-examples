import { Elysia } from 'elysia'
import {
  BlocksSchema,
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsChannelIdSchema,
  DefsCommentIdSchema,
  DefsDmIdSchema,
  DefsFileIdSchema,
  DefsGroupIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsPinnedInfoSchema,
  DefsTeamSchema,
  DefsTsSchema,
  DefsUserIdSchema,
  DefsWorkspaceIdSchema,
  ObjsBotProfileSchema,
  ObjsCommentSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
  ObjsReactionSchema,
  ObjsUserProfileShortSchema,
} from '../../components/schemas'
import { ConversationsHistoryModel } from './model'

export const conversationsHistory = new Elysia()
  .model({
    Blocks: BlocksSchema,
    DefsAppId: DefsAppIdSchema,
    DefsBotId: DefsBotIdSchema,
    DefsChannel: DefsChannelSchema,
    DefsChannelId: DefsChannelIdSchema,
    DefsCommentId: DefsCommentIdSchema,
    DefsDmId: DefsDmIdSchema,
    DefsFileId: DefsFileIdSchema,
    DefsGroupId: DefsGroupIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsPinnedInfo: DefsPinnedInfoSchema,
    DefsTeam: DefsTeamSchema,
    DefsTs: DefsTsSchema,
    DefsUserId: DefsUserIdSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsBotProfile: ObjsBotProfileSchema,
    ObjsComment: ObjsCommentSchema,
    ObjsFile: ObjsFileSchema,
    ObjsMessage: ObjsMessageSchema,
    ObjsReaction: ObjsReactionSchema,
    ObjsUserProfileShort: ObjsUserProfileShortSchema,
  })
  .get('/conversations.history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsHistoryModel.conversations_historyQuery,
    response: {
      200: ConversationsHistoryModel.conversations_historyResponse200,
      default: ConversationsHistoryModel.conversations_historyResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: "Fetches a conversation's history of messages and events.",
      operationId: 'conversations_history',
      security: [
        { slackAuth: ['channels:history', 'groups:history', 'im:history', 'mpim:history'] },
      ],
    },
  })
