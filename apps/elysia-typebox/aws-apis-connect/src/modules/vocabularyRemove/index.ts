import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  DeleteVocabularyResponseSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  VocabularyIdSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { VocabularyRemoveModel } from './model'

export const vocabularyRemove = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteVocabularyResponse: DeleteVocabularyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    VocabularyId: VocabularyIdSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/vocabulary-remove/:InstanceId/:VocabularyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VocabularyRemoveModel.DeleteVocabularyParams,
    headers: VocabularyRemoveModel.DeleteVocabularyHeaders,
    response: {
      200: 'DeleteVocabularyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Deletes the vocabulary that has the given identifier.',
      operationId: 'DeleteVocabulary',
    },
  })
