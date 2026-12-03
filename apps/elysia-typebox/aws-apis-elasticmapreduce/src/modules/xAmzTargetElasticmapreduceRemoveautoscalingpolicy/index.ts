import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  InstanceGroupIdSchema,
  RemoveAutoScalingPolicyInputSchema,
  RemoveAutoScalingPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceRemoveautoscalingpolicyModel } from './model'

export const xAmzTargetElasticmapreduceRemoveautoscalingpolicy = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    InstanceGroupId: InstanceGroupIdSchema,
    RemoveAutoScalingPolicyInput: RemoveAutoScalingPolicyInputSchema,
    RemoveAutoScalingPolicyOutput: RemoveAutoScalingPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceRemoveautoscalingpolicyModel.RemoveAutoScalingPolicyHeaders,
    body: 'RemoveAutoScalingPolicyInput',
    response: { 200: 'RemoveAutoScalingPolicyOutput' },
    detail: {
      tags: [],
      description:
        'Removes an automatic scaling policy from a specified instance group within an EMR cluster.',
      operationId: 'RemoveAutoScalingPolicy',
    },
  })
