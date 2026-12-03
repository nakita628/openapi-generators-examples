import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { DeletechatstickersetModel } from './model'

export const deletechatstickerset = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/deleteChatStickerSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeletechatstickersetModel.postDeleteChatStickerSetBody,
    response: {
      200: DeletechatstickersetModel.postDeleteChatStickerSetResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
      operationId: 'postDeleteChatStickerSet',
    },
  })
