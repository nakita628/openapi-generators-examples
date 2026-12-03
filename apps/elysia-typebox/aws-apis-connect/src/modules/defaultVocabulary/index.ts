import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateDefaultVocabularyResponseSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DefaultVocabularyModel } from './model'

export const defaultVocabulary = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateDefaultVocabularyResponse: AssociateDefaultVocabularyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .put('/default-vocabulary/:InstanceId/:LanguageCode', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DefaultVocabularyModel.AssociateDefaultVocabularyParams,
    headers: DefaultVocabularyModel.AssociateDefaultVocabularyHeaders,
    body: DefaultVocabularyModel.AssociateDefaultVocabularyBody,
    response: {
      200: 'AssociateDefaultVocabularyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Associates an existing vocabulary as the default. Contact Lens for Amazon Connect uses the vocabulary in post-call and real-time analysis sessions for the given language.',
      operationId: 'AssociateDefaultVocabulary',
    },
  })
