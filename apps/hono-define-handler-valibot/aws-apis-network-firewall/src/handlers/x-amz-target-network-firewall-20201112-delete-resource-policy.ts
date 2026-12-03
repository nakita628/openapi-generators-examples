import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
  postXAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
