import { Elysia, t } from 'elysia'
import { GetSharedChatSessionResponseSchema } from '../../components/schemas'
import { SharedChatModel } from './model'

export const sharedChat = new Elysia()
  .model({ GetSharedChatSessionResponse: GetSharedChatSessionResponseSchema })
  .get('/shared_chat/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: SharedChatModel.getSharedChatSessionQuery,
    response: { 200: 'GetSharedChatSessionResponse', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Retrieves the active shared chat session for a channel.',
      description:
        'Retrieves the active shared chat session for a channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/cli/token-command/#app-access-token) or [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      operationId: 'get-shared-chat-session',
      security: [{ twitch_auth: [] }],
    },
  })
