import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
  postXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
