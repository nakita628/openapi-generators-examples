import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MaskPositionSchema,
  PhotoSizeSchema,
  ResponseParametersSchema,
  StickerSchema,
  StickerSetSchema,
} from '../../components/schemas'
import { GetstickersetModel } from './model'

export const getstickerset = new Elysia()
  .model({
    Error: ErrorSchema,
    MaskPosition: MaskPositionSchema,
    PhotoSize: PhotoSizeSchema,
    ResponseParameters: ResponseParametersSchema,
    Sticker: StickerSchema,
    StickerSet: StickerSetSchema,
  })
  .post('/getStickerSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetstickersetModel.postGetStickerSetBody,
    response: { 200: GetstickersetModel.postGetStickerSetResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
      operationId: 'postGetStickerSet',
    },
  })
