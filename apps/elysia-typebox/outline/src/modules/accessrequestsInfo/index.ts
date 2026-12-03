import { Elysia } from 'elysia'
import {
  AbilitySchema,
  AccessRequestSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { AccessrequestsInfoModel } from './model'

export const accessrequestsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    AccessRequest: AccessRequestSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/accessRequests.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccessrequestsInfoModel.accessRequestsInfoBody,
    response: {
      200: AccessrequestsInfoModel.accessRequestsInfoResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AccessrequestsInfoModel.accessRequestsInfoResponse429,
    },
    detail: {
      tags: ['AccessRequests'],
      summary: 'Retrieve an access request',
      description:
        "Retrieve information about an access request by `id`, or the current user's pending request for a document by `documentId`. At least one of these parameters must be provided.",
      operationId: 'accessRequestsInfo',
    },
  })
