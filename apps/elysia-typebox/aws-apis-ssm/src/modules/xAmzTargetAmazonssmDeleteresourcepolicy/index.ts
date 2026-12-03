import { Elysia } from 'elysia'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  InternalServerErrorSchema,
  PolicyHashSchema,
  PolicyIdSchema,
  ResourceArnStringSchema,
  ResourcePolicyConflictExceptionSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteresourcepolicyModel } from './model'

export const xAmzTargetAmazonssmDeleteresourcepolicy = new Elysia()
  .model({
    DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    PolicyHash: PolicyHashSchema,
    PolicyId: PolicyIdSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourcePolicyConflictException: ResourcePolicyConflictExceptionSchema,
    ResourcePolicyInvalidParameterException: ResourcePolicyInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyRequest',
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'InternalServerError',
      481: 'ResourcePolicyInvalidParameterException',
      482: 'ResourcePolicyConflictException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
      operationId: 'DeleteResourcePolicy',
    },
  })
