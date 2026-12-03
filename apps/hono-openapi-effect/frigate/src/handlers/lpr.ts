import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  describeRoute({
    tags: ['Classification'],
    summary: 'Reprocess a license plate',
    description:
      '**Access:** Admin role required.\n\nReprocesses a license plate image to update the plate.\n    Requires license plate recognition to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if license plate\n    recognition is not enabled or the event_id is invalid.',
    operationId: 'reprocess_license_plate_lpr_reprocess_put',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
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
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
