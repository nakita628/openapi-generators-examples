import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ViewBillingRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515ViewBillingHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
  sValidator('query', v.partial(v.object({ MaxItems: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('Route53Domains_v20140515.ViewBilling'),
    }),
  ),
  sValidator('json', ViewBillingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
