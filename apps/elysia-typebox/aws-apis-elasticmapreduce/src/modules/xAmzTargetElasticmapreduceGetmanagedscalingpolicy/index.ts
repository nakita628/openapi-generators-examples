import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  ComputeLimitsSchema,
  ComputeLimitsUnitTypeSchema,
  GetManagedScalingPolicyInputSchema,
  GetManagedScalingPolicyOutputSchema,
  IntegerSchema,
  ManagedScalingPolicySchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceGetmanagedscalingpolicyModel } from './model'

export const xAmzTargetElasticmapreduceGetmanagedscalingpolicy = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    ComputeLimits: ComputeLimitsSchema,
    ComputeLimitsUnitType: ComputeLimitsUnitTypeSchema,
    GetManagedScalingPolicyInput: GetManagedScalingPolicyInputSchema,
    GetManagedScalingPolicyOutput: GetManagedScalingPolicyOutputSchema,
    Integer: IntegerSchema,
    ManagedScalingPolicy: ManagedScalingPolicySchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceGetmanagedscalingpolicyModel.GetManagedScalingPolicyHeaders,
    body: 'GetManagedScalingPolicyInput',
    response: { 200: 'GetManagedScalingPolicyOutput' },
    detail: {
      tags: [],
      description: 'Fetches the attached managed scaling policy for an Amazon EMR cluster. ',
      operationId: 'GetManagedScalingPolicy',
    },
  })
