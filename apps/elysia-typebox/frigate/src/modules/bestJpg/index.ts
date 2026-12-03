import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { BestJpgModel } from './model'

export const bestJpg = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/:label/best.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: BestJpgModel.label_thumbnail__camera_name___label__best_jpg_getParams,
    response: {
      200: BestJpgModel.label_thumbnail__camera_name___label__best_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Label Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'label_thumbnail__camera_name___label__best_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
