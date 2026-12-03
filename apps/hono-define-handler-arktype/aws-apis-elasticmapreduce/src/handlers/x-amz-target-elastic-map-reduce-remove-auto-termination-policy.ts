import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
  postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
