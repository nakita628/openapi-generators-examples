import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { InvitationModel } from './model'

export const invitation = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/invitation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationModel.AcceptInvitationHeaders,
    body: InvitationModel.AcceptInvitationBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. </p> <p>The request provides the ARN of behavior graph.</p> <p>The member account status in the graph must be <code>INVITED</code>.</p>',
      operationId: 'AcceptInvitation',
    },
  })
  .post('/invitation/removal', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationModel.RejectInvitationHeaders,
    body: InvitationModel.RejectInvitationBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the <code>INVITED</code> status.</p> <p> <code>RejectInvitation</code> cannot be called by an organization account in the organization behavior graph. In the organization behavior graph, organization accounts do not receive an invitation.</p>',
      operationId: 'RejectInvitation',
    },
  })
