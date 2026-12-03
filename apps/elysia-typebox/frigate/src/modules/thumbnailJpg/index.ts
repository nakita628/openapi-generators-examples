import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { ThumbnailJpgModel } from './model'

export const thumbnailJpg = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/:label/thumbnail.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThumbnailJpgModel.label_thumbnail__camera_name___label__thumbnail_jpg_getParams,
    response: {
      200: ThumbnailJpgModel.label_thumbnail__camera_name___label__thumbnail_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Label Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'label_thumbnail__camera_name___label__thumbnail_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
