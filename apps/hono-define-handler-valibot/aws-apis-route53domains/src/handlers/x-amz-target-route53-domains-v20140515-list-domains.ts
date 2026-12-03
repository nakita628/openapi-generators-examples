import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ListDomainsHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
  postXAmzTargetRoute53DomainsV20140515ListDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
