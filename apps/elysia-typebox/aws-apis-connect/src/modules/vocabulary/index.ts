import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  CreateVocabularyResponseSchema,
  DescribeVocabularyResponseSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  VocabularySchema,
  VocabularyContentSchema,
  VocabularyFailureReasonSchema,
  VocabularyIdSchema,
  VocabularyLanguageCodeSchema,
  VocabularyLastModifiedTimeSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { VocabularyModel } from './model'

export const vocabulary = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateVocabularyResponse: CreateVocabularyResponseSchema,
    DescribeVocabularyResponse: DescribeVocabularyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Vocabulary: VocabularySchema,
    VocabularyContent: VocabularyContentSchema,
    VocabularyFailureReason: VocabularyFailureReasonSchema,
    VocabularyId: VocabularyIdSchema,
    VocabularyLanguageCode: VocabularyLanguageCodeSchema,
    VocabularyLastModifiedTime: VocabularyLastModifiedTimeSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/vocabulary/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VocabularyModel.CreateVocabularyParams,
    headers: VocabularyModel.CreateVocabularyHeaders,
    body: VocabularyModel.CreateVocabularyBody,
    response: {
      200: 'CreateVocabularyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ResourceConflictException',
      486: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a custom vocabulary associated with your Amazon Connect instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Amazon Connect uses the default vocabulary in post-call and real-time contact analysis sessions for that language.',
      operationId: 'CreateVocabulary',
    },
  })
  .get('/vocabulary/:InstanceId/:VocabularyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VocabularyModel.DescribeVocabularyParams,
    headers: VocabularyModel.DescribeVocabularyHeaders,
    response: {
      200: 'DescribeVocabularyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified vocabulary.',
      operationId: 'DescribeVocabulary',
    },
  })
