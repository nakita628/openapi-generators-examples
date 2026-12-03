import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  PolicySchema,
  PolicyHashSchema,
  PolicyIdSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourceArnStringSchema,
  ResourcePolicyConflictExceptionSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  ResourcePolicyLimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmPutresourcepolicyModel } from './model'

export const xAmzTargetAmazonssmPutresourcepolicy = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    Policy: PolicySchema,
    PolicyHash: PolicyHashSchema,
    PolicyId: PolicyIdSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourcePolicyConflictException: ResourcePolicyConflictExceptionSchema,
    ResourcePolicyInvalidParameterException: ResourcePolicyInvalidParameterExceptionSchema,
    ResourcePolicyLimitExceededException: ResourcePolicyLimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmPutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'InternalServerError',
      481: 'ResourcePolicyInvalidParameterException',
      482: 'ResourcePolicyLimitExceededException',
      483: 'ResourcePolicyConflictException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
      operationId: 'PutResourcePolicy',
    },
  })
