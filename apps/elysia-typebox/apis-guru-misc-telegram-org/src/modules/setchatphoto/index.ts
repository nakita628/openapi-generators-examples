import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetchatphotoModel } from './model'

export const setchatphoto = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setChatPhoto', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchatphotoModel.postSetChatPhotoBody,
    response: { 200: SetchatphotoModel.postSetChatPhotoResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
      operationId: 'postSetChatPhoto',
    },
  })
