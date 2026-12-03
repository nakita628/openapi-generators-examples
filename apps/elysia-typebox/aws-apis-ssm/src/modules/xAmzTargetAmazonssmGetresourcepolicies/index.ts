import { Elysia } from 'elysia'
import {
  GetResourcePoliciesRequestSchema,
  GetResourcePoliciesResponseSchema,
  GetResourcePoliciesResponseEntriesSchema,
  GetResourcePoliciesResponseEntrySchema,
  InternalServerErrorSchema,
  PolicySchema,
  PolicyHashSchema,
  PolicyIdSchema,
  ResourceArnStringSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  ResourcePolicyMaxResultsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetresourcepoliciesModel } from './model'

export const xAmzTargetAmazonssmGetresourcepolicies = new Elysia()
  .model({
    GetResourcePoliciesRequest: GetResourcePoliciesRequestSchema,
    GetResourcePoliciesResponse: GetResourcePoliciesResponseSchema,
    GetResourcePoliciesResponseEntries: GetResourcePoliciesResponseEntriesSchema,
    GetResourcePoliciesResponseEntry: GetResourcePoliciesResponseEntrySchema,
    InternalServerError: InternalServerErrorSchema,
    Policy: PolicySchema,
    PolicyHash: PolicyHashSchema,
    PolicyId: PolicyIdSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourcePolicyInvalidParameterException: ResourcePolicyInvalidParameterExceptionSchema,
    ResourcePolicyMaxResults: ResourcePolicyMaxResultsSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetResourcePolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmGetresourcepoliciesModel.GetResourcePoliciesQuery,
    headers: XAmzTargetAmazonssmGetresourcepoliciesModel.GetResourcePoliciesHeaders,
    body: 'GetResourcePoliciesRequest',
    response: {
      200: 'GetResourcePoliciesResponse',
      480: 'InternalServerError',
      481: 'ResourcePolicyInvalidParameterException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of the <code>Policy</code> object.',
      operationId: 'GetResourcePolicies',
    },
  })
