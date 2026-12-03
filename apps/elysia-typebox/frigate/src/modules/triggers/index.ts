import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { TriggersModel } from './model'

export const triggers = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/triggers/status/:camera_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: TriggersModel.get_triggers_status_triggers_status__camera_name__getParams,
    response: {
      200: TriggersModel.get_triggers_status_triggers_status__camera_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get triggers status',
      description:
        '**Access:** Admin role required.\n\nGets the status of all triggers for a specific camera.\n    Returns a success message or an error if the camera is not found.',
      operationId: 'get_triggers_status_triggers_status__camera_name__get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
