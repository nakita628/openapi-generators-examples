import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
  postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
