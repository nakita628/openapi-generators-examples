import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ListOperationsHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
  postXAmzTargetRoute53DomainsV20140515ListOperationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
