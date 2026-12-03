import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContentSchema,
  DataEncryptionExceptionSchema,
  IdempotencyTokenSchema,
  IncidentIdSchema,
  InternalServerExceptionSchema,
  PublicContentSchema,
  PublicSubjectSchema,
  ResourceNotFoundExceptionSchema,
  SenderSchema,
  SsmContactsArnSchema,
  StartEngagementRequestSchema,
  StartEngagementResultSchema,
  SubjectSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsStartengagementModel } from './model'

export const xAmzTargetSsmcontactsStartengagement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Content: ContentSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    IncidentId: IncidentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PublicContent: PublicContentSchema,
    PublicSubject: PublicSubjectSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Sender: SenderSchema,
    SsmContactsArn: SsmContactsArnSchema,
    StartEngagementRequest: StartEngagementRequestSchema,
    StartEngagementResult: StartEngagementResultSchema,
    Subject: SubjectSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.StartEngagement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsStartengagementModel.StartEngagementHeaders,
    body: 'StartEngagementRequest',
    response: {
      200: 'StartEngagementResult',
      480: 'AccessDeniedException',
      481: 'DataEncryptionException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident.',
      operationId: 'StartEngagement',
    },
  })
