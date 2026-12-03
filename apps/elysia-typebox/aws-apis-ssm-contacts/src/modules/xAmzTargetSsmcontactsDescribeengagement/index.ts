import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContentSchema,
  DataEncryptionExceptionSchema,
  DateTimeSchema,
  DescribeEngagementRequestSchema,
  DescribeEngagementResultSchema,
  IncidentIdSchema,
  InternalServerExceptionSchema,
  PublicContentSchema,
  PublicSubjectSchema,
  ResourceNotFoundExceptionSchema,
  SenderSchema,
  SsmContactsArnSchema,
  SubjectSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDescribeengagementModel } from './model'

export const xAmzTargetSsmcontactsDescribeengagement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Content: ContentSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    DateTime: DateTimeSchema,
    DescribeEngagementRequest: DescribeEngagementRequestSchema,
    DescribeEngagementResult: DescribeEngagementResultSchema,
    IncidentId: IncidentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PublicContent: PublicContentSchema,
    PublicSubject: PublicSubjectSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Sender: SenderSchema,
    SsmContactsArn: SsmContactsArnSchema,
    Subject: SubjectSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DescribeEngagement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDescribeengagementModel.DescribeEngagementHeaders,
    body: 'DescribeEngagementRequest',
    response: {
      200: 'DescribeEngagementResult',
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
        'Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident.',
      operationId: 'DescribeEngagement',
    },
  })
