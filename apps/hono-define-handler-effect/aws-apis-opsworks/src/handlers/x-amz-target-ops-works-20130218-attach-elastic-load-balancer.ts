import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler } from '../routes'

export const xAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer',
  postXAmzTargetOpsWorks20130218AttachElasticLoadBalancerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
