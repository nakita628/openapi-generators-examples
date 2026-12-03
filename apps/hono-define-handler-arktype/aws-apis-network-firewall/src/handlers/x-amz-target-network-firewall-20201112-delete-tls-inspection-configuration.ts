import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DeleteTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
