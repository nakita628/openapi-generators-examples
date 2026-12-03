import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  EnrollmentIdSchema,
  NotFoundExceptionSchema,
  RevokeInvitationRequestSchema,
  RevokeInvitationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessRevokeinvitationModel } from './model'

export const xAmzTargetAlexaforbusinessRevokeinvitation = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EnrollmentId: EnrollmentIdSchema,
    NotFoundException: NotFoundExceptionSchema,
    RevokeInvitationRequest: RevokeInvitationRequestSchema,
    RevokeInvitationResponse: RevokeInvitationResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.RevokeInvitation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessRevokeinvitationModel.RevokeInvitationHeaders,
    body: 'RevokeInvitationRequest',
    response: {
      200: 'RevokeInvitationResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Revokes an invitation and invalidates the enrollment URL.',
      operationId: 'RevokeInvitation',
    },
  })
