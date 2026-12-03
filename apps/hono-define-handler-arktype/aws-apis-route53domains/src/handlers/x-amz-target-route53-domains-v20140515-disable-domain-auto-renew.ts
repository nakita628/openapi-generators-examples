import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
  postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
