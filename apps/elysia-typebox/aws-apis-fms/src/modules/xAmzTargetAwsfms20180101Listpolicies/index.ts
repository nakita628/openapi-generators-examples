import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CustomerPolicyStatusSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  ListPoliciesRequestSchema,
  ListPoliciesResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  PolicyIdSchema,
  PolicySummarySchema,
  PolicySummaryListSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  SecurityServiceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListpoliciesModel } from './model'

export const xAmzTargetAwsfms20180101Listpolicies = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CustomerPolicyStatus: CustomerPolicyStatusSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListPoliciesRequest: ListPoliciesRequestSchema,
    ListPoliciesResponse: ListPoliciesResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    PolicyId: PolicyIdSchema,
    PolicySummary: PolicySummarySchema,
    PolicySummaryList: PolicySummaryListSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    SecurityServiceType: SecurityServiceTypeSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListPolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsfms20180101ListpoliciesModel.ListPoliciesQuery,
    headers: XAmzTargetAwsfms20180101ListpoliciesModel.ListPoliciesHeaders,
    body: 'ListPoliciesRequest',
    response: {
      200: 'ListPoliciesResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'LimitExceededException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of <code>PolicySummary</code> objects.',
      operationId: 'ListPolicies',
    },
  })
