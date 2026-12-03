import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515TransferDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515TransferDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
  postXAmzTargetRoute53DomainsV20140515TransferDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
