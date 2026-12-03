import { Elysia } from 'elysia'
import {
  AbilitySchema,
  AccessRequestSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { AccessrequestsDismissModel } from './model'

export const accessrequestsDismiss = new Elysia()
  .model({
    Ability: AbilitySchema,
    AccessRequest: AccessRequestSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/accessRequests.dismiss', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccessrequestsDismissModel.accessRequestsDismissBody,
    response: {
      200: AccessrequestsDismissModel.accessRequestsDismissResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AccessrequestsDismissModel.accessRequestsDismissResponse429,
    },
    detail: {
      tags: ['AccessRequests'],
      summary: 'Dismiss an access request',
      description:
        'Dismiss a pending access request without granting the requesting user access to the document.',
      operationId: 'accessRequestsDismiss',
    },
  })
