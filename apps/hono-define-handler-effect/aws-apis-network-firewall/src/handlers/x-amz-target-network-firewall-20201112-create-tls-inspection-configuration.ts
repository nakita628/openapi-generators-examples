import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112CreateTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
