import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisassociateDelegationSignerFromDomainRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
        ),
      }),
    ),
    sValidator('json', DisassociateDelegationSignerFromDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
