import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdatePrivateDnsNamespaceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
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
      'x-amz-target': "'Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'",
    }),
  ),
  sValidator('json', UpdatePrivateDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
