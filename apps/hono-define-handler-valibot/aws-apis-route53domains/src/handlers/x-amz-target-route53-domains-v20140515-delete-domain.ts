import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515DeleteDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515DeleteDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
  postXAmzTargetRoute53DomainsV20140515DeleteDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
