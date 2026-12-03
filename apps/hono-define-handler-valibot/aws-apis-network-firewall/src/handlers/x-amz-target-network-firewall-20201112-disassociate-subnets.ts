import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
  postXAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
