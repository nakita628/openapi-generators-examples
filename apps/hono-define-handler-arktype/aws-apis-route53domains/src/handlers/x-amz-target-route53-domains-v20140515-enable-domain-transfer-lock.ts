import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
  postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
