import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { LprModel } from './model'

export const lpr = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .put('/lpr/reprocess', ({ query }) => { throw new Error('Not implemented') }, {
    query: LprModel.reprocess_license_plate_lpr_reprocess_putQuery,
    response: {
      200: LprModel.reprocess_license_plate_lpr_reprocess_putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Classification'],
      summary: 'Reprocess a license plate',
      description:
        '**Access:** Admin role required.\n\nReprocesses a license plate image to update the plate.\n    Requires license plate recognition to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if license plate\n    recognition is not enabled or the event_id is invalid.',
      operationId: 'reprocess_license_plate_lpr_reprocess_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
