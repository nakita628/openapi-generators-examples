import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
  postXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
