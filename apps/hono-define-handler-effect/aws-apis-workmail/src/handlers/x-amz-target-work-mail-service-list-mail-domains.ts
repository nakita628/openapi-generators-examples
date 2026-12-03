import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListMailDomainsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListMailDomainsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMailDomains',
  postXAmzTargetWorkMailServiceListMailDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
