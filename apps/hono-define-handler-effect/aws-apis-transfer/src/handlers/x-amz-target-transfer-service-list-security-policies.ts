import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListSecurityPoliciesHandler } from '../routes'

export const xAmzTargetTransferServiceListSecurityPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListSecurityPolicies',
  postXAmzTargetTransferServiceListSecurityPoliciesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
