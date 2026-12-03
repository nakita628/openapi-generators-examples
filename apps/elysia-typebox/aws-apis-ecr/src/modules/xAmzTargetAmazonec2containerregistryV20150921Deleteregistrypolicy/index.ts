import { Elysia } from 'elysia'
import {
  DeleteRegistryPolicyRequestSchema,
  DeleteRegistryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RegistryPolicyNotFoundExceptionSchema,
  RegistryPolicyTextSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DeleteregistrypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Deleteregistrypolicy = new Elysia()
  .model({
    DeleteRegistryPolicyRequest: DeleteRegistryPolicyRequestSchema,
    DeleteRegistryPolicyResponse: DeleteRegistryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RegistryPolicyNotFoundException: RegistryPolicyNotFoundExceptionSchema,
    RegistryPolicyText: RegistryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DeleteregistrypolicyModel.DeleteRegistryPolicyHeaders,
      body: 'DeleteRegistryPolicyRequest',
      response: {
        200: 'DeleteRegistryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RegistryPolicyNotFoundException',
        483: 'ValidationException',
      },
      detail: {
        tags: [],
        description: 'Deletes the registry permissions policy.',
        operationId: 'DeleteRegistryPolicy',
      },
    },
  )
