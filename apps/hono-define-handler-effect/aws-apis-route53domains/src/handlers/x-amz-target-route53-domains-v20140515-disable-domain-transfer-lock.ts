import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
  postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
