import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515RegisterDomainHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515RegisterDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
  postXAmzTargetRoute53DomainsV20140515RegisterDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
