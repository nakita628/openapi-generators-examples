import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  StopEngagementRequestSchema,
  StopEngagementResultSchema,
  StopReasonSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsStopengagementModel } from './model'

export const xAmzTargetSsmcontactsStopengagement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    StopEngagementRequest: StopEngagementRequestSchema,
    StopEngagementResult: StopEngagementResultSchema,
    StopReason: StopReasonSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.StopEngagement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsStopengagementModel.StopEngagementHeaders,
    body: 'StopEngagementRequest',
    response: {
      200: 'StopEngagementResult',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        "Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged.",
      operationId: 'StopEngagement',
    },
  })
