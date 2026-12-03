import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
  postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
