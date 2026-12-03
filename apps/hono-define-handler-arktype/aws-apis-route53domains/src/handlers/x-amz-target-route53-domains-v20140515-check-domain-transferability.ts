import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
  postXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
