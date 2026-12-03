import { Elysia } from 'elysia'
import {
  GetRegistryPolicyRequestSchema,
  GetRegistryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RegistryPolicyNotFoundExceptionSchema,
  RegistryPolicyTextSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921GetregistrypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getregistrypolicy = new Elysia()
  .model({
    GetRegistryPolicyRequest: GetRegistryPolicyRequestSchema,
    GetRegistryPolicyResponse: GetRegistryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RegistryPolicyNotFoundException: RegistryPolicyNotFoundExceptionSchema,
    RegistryPolicyText: RegistryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921GetregistrypolicyModel.GetRegistryPolicyHeaders,
      body: 'GetRegistryPolicyRequest',
      response: {
        200: 'GetRegistryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RegistryPolicyNotFoundException',
        483: 'ValidationException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the permissions policy for a registry.',
        operationId: 'GetRegistryPolicy',
      },
    },
  )
