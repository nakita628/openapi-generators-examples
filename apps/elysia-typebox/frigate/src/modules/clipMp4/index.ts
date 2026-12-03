import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { ClipMp4Model } from './model'

export const clipMp4 = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/:label/clip.mp4', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClipMp4Model.label_clip__camera_name___label__clip_mp4_getParams,
    response: {
      200: ClipMp4Model.label_clip__camera_name___label__clip_mp4_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Label Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'label_clip__camera_name___label__clip_mp4_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
