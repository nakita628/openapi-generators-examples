import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDomainNameserversRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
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
      'x-amz-target': "'Route53Domains_v20140515.UpdateDomainNameservers'",
    }),
  ),
  sValidator('json', UpdateDomainNameserversRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
