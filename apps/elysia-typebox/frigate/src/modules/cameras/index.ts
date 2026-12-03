import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { CamerasModel } from './model'

export const cameras = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .delete('/cameras/:camera_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CamerasModel.delete_camera_cameras__camera_name__deleteParams,
    query: CamerasModel.delete_camera_cameras__camera_name__deleteQuery,
    response: {
      200: CamerasModel.delete_camera_cameras__camera_name__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Delete Camera',
      description:
        '**Access:** Admin role required.\n\nDelete a camera and all its associated data.\n\nRemoves the camera from config, stops processes, and cleans up\nall database entries and media files.\n\nArgs:\n    camera_name: Name of the camera to delete\n    delete_exports: Whether to also delete exports for this camera',
      operationId: 'delete_camera_cameras__camera_name__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
