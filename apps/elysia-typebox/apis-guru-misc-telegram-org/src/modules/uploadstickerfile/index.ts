import { Elysia } from 'elysia'
import { ErrorSchema, FileSchema, ResponseParametersSchema } from '../../components/schemas'
import { UploadstickerfileModel } from './model'

export const uploadstickerfile = new Elysia()
  .model({ Error: ErrorSchema, File: FileSchema, ResponseParameters: ResponseParametersSchema })
  .post('/uploadStickerFile', ({ body }) => { throw new Error('Not implemented') }, {
    body: UploadstickerfileModel.postUploadStickerFileBody,
    response: { 200: UploadstickerfileModel.postUploadStickerFileResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to upload a .PNG file with a sticker for later use in *createNewStickerSet* and *addStickerToSet* methods (can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api/#file) on success.',
      operationId: 'postUploadStickerFile',
    },
  })
