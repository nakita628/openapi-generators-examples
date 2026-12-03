import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSecurityPoliciesRequestSchema,
  ListSecurityPoliciesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SecurityPolicyNameSchema,
  SecurityPolicyNamesSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListsecuritypoliciesModel } from './model'

export const xAmzTargetTransferserviceListsecuritypolicies = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSecurityPoliciesRequest: ListSecurityPoliciesRequestSchema,
    ListSecurityPoliciesResponse: ListSecurityPoliciesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SecurityPolicyName: SecurityPolicyNameSchema,
    SecurityPolicyNames: SecurityPolicyNamesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListSecurityPolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListsecuritypoliciesModel.ListSecurityPoliciesQuery,
    headers: XAmzTargetTransferserviceListsecuritypoliciesModel.ListSecurityPoliciesHeaders,
    body: 'ListSecurityPoliciesRequest',
    response: {
      200: 'ListSecurityPoliciesResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
      operationId: 'ListSecurityPolicies',
    },
  })
