import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { PtzModel } from './model'

export const ptz = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/ptz/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: PtzModel.camera_ptz_info__camera_name__ptz_info_getParams,
    response: {
      200: PtzModel.camera_ptz_info__camera_name__ptz_info_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Camera Ptz Info',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'camera_ptz_info__camera_name__ptz_info_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
