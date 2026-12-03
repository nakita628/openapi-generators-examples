import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdatePublicDnsNamespaceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'),
    }),
  ),
  sValidator('json', UpdatePublicDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
