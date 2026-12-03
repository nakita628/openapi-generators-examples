import { Elysia } from 'elysia'
import {
  GetLineageGroupPolicyRequestSchema,
  GetLineageGroupPolicyResponseSchema,
  LineageGroupArnSchema,
  LineageGroupNameOrArnSchema,
  ResourceNotFoundSchema,
  ResourcePolicyStringSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerGetlineagegrouppolicyModel } from './model'

export const xAmzTargetSagemakerGetlineagegrouppolicy = new Elysia()
  .model({
    GetLineageGroupPolicyRequest: GetLineageGroupPolicyRequestSchema,
    GetLineageGroupPolicyResponse: GetLineageGroupPolicyResponseSchema,
    LineageGroupArn: LineageGroupArnSchema,
    LineageGroupNameOrArn: LineageGroupNameOrArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    ResourcePolicyString: ResourcePolicyStringSchema,
  })
  .post('/#X-Amz-Target=SageMaker.GetLineageGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerGetlineagegrouppolicyModel.GetLineageGroupPolicyHeaders,
    body: 'GetLineageGroupPolicyRequest',
    response: { 200: 'GetLineageGroupPolicyResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'The resource policy for the lineage group.',
      operationId: 'GetLineageGroupPolicy',
    },
  })
