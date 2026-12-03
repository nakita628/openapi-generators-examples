import { Elysia } from 'elysia'
import {
  CallPermissionCheckResponsePayloadSchema,
  ErrorObjectSchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { CallPermissionsModel } from './model'

export const callPermissions = new Elysia()
  .model({
    CallPermissionCheckResponsePayload: CallPermissionCheckResponsePayloadSchema,
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .get('/:Version/:Phone-Number-ID/call_permissions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CallPermissionsModel.checkCallPermissionsParams,
    query: CallPermissionsModel.checkCallPermissionsQuery,
    headers: CallPermissionsModel.checkCallPermissionsHeaders,
    response: {
      200: 'CallPermissionCheckResponsePayload',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Call Permissions'],
      summary: 'Check Call Permissions',
      description:
        'Check whether you have permission to call a WhatsApp user and what actions are available. This endpoint returns the current permission status for calling a specific user, along with available actions and their limits.\n\n**Permission Status:**\n- `granted`: You have active permission to call this user - `pending`: A permission request has been sent but not yet approved - `denied`: The user has denied call permissions - `expired`: Previous permission has expired\n\n**Available Actions:**\n- `start_call`: Initiate a new call to this user - `send_call_permission_request`: Send a permission request to this user\n\n**Error Handling:**\nThis endpoint may return various error codes including rate limiting errors if too many permission checks are made within a short period.\n',
      operationId: 'checkCallPermissions',
      security: [{ bearerAuth: [] }],
    },
  })
