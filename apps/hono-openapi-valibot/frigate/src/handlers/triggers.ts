import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema } from '../components'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  describeRoute({
    tags: ['Events'],
    summary: 'Get triggers status',
    description:
      '**Access:** Admin role required.\n\nGets the status of all triggers for a specific camera.\n    Returns a success message or an error if the camera is not found.',
    operationId: 'get_triggers_status_triggers_status__camera_name__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(v.any()) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('param', v.object({ camera_name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
