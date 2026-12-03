import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdatePrivateDnsNamespaceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'),
    }),
  ),
  sValidator('json', UpdatePrivateDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
