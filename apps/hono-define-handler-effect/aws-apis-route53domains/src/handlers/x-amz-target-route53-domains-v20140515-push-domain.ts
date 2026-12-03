import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515PushDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515PushDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
  postXAmzTargetRoute53DomainsV20140515PushDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
