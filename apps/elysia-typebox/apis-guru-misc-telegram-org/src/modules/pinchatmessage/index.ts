import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { PinchatmessageModel } from './model'

export const pinchatmessage = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/pinChatMessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinchatmessageModel.postPinChatMessageBody,
    response: { 200: PinchatmessageModel.postPinChatMessageResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to add a message to the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
      operationId: 'postPinChatMessage',
    },
  })
