import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetResourcePoliciesOutputSchema,
  InternalServerExceptionSchema,
  NextTokenSchema,
  PolicySchema,
  PolicyIdSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicySchema,
  ResourcePolicyListSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetresourcepoliciesResourcearnModel } from './model'

export const getresourcepoliciesResourcearn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetResourcePoliciesOutput: GetResourcePoliciesOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    NextToken: NextTokenSchema,
    Policy: PolicySchema,
    PolicyId: PolicyIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicy: ResourcePolicySchema,
    ResourcePolicyList: ResourcePolicyListSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/getResourcePolicies#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetresourcepoliciesResourcearnModel.GetResourcePoliciesQuery,
    headers: GetresourcepoliciesResourcearnModel.GetResourcePoliciesHeaders,
    body: GetresourcepoliciesResourcearnModel.GetResourcePoliciesBody,
    response: {
      200: 'GetResourcePoliciesOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the resource policies attached to the specified response plan.',
      operationId: 'GetResourcePolicies',
    },
  })
