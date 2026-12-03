import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContentSchema,
  DataEncryptionExceptionSchema,
  DateTimeSchema,
  DescribePageRequestSchema,
  DescribePageResultSchema,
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
import { XAmzTargetSsmcontactsDescribepageModel } from './model'

export const xAmzTargetSsmcontactsDescribepage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Content: ContentSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    DateTime: DateTimeSchema,
    DescribePageRequest: DescribePageRequestSchema,
    DescribePageResult: DescribePageResultSchema,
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
  .post('/#X-Amz-Target=SSMContacts.DescribePage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDescribepageModel.DescribePageHeaders,
    body: 'DescribePageRequest',
    response: {
      200: 'DescribePageResult',
      480: 'AccessDeniedException',
      481: 'DataEncryptionException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists details of the engagement to a contact channel.',
      operationId: 'DescribePage',
    },
  })
