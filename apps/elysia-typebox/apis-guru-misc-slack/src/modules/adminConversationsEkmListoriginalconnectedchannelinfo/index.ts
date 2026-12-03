import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsEkmListoriginalconnectedchannelinfoModel } from './model'

export const adminConversationsEkmListoriginalconnectedchannelinfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.conversations.ekm.listOriginalConnectedChannelInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      AdminConversationsEkmListoriginalconnectedchannelinfoModel.admin_conversations_ekm_listOriginalConnectedChannelInfoQuery,
    response: {
      200: AdminConversationsEkmListoriginalconnectedchannelinfoModel.admin_conversations_ekm_listOriginalConnectedChannelInfoResponse200,
      default:
        AdminConversationsEkmListoriginalconnectedchannelinfoModel.admin_conversations_ekm_listOriginalConnectedChannelInfoResponsedefault,
    },
    detail: {
      tags: ['admin.conversations.ekm', 'admin'],
      description:
        'List all disconnected channels—i.e., channels that were once connected to other workspaces and then disconnected—and the corresponding original channel IDs for key revocation with EKM.',
      operationId: 'admin_conversations_ekm_listOriginalConnectedChannelInfo',
      security: [{ slackAuth: ['admin.conversations:read'] }],
    },
  })
