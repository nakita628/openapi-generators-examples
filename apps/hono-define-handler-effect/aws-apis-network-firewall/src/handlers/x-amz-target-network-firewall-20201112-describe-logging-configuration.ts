import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
  postXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
