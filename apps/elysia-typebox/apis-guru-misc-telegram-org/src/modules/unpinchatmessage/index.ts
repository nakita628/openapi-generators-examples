import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { UnpinchatmessageModel } from './model'

export const unpinchatmessage = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/unpinChatMessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: UnpinchatmessageModel.postUnpinChatMessageBody,
    response: { 200: UnpinchatmessageModel.postUnpinChatMessageResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to remove a message from the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
      operationId: 'postUnpinChatMessage',
    },
  })
