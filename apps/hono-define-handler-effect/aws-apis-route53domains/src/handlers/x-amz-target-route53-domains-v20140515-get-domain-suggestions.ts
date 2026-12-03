import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
  postXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
