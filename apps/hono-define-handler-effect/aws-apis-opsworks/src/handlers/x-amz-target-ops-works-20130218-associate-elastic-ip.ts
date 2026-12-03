import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218AssociateElasticIpHandler } from '../routes'

export const xAmzTargetOpsWorks20130218AssociateElasticIpHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp',
  postXAmzTargetOpsWorks20130218AssociateElasticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
