import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ViewBillingHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ViewBillingHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
  postXAmzTargetRoute53DomainsV20140515ViewBillingHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
