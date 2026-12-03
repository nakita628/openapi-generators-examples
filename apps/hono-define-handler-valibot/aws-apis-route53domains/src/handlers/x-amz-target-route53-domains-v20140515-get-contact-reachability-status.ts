import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
  postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
