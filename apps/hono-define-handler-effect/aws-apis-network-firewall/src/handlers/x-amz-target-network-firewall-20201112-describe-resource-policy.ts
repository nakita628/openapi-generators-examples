import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
  postXAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
