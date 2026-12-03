import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112ListTagsForResourceHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
  postXAmzTargetNetworkFirewall20201112ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
