import { Elysia } from 'elysia'
import {
  AutoTerminationPolicySchema,
  ClusterIdSchema,
  GetAutoTerminationPolicyInputSchema,
  GetAutoTerminationPolicyOutputSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceGetautoterminationpolicyModel } from './model'

export const xAmzTargetElasticmapreduceGetautoterminationpolicy = new Elysia()
  .model({
    AutoTerminationPolicy: AutoTerminationPolicySchema,
    ClusterId: ClusterIdSchema,
    GetAutoTerminationPolicyInput: GetAutoTerminationPolicyInputSchema,
    GetAutoTerminationPolicyOutput: GetAutoTerminationPolicyOutputSchema,
    Long: LongSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceGetautoterminationpolicyModel.GetAutoTerminationPolicyHeaders,
    body: 'GetAutoTerminationPolicyInput',
    response: { 200: 'GetAutoTerminationPolicyOutput' },
    detail: {
      tags: [],
      description: 'Returns the auto-termination policy for an Amazon EMR cluster.',
      operationId: 'GetAutoTerminationPolicy',
    },
  })
