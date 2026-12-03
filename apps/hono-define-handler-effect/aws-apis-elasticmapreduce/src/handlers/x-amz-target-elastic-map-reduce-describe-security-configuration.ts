import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
  postXAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
