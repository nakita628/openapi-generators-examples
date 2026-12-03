import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DisassociateElasticIpHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DisassociateElasticIpHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp',
  postXAmzTargetOpsWorks20130218DisassociateElasticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
