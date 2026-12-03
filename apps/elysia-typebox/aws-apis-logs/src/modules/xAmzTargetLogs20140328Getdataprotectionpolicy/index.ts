import { Elysia } from 'elysia'
import {
  DataProtectionPolicyDocumentSchema,
  GetDataProtectionPolicyRequestSchema,
  GetDataProtectionPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupIdentifierSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328GetdataprotectionpolicyModel } from './model'

export const xAmzTargetLogs20140328Getdataprotectionpolicy = new Elysia()
  .model({
    DataProtectionPolicyDocument: DataProtectionPolicyDocumentSchema,
    GetDataProtectionPolicyRequest: GetDataProtectionPolicyRequestSchema,
    GetDataProtectionPolicyResponse: GetDataProtectionPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328GetdataprotectionpolicyModel.GetDataProtectionPolicyHeaders,
    body: 'GetDataProtectionPolicyRequest',
    response: {
      200: 'GetDataProtectionPolicyResponse',
      480: 'InvalidParameterException',
      481: 'OperationAbortedException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns information about a log group data protection policy.',
      operationId: 'GetDataProtectionPolicy',
    },
  })
