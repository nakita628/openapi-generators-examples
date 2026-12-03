import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFirewallPolicyRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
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
      'x-amz-target': "'NetworkFirewall_20201112.CreateFirewallPolicy'",
    }),
  ),
  sValidator('json', CreateFirewallPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
