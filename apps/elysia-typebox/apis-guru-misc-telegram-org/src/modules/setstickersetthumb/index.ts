import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetstickersetthumbModel } from './model'

export const setstickersetthumb = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setStickerSetThumb', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetstickersetthumbModel.postSetStickerSetThumbBody,
    response: { 200: SetstickersetthumbModel.postSetStickerSetThumbResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to set the thumbnail of a sticker set. Animated thumbnails can be set for animated sticker sets only. Returns *True* on success.',
      operationId: 'postSetStickerSetThumb',
    },
  })
