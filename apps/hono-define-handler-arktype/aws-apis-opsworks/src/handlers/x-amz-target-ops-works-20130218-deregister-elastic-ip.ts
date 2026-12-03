import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeregisterElasticIpHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeregisterElasticIpHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp',
  postXAmzTargetOpsWorks20130218DeregisterElasticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
