import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const camerasHandler = new Hono().delete(
  '/cameras/:camera_name',
  describeRoute({
    tags: ['Camera'],
    summary: 'Delete Camera',
    description:
      '**Access:** Admin role required.\n\nDelete a camera and all its associated data.\n\nRemoves the camera from config, stops processes, and cleans up\nall database entries and media files.\n\nArgs:\n    camera_name: Name of the camera to delete\n    delete_exports: Whether to also delete exports for this camera',
    operationId: 'delete_camera_cameras__camera_name__delete',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('param', z.object({ camera_name: z.string() })),
  validator('query', z.object({ delete_exports: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
