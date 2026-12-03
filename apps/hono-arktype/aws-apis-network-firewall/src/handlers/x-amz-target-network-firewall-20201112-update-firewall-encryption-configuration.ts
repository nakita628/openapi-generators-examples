import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFirewallEncryptionConfigurationRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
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
        'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'",
      }),
    ),
    sValidator('json', UpdateFirewallEncryptionConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
