import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112ListTlsInspectionConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
