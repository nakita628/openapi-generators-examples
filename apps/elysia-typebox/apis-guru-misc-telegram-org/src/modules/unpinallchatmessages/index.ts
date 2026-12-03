import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { UnpinallchatmessagesModel } from './model'

export const unpinallchatmessages = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/unpinAllChatMessages', ({ body }) => { throw new Error('Not implemented') }, {
    body: UnpinallchatmessagesModel.postUnpinAllChatMessagesBody,
    response: {
      200: UnpinallchatmessagesModel.postUnpinAllChatMessagesResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        "Use this method to clear the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
      operationId: 'postUnpinAllChatMessages',
    },
  })
