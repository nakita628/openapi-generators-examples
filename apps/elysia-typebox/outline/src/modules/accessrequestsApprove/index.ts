import { Elysia } from 'elysia'
import {
  AbilitySchema,
  AccessRequestSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { AccessrequestsApproveModel } from './model'

export const accessrequestsApprove = new Elysia()
  .model({
    Ability: AbilitySchema,
    AccessRequest: AccessRequestSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/accessRequests.approve', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccessrequestsApproveModel.accessRequestsApproveBody,
    response: {
      200: AccessrequestsApproveModel.accessRequestsApproveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AccessrequestsApproveModel.accessRequestsApproveResponse429,
    },
    detail: {
      tags: ['AccessRequests'],
      summary: 'Approve an access request',
      description:
        'Approve a pending access request, granting the requesting user a membership on the document with the specified permission.',
      operationId: 'accessRequestsApprove',
    },
  })
