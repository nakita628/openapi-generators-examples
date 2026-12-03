import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateElasticIpHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateElasticIpHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp',
  postXAmzTargetOpsWorks20130218UpdateElasticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
