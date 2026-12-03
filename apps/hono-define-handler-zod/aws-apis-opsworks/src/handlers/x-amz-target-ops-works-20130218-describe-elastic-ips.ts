import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeElasticIpsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeElasticIpsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps',
  postXAmzTargetOpsWorks20130218DescribeElasticIpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
