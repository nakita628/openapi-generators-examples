import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceCreateSecurityConfigurationHandler } from '../routes'

export const xAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
  postXAmzTargetElasticMapReduceCreateSecurityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
