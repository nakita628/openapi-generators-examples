import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateDomainContactPrivacyRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.UpdateDomainContactPrivacy'),
    }),
  ),
  sValidator('json', UpdateDomainContactPrivacyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
