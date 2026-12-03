import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListSecurityConfigurationsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListSecurityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
  postXAmzTargetElasticMapReduceListSecurityConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
