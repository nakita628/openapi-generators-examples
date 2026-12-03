import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourcePolicySchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutresourcepolicyModel } from './model'

export const xAmzTargetLogs20140328Putresourcepolicy = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourcePolicy: ResourcePolicySchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'InvalidParameterException',
      481: 'LimitExceededException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates a resource policy allowing other Amazon Web Services services to put log events to this account, such as Amazon Route 53. An account can have up to 10 resource policies per Amazon Web Services Region.',
      operationId: 'PutResourcePolicy',
    },
  })
