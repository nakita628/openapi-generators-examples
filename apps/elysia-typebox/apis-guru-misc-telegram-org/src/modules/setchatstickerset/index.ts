import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetchatstickersetModel } from './model'

export const setchatstickerset = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setChatStickerSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchatstickersetModel.postSetChatStickerSetBody,
    response: { 200: SetchatstickersetModel.postSetChatStickerSetResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
      operationId: 'postSetChatStickerSet',
    },
  })
