import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsTsSchema,
  DefsUserIdSchema,
  DefsWorkspaceIdSchema,
  ObjsUserProfileShortSchema,
} from '../../components/schemas'
import { ConversationsRepliesModel } from './model'

export const conversationsReplies = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    DefsTs: DefsTsSchema,
    DefsUserId: DefsUserIdSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsUserProfileShort: ObjsUserProfileShortSchema,
  })
  .get('/conversations.replies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsRepliesModel.conversations_repliesQuery,
    response: {
      200: ConversationsRepliesModel.conversations_repliesResponse200,
      default: ConversationsRepliesModel.conversations_repliesResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Retrieve a thread of messages posted to a conversation',
      operationId: 'conversations_replies',
      security: [
        { slackAuth: ['channels:history', 'groups:history', 'im:history', 'mpim:history'] },
      ],
    },
  })
