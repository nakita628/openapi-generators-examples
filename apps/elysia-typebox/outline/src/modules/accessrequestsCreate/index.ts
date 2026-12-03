import { Elysia } from 'elysia'
import {
  AbilitySchema,
  AccessRequestSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { AccessrequestsCreateModel } from './model'

export const accessrequestsCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    AccessRequest: AccessRequestSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/accessRequests.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccessrequestsCreateModel.accessRequestsCreateBody,
    response: {
      200: AccessrequestsCreateModel.accessRequestsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AccessrequestsCreateModel.accessRequestsCreateResponse429,
    },
    detail: {
      tags: ['AccessRequests'],
      summary: 'Create an access request',
      description:
        'Request access to a document. The request will be sent to users with permission to share the document for approval or dismissal.',
      operationId: 'accessRequestsCreate',
    },
  })
