import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetstickerpositioninsetModel } from './model'

export const setstickerpositioninset = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setStickerPositionInSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetstickerpositioninsetModel.postSetStickerPositionInSetBody,
    response: {
      200: SetstickerpositioninsetModel.postSetStickerPositionInSetResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
      operationId: 'postSetStickerPositionInSet',
    },
  })
