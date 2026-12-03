import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { LatestExtensionModel } from './model'

export const latestExtension = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/latest.:extension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LatestExtensionModel.latest_frame__camera_name__latest__extension__getParams,
    query: LatestExtensionModel.latest_frame__camera_name__latest__extension__getQuery,
    response: {
      200: LatestExtensionModel.latest_frame__camera_name__latest__extension__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Latest Frame',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the latest frame from the specified camera in the requested format (jpg, png, webp). Falls back to preview frames if the camera is offline.',
      operationId: 'latest_frame__camera_name__latest__extension__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
