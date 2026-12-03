import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
  postXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
