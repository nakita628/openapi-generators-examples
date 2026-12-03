import { Elysia } from 'elysia'
import {
  ComprehendModelArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PolicySchema,
  PolicyRevisionIdSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127PutresourcepolicyModel } from './model'

export const xAmzTargetComprehend20171127Putresourcepolicy = new Elysia()
  .model({
    ComprehendModelArn: ComprehendModelArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Policy: PolicySchema,
    PolicyRevisionId: PolicyRevisionIdSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account.',
      operationId: 'PutResourcePolicy',
    },
  })
