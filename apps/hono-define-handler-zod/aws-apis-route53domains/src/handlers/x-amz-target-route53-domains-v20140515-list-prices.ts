import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ListPricesHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ListPricesHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListPrices',
  postXAmzTargetRoute53DomainsV20140515ListPricesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
