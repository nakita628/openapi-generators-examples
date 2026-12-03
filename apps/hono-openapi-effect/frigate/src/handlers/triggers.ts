import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
