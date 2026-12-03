import { Elysia } from 'elysia'
import {
  AutoTerminationPolicySchema,
  ClusterIdSchema,
  LongSchema,
  PutAutoTerminationPolicyInputSchema,
  PutAutoTerminationPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreducePutautoterminationpolicyModel } from './model'

export const xAmzTargetElasticmapreducePutautoterminationpolicy = new Elysia()
  .model({
    AutoTerminationPolicy: AutoTerminationPolicySchema,
    ClusterId: ClusterIdSchema,
    Long: LongSchema,
    PutAutoTerminationPolicyInput: PutAutoTerminationPolicyInputSchema,
    PutAutoTerminationPolicyOutput: PutAutoTerminationPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreducePutautoterminationpolicyModel.PutAutoTerminationPolicyHeaders,
    body: 'PutAutoTerminationPolicyInput',
    response: { 200: 'PutAutoTerminationPolicyOutput' },
    detail: {
      tags: [],
      description:
        '<note> <p>Auto-termination is supported in Amazon EMR versions 5.30.0 and 6.1.0 and later. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-auto-termination-policy.html">Using an auto-termination policy</a>.</p> </note> <p>Creates or updates an auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.</p>',
      operationId: 'PutAutoTerminationPolicy',
    },
  })
