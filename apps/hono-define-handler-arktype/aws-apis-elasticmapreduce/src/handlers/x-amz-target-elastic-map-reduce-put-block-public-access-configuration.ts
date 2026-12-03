import { Hono } from 'hono'
import { postXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler } from '../routes'

export const xAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
  postXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
