import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112TagResourceHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.TagResource',
  postXAmzTargetNetworkFirewall20201112TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
