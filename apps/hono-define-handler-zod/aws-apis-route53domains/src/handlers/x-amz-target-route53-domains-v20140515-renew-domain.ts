import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515RenewDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515RenewDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
  postXAmzTargetRoute53DomainsV20140515RenewDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
