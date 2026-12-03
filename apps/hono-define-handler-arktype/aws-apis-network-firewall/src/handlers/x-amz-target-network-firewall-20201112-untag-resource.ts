import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UntagResourceHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
  postXAmzTargetNetworkFirewall20201112UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
