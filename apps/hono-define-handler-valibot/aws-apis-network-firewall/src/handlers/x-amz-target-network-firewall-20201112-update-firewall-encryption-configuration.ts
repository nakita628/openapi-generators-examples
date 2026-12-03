import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
