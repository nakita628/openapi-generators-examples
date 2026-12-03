import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  RemoveAutoTerminationPolicyInputSchema,
  RemoveAutoTerminationPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceRemoveautoterminationpolicyModel } from './model'

export const xAmzTargetElasticmapreduceRemoveautoterminationpolicy = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    RemoveAutoTerminationPolicyInput: RemoveAutoTerminationPolicyInputSchema,
    RemoveAutoTerminationPolicyOutput: RemoveAutoTerminationPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceRemoveautoterminationpolicyModel.RemoveAutoTerminationPolicyHeaders,
    body: 'RemoveAutoTerminationPolicyInput',
    response: { 200: 'RemoveAutoTerminationPolicyOutput' },
    detail: {
      tags: [],
      description: 'Removes an auto-termination policy from an Amazon EMR cluster.',
      operationId: 'RemoveAutoTerminationPolicy',
    },
  })
