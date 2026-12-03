import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
