import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515GetDomainDetailHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
  postXAmzTargetRoute53DomainsV20140515GetDomainDetailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
