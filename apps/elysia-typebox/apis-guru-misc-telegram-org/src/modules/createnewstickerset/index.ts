import { Elysia } from 'elysia'
import { ErrorSchema, MaskPositionSchema, ResponseParametersSchema } from '../../components/schemas'
import { CreatenewstickersetModel } from './model'

export const createnewstickerset = new Elysia()
  .model({
    Error: ErrorSchema,
    MaskPosition: MaskPositionSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/createNewStickerSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: CreatenewstickersetModel.postCreateNewStickerSetBody,
    response: {
      200: CreatenewstickersetModel.postCreateNewStickerSetResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Returns *True* on success.',
      operationId: 'postCreateNewStickerSet',
    },
  })
