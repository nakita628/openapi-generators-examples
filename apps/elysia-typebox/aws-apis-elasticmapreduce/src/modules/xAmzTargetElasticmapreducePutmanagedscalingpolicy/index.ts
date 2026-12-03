import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  ComputeLimitsSchema,
  ComputeLimitsUnitTypeSchema,
  IntegerSchema,
  ManagedScalingPolicySchema,
  PutManagedScalingPolicyInputSchema,
  PutManagedScalingPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreducePutmanagedscalingpolicyModel } from './model'

export const xAmzTargetElasticmapreducePutmanagedscalingpolicy = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    ComputeLimits: ComputeLimitsSchema,
    ComputeLimitsUnitType: ComputeLimitsUnitTypeSchema,
    Integer: IntegerSchema,
    ManagedScalingPolicy: ManagedScalingPolicySchema,
    PutManagedScalingPolicyInput: PutManagedScalingPolicyInputSchema,
    PutManagedScalingPolicyOutput: PutManagedScalingPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreducePutmanagedscalingpolicyModel.PutManagedScalingPolicyHeaders,
    body: 'PutManagedScalingPolicyInput',
    response: { 200: 'PutManagedScalingPolicyOutput' },
    detail: {
      tags: [],
      description:
        'Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
      operationId: 'PutManagedScalingPolicy',
    },
  })
