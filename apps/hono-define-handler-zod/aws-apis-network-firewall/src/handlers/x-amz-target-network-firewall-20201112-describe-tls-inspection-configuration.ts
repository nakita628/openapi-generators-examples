import { Hono } from 'hono'
import { postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationHandler } from '../routes'

export const xAmzTargetNetworkFirewall20201112DescribeTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
