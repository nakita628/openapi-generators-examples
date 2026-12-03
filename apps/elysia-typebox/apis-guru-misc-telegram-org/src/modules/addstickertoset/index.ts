import { Elysia } from 'elysia'
import { ErrorSchema, MaskPositionSchema, ResponseParametersSchema } from '../../components/schemas'
import { AddstickertosetModel } from './model'

export const addstickertoset = new Elysia()
  .model({
    Error: ErrorSchema,
    MaskPosition: MaskPositionSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/addStickerToSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: AddstickertosetModel.postAddStickerToSetBody,
    response: { 200: AddstickertosetModel.postAddStickerToSetResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to add a new sticker to a set created by the bot. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Animated stickers can be added to animated sticker sets and only to them. Animated sticker sets can have up to 50 stickers. Static sticker sets can have up to 120 stickers. Returns *True* on success.',
      operationId: 'postAddStickerToSet',
    },
  })
