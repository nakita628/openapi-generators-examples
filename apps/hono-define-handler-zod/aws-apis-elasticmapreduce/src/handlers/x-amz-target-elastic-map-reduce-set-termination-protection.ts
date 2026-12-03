import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceSetTerminationProtectionHandler } from '../routes'

export const xAmzTargetElasticMapReduceSetTerminationProtectionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
  postXAmzTargetElasticMapReduceSetTerminationProtectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
