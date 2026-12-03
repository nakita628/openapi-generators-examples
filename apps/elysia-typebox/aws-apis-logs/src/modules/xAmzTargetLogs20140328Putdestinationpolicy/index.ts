import { Elysia, t } from 'elysia'
import {
  AccessPolicySchema,
  DestinationNameSchema,
  ForceUpdateSchema,
  InvalidParameterExceptionSchema,
  OperationAbortedExceptionSchema,
  PutDestinationPolicyRequestSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutdestinationpolicyModel } from './model'

export const xAmzTargetLogs20140328Putdestinationpolicy = new Elysia()
  .model({
    AccessPolicy: AccessPolicySchema,
    DestinationName: DestinationNameSchema,
    ForceUpdate: ForceUpdateSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PutDestinationPolicyRequest: PutDestinationPolicyRequestSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutDestinationPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutdestinationpolicyModel.PutDestinationPolicyHeaders,
    body: 'PutDestinationPolicyRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'OperationAbortedException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates an access policy associated with an existing destination. An access policy is an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies_overview.html">IAM policy document</a> that is used to authorize claims to register a subscription filter against a given destination.',
      operationId: 'PutDestinationPolicy',
    },
  })
