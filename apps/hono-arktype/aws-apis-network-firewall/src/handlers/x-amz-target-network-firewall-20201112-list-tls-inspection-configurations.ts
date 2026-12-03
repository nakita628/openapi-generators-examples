import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTLSInspectionConfigurationsRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112ListTlsInspectionConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.ListTLSInspectionConfigurations'",
      }),
    ),
    sValidator('json', ListTLSInspectionConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
