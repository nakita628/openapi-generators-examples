import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
