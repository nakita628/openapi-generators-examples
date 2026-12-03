import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112UpdateTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
