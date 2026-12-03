import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
