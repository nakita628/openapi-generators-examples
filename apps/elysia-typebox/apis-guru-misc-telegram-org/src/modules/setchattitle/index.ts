import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetchattitleModel } from './model'

export const setchattitle = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setChatTitle', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchattitleModel.postSetChatTitleBody,
    response: { 200: SetchattitleModel.postSetChatTitleResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
      operationId: 'postSetChatTitle',
    },
  })
