import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112PutResourcePolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
  postXAmzTargetNetworkFirewall20201112PutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
