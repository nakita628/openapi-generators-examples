import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112AssociateSubnetsHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112AssociateSubnetsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
  postXAmzTargetNetworkFirewall20201112AssociateSubnetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
