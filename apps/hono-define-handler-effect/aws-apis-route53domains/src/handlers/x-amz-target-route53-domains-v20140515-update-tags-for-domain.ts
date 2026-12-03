import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
  postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
