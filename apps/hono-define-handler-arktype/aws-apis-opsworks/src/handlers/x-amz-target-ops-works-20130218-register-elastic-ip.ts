import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RegisterElasticIpHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RegisterElasticIpHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp',
  postXAmzTargetOpsWorks20130218RegisterElasticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
