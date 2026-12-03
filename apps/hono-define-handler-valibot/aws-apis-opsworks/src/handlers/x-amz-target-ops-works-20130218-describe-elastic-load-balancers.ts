import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
  postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
