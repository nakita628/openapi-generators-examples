import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
  postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
