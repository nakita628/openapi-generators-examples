import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
  postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
