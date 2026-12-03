import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
