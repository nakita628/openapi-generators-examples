import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeProductInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.DescribeProduct'),
    }),
  ),
  sValidator('json', DescribeProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
