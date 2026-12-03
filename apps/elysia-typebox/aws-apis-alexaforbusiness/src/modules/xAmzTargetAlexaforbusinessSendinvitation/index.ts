import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  InvalidUserStatusExceptionSchema,
  NotFoundExceptionSchema,
  SendInvitationRequestSchema,
  SendInvitationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessSendinvitationModel } from './model'

export const xAmzTargetAlexaforbusinessSendinvitation = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidUserStatusException: InvalidUserStatusExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SendInvitationRequest: SendInvitationRequestSchema,
    SendInvitationResponse: SendInvitationResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.SendInvitation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessSendinvitationModel.SendInvitationHeaders,
    body: 'SendInvitationRequest',
    response: {
      200: 'SendInvitationResponse',
      480: 'NotFoundException',
      481: 'InvalidUserStatusException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Sends an enrollment invitation email with a URL to a user. The URL is valid for 30 days or until you call this operation again, whichever comes first. ',
      operationId: 'SendInvitation',
    },
  })
