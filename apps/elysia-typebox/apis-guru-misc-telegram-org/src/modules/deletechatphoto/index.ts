import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { DeletechatphotoModel } from './model'

export const deletechatphoto = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/deleteChatPhoto', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeletechatphotoModel.postDeleteChatPhotoBody,
    response: { 200: DeletechatphotoModel.postDeleteChatPhotoResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
      operationId: 'postDeleteChatPhoto',
    },
  })
