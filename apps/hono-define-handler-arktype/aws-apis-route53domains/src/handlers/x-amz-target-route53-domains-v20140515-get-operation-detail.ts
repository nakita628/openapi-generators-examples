import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515GetOperationDetailHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
  postXAmzTargetRoute53DomainsV20140515GetOperationDetailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
