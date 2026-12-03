import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler } from '../routes'

export const xAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
  postXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
