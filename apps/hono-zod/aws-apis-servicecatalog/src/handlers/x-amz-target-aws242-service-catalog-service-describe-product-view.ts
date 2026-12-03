import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeProductViewInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProductViewHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DescribeProductView'),
    }),
  ),
  sValidator('json', DescribeProductViewInputSchema),
  (c) => { throw new Error('Not implemented') },
)
