import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer',
  postXAmzTargetOpsWorks20130218DetachElasticLoadBalancerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
