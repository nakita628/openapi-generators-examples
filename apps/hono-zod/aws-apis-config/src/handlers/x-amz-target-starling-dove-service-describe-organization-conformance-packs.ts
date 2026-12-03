import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeOrganizationConformancePacksRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    sValidator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeOrganizationConformancePacks'),
      }),
    ),
    sValidator('json', DescribeOrganizationConformancePacksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
