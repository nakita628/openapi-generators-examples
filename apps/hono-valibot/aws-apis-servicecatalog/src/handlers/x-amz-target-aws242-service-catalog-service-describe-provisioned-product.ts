import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeProvisionedProductInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.DescribeProvisionedProduct'),
      }),
    ),
    sValidator('json', DescribeProvisionedProductInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
