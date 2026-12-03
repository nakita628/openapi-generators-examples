import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetResourcesInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetResourcesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
  sValidator(
    'query',
    z.object({
      ResourcesPerPage: z.string().exactOptional(),
      PaginationToken: z.string().exactOptional(),
    }),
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
      'x-amz-target': z.literal('ResourceGroupsTaggingAPI_20170126.GetResources'),
    }),
  ),
  sValidator('json', GetResourcesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
