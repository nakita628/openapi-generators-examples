import { Elysia } from 'elysia'
import {
  AnchoreImageSchema,
  AnchoreImageListSchema,
  ApiErrorResponseSchema,
  ImageContentSchema,
  ImageDetailSchema,
} from '../../components/schemas'
import { ImportModel } from './model'

export const importModule = new Elysia()
  .model({
    AnchoreImage: AnchoreImageSchema,
    AnchoreImageList: AnchoreImageListSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    ImageContent: ImageContentSchema,
    ImageDetail: ImageDetailSchema,
  })
  .post('/import/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImportModel.import_image_archiveBody,
    response: { 200: 'AnchoreImageList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Import'],
      summary:
        'Import an anchore image tar.gz archive file. This is a deprecated API replaced by the "/imports/images" route',
      operationId: 'import_image_archive',
    },
  })
