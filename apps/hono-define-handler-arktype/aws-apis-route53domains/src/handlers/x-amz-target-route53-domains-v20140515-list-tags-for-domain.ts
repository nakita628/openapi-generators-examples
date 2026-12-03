import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
  postXAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
