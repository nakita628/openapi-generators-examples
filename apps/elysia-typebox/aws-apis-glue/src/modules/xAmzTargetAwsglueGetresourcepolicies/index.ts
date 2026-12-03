import { Elysia } from 'elysia'
import {
  GetResourcePoliciesRequestSchema,
  GetResourcePoliciesResponseSchema,
  GetResourcePoliciesResponseListSchema,
  GlueEncryptionExceptionSchema,
  GluePolicySchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PolicyJsonStringSchema,
  TimestampSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetresourcepoliciesModel } from './model'

export const xAmzTargetAwsglueGetresourcepolicies = new Elysia()
  .model({
    GetResourcePoliciesRequest: GetResourcePoliciesRequestSchema,
    GetResourcePoliciesResponse: GetResourcePoliciesResponseSchema,
    GetResourcePoliciesResponseList: GetResourcePoliciesResponseListSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    GluePolicy: GluePolicySchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PolicyJsonString: PolicyJsonStringSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetResourcePolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueGetresourcepoliciesModel.GetResourcePoliciesQuery,
    headers: XAmzTargetAwsglueGetresourcepoliciesModel.GetResourcePoliciesHeaders,
    body: 'GetResourcePoliciesRequest',
    response: {
      200: 'GetResourcePoliciesResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
      482: 'InvalidInputException',
      483: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy.</p> <p>If you enabled metadata encryption in Data Catalog settings, and you do not have permission on the KMS key, the operation can't return the Data Catalog resource policy.</p>",
      operationId: 'GetResourcePolicies',
    },
  })
