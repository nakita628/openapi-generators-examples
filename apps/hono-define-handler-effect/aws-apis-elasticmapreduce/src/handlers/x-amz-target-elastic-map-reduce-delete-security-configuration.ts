import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler } from '../routes'

export const xAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
  postXAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
