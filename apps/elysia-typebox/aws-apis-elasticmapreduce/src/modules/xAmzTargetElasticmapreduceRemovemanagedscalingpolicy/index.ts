import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  RemoveManagedScalingPolicyInputSchema,
  RemoveManagedScalingPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceRemovemanagedscalingpolicyModel } from './model'

export const xAmzTargetElasticmapreduceRemovemanagedscalingpolicy = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    RemoveManagedScalingPolicyInput: RemoveManagedScalingPolicyInputSchema,
    RemoveManagedScalingPolicyOutput: RemoveManagedScalingPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceRemovemanagedscalingpolicyModel.RemoveManagedScalingPolicyHeaders,
    body: 'RemoveManagedScalingPolicyInput',
    response: { 200: 'RemoveManagedScalingPolicyOutput' },
    detail: {
      tags: [],
      description: ' Removes a managed scaling policy from a specified EMR cluster. ',
      operationId: 'RemoveManagedScalingPolicy',
    },
  })
