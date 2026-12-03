import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TransferDomainToAnotherAwsAccountRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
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
        'x-amz-target': v.literal('Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'),
      }),
    ),
    sValidator('json', TransferDomainToAnotherAwsAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
