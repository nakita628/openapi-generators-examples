import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
