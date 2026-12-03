import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { DeletestickerfromsetModel } from './model'

export const deletestickerfromset = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/deleteStickerFromSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeletestickerfromsetModel.postDeleteStickerFromSetBody,
    response: {
      200: DeletestickerfromsetModel.postDeleteStickerFromSetResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
      operationId: 'postDeleteStickerFromSet',
    },
  })
