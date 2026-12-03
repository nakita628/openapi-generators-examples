import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  PutRegistryPolicyRequestSchema,
  PutRegistryPolicyResponseSchema,
  RegistryIdSchema,
  RegistryPolicyTextSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutregistrypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putregistrypolicy = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutRegistryPolicyRequest: PutRegistryPolicyRequestSchema,
    PutRegistryPolicyResponse: PutRegistryPolicyResponseSchema,
    RegistryId: RegistryIdSchema,
    RegistryPolicyText: RegistryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921PutregistrypolicyModel.PutRegistryPolicyHeaders,
      body: 'PutRegistryPolicyRequest',
      response: {
        200: 'PutRegistryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates or updates the permissions policy for your registry.</p> <p>A registry policy is used to specify permissions for another Amazon Web Services account and is used when configuring cross-account replication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
        operationId: 'PutRegistryPolicy',
      },
    },
  )
