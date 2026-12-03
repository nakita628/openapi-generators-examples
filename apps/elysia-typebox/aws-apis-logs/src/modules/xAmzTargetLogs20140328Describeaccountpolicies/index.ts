import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountIdsSchema,
  AccountPoliciesSchema,
  AccountPolicySchema,
  AccountPolicyDocumentSchema,
  DescribeAccountPoliciesRequestSchema,
  DescribeAccountPoliciesResponseSchema,
  InvalidParameterExceptionSchema,
  OperationAbortedExceptionSchema,
  PolicyNameSchema,
  PolicyTypeSchema,
  ResourceNotFoundExceptionSchema,
  ScopeSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribeaccountpoliciesModel } from './model'

export const xAmzTargetLogs20140328Describeaccountpolicies = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AccountIds: AccountIdsSchema,
    AccountPolicies: AccountPoliciesSchema,
    AccountPolicy: AccountPolicySchema,
    AccountPolicyDocument: AccountPolicyDocumentSchema,
    DescribeAccountPoliciesRequest: DescribeAccountPoliciesRequestSchema,
    DescribeAccountPoliciesResponse: DescribeAccountPoliciesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PolicyName: PolicyNameSchema,
    PolicyType: PolicyTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Scope: ScopeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DescribeaccountpoliciesModel.DescribeAccountPoliciesHeaders,
    body: 'DescribeAccountPoliciesRequest',
    response: {
      200: 'DescribeAccountPoliciesResponse',
      480: 'InvalidParameterException',
      481: 'OperationAbortedException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of all CloudWatch Logs account policies in the account.',
      operationId: 'DescribeAccountPolicies',
    },
  })
